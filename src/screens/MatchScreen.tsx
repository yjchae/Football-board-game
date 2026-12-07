import { useEffect, useMemo, useState } from 'react';
import { createEngine, engineLabel } from '../ai/engine';
import { unlockNarration } from '../audio/narrator';
import { preloadSfx, releaseSfx, unlockSfx } from '../audio/sfx';
import { MatchHistory } from '../components/MatchHistory';
import {
  EventFeed,
  HalfSummaryCard,
  HighlightReel,
  Scoreboard,
  Spotlight,
  TacticsPanel,
} from '../components/MatchParts';
import { PitchView } from '../components/PitchView';
import { confirmMissingTactics, TacticReveal, TacticsBoard } from '../components/TacticNotes';
import { onPitchIds } from '../domain/formations';
import { isLastSegmentOfHalf, scoreOf, SEGMENTS } from '../domain/match';
import { buildMatchRecord } from '../domain/matchRecord';
import type { Team } from '../domain/types';
import { useMatch, type MatchState } from '../hooks/useMatch';
import { narrationBusy, useMatchAudio } from '../hooks/useMatchAudio';
import { clearMatch, loadMatch, restoreState, saveMatch, shouldSave, toSaved, type SaveContext, type SavedMatch } from '../store/matchSave';
import { useStore } from '../store/useStore';

// ─────────────────────────────────────────────
// 경기 화면: 팀 선택 → 전반 → 하프타임(정리/교체) → 후반 → 종료
// ─────────────────────────────────────────────

/** 저장본의 진행 위치 문구 (경기 전 / 전반 30분 / 작전 타임 · 30분 / 하프타임) */
export function savedProgress({ state }: SavedMatch): string {
  if (state.phase === 'ready') return '경기 전';
  if (state.phase === 'halftime') return '하프타임';
  if (state.phase === 'timeout') return `작전 타임 · ${state.clock}분`;
  return `${SEGMENTS[state.segIndex].half === 1 ? '전반' : '후반'} ${state.clock}분`;
}

/** 저장된 경기가 있으면 덮어쓸지 묻는다 (저장본을 다시 읽어서 판단) */
export async function confirmOverwrite(): Promise<boolean> {
  const saved = await loadMatch();
  return !saved || confirm(`저장된 경기(${saved.state.home.team.name} vs ${saved.state.away.team.name})가 지워져요. 새 경기를 시작할까요?`);
}

/** 저장본 → LiveMatch에 넘길 값 (matchId를 이어 써서 결과가 한 번만 기록된다) */
export const resumeProps = (saved: SavedMatch) => ({
  home: saved.state.home.team,
  away: saved.state.away.team,
  key: saved.key,
  initial: restoreState(saved),
});

type Playing = { home: Team; away: Team; key: number; initial?: MatchState };

/** active: 경기 탭이 보이는 중인가 (다른 탭에서는 숨긴 채 경기가 계속 진행된다) */
export function MatchScreen({ goTeams, active }: { goTeams(): void; active: boolean }) {
  const teams = useStore((s) => s.teams);
  const [match, setMatch] = useState<Playing | null>(null);
  const [saved, setSaved] = useState<SavedMatch | null>(null);

  // 준비 화면에 올 때마다(다른 탭에서 돌아올 때 포함) 저장본을 다시 읽는다. 대회가 지워진 리그 저장본은 버린다
  useEffect(() => {
    if (match || !active) return;
    let alive = true;
    void loadMatch().then((s) => {
      const ctx = s?.context;
      if (ctx?.kind === 'league' && !useStore.getState().leagueRuns.some((r) => r.id === ctx.runId)) {
        void clearMatch();
        s = null;
      }
      if (alive) setSaved(s);
    });
    return () => {
      alive = false;
    };
  }, [match, active]);

  if (match) {
    return (
      <LiveMatch
        key={match.key}
        matchKey={match.key}
        home={match.home}
        away={match.away}
        initial={match.initial}
        saveContext={{ kind: 'match' }}
        active={active}
        onExit={() => setMatch(null)}
      />
    );
  }
  // 준비 화면은 유지할 게 없다 → 예전처럼 탭에 올 때마다 새로 그린다 (팀 선택 기본값을 최신 팀 목록으로)
  if (!active) return null;
  return (
    <MatchSetup
      teams={teams}
      goTeams={goTeams}
      saved={saved}
      onResume={() => saved && setMatch(resumeProps(saved))}
      onDiscard={() => void clearMatch().then(() => setSaved(null))}
      onStart={async (home, away) => {
        if (await confirmOverwrite()) setMatch({ home, away, key: Date.now() });
      }}
    />
  );
}

// ─────────────── 경기 준비 ───────────────

function MatchSetup({ teams, goTeams, saved, onResume, onDiscard, onStart }: {
  teams: Team[];
  goTeams(): void;
  saved: SavedMatch | null;
  onResume(): void;
  onDiscard(): void;
  onStart(home: Team, away: Team): void;
}) {
  const settings = useStore((s) => s.settings);
  const [homeId, setHomeId] = useState(teams[0]?.id ?? '');
  const [awayId, setAwayId] = useState(teams[1]?.id ?? '');
  const home = teams.find((t) => t.id === homeId);
  const away = teams.find((t) => t.id === awayId);

  const problems: string[] = [];
  if (teams.length < 2) problems.push('경기를 하려면 팀이 2개 이상 필요해요.');
  if (home && away && home.id === away.id) problems.push('서로 다른 팀을 골라 주세요.');
  for (const t of [home, away]) {
    if (t && onPitchIds(t.lineup).length < 7) problems.push(`${t.name}: 선발 선수가 최소 7명 필요해요. (포지션 배치에서 설정)`);
  }

  return (
    <div className="setup">
      <h2 className="hero-title">
        킥오프 <span>준비</span>
      </h2>
      {saved && <ResumeCard saved={saved} onResume={onResume} onDiscard={onDiscard} />}
      <div className="versus">
        <TeamPicker label="HOME" teams={teams} value={homeId} onChange={setHomeId} />
        <div className="versus__vs">VS</div>
        <TeamPicker label="AWAY" teams={teams} value={awayId} onChange={setAwayId} />
      </div>

      <div className="engine-chip">🤖 경기 진행: <b>{engineLabel(settings)}</b></div>

      {problems.length > 0 && (
        <ul className="problems">
          {problems.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}

      <div className="setup__actions">
        {teams.length < 2 && <button className="btn btn--ghost" onClick={goTeams}>팀 만들러 가기</button>}
        <button
          className="btn btn--primary btn--xl"
          disabled={problems.length > 0 || !home || !away}
          onClick={() => home && away && onStart(home, away)}
        >
          ⚽ 경기 시작
        </button>
      </div>
      <p className="muted small center">전반 45분 → 하프타임(교체·포지션 정비) → 후반 45분. 경기 중에도 ‘작전 타임’으로 교체할 수 있어요.</p>

      <MatchHistory />
    </div>
  );
}

function ResumeCard({ saved, onResume, onDiscard }: { saved: SavedMatch; onResume(): void; onDiscard(): void }) {
  const ctx = saved.context;
  const runName = useStore((s) => (ctx.kind === 'league' ? s.leagueRuns.find((r) => r.id === ctx.runId)?.name : undefined));
  const { home, away } = saved.state;
  const score = scoreOf(saved.state.events);
  const discard = () => {
    if (confirm(`진행 중인 경기(${home.team.name} ${score.home}:${score.away} ${away.team.name})를 버릴까요? 버린 경기는 기록에 남지 않고 되돌릴 수 없어요.`)) onDiscard();
  };

  return (
    <div className="panel" data-testid="match-resume-card" role="region" aria-label="진행 중인 경기">
      {ctx.kind === 'league' ? (
        <>
          <p className="muted small">💾 진행 중인 대회 경기: {home.team.name} {score.home} : {score.away} {away.team.name}</p>
          <p className="muted small center">🏆 리그 탭의 ‘{runName}’에서 이어 할 수 있어요.</p>
        </>
      ) : (
        <>
          <p className="muted small">💾 진행 중인 경기</p>
          <p className="league-vs">
            {home.team.emoji} {home.team.name} <b>{score.home} : {score.away}</b> {away.team.emoji} {away.team.name}
          </p>
          <p className="muted small center">{savedProgress(saved)}</p>
          <button className="btn btn--primary btn--block" onClick={onResume} data-testid="match-resume">▶ 이어하기</button>
        </>
      )}
      <button className="btn btn--ghost btn--block league-gap" onClick={discard} data-testid="match-discard">🗑️ 버리기</button>
    </div>
  );
}

function TeamPicker({ label, teams, value, onChange }: { label: string; teams: Team[]; value: string; onChange(id: string): void }) {
  const team = teams.find((t) => t.id === value);
  return (
    <label className="tpicker" style={{ '--team': team?.color ?? '#555' } as React.CSSProperties}>
      <span className="tpicker__label">{label}</span>
      <span className="tpicker__emoji">{team?.emoji ?? '❔'}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={`${label} 팀`}>
        <option value="">팀 선택</option>
        {teams.map((t) => (
          <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>
        ))}
      </select>
    </label>
  );
}

// ─────────────── 경기 진행 ───────────────

interface LiveMatchProps {
  /** 경기 id(`m-${matchKey}`)이자 저장본 key */
  matchKey: number;
  home: Team;
  away: Team;
  /** 저장된 경기를 이어 할 때의 첫 상태 */
  initial?: MatchState;
  saveContext: SaveContext;
  onExit(): void;
  /** 대회 경기: 종료 점수를 한 번 받는다 (나가기면 호출 안 됨) */
  onFinished?(score: { home: number; away: number }): void;
  /** 화면에 보이는 중인가 (숨김 중에는 진행만 하고 소리·가로 레이아웃은 끈다). 기본 true */
  active?: boolean;
}

export function LiveMatch({ matchKey, home, away, initial, saveContext, onExit, onFinished, active = true }: LiveMatchProps) {
  const settings = useStore((s) => s.settings);
  const updateSettings = useStore((s) => s.updateSettings);
  const addMatchRecord = useStore((s) => s.addMatchRecord);
  const [fallbackMsg, setFallbackMsg] = useState<string | null>(null);
  const engine = useMemo(
    () => createEngine(settings, (reason) => setFallbackMsg(`AI 연결 문제로 오프라인 엔진이 대신 진행했어요. ${reason}`)),
    // 경기 도중 설정이 바뀌어도 엔진은 유지
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const { state, kickoff, requestTimeout, resume, updateSide, setTactic } = useMatch(
    { home, away },
    engine,
    settings.playbackMs,
    narrationBusy(settings.voice && active),
    initial,
  );
  const sides = { home: state.home, away: state.away };

  // 소리: 휘슬·킥·드리블·함성 효과음 + 음성 해설 (효과음 파일은 화면에 들어오자마자 미리 불러 둔다)
  useEffect(() => {
    if (settings.sfx) void preloadSfx();
  }, [settings.sfx]);
  useEffect(() => releaseSfx, []);
  // 경기 중에만 가로 화면용 압축 레이아웃(body.is-playing)을 켠다
  useEffect(() => {
    document.body.classList.toggle('is-playing', active && state.phase === 'playing');
    return () => document.body.classList.remove('is-playing');
  }, [state.phase, active]);
  useMatchAudio({
    events: state.events,
    homeName: home.name,
    awayName: away.name,
    sfx: settings.sfx && active,
    voice: settings.voice && active,
    voiceLang: settings.voiceLang,
    voiceKey: settings.aiVoice ? settings.geminiKey : null,
  });
  const soundOn = settings.sfx || settings.voice;
  const toggleSound = () => updateSettings(soundOn ? { sfx: false, voice: false } : { sfx: true, voice: true });

  // 중간 저장: 구간 경계·경기 전·작전 타임·하프타임 상태가 바뀔 때마다
  useEffect(() => {
    if (shouldSave(state)) void saveMatch(toSaved(state, matchKey, saveContext));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const score = scoreOf(state.events);
  // 경기가 끝나면 기록 저장 (같은 경기는 id가 같아서 한 번만 남는다) → 그다음 중간 저장본 삭제
  useEffect(() => {
    if (state.phase !== 'fulltime') return;
    addMatchRecord(buildMatchRecord(`m-${matchKey}`, sides, state.events));
    onFinished?.(score);
    void clearMatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);
  // 대회 경기 중 새로고침·창 닫기 → 브라우저 기본 경고 (진행 중 구간은 사라지고 마지막 저장 지점부터 이어하기)
  const leaving = !!onFinished && (state.phase === 'playing' || state.phase === 'timeout' || state.phase === 'halftime');
  useEffect(() => {
    if (!leaving) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [leaving]);
  const half = SEGMENTS[state.segIndex]?.half ?? 1;

  const phaseLabel = {
    ready: '경기 전',
    playing: half === 1 ? '전반전' : '후반전',
    timeout: '작전 타임',
    halftime: '하프타임',
    fulltime: '경기 종료',
  }[state.phase];

  // 전술을 안 쓴 팀이 있으면 확인 후 진행 (경기 전 = 전반 전술, 하프타임 = 후반 전술)
  const startHalf = (tacticHalf: 1 | 2) => {
    if (!confirmMissingTactics(sides, state.tactics, tacticHalf)) return;
    // 버튼을 누른 이 순간에 오디오를 깨워야 브라우저가 소리를 막지 않는다
    unlockSfx();
    if (settings.voice) unlockNarration();
    kickoff();
  };

  // 이어 한 경기는 킥오프 버튼을 거치지 않으므로 재개 버튼에서 오디오를 깨운다
  const resumePlay = () => {
    unlockSfx();
    if (settings.voice) unlockNarration();
    resume();
  };

  const firstHalfEvents = state.events.filter((e) => e.minute <= 45);
  const secondHalfEvents = state.events.filter((e) => e.minute > 45);

  return (
    <div className="live">
      <Scoreboard home={state.home} away={state.away} score={score} clock={state.clock} label={phaseLabel} />

      {state.spotlight && <Spotlight event={state.spotlight} sides={sides} />}

      {/* 진행 중 상태 표시 */}
      <div className="live__status">
        {state.phase === 'playing' && state.fetching && (
          <span className="thinking"><i className="ball-spin">⚽</i> {engine.label}가 다음 장면을 만들고 있어요…</span>
        )}
        {state.phase === 'playing' && !state.fetching && (
          <span className="live-dot">LIVE · {engine.label}</span>
        )}
        <button
          className={`sound-toggle ${soundOn ? 'on' : ''}`}
          onClick={toggleSound}
          aria-pressed={soundOn}
          data-testid="sound-toggle"
        >
          {soundOn ? '🔊 소리 켬' : '🔇 소리 끔'}
        </button>
        {state.notice && <span className="status status--warn" role="status">{state.notice}</span>}
        {fallbackMsg && (
          <span className="status status--warn" onClick={() => setFallbackMsg(null)}>{fallbackMsg}</span>
        )}
      </div>

      {/* 단계별 메인 영역 */}
      {state.phase === 'ready' && (
        <div className="stage">
          <TacticsBoard sides={sides} tactics={state.tactics} half={1} onSave={setTactic} />
          <TacticsPanel sides={sides} beforeKickoff onUpdate={(s, next) => updateSide(s, next)} />
          <button className="btn btn--primary btn--xl btn--float" onClick={() => startHalf(1)} data-testid="kickoff">
            🎉 킥오프!
          </button>
        </div>
      )}

      {state.phase === 'playing' && (
        <div className="stage stage--play">
          <button className="btn btn--ghost btn--block" disabled={state.timeoutRequested} onClick={requestTimeout}>
            {!state.timeoutRequested
              ? '⏱️ 작전 타임 요청 (선수 교체)'
              : isLastSegmentOfHalf(state.segIndex)
                ? '⏱️ 곧 하프 종료! 그때 교체할 수 있어요'
                : '⏱️ 이번 구간이 끝나면 작전 타임!'}
          </button>
          <div className="playarea">
            <PitchView events={state.events} sides={sides} />
            <EventFeed events={state.events} sides={sides} />
          </div>
        </div>
      )}

      {state.phase === 'timeout' && (
        <div className="stage">
          <h3 className="stage__title">⏱️ 작전 타임 — {state.clock}분</h3>
          <TacticsPanel sides={sides} onUpdate={updateSide} />
          <button className="btn btn--primary btn--xl btn--float" onClick={resumePlay}>▶ 경기 재개</button>
        </div>
      )}

      {state.phase === 'halftime' && state.summaries[0] && (
        <div className="stage">
          <HalfSummaryCard summary={state.summaries[0]} sides={sides} />
          <HighlightReel events={firstHalfEvents} sides={sides} title="전반 하이라이트" />
          <TacticsBoard
            sides={sides}
            tactics={state.tactics}
            half={2}
            onSave={setTactic}
            firstHalfStats={state.summaries[0].stats}
          />
          <h3 className="stage__title">🔁 하프타임 — 선수 교체 · 포지션 정비</h3>
          <TacticsPanel sides={sides} onUpdate={updateSide} />
          <button className="btn btn--primary btn--xl btn--float" onClick={() => startHalf(2)} data-testid="start-second-half">
            ▶ 후반 시작
          </button>
        </div>
      )}

      {state.phase === 'fulltime' && (
        <div className="stage">
          <FinalBanner home={state.home.team} away={state.away.team} score={score} />
          <TacticReveal sides={sides} tactics={state.tactics} />
          {state.summaries[1] && <HalfSummaryCard summary={state.summaries[1]} sides={sides} />}
          <HighlightReel events={secondHalfEvents} sides={sides} title="후반 하이라이트" />
          {state.summaries[0] && <HalfSummaryCard summary={state.summaries[0]} sides={sides} />}
          <HighlightReel events={firstHalfEvents} sides={sides} title="전반 하이라이트" />
          <details className="full-log">
            <summary>📜 전체 중계 기록 보기</summary>
            <EventFeed events={state.events} sides={sides} />
          </details>
          <button className="btn btn--primary btn--xl" onClick={onExit}>{onFinished ? '🏆 대회로 돌아가기' : '🔄 새 경기'}</button>
        </div>
      )}

      {state.phase !== 'fulltime' && (
        <button className="btn btn--text" onClick={() => confirm(onFinished ? '경기를 나갈까요? 진행 상황은 저장돼서 대회 화면의 ‘이어하기’로 계속할 수 있어요.' : '경기를 나갈까요? 진행 상황은 저장돼서 경기 탭에서 이어 할 수 있어요.') && onExit()}>경기 나가기</button>
      )}
    </div>
  );
}

function FinalBanner({ home, away, score }: { home: Team; away: Team; score: { home: number; away: number } }) {
  const winner = score.home === score.away ? null : score.home > score.away ? home : away;
  return (
    <div className="final" style={{ '--team': winner?.color ?? '#ffffff' } as React.CSSProperties} data-testid="final">
      <span className="final__tag">FULL TIME</span>
      <h2>{winner ? `${winner.emoji} ${winner.name} 승리!` : '🤝 무승부!'}</h2>
      <p>
        {home.name} <b>{score.home}</b> : <b>{score.away}</b> {away.name}
      </p>
    </div>
  );
}
