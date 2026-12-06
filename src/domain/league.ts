import { REAL_PLAYERS, type RealPlayer } from '../data/realPlayers';
import { uid } from '../utils/id';
import { autoLineup } from './formations';
import { buildSideContext, createMatchSide, teamPower } from './match';
import { toGamePlayers, type SquadPlayer } from './randomSquad';
import type { Team } from './types';

// ─────────────────────────────────────────────
// 리그·대회 엔진 (순수 함수 — 저장은 store/useStore.ts)
//  EPL·LALIGA·CUSTOM: 리그전(단판/홈·원정)
//  UCL: 36팀 스위스식 리그 페이즈 8경기 → 상위 16팀 16강 단판 → 결승
//  WC:  4팀씩 조별 리그 3경기 → 조 1·2위 + 3위 상위 팀 → 32강 단판 → 결승
// 다음 단계 대진은 앞 단계 경기가 모두 끝나는 순간 만들어진다(advance).
// ─────────────────────────────────────────────

type Rng = () => number;

export type CompKind = 'EPL' | 'LALIGA' | 'UCL' | 'WC' | 'CUSTOM';
export type FixtureStage = 'league' | 'group' | 'knockout';

export interface Score {
  home: number;
  away: number;
}

export interface Fixture {
  id: string;
  /** 대회 전체에서 0부터 세는 라운드 번호 (같은 번호끼리 같은 날 경기) */
  round: number;
  stage: FixtureStage;
  /** 월드컵 조 ('A'~'L') */
  group?: string;
  homeId: string;
  awayId: string;
  /** 경기 결과 (없으면 아직 안 함) */
  score?: Score;
  /** 토너먼트 무승부일 때 승부차기 점수 */
  pens?: Score;
}

export interface LeagueRun {
  v: 1;
  id: string;
  kind: CompKind;
  name: string;
  /** 만든 시각 (ISO 문자열) */
  createdAt: string;
  /** 참가한 내 팀 id (store.teams의 id. 나만의 리그는 여러 개) */
  myTeamIds: string[];
  /** 경기를 중계로 볼 팀 id (참가 팀 중 아무 팀. 없으면 myTeamIds). 나머지 경기는 빠른 결과로 */
  watchTeamIds?: string[];
  /** 참가 팀 전체 복사본 (내 팀은 경기 기록 때마다 최신으로 갱신) */
  teams: Team[];
  fixtures: Fixture[];
  /** 리그전 맞대결 수 (1 단판, 2 홈·원정). 챔스·월드컵은 1 */
  legs: 1 | 2;
}

export interface StandingRow {
  teamId: string;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
}

export const CUSTOM_MIN_TEAMS = 4;
export const CUSTOM_MAX_TEAMS = 20;

// ─────────────── 실제 팀 만들기 ───────────────

const CLUB_EMOJIS = ['⚽', '🛡️', '🏟️', '⭐', '🦁', '🦅', '🐂', '🌊'];
const CLUB_COLORS = ['#c6ff3d', '#ff5d73', '#4dd7ff', '#ffb547', '#b38cff', '#ffffff', '#3ddc97', '#ff8a3d'];

/** 이름으로 정해지는 해시 (같은 구단은 늘 같은 이모지·색) */
function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

/** 실존 선수 명단 → 게임 팀 (4-3-3 자동 배치) */
export function buildRealTeam(name: string, players: SquadPlayer[]): Team {
  const list = toGamePlayers(players).map((p) => ({ ...p, id: uid('p-') }));
  const h = hash(name);
  return {
    id: uid('real-'),
    name,
    emoji: CLUB_EMOJIS[h % CLUB_EMOJIS.length],
    color: CLUB_COLORS[(h >>> 3) % CLUB_COLORS.length],
    players: list,
    lineup: autoLineup(list, '4-3-3'),
  };
}

/** 구단 이름 목록 → 팀 목록 (선수 데이터의 소속팀 표기 그대로) */
export function clubTeams(clubs: readonly string[], pool: RealPlayer[] = REAL_PLAYERS): Team[] {
  return clubs.map((club) => buildRealTeam(club, pool.filter((p) => p.club === club)));
}

// ─────────────── 대진 만들기 ───────────────

const fixture = (round: number, stage: FixtureStage, homeId: string, awayId: string, group?: string): Fixture => ({
  id: `f${round}-${homeId}-${awayId}`,
  round,
  stage,
  homeId,
  awayId,
  ...(group && { group }),
});

/** 리그전 (서클 방식). 홀수면 라운드마다 한 팀씩 쉰다. legs 2면 홈·원정을 바꿔 한 번 더 */
export function roundRobin(teamIds: string[], legs: 1 | 2 = 1, startRound = 0, stage: FixtureStage = 'league', group?: string): Fixture[] {
  const ids: (string | null)[] = [...teamIds];
  if (ids.length % 2) ids.push(null);
  const n = ids.length;
  const first: Fixture[] = [];
  for (let r = 0; r < n - 1; r++) {
    for (let i = 0; i < n / 2; i++) {
      const a = ids[i];
      const b = ids[n - 1 - i];
      if (!a || !b) continue;
      const swap = (r + i) % 2 === 1;
      first.push(fixture(startRound + r, stage, swap ? b : a, swap ? a : b, group));
    }
    ids.splice(1, 0, ids.pop()!); // 첫 팀은 고정, 나머지를 한 칸씩 돈다
  }
  if (legs === 1) return first;
  return [...first, ...first.map((f) => fixture(f.round + n - 1, stage, f.awayId, f.homeId, group))];
}

/** 피셔-예이츠 섞기 */
function shuffle<T>(list: T[], rng: Rng): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** 스위스식 거리: 원형으로 앉힌 뒤 ±1·±2·±3·±5 자리 팀과 만난다 */
const SWISS_STEPS = [1, 2, 3, 5];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/**
 * 챔스 리그 페이즈: 팀마다 8경기(홈 4·원정 4), 같은 상대 두 번 없음, 라운드마다 모든 팀이 1경기.
 * 섞은 순서로 원형에 앉혀 i가 i+d(d=1,2,3,5)를 홈으로 맞는다 → 홈 4·원정 4.
 * d마다 생기는 짝수 길이 고리를 번갈아 두 라운드로 나눈다.
 * ponytail: 실제 포트 추첨 대신 무작위 원형 배치. 36팀처럼 고리 길이가 모두 짝수인 인원만 지원.
 */
export function swissLeaguePhase(teamIds: string[], rng: Rng = Math.random): Fixture[] {
  const n = teamIds.length;
  if (n <= 10 || SWISS_STEPS.some((d) => (n / gcd(n, d)) % 2)) throw new Error(`스위스식 리그 페이즈를 만들 수 없는 팀 수: ${n}`);
  const seat = shuffle(teamIds, rng);
  const out: Fixture[] = [];
  SWISS_STEPS.forEach((d, k) => {
    const cycles = gcd(n, d);
    const len = n / cycles;
    for (let c = 0; c < cycles; c++) {
      for (let j = 0; j < len; j++) {
        const from = (c + j * d) % n;
        out.push(fixture(k * 2 + (j % 2), 'league', seat[from], seat[(from + d) % n]));
      }
    }
  });
  return out.sort((a, b) => a.round - b.round);
}

/** 팀 목록을 size팀씩 조로 나눈다 (순서 그대로, 조 이름 A, B, C …) */
export function groupsOf(teamIds: string[], size = 4): { group: string; teamIds: string[] }[] {
  const out: { group: string; teamIds: string[] }[] = [];
  for (let i = 0; i < teamIds.length; i += size) out.push({ group: String.fromCharCode(65 + i / size), teamIds: teamIds.slice(i, i + size) });
  return out;
}

/** 조별 리그: 조마다 단판 리그전, 같은 차전은 같은 라운드 */
function groupStage(teamIds: string[]): Fixture[] {
  return groupsOf(teamIds)
    .flatMap((g) => roundRobin(g.teamIds, 1, 0, 'group', g.group))
    .sort((a, b) => a.round - b.round);
}

/** 대진표 시드 순서: 1번과 2번 시드가 결승에서야 만나도록 (n은 2의 거듭제곱) */
function bracketOrder(n: number): number[] {
  let order = [1];
  while (order.length < n) {
    const size = order.length * 2;
    order = order.flatMap((s) => [s, size + 1 - s]);
  }
  return order;
}

/** 토너먼트 첫 라운드: 시드 순 목록(강팀 먼저)을 1 대 마지막 시드로 묶는다 */
export function knockout(seedIds: string[], round: number): Fixture[] {
  const order = bracketOrder(seedIds.length);
  const out: Fixture[] = [];
  for (let i = 0; i < order.length; i += 2) out.push(fixture(round, 'knockout', seedIds[order[i] - 1], seedIds[order[i + 1] - 1]));
  return out;
}

// ─────────────── 순위 ───────────────

/** 승점 → 골득실 → 다득점 → 이름 */
function compareRows(a: StandingRow, b: StandingRow): number {
  return b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || a.name.localeCompare(b.name, 'ko');
}

/** 순위표 (토너먼트 경기는 빼고, 결과가 있는 경기만) */
export function standings(teams: Pick<Team, 'id' | 'name'>[], fixtures: Fixture[]): StandingRow[] {
  const rows = new Map(teams.map((t) => [t.id, { teamId: t.id, name: t.name, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0 }]));
  for (const f of fixtures) {
    if (!f.score || f.stage === 'knockout') continue;
    const sides: [string, number, number][] = [
      [f.homeId, f.score.home, f.score.away],
      [f.awayId, f.score.away, f.score.home],
    ];
    for (const [id, gf, ga] of sides) {
      const r = rows.get(id);
      if (!r) continue;
      r.played += 1;
      r.gf += gf;
      r.ga += ga;
      r.gd = r.gf - r.ga;
      if (gf > ga) r.won += 1;
      else if (gf === ga) r.drawn += 1;
      else r.lost += 1;
      r.pts = r.won * 3 + r.drawn;
    }
  }
  return [...rows.values()].sort(compareRows);
}

/** 월드컵 조별 순위표 (조 이름 순) */
export function groupTables(run: LeagueRun): { group: string; rows: StandingRow[] }[] {
  const byGroup = new Map<string, Set<string>>();
  for (const f of run.fixtures) {
    if (!f.group) continue;
    const set = byGroup.get(f.group) ?? new Set<string>();
    set.add(f.homeId).add(f.awayId);
    byGroup.set(f.group, set);
  }
  return [...byGroup.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([group, ids]) => ({
      group,
      rows: standings(run.teams.filter((t) => ids.has(t.id)), run.fixtures.filter((f) => f.group === group)),
    }));
}

/**
 * 조별 리그 통과 팀을 시드 순으로: 조 1위들 → 2위들 → 3위 중 상위 팀 (같은 순위끼리는 승점·골득실·다득점 순).
 * 3위는 토너먼트 인원이 2의 거듭제곱이 되도록 채운다 (12개 조 → 24 + 8 = 32팀).
 * ponytail: FIFA 공식 대진표 대신 성적 순 시드. 같은 조 팀이 32강에서 다시 만날 수 있다.
 */
function groupQualifiers(run: LeagueRun): string[] {
  const tables = groupTables(run).map((t) => t.rows);
  let size = 1;
  while (size < tables.length * 2) size *= 2;
  return [...placeRows(tables, 0), ...placeRows(tables, 1), ...placeRows(tables, 2)].slice(0, size).map((r) => r.teamId);
}

/** 조마다 i번째 순위 팀을 모아 진출 판정 순서(compareRows)로 */
const placeRows = (tables: StandingRow[][], i: number) => tables.map((rows) => rows[i]).filter(Boolean).sort(compareRows);

/** 월드컵 조 3위 팀 순위 (32강 진출 판정과 같은 정렬 — 화면 표에 그대로 쓴다) */
export function thirdPlaceTable(run: LeagueRun): StandingRow[] {
  return placeRows(groupTables(run).map((t) => t.rows), 2);
}

// ─────────────── 경기 결과 ───────────────

/** 포아송 난수 (평균 lambda) */
function poisson(lambda: number, rng: Rng): number {
  const limit = Math.exp(-lambda);
  let k = 0;
  let p = rng();
  while (p > limit) {
    k += 1;
    p *= rng();
  }
  return k;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** 공격력(공격·중원) vs 수비력(수비·골키퍼) → 기대 득점 */
function expectedGoals(attacker: Team, defender: Team, homeBonus: number): number {
  const a = teamPower(buildSideContext('home', createMatchSide(attacker)));
  const d = teamPower(buildSideContext('away', createMatchSide(defender)));
  const attack = a.attack * 0.6 + a.midfield * 0.4;
  const defense = d.defense * 0.6 + d.keeper * 0.4;
  return clamp(1.15 * Math.exp((attack - defense) / 20) * homeBonus, 0.2, 4.5);
}

/** 경기 화면 없이 빠른 결과 (팀 전력 기반 포아송, 홈 1.1배) */
export function quickResult(home: Team, away: Team, rng: Rng = Math.random): Score {
  return { home: poisson(expectedGoals(home, away, 1.1), rng), away: poisson(expectedGoals(away, home, 1), rng) };
}

/**
 * 승부차기: 5명씩 차고(성공 75%), 같으면 한 명씩 서든데스.
 * ponytail: 승부가 이미 갈려도 5번째 키커까지 모두 찬다.
 */
export function shootout(rng: Rng = Math.random): Score {
  const s = { home: 0, away: 0 };
  for (let i = 0; i < 5; i++) {
    if (rng() < 0.75) s.home += 1;
    if (rng() < 0.75) s.away += 1;
  }
  while (s.home === s.away) {
    if (rng() < 0.75) s.home += 1;
    if (rng() < 0.75) s.away += 1;
  }
  return s;
}

/** 경기 승자 id (무승부 리그 경기·아직 안 한 경기는 undefined) */
export function fixtureWinner(f: Fixture): string | undefined {
  if (!f.score) return undefined;
  const s = f.score.home === f.score.away ? f.pens : f.score;
  if (!s || s.home === s.away) return undefined;
  return s.home > s.away ? f.homeId : f.awayId;
}

// ─────────────── 대회 만들기·진행 ───────────────

export interface NewRunInput {
  kind: CompKind;
  name: string;
  /** 참가 팀 (월드컵은 4팀씩 조 순서대로, 챔스는 36팀) */
  teams: Team[];
  myTeamIds: string[];
  /** 중계로 볼 팀 (없으면 내 팀) */
  watchTeamIds?: string[];
  legs: 1 | 2;
}

export function createRun({ kind, name, teams, myTeamIds, watchTeamIds, legs }: NewRunInput, rng: Rng = Math.random): LeagueRun {
  const ids = teams.map((t) => t.id);
  if (new Set(ids).size !== ids.length) throw new Error('같은 팀이 두 번 들어 있어요');
  if (kind === 'CUSTOM' && (ids.length < CUSTOM_MIN_TEAMS || ids.length > CUSTOM_MAX_TEAMS))
    throw new Error(`나만의 리그는 ${CUSTOM_MIN_TEAMS}~${CUSTOM_MAX_TEAMS}팀이에요`);
  if (ids.length < 2) throw new Error('팀이 2개 이상 필요해요');
  const cup = kind === 'UCL' || kind === 'WC';
  const fixtures = kind === 'UCL' ? swissLeaguePhase(ids, rng) : kind === 'WC' ? groupStage(ids) : roundRobin(shuffle(ids, rng), legs);
  return {
    v: 1,
    id: uid('league-'),
    kind,
    name,
    createdAt: new Date().toISOString(),
    myTeamIds: myTeamIds.filter((id) => ids.includes(id)),
    ...(watchTeamIds && { watchTeamIds: watchTeamIds.filter((id) => ids.includes(id)) }),
    teams: structuredClone(teams),
    fixtures,
    legs: cup ? 1 : legs,
  };
}

/** 지금 진행할 라운드 (모두 끝났으면 undefined) */
export function currentRound(run: LeagueRun): number | undefined {
  const open = run.fixtures.filter((f) => !f.score).map((f) => f.round);
  return open.length ? Math.min(...open) : undefined;
}

/** 우승 팀 id (대회가 끝나지 않았으면 undefined) */
export function champion(run: LeagueRun): string | undefined {
  if (currentRound(run) !== undefined || !run.fixtures.length) return undefined;
  const last = run.fixtures[run.fixtures.length - 1];
  if (last.stage === 'knockout') return fixtureWinner(last);
  return standings(run.teams, run.fixtures)[0]?.teamId;
}

export const isFinished = (run: LeagueRun) => champion(run) !== undefined;

/** 지금 단계 이름 ("리그 3라운드", "리그 페이즈 2차전", "조별 리그 1차전", "16강", "결승", "종료") */
export function stageName(run: LeagueRun): string {
  const round = currentRound(run);
  if (round === undefined) return '종료';
  const list = run.fixtures.filter((f) => f.round === round);
  const stage = list[0].stage;
  if (stage === 'knockout') return list.length === 1 ? '결승' : `${list.length * 2}강`;
  if (stage === 'group') return `조별 리그 ${round + 1}차전`;
  return run.kind === 'UCL' ? `리그 페이즈 ${round + 1}차전` : `리그 ${round + 1}라운드`;
}

/** 중계로 볼 팀 id (watchTeamIds가 없던 예전 대회는 내 팀) */
export const watchIds = (run: LeagueRun) => run.watchTeamIds ?? run.myTeamIds;

/** 중계로 볼 경기인지 (한 팀이라도 관전 팀이면) */
export const isWatched = (run: LeagueRun, f: Fixture) => watchIds(run).includes(f.homeId) || watchIds(run).includes(f.awayId);

/** 이번 라운드에 남은 중계 경기 (없으면 undefined → 관전 팀이 쉬는 라운드·탈락·종료) */
export function nextWatchedFixture(run: LeagueRun): Fixture | undefined {
  const round = currentRound(run);
  return run.fixtures.find((f) => f.round === round && !f.score && isWatched(run, f));
}

/** 경기에 쓸 팀: 내 팀은 지금 store의 팀(이적 반영), 지워졌으면 대회 복사본 */
export function resolveTeam(run: LeagueRun, teamId: string, liveTeams: Team[]): Team | undefined {
  const live = run.myTeamIds.includes(teamId) ? liveTeams.find((t) => t.id === teamId) : undefined;
  return live ?? run.teams.find((t) => t.id === teamId);
}

/** 대회 복사본 속 내 팀을 지금 store의 팀으로 갱신 (내 팀이 지워져도 마지막 모습이 남는다) */
function syncMyTeams(run: LeagueRun, liveTeams: Team[]): LeagueRun {
  const teams = run.teams.map((t) => (run.myTeamIds.includes(t.id) ? structuredClone(liveTeams.find((l) => l.id === t.id) ?? t) : t));
  return { ...run, teams };
}

/** 한 경기 결과 넣기 (토너먼트 무승부인데 승부차기 점수가 없으면 만든다) */
function scoreFixture(run: LeagueRun, fixtureId: string, score: Score, pens: Score | undefined, rng: Rng): LeagueRun {
  const fixtures = run.fixtures.map((f) => {
    if (f.id !== fixtureId || f.score) return f;
    const needPens = f.stage === 'knockout' && score.home === score.away;
    // 승부차기 점수가 없거나 동점(승자 없음)이면 새로 만든다
    return { ...f, score, ...(needPens && { pens: pens && pens.home !== pens.away ? pens : shootout(rng) }) };
  });
  return { ...run, fixtures };
}

/** 이번 단계 경기가 모두 끝났으면 다음 토너먼트 라운드를 만든다 */
function advance(run: LeagueRun): LeagueRun {
  if (currentRound(run) !== undefined || !run.fixtures.length) return run;
  const last = run.fixtures[run.fixtures.length - 1];
  const next = last.round + 1;
  let seeds: string[];
  if (last.stage === 'league') {
    if (run.kind !== 'UCL') return run;
    seeds = standings(run.teams, run.fixtures).slice(0, 16).map((r) => r.teamId);
  } else if (last.stage === 'group') {
    seeds = groupQualifiers(run);
  } else {
    const lastRound = run.fixtures.filter((f) => f.round === last.round);
    if (lastRound.length === 1) return run; // 결승 끝
    const winners = lastRound.map((f) => fixtureWinner(f)!);
    const pairs: Fixture[] = [];
    for (let i = 0; i < winners.length; i += 2) pairs.push(fixture(next, 'knockout', winners[i], winners[i + 1]));
    return { ...run, fixtures: [...run.fixtures, ...pairs] };
  }
  return { ...run, fixtures: [...run.fixtures, ...knockout(seeds, next)] };
}

/** 이번 라운드의 중계 경기가 다 끝났으면 나머지 경기(중계 안 하는 내 경기 포함)를 빠른 결과로 채우고 다음 단계로 */
function finishRoundIfWatchedDone(run: LeagueRun, liveTeams: Team[], rng: Rng): LeagueRun {
  if (nextWatchedFixture(run)) return run;
  return simulateRound(run, liveTeams, rng);
}

/**
 * 중계 경기 결과 기록 (경기 화면 종료 점수). 그 라운드에 남은 중계 경기가 없으면
 * 같은 라운드 다른 경기를 빠른 결과로 채우고, 단계가 끝나면 다음 대진을 만든다.
 */
export function recordFixture(run: LeagueRun, fixtureId: string, score: Score, liveTeams: Team[], pens?: Score, rng: Rng = Math.random): LeagueRun {
  const target = run.fixtures.find((f) => f.id === fixtureId);
  if (!target || target.score || target.round !== currentRound(run)) return run;
  const synced = syncMyTeams(run, liveTeams);
  return finishRoundIfWatchedDone(scoreFixture(synced, fixtureId, score, pens, rng), liveTeams, rng);
}

/** 이번 라운드 남은 경기(내 경기 포함)를 모두 빠른 결과로 → [결과만 보기]·쉬는 라운드 진행 */
export function simulateRound(run: LeagueRun, liveTeams: Team[], rng: Rng = Math.random): LeagueRun {
  let next = syncMyTeams(run, liveTeams);
  const round = currentRound(next);
  if (round === undefined) return advance(next);
  for (const f of next.fixtures) {
    if (f.round !== round || f.score) continue;
    const home = resolveTeam(next, f.homeId, liveTeams);
    const away = resolveTeam(next, f.awayId, liveTeams);
    if (!home || !away) continue;
    next = scoreFixture(next, f.id, quickResult(home, away, rng), undefined, rng);
  }
  return advance(next);
}

/** 중계 경기가 나오거나 대회가 끝날 때까지 라운드를 빠른 결과로 → [다음 중계 경기까지 진행] */
export function simulateUntilWatched(run: LeagueRun, liveTeams: Team[], rng: Rng = Math.random): LeagueRun {
  const progress = (r: LeagueRun) => r.fixtures.length + r.fixtures.filter((f) => f.score).length;
  let next = run;
  while (!isFinished(next) && !nextWatchedFixture(next)) {
    const before = progress(next);
    next = simulateRound(next, liveTeams, rng);
    if (progress(next) === before) break; // 더 진행이 안 되면(팀을 못 찾는 경기 등) 멈춘다
  }
  return next;
}

/** 저장할 수 있는 대회 수 */
export const MAX_LEAGUES = 10;

/**
 * 새 대회를 만들면 지워질 대회: 끝난 대회 중 가장 오래된 것.
 * 자리가 남으면 undefined. 가득 찼는데 끝난 대회가 없어도 undefined (진행 중 대회는 지우지 않는다 → isLeagueFull).
 */
export function leagueToReplace(runs: LeagueRun[]): LeagueRun | undefined {
  if (runs.length < MAX_LEAGUES) return undefined;
  return runs.filter(isFinished).sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
}

/** 새 대회를 만들 수 없는지 (가득 찼고 지울 끝난 대회도 없음) */
export const isLeagueFull = (runs: LeagueRun[]) => runs.length >= MAX_LEAGUES && !leagueToReplace(runs);
