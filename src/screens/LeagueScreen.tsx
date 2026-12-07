import { useEffect, useMemo, useRef, useState } from 'react';
import { clubCrest } from '../data/clubCrests';
import type { SquadPlayer } from '../domain/randomSquad';
import { EPL_2026_CLUBS, LALIGA_2026_CLUBS, OTHER_CLUB_LEAGUES, UCL_2026_CLUBS } from '../data/competitions';
import { LEAGUES, REAL_PLAYERS, type RealPlayer } from '../data/realPlayers';
import { onPitchIds } from '../domain/formations';
import {
  buildRealTeam,
  champion,
  CUSTOM_MAX_TEAMS,
  CUSTOM_MIN_TEAMS,
  currentRound,
  fixtureWinner,
  groupTables,
  isFinished,
  isLeagueFull,
  leagueToReplace,
  MAX_LEAGUES,
  nextWatchedFixture,
  quickResult,
  resolveTeam,
  standings,
  thirdPlaceTable,
  watchIds,
  type CompKind,
  type Fixture,
  type LeagueRun,
  type StandingRow,
} from '../domain/league';
import { scoreOf } from '../domain/match';
import type { Team } from '../domain/types';
import type { MatchState } from '../hooks/useMatch';
import { clearMatch, loadMatch, type SavedMatch } from '../store/matchSave';
import { useStore } from '../store/useStore';
import { confirmOverwrite, LiveMatch, resumeProps, savedProgress } from './MatchScreen';

// ─────────────────────────────────────────────
// 🏆 리그 탭: 대회 목록 → 새 대회 만들기(모달) → 대회 화면(다음 내 경기·순위표·토너먼트·결과)
// 내 경기는 LiveMatch로 직접, 나머지 경기는 도메인(league.ts)이 빠른 결과로 채운다.
// ─────────────────────────────────────────────

const KINDS: { kind: CompKind; icon: string; name: string; desc: string; defaultName: string }[] = [
  { kind: 'EPL', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', name: '프리미어리그', desc: '20팀 리그전 · 2026-27 시즌', defaultName: '프리미어리그 2026-27' },
  { kind: 'LALIGA', icon: '🇪🇸', name: '라리가', desc: '20팀 리그전 · 2026-27 시즌', defaultName: '라리가 2026-27' },
  { kind: 'UCL', icon: '⭐', name: '챔피언스리그', desc: '36팀 리그 페이즈 8경기 → 16강 토너먼트', defaultName: '챔피언스리그 2026-27' },
  { kind: 'WC', icon: '🌍', name: '월드컵 2026', desc: '48개국 · 12개 조 → 32강 토너먼트', defaultName: '월드컵 2026' },
  { kind: 'CUSTOM', icon: '✏️', name: '나만의 리그', desc: '이름과 참가 팀을 직접 정해요 (4~20팀)', defaultName: '나만의 리그' },
];
const kindMeta = (kind: CompKind) => KINDS.find((k) => k.kind === kind)!;

/** 실제 대회별 구단 목록. 여기 있는 종류(+나만의 리그)만 만들 수 있다 */
const COMP_CLUBS: Partial<Record<CompKind, readonly string[]>> = { EPL: EPL_2026_CLUBS, LALIGA: LALIGA_2026_CLUBS, UCL: UCL_2026_CLUBS };
const isReady = (kind: CompKind) => kind === 'CUSTOM' || kind === 'WC' || !!COMP_CLUBS[kind];
const isLeagueKind = (kind: CompKind) => kind !== 'UCL' && kind !== 'WC';

const MIN_SQUAD = 16;
const MIN_STARTERS = 7;
/** 월드컵 32강에 오르는 3위 팀 수 (12개 조 → 24 + 8) */
const WC_THIRDS = 8;

const lineupProblem = (t: Team) =>
  onPitchIds(t.lineup).length < MIN_STARTERS ? `${t.name}: 선발 선수가 최소 7명 필요해요. (팀 관리 → 포지션 배치에서 설정)` : null;

// ─────────────── 실제 팀 후보 ───────────────

interface Candidate {
  name: string;
  flag: string;
  players: SquadPlayer[];
  note?: string;
  /** 상위 11명 평균 OVR */
  ovr: number;
}

const playersOf = (club: string) => REAL_PLAYERS.filter((p) => p.club === club);

function squadCandidate(name: string, players: SquadPlayer[], flag: string, note?: string): Candidate {
  const top = players.map((p) => p.overall).sort((a, b) => b - a).slice(0, 11);
  return {
    name,
    flag,
    note,
    players,
    ovr: top.length ? Math.round(top.reduce((a, b) => a + b, 0) / top.length) : 0,
  };
}

function candidate(name: string, players: RealPlayer[]): Candidate {
  const league = LEAGUES.find((entry) => entry.id === players[0]?.league);
  return squadCandidate(name, players, league?.flag ?? '', OTHER_CLUB_LEAGUES[name] ?? league?.name);
}

/** 나만의 리그에 넣을 수 있는 실제 구단 (선수 16명 이상, 강한 순) */
function allClubs(): Candidate[] {
  const byClub = new Map<string, RealPlayer[]>();
  for (const p of REAL_PLAYERS) byClub.set(p.club, [...(byClub.get(p.club) ?? []), p]);
  return [...byClub.entries()]
    .filter(([, list]) => list.length >= MIN_SQUAD)
    .map(([club, list]) => candidate(club, list))
    .sort((a, b) => b.ovr - a.ovr);
}

// ─────────────── 대회 표시 도우미 ───────────────

/** 라운드 이름: "3라운드", "리그 페이즈 2차전", "조별리그 1차전", "16강", "결승" */
function roundLabel(run: LeagueRun, round: number): string {
  const list = run.fixtures.filter((f) => f.round === round);
  const stage = list[0]?.stage;
  if (stage === 'knockout') return list.length === 1 ? '결승' : `${list.length * 2}강`;
  if (stage === 'group') return `조별리그 ${round + 1}차전`;
  return run.kind === 'UCL' ? `리그 페이즈 ${round + 1}차전` : `${round + 1}라운드`;
}

const fixtureLabel = (run: LeagueRun, f: Fixture) => roundLabel(run, f.round) + (f.group ? ` · ${f.group}조` : '');

function currentLabel(run: LeagueRun): string {
  const round = currentRound(run);
  return round === undefined ? '종료' : roundLabel(run, round);
}

const teamOf = (run: LeagueRun, id: string) => run.teams.find((t) => t.id === id);
const isMine = (run: LeagueRun, id: string) => run.myTeamIds.includes(id);
const isWatching = (run: LeagueRun, id: string) => watchIds(run).includes(id);
const plays = (f: Fixture, id: string) => f.homeId === id || f.awayId === id;

/** 토너먼트 대회에서 탈락한 단계 이름 (아직 살아 있거나 리그전이면 undefined) */
function eliminatedAt(run: LeagueRun, id: string): string | undefined {
  if (isLeagueKind(run.kind)) return undefined;
  const ko = run.fixtures.filter((f) => f.stage === 'knockout');
  if (!ko.length) return undefined;
  const lost = ko.find((f) => plays(f, id) && f.score && fixtureWinner(f) !== id);
  if (lost) return roundLabel(run, lost.round);
  if (ko.some((f) => plays(f, id))) return undefined;
  return run.kind === 'WC' ? '조별리그' : '리그 페이즈';
}

/** 목록 행의 순위/생존 ("3위", "A조 2위", "16강 진출", "32강 탈락") */
function statusOf(run: LeagueRun, id: string): string {
  const out = eliminatedAt(run, id);
  if (out) return `${out} 탈락`;
  const round = currentRound(run);
  const now = run.fixtures.find((f) => f.round === round);
  if (now?.stage === 'knockout') return `${roundLabel(run, now.round)} 진출`;
  if (now?.stage === 'group') {
    const g = groupTables(run).find((t) => t.rows.some((r) => r.teamId === id));
    return g ? `${g.group}조 ${g.rows.findIndex((r) => r.teamId === id) + 1}위` : '';
  }
  return `${standings(run.teams, run.fixtures).findIndex((r) => r.teamId === id) + 1}위`;
}

/** 대회가 끝났을 때 내 팀 성적 */
function myResult(run: LeagueRun): string {
  const id = run.myTeamIds[0];
  if (isLeagueKind(run.kind)) {
    const rows = standings(run.teams, run.fixtures);
    const i = rows.findIndex((r) => r.teamId === id);
    return i < 0 ? '' : `내 팀 최종 ${i + 1}위 · 승점 ${rows[i].pts}`;
  }
  if (champion(run) === id) return '내 팀 우승! 🎉';
  const out = eliminatedAt(run, id);
  return out === '결승' ? '내 팀 준우승' : `내 팀 ${out} 탈락`;
}

interface Banner {
  tone: 'ok' | 'error' | '';
  line: string;
  text: string;
  others: number;
}

/** 방금 끝난 중계 경기 → 직전 결과 배너 (내 팀 경기가 아니면 1인칭 없이 중립 문구) */
function resultBanner(run: LeagueRun | undefined, fixtureId: string): Banner | null {
  const f = run?.fixtures.find((x) => x.id === fixtureId);
  if (!run || !f?.score) return null;
  const home = teamOf(run, f.homeId);
  const away = teamOf(run, f.awayId);
  const mine = isMine(run, f.homeId) ? f.homeId : f.awayId;
  const pens = f.pens ? ` (승부차기 ${f.pens.home}-${f.pens.away})` : '';
  const line = `${home?.name} ${f.score.home} : ${f.score.away} ${away?.name}${pens}`;
  const others = run.fixtures.filter((x) => x.round === f.round && x.id !== f.id && x.score).length;
  // 토너먼트 라운드는 한꺼번에 만들어지므로 경기 1개인 라운드가 결승. 다음 대진은 라운드가 다 끝나야 생긴다
  const size = run.fixtures.filter((x) => x.round === f.round).length;
  const final = size === 1;
  const next = run.fixtures.some((x) => x.round === f.round + 1)
    ? roundLabel(run, f.round + 1)
    : size === 2 ? '결승' : size % 2 === 0 ? `${size}강` : '다음 라운드';
  if (!isMine(run, f.homeId) && !isMine(run, f.awayId)) {
    if (f.stage !== 'knockout') return { tone: '', line, text: '경기 종료', others };
    const winner = teamOf(run, fixtureWinner(f) ?? '')?.name;
    const text = final ? `${winner} 우승` : `${f.pens ? '승부차기 끝에 ' : ''}${winner} ${next} 진출`;
    return { tone: '', line, text, others };
  }
  if (f.stage === 'knockout') {
    const won = fixtureWinner(f) === mine;
    const text = !won ? `${roundLabel(run, f.round)}에서 탈락했어요.` : final ? '우승!' : f.pens ? `승부차기 끝에 ${next} 진출!` : `${next} 진출!`;
    return { tone: won ? 'ok' : 'error', line, text, others };
  }
  const diff = mine === f.homeId ? f.score.home - f.score.away : f.score.away - f.score.home;
  return { tone: diff > 0 ? 'ok' : diff < 0 ? 'error' : '', line, text: diff > 0 ? '승리!' : diff < 0 ? '패배' : '무승부', others };
}

// ─────────────── 화면 ───────────────

/** endLiveMatch: 경기 탭에 숨겨진 채 진행 중인 일반 경기를 버린다 (저장 슬롯을 리그 경기와 같이 쓰므로) */
export function LeagueScreen({ goTeams, endLiveMatch }: { goTeams(): void; endLiveMatch(): void }) {
  const runs = useStore((s) => s.leagueRuns);
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const run = runs.find((r) => r.id === openId);

  return (
    <>
      {run ? (
        <LeagueRunView key={run.id} run={run} goTeams={goTeams} endLiveMatch={endLiveMatch} onBack={() => setOpenId(null)} onNew={() => setCreating(true)} />
      ) : (
        <LeagueList runs={runs} onOpen={setOpenId} onNew={() => setCreating(true)} />
      )}
      {creating && (
        <NewLeagueModal
          onClose={() => setCreating(false)}
          onCreated={(id) => {
            setCreating(false);
            setOpenId(id);
          }}
        />
      )}
    </>
  );
}

// ─────────────── L0 대회 목록 ───────────────

function LeagueList({ runs, onOpen, onNew }: { runs: LeagueRun[]; onOpen(id: string): void; onNew(): void }) {
  const teams = useStore((s) => s.teams);
  const full = isLeagueFull(runs);
  const newButton = (
    <button className="btn btn--primary btn--block" disabled={full} aria-describedby={full ? 'league-full' : undefined} onClick={onNew} data-testid="league-new">＋ 새 대회 만들기</button>
  );

  return (
    <div className="league" data-testid="league-screen">
      <h2 className="hero-title">
        나의 <span>리그</span>
      </h2>
      {runs.length === 0 ? (
        <div className="empty">
          <div className="empty__ball">🏆</div>
          <h3>아직 만든 대회가 없어요</h3>
          <p className="muted">프리미어리그·라리가·챔피언스리그·월드컵에 참가하거나, 나만의 리그를 만들어 보세요.</p>
          {newButton}
        </div>
      ) : (
        <>
          <p className="muted small">저장된 대회 {runs.length}/{MAX_LEAGUES}</p>
          {newButton}
          {full && <p className="status status--warn" id="league-full">진행 중인 대회가 {MAX_LEAGUES}개예요. 진행 중인 대회를 지워야 새로 만들 수 있어요.</p>}
          <ol className="league-list">
            {[...runs].reverse().map((run) => {
              const me = resolveTeam(run, run.myTeamIds[0], teams);
              const champ = champion(run);
              const created = new Date(run.createdAt);
              const played = run.fixtures.filter((f) => f.score).length;
              return (
                <li key={run.id}>
                  <button className="team-pill league-row" style={{ '--team': me?.color ?? '#555' } as React.CSSProperties} onClick={() => onOpen(run.id)}>
                    <span className="league-row__title">
                      <b>{kindMeta(run.kind).icon} {run.name}</b>
                      {champ ? <span className="badge">종료</span> : <span className="badge league-me">이어서 하기 <span aria-hidden="true">›</span></span>}
                    </span>
                    <small>
                      {champ
                        ? `🏆 우승 ${teamOf(run, champ)?.name ?? ''}`
                        : `${me?.emoji ?? ''} ${me?.name ?? ''} · ${currentLabel(run)} · ${statusOf(run, run.myTeamIds[0])}`}
                    </small>
                    {!champ && <small className="muted">치른 경기 {played}{isLeagueKind(run.kind) && `/${run.fixtures.length}`}</small>}
                    <small className="muted">{created.getMonth() + 1}월 {created.getDate()}일 만듦</small>
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </div>
  );
}

// ─────────────── L2 대회 화면 ───────────────

type View = 'table' | 'groups' | 'bracket' | 'results';

function viewsOf(kind: CompKind): [View, string][] {
  if (kind === 'UCL') return [['table', '리그 페이즈'], ['bracket', '토너먼트'], ['results', '경기 결과']];
  if (kind === 'WC') return [['groups', '조별리그'], ['bracket', '토너먼트'], ['results', '경기 결과']];
  return [['table', '순위표'], ['results', '경기 결과']];
}

function TeamBadge({ name, fallback }: { name?: string; fallback: string }) {
  const [failed, setFailed] = useState<string>();
  const src = name && clubCrest(name);
  return src && failed !== src
    ? <img className="league-crest" src={src} alt="" loading="lazy" onError={() => setFailed(src)} />
    : <span aria-hidden="true">{fallback}</span>;
}

function TeamName({ run, team }: { run: LeagueRun; team?: Team }) {
  if (!team) return null;
  const mine = isMine(run, team.id);
  return (
    <span className={mine ? 'league-me' : undefined}>
      <TeamBadge name={team.id.startsWith('real-') ? team.name : undefined} fallback={team.emoji} /> {team.name}
      {mine && <span className="sr-only"> (내 팀)</span>}
      {isWatching(run, team.id) && <><span aria-hidden="true"> 📺</span><span className="sr-only"> (중계)</span></>}
    </span>
  );
}

function LeagueRunView({ run, goTeams, endLiveMatch, onBack, onNew }: { run: LeagueRun; goTeams(): void; endLiveMatch(): void; onBack(): void; onNew(): void }) {
  const teams = useStore((s) => s.teams);
  const recordFixture = useStore((s) => s.recordFixture);
  const simulateRound = useStore((s) => s.simulateRound);
  const simulateUntilWatched = useStore((s) => s.simulateUntilWatched);
  const removeLeague = useStore((s) => s.removeLeague);
  const [playing, setPlaying] = useState<{ fixture: Fixture; home: Team; away: Team; key: number; initial?: MatchState } | null>(null);
  const [saved, setSaved] = useState<SavedMatch | null>(null);

  // 이 대회 경기 저장본만 본다. 그 경기 결과가 이미 났으면(결과만 보기·라운드 진행) 저장본을 버린다
  useEffect(() => {
    if (playing) return;
    let alive = true;
    void loadMatch().then((s) => {
      const ctx = s?.context;
      if (ctx?.kind !== 'league' || ctx.runId !== run.id) s = null;
      else if (run.fixtures.find((f) => f.id === ctx.fixtureId)?.score) {
        void clearMatch();
        s = null;
      }
      if (alive) setSaved(s);
    });
    return () => {
      alive = false;
    };
  }, [playing, run]);
  const [banner, setBanner] = useState<Banner | null>(null);
  const views = viewsOf(run.kind);
  const [view, setView] = useState<View>(() => (run.fixtures.some((f) => f.stage === 'knockout') ? 'bracket' : views[0][0]));

  /** 기록 직후 store의 최신 대회로 배너를 만든다 */
  const showResult = (fixtureId: string) =>
    setBanner(resultBanner(useStore.getState().leagueRuns.find((r) => r.id === run.id), fixtureId));

  if (playing) {
    return (
      <LiveMatch
        key={playing.key}
        matchKey={playing.key}
        home={playing.home}
        away={playing.away}
        initial={playing.initial}
        saveContext={{ kind: 'league', runId: run.id, fixtureId: playing.fixture.id }}
        onExit={() => setPlaying(null)}
        onFinished={(score) => {
          recordFixture(run.id, playing.fixture.id, score);
          showResult(playing.fixture.id);
        }}
      />
    );
  }

  const meta = kindMeta(run.kind);
  const finished = isFinished(run);
  const next = nextWatchedFixture(run);
  const watching = watchIds(run);
  const allOut = watching.length > 0 && watching.every((id) => eliminatedAt(run, id));
  const noWatch = watching.length === 0 || allOut;

  function skipToWatched() {
    if (noWatch && !confirm('중계로 볼 경기가 없어 대회 끝까지 결과를 한 번에 정해요. 계속할까요?')) return;
    setBanner(null);
    simulateUntilWatched(run.id);
    const latest = useStore.getState().leagueRuns.find((r) => r.id === run.id);
    if (latest && !isFinished(latest)) setBanner({ tone: '', line: `⏭ ${currentLabel(latest)}까지 결과가 나왔어요.`, text: '', others: 0 });
  }
  const me = resolveTeam(run, run.myTeamIds[0], teams);
  // 'real-'은 실제 팀(대회 복사본만 있음) → 지워진 내 팀이 아니다
  const deleted = run.myTeamIds.filter((id) => !id.startsWith('real-') && !teams.some((t) => t.id === id));
  const champ = finished ? teamOf(run, champion(run)!) : undefined;
  const resumable = saved?.context.kind === 'league' && saved.context.fixtureId === next?.id ? saved : null;

  return (
    <div className="league" data-testid="league-run">
      <button className="btn btn--text btn--inline" onClick={onBack}>← 대회 목록</button>
      <h2 className="hero-title league-title">{meta.icon} {run.name}</h2>
      <p className="muted small">
        내 팀 <TeamName run={run} team={me} /> · {currentLabel(run)}
      </p>

      {deleted.map((id) => (
        <p key={id} className="status status--warn">‘{teamOf(run, id)?.name}’ 팀이 삭제되어, 대회를 만들 때 저장한 명단으로 경기해요.</p>
      ))}

      {banner && (
        <div className={`status league-banner ${banner.tone && `status--${banner.tone}`}`} role="status">
          <span>
            <b>{banner.line}</b>{banner.text && ` ${banner.text}`}
            {banner.others > 0 && <><br />같은 라운드 다른 경기 {banner.others}개 결과도 나왔어요.</>}
          </span>
          <button className="icon-btn" onClick={() => setBanner(null)} aria-label="닫기">✕</button>
        </div>
      )}

      {champ && (
        <>
          <div className="final" style={{ '--team': champ.color } as React.CSSProperties} data-testid="league-champion">
            <span className="final__tag">CHAMPION</span>
            <h2>🏆 <TeamName run={run} team={champ} /></h2>
            <p>{myResult(run)}</p>
          </div>
          <button className="btn btn--primary btn--block" onClick={onNew}>＋ 새 대회 만들기</button>
        </>
      )}

      {!finished && next && (
        <NextMatchCard
          run={run}
          fixture={next}
          goTeams={goTeams}
          saved={resumable}
          onResume={() => resumable && setPlaying({ fixture: next, ...resumeProps(resumable) })}
          onPlay={async (home, away) => {
            // 진행 중인 일반 경기도 저장본이 있으므로 이 확인으로 알린다 → 확인하면 그 경기를 버린다
            if (!(await confirmOverwrite())) return;
            endLiveMatch();
            setPlaying({ fixture: next, home, away, key: Date.now() });
          }}
          onQuick={(home, away) => {
            if (resumable && !confirm('이어 하던 경기가 지워지고 결과가 바로 정해져요. 계속할까요?')) return;
            recordFixture(run.id, next.id, quickResult(home, away));
            showResult(next.id);
          }}
        />
      )}

      {!finished && !next && (
        <div className="panel">
          <p>
            {watching.length === 0
              ? '중계로 볼 팀이 없어요. 모든 경기 결과가 자동으로 나와요.'
              : allOut
                ? '중계로 볼 팀이 모두 탈락했어요.'
                : '이번 라운드에는 중계할 경기가 없어요.'}
          </p>
          <button className="btn btn--ghost btn--block" onClick={() => { setBanner(null); simulateRound(run.id); }} data-testid="league-skip">
            ⏩ 다음 라운드 결과 보기
          </button>
          <button className="btn btn--ghost btn--block league-gap" onClick={skipToWatched} data-testid="league-skip-to-watch">
            {noWatch ? '⏭ 대회 끝까지 결과 보기' : '⏭ 다음 중계 경기까지 진행'}
          </button>
        </div>
      )}

      {!finished && <WatchPanel run={run} />}

      <div className="seg league-tabs" role="tablist" aria-label="보기">
        {views.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={view === id} className={view === id ? 'on' : ''} onClick={() => setView(id)}>
            {label}
          </button>
        ))}
      </div>

      {view === 'table' && (
        <>
          <StandingsTable
            run={run}
            rows={standings(run.teams, run.fixtures)}
            caption={`${run.name} 순위표`}
            mark={(i) => (run.kind === 'UCL' && i < 16 ? 'accent' : undefined)}
          />
          <p className="muted small">
            {run.kind === 'UCL' && <><span className="league-bar league-bar--accent">▌</span> 16강 진출 · </>}승점 → 골득실 → 다득점 순
          </p>
        </>
      )}
      {view === 'groups' && <GroupsView run={run} />}
      {view === 'bracket' && <BracketView run={run} />}
      {view === 'results' && <ResultsView run={run} />}

      <button
        className="btn btn--text"
        data-testid="league-delete"
        onClick={() => {
          if (!confirm(`‘${run.name}’ 대회를 지울까요? 경기 결과와 순위가 모두 사라지고 되돌릴 수 없어요.`)) return;
          removeLeague(run.id);
          if (saved) void clearMatch(); // saved는 이 대회 저장본만 담는다
          onBack();
        }}
      >
        대회 삭제
      </button>
    </div>
  );
}

function NextMatchCard({ run, fixture, goTeams, saved, onResume, onPlay, onQuick }: {
  run: LeagueRun;
  fixture: Fixture;
  goTeams(): void;
  /** 이 경기의 중간 저장본 (있으면 이어하기 버튼) */
  saved: SavedMatch | null;
  onResume(): void;
  onPlay(home: Team, away: Team): void;
  onQuick(home: Team, away: Team): void;
}) {
  const teams = useStore((s) => s.teams);
  const home = resolveTeam(run, fixture.homeId, teams);
  const away = resolveTeam(run, fixture.awayId, teams);
  if (!home || !away) return null;
  const problems = [home, away].filter((t) => isMine(run, t.id)).map(lineupProblem).filter((p): p is string => !!p);

  return (
    <div className="panel" data-testid="league-next">
      <p className="muted small">다음 중계 경기 · {fixtureLabel(run, fixture)}</p>
      <p className="league-vs">
        <TeamName run={run} team={home} /> <b>VS</b> <TeamName run={run} team={away} />
      </p>
      {problems.length > 0 && (
        <>
          <ul className="problems">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
          <button className="btn btn--ghost btn--block" onClick={goTeams}>팀 관리로 가기</button>
        </>
      )}
      {saved && (
        <button className="btn btn--primary btn--block league-gap" onClick={onResume} data-testid="league-resume">
          ▶ 이어하기 · {savedProgress(saved)} {scoreOf(saved.state.events).home}:{scoreOf(saved.state.events).away}
        </button>
      )}
      <button
        className={`btn ${saved ? 'btn--ghost' : 'btn--primary'} btn--block league-gap`}
        disabled={problems.length > 0}
        onClick={() => onPlay(home, away)}
        data-testid="league-play"
      >
        {saved ? '⚽ 처음부터 다시 시작' : '⚽ 경기 시작'}
      </button>
      <button className="btn btn--ghost btn--block league-gap" onClick={() => onQuick(home, away)} data-testid="league-quick">
        ⏩ 결과만 보기
      </button>
      <p className="muted small">중계하지 않는 경기는 자동으로 결과가 나와요.</p>
    </div>
  );
}

/** 중계로 볼 팀 고르기 (내 팀 먼저, 순서 고정, 누르면 바로 저장) */
function WatchPanel({ run }: { run: LeagueRun }) {
  const setWatchTeams = useStore((s) => s.setWatchTeams);
  const [query, setQuery] = useState('');
  const chipsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const focusChip = useRef<number | null>(null);
  const ids = watchIds(run);
  const order = [...run.myTeamIds, ...run.teams.map((t) => t.id).filter((id) => !isMine(run, id))];
  const chosen = order.filter((id) => ids.includes(id));
  const shown = order.filter((id) => teamOf(run, id)?.name.includes(query.trim()));
  const nameOf = (id: string) => teamOf(run, id)?.name ?? '';
  const summary = chosen.length === 0 ? '없음' : chosen.length === 1 ? nameOf(chosen[0]) : `${nameOf(chosen[0])} 외 ${chosen.length - 1}팀`;
  const badge = (id: string) => {
    const team = teamOf(run, id);
    return <TeamBadge name={id.startsWith('real-') ? team?.name : undefined} fallback={team?.emoji ?? ''} />;
  };

  // 칩을 뺀 뒤 포커스: 다음 칩 → 없으면 검색 입력
  useEffect(() => {
    if (focusChip.current === null) return;
    const next = chipsRef.current?.querySelectorAll('button')[focusChip.current];
    (next ?? searchRef.current)?.focus();
    focusChip.current = null;
  });

  return (
    <details className="panel" data-testid="league-watch">
      <summary>📺 중계로 볼 팀 · {summary}</summary>
      <p className="muted small">고른 팀의 경기만 중계해요. 나머지 경기는 자동으로 결과가 나와요.</p>
      <div className="league-chips" ref={chipsRef}>
        {chosen.map((id, i) => (
          <span key={id} className="league-chip on">
            {badge(id)} {nameOf(id)}
            <button
              onClick={() => {
                focusChip.current = i;
                setWatchTeams(run.id, ids.filter((x) => x !== id));
              }}
              aria-label={`${nameOf(id)} 빼기`}
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <label className="field">
        <span>팀 검색</span>
        <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="예: 아스널" data-testid="league-watch-search" />
      </label>
      <ul className="market-list">
        {shown.map((id) => {
          const on = ids.includes(id);
          return (
            <li key={id}>
              <button className={`market-row ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setWatchTeams(run.id, on ? ids.filter((x) => x !== id) : [...ids, id])}>
                <span className="league-kind__icon" aria-hidden="true">{badge(id)}</span>
                <span className="market-row__info">
                  <b>{nameOf(id)}</b>
                  <small>{isMine(run, id) && '내 팀 · '}{statusOf(run, id)}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="muted center">조건에 맞는 팀이 없어요.</p>}
    </details>
  );
}

function StandingsTable({ run, rows, caption, mark }: {
  run: LeagueRun;
  rows: StandingRow[];
  caption: string;
  mark(index: number): 'accent' | 'warn' | undefined;
}) {
  return (
    <table className="stat-table league-table" data-testid="league-standings">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">팀</th>
          <th scope="col">경기</th>
          <th scope="col">승</th>
          <th scope="col">무</th>
          <th scope="col">패</th>
          <th scope="col" abbr="골득실">득실</th>
          <th scope="col">승점</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const tone = mark(i);
          return (
            <tr key={r.teamId} className={`${isMine(run, r.teamId) ? 'is-me' : ''} ${tone ? `league-qual--${tone}` : ''}`}>
              <td>{i + 1}</td>
              <th scope="row" className="league-table__team"><TeamName run={run} team={teamOf(run, r.teamId)} /></th>
              <td>{r.played}</td>
              <td>{r.won}</td>
              <td>{r.drawn}</td>
              <td>{r.lost}</td>
              <td>{r.gd > 0 ? `+${r.gd}` : r.gd}</td>
              <td><b>{r.pts}</b></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function GroupsView({ run }: { run: LeagueRun }) {
  const tables = groupTables(run);
  return (
    <>
      <p className="muted small">
        <span className="league-bar league-bar--accent">▌</span> 32강 진출 · <span className="league-bar league-bar--warn">▌</span> 3위 중 상위 8팀 진출 · 승점 → 골득실 → 다득점 순
      </p>
      {tables.map((t) => (
        <section key={t.group}>
          <h4 className="league-sub">{t.group}조</h4>
          <StandingsTable run={run} rows={t.rows} caption={`${t.group}조 순위표`} mark={(i) => (i < 2 ? 'accent' : i === 2 ? 'warn' : undefined)} />
        </section>
      ))}
      <h4 className="league-sub">3위 팀 순위</h4>
      <StandingsTable run={run} rows={thirdPlaceTable(run)} caption="3위 팀 순위" mark={(i) => (i < WC_THIRDS ? 'accent' : undefined)} />
    </>
  );
}

function MatchLine({ run, f }: { run: LeagueRun; f: Fixture }) {
  const home = teamOf(run, f.homeId);
  const away = teamOf(run, f.awayId);
  const winner = fixtureWinner(f);
  const cls = (id: string) => (winner ? (winner === id ? 'is-win' : 'muted') : '');
  const label = fixtureLabel(run, f);
  const aria = f.score
    ? `${label}, ${home?.name} ${f.score.home} 대 ${f.score.away} ${away?.name}` +
      (f.pens ? `, 승부차기 ${f.pens.home}대${f.pens.away} ${teamOf(run, winner ?? '')?.name} 승` : '')
    : `${label}, ${home?.name} 대 ${away?.name}, 경기 전`;
  return (
    <li className="market-row league-match" aria-label={aria}>
      <span aria-hidden="true" className={`league-match__team ${cls(f.homeId)}`}><TeamName run={run} team={home} /></span>
      <b aria-hidden="true" className="league-match__score">{f.score ? `${f.score.home} : ${f.score.away}` : 'vs'}</b>
      <span aria-hidden="true" className={`league-match__team league-match__team--away ${cls(f.awayId)}`}><TeamName run={run} team={away} /></span>
      {f.pens && <small aria-hidden="true" className="league-match__pens muted">(승부차기 {f.pens.home}-{f.pens.away})</small>}
    </li>
  );
}

function BracketView({ run }: { run: LeagueRun }) {
  const labels = run.kind === 'WC' ? ['32강', '16강', '8강', '4강', '결승'] : ['16강', '8강', '4강', '결승'];
  const ko = run.fixtures.filter((f) => f.stage === 'knockout');
  const byLabel = (label: string) => ko.filter((f) => roundLabel(run, f.round) === label);
  const latest = ko.length ? roundLabel(run, ko[ko.length - 1].round) : labels[0];
  const [picked, setPicked] = useState<string | null>(null);
  const label = picked ?? latest;

  if (!ko.length) {
    return (
      <p className="history__empty muted" data-testid="league-bracket">
        {run.kind === 'WC' ? '조별리그가 끝나면 32강 대진이 정해져요.' : '리그 페이즈 8경기가 끝나면 16강 대진이 정해져요.'}
      </p>
    );
  }
  return (
    <div data-testid="league-bracket">
      <div className="seg" role="radiogroup" aria-label="토너먼트 라운드">
        {labels.map((l) => (
          <button key={l} role="radio" aria-checked={label === l} className={label === l ? 'on' : ''} disabled={!byLabel(l).length} onClick={() => setPicked(l)}>
            {l}
          </button>
        ))}
      </div>
      <ul className="market-list league-matches">
        {byLabel(label).map((f) => <MatchLine key={f.id} run={run} f={f} />)}
      </ul>
    </div>
  );
}

function ResultsView({ run }: { run: LeagueRun }) {
  const rounds = [...new Set(run.fixtures.filter((f) => f.score).map((f) => f.round))].sort((a, b) => a - b);
  const [picked, setPicked] = useState<number | null>(null);
  if (!rounds.length) return <p className="history__empty muted">아직 치른 경기가 없어요. 첫 경기를 시작해 보세요!</p>;
  const index = picked === null ? rounds.length - 1 : Math.min(picked, rounds.length - 1);
  const round = rounds[index];
  return (
    <div>
      <div className="league-pager">
        <button className="icon-btn" disabled={index === 0} onClick={() => setPicked(index - 1)} aria-label="이전 라운드">‹</button>
        <b>{roundLabel(run, round)}</b>
        <button className="icon-btn" disabled={index === rounds.length - 1} onClick={() => setPicked(index + 1)} aria-label="다음 라운드">›</button>
      </div>
      <ul className="market-list league-matches">
        {run.fixtures.filter((f) => f.round === round).map((f) => <MatchLine key={f.id} run={run} f={f} />)}
      </ul>
    </div>
  );
}

// ─────────────── L1 새 대회 만들기 ───────────────

function NewLeagueModal({ onClose, onCreated }: { onClose(): void; onCreated(id: string): void }) {
  const teams = useStore((s) => s.teams);
  const runs = useStore((s) => s.leagueRuns);
  const createLeague = useStore((s) => s.createLeague);
  const [kind, setKind] = useState<CompKind | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [query, setQuery] = useState('');
  // 실제 대회: 맡을 팀(구단 이름) + 내 팀으로 대신 참가
  const [pick, setPick] = useState<string | null>(null);
  const [sub, setSub] = useState(false);
  const [subId, setSubId] = useState(teams[0]?.id ?? '');
  // 나만의 리그
  const [name, setName] = useState(kindMeta('CUSTOM').defaultName);
  const [mine, setMine] = useState<string[]>([]);
  const [clubs, setClubs] = useState<string[]>([]);
  const [legs, setLegs] = useState<1 | 2>(1);
  const [failed, setFailed] = useState(false);
  const [nationalTab, setNationalTab] = useState(false);
  const [nationalPicks, setNationalPicks] = useState<string[]>([]);
  const [nations, setNations] = useState<Candidate[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const custom = kind === 'CUSTOM';
  const showNations = kind === 'WC' || (custom && nationalTab);
  useEffect(() => {
    if (!showNations || nations) return;
    let active = true;
    setLoadError(false);
    import('../data/nations/worldcup2026').then(({ NATIONS }) => {
      if (active) setNations(NATIONS.map((nation) => squadCandidate(nation.name, nation.players, nation.flag, nation.group + '조')));
    }).catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [showNations, nations, attempt]);
  const pool = useMemo(
    () => showNations ? nations ?? [] : kind === 'CUSTOM' ? allClubs() : (COMP_CLUBS[kind ?? 'LALIGA'] ?? []).map((c) => candidate(c, playersOf(c))),
    [kind, showNations, nations],
  );
  const shown = pool.filter((c) => c.name.includes(query.trim()));
  const subTeam = sub ? teams.find((t) => t.id === subId) : undefined;
  const myTeams = custom ? mine.map((id) => teams.find((t) => t.id === id)).filter((t): t is Team => !!t) : subTeam ? [subTeam] : [];
  const count = custom ? mine.length + clubs.length + nationalPicks.length : pool.length;
  const full = count >= CUSTOM_MAX_TEAMS;

  const problems = myTeams.map(lineupProblem).filter((p): p is string => !!p);
  if (custom && !name.trim()) problems.push('리그 이름을 입력해 주세요.');
  if (custom && teams.length > 0 && mine.length === 0) problems.push('내 팀을 1개 이상 넣어 주세요.');
  const canNext = custom ? count >= CUSTOM_MIN_TEAMS && mine.length > 0 && problems.length === 0 : !!pick && (!sub || !!subTeam) && problems.length === 0;

  const compName = custom ? name.trim() : kind ? kindMeta(kind).defaultName : '';
  const maxGames = !kind ? 0 : isLeagueKind(kind) ? legs * (count - 1) : kind === 'UCL' ? 12 : 8;
  const drop = leagueToReplace(runs);
  const leagueFull = isLeagueFull(runs);
  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  function chooseKind(k: CompKind) {
    setKind(k);
    setStep(2);
    setQuery('');
    setPick(null);
  }

  function create() {
    if (!kind) return;
    if (drop && !confirm(`끝난 대회 중 가장 오래된 ‘${drop.name}’ 대회를 지우고 새 대회를 시작할까요?`)) return;
    try {
      let list: Team[];
      let myTeamIds: string[];
      if (custom) {
        list = [...myTeams, ...clubs.map((c) => buildRealTeam(c, playersOf(c))), ...(nations ?? []).filter((n) => nationalPicks.includes(n.name)).map((n) => ({ ...buildRealTeam(n.name, n.players), emoji: n.flag }))];
        myTeamIds = myTeams.map((t) => t.id);
      } else {
        list = pool.map((entry) => {
          const team = buildRealTeam(entry.name, entry.players);
          return kind === 'WC' ? { ...team, emoji: entry.flag } : team;
        });
        const i = list.findIndex((t) => t.name === pick);
        if (subTeam) list[i] = subTeam;
        myTeamIds = [list[i].id];
      }
      onCreated(createLeague({ kind, name: compName, teams: list, myTeamIds, legs }));
    } catch {
      setFailed(true);
    }
  }

  const candidateRow = (c: Candidate, on: boolean, onClick: () => void, disabled: boolean, note?: string) => (
    <li key={c.name}>
      <button className={`market-row ${on ? 'on' : ''}`} aria-pressed={on} disabled={disabled || c.players.length < MIN_SQUAD} onClick={onClick}>
        <b>{c.ovr}</b>
        <span className="market-row__info">
          <b><TeamBadge name={c.name} fallback={c.flag} /> {c.name}</b>
          <small>{c.players.length < MIN_SQUAD ? '선수 부족' : note ?? `선수 ${c.players.length}명`}</small>
        </span>
      </button>
    </li>
  );

  const search = (
    <label className="field">
      <span>팀 검색</span>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="예: 아틀레티코" data-testid="league-search" />
    </label>
  );
  const noResult = showNations && !nations ? loadError
    ? <div className="status status--error" role="alert">국가대표 명단을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요. <button onClick={() => setAttempt(attempt + 1)}>다시 시도</button></div>
    : <p className="status status--busy" role="status">⚽ 국가대표 명단을 불러오는 중…</p>
    : shown.length === 0 && <p className="muted center">조건에 맞는 팀이 없어요.</p>;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="새 대회 만들기" onClick={onClose}>
      <div className="modal__panel modal__panel--lg" onClick={(e) => e.stopPropagation()} data-testid="league-modal">
        <header className="modal__head">
          <h3>🏆 새 대회 만들기</h3>
          <button className="icon-btn" onClick={onClose} aria-label="닫기">✕</button>
        </header>

        {step === 1 && (
          <>
            <p className="muted small">1단계 · 대회 종류를 골라요</p>
            <ul className="market-list">
              {KINDS.map((k) => (
                <li key={k.kind}>
                  <button className="market-row" disabled={!isReady(k.kind)} onClick={() => chooseKind(k.kind)} data-testid={`league-kind-${k.kind}`}>
                    <span className="league-kind__icon" aria-hidden="true">{k.icon}</span>
                    <span className="market-row__info">
                      <b>{k.name}</b>
                      <small>{k.desc}</small>
                    </span>
                    {!isReady(k.kind) && <span className="badge">준비 중</span>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {step === 2 && kind && !custom && (
          <>
            <p className="muted small">{sub ? '2단계 · 내 팀이 대신 들어갈 자리를 골라요' : '2단계 · 직접 지휘할 팀을 골라요'}</p>
            <label className="check league-gap">
              <input type="checkbox" checked={sub} disabled={teams.length === 0} onChange={(e) => setSub(e.target.checked)} />
              내 팀으로 대신 참가
            </label>
            {teams.length === 0 && <p className="muted small">팀 관리에서 팀을 먼저 만들어야 쓸 수 있어요.</p>}
            {sub && (
              <label className="field">
                <span>참가할 내 팀</span>
                <select value={subId} onChange={(e) => setSubId(e.target.value)}>
                  {teams.map((t) => <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>)}
                </select>
              </label>
            )}
            {search}
            <ul className="market-list" data-testid="league-real-list">
              {shown.map((c) => candidateRow(c, pick === c.name, () => setPick(c.name), false, c.note))}
            </ul>
            {noResult}
          </>
        )}

        {step === 2 && custom && (
          <>
            <p className="muted small">2단계 · 리그 이름과 참가 팀을 정해요</p>
            <label className="field">
              <span>리그 이름</span>
              <input value={name} maxLength={20} onChange={(e) => setName(e.target.value)} data-testid="league-name" />
            </label>
            <p className="muted small" aria-live="polite">선택 {count}/{CUSTOM_MAX_TEAMS} · 최소 {CUSTOM_MIN_TEAMS}팀</p>
            <div className="league-chips">
              {myTeams.map((t) => (
                <span key={t.id} className="league-chip on">
                  {t.emoji} {t.name}
                  <button onClick={() => setMine(toggle(mine, t.id))} aria-label={`${t.name} 빼기`}>✕</button>
                </span>
              ))}
              {clubs.map((c) => (
                <span key={c} className="league-chip on">
                  <TeamBadge name={c} fallback="⚽" /> {c}
                  <button onClick={() => setClubs(toggle(clubs, c))} aria-label={`${c} 빼기`}>✕</button>
                </span>
              ))}
              {nationalPicks.map((country) => (
                <span key={country} className="league-chip on">{country}
                  <button onClick={() => setNationalPicks(toggle(nationalPicks, country))} aria-label={country + ' 빼기'}>✕</button>
                </span>
              ))}
            </div>
            {full && <p className="muted small">20팀까지 넣을 수 있어요</p>}

            <h4 className="league-sub">내 팀</h4>
            {teams.length === 0 ? (
              <p className="muted small">팀 관리에서 팀을 먼저 만들어 주세요.</p>
            ) : (
              <ul className="market-list" data-testid="league-my-list">
                {teams.map((t) => {
                  const on = mine.includes(t.id);
                  return (
                    <li key={t.id}>
                      <button className={`market-row ${on ? 'on' : ''}`} aria-pressed={on} disabled={full && !on} onClick={() => setMine(toggle(mine, t.id))}>
                        <span className="league-kind__icon" aria-hidden="true">{t.emoji}</span>
                        <span className="market-row__info">
                          <b>{t.name}</b>
                          <small>선수 {t.players.length}명</small>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <h4 className="league-sub">실제 팀 추가</h4>
            <div className="seg" role="radiogroup" aria-label="실제 팀 종류">
              {[false, true].map((national) => <button key={String(national)} role="radio" aria-checked={nationalTab === national} className={nationalTab === national ? 'on' : ''} onClick={() => { setNationalTab(national); setQuery(''); }}>{national ? '국가대표' : '구단'}</button>)}
            </div>
            {search}
            <ul className="market-list" data-testid="league-real-list">
              {shown.map((c) => {
                const selected = nationalTab ? nationalPicks : clubs;
                const change = nationalTab ? setNationalPicks : setClubs;
                return candidateRow(c, selected.includes(c.name), () => change(toggle(selected, c.name)), full && !selected.includes(c.name));
              })}
            </ul>
            {noResult}
          </>
        )}

        {step === 3 && kind && (
          <>
            <p className="muted small">3단계 · 경기 수를 정하고 시작해요</p>
            {isLeagueKind(kind) ? (
              <div className="seg" role="radiogroup" aria-label="경기 수">
                {([1, 2] as const).map((l) => (
                  <button key={l} role="radio" aria-checked={legs === l} className={legs === l ? 'on' : ''} onClick={() => setLegs(l)}>
                    {l === 1 ? `단판 · 팀당 ${count - 1}경기` : `홈·원정 · 팀당 ${2 * (count - 1)}경기`}
                  </button>
                ))}
              </div>
            ) : (
              <p className="muted small">
                {kind === 'UCL'
                  ? '리그 페이즈 8경기(홈 4·원정 4) → 상위 16팀이 16강 단판 토너먼트 → 결승. 비기면 승부차기.'
                  : '조별리그 3경기 → 조 1·2위와 3위 중 상위 8팀이 32강 단판 토너먼트 → 결승. 비기면 승부차기.'}
              </p>
            )}
            <div className="panel league-summary">
              <b>{kindMeta(kind).icon} {compName}</b>
              <span>참가 {count}팀</span>
              <span>
                내 팀 {custom ? myTeams.map((t) => `${t.emoji} ${t.name}`).join(', ') : subTeam ? `${subTeam.emoji} ${subTeam.name} (${pick} 자리)` : <><TeamBadge name={pick ?? undefined} fallback={pool.find((entry) => entry.name === pick)?.flag ?? ''} /> {pick}</>}
              </span>
              <span>내 최대 경기 수 {maxGames}</span>
            </div>
            {drop && <p className="status status--warn">저장된 대회가 {MAX_LEAGUES}개라서, 시작하면 끝난 대회 ‘{drop.name}’ 대회가 지워져요.</p>}
            {leagueFull && <p className="status status--warn" id="league-full-modal">진행 중인 대회가 {MAX_LEAGUES}개예요. 진행 중인 대회를 지워야 새로 만들 수 있어요.</p>}
            {failed && <p className="status status--error" role="alert">대회를 만들지 못했어요. 다시 시도해 주세요.</p>}
          </>
        )}

        {step === 2 && problems.length > 0 && (
          <ul className="problems">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
        )}

        {step > 1 && (
          <footer className="modal__foot">
            {step === 2 ? (
              <button className="btn btn--ghost" onClick={() => setStep(1)}>← 종류 다시 고르기</button>
            ) : (
              <button className="btn btn--ghost" onClick={() => setStep(2)}>돌아가기</button>
            )}
            <span className="spacer" />
            {step === 2 ? (
              <button className="btn btn--primary" disabled={!canNext} onClick={() => setStep(3)} data-testid="league-next-step">다음</button>
            ) : (
              <button className="btn btn--primary" disabled={leagueFull} aria-describedby={leagueFull ? 'league-full-modal' : undefined} onClick={create} data-testid="league-create">🏆 대회 시작</button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}
