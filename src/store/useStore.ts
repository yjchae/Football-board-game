import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { FORMATIONS, autoLineup, changeFormation, emptyLineup, parseFormationId } from '../domain/formations';
import {
  createRun,
  isLeagueFull,
  leagueToReplace,
  MAX_LEAGUES,
  recordFixture,
  simulateRound,
  simulateUntilWatched,
  type CompKind,
  type LeagueRun,
  type NewRunInput,
  type Score,
} from '../domain/league';
import { MAX_SQUAD, swapInTeam } from '../domain/market';
import { clampTraits } from '../domain/playerFactory';
import { lineupFromPhoto } from '../domain/positions';
import type { AiSettings, Lineup, MatchRecord, Player, Point, Team } from '../domain/types';
import { uid } from '../utils/id';
import { createDemoTeams } from './demoTeams';
import { appStorage } from './storage';

// ─────────────────────────────────────────────
// 앱 전역 상태 (팀/선수/AI 설정) — 이 기기 브라우저에 자동 저장 (store/storage.ts)
// ─────────────────────────────────────────────

/** 선수를 여러 명 추가할 때 선발을 어떻게 세울지 */
export type Placement =
  | { kind: 'none' } // 지금 라인업 그대로
  | { kind: 'auto' } // 능력치·역할로 자동 배치
  | { kind: 'photo'; points: (Point | undefined)[] }; // 사진 속 카드 배치 그대로 (players와 같은 순서)

export const DEFAULT_SETTINGS: AiSettings = {
  engine: 'local',
  geminiKey: '',
  geminiModel: 'gemini-2.5-flash',
  claudeKey: '',
  claudeModel: 'claude-opus-5-5',
  playbackMs: 1400,
  sfx: true,
  voice: true,
  aiVoice: true,
  voiceLang: 'ko',
  randomDraft: true,
};

/** 경기 기록은 최근 이만큼만 남긴다 */
export const MAX_HISTORY = 10;

/** 새 기록을 맨 앞에 넣고 최근 MAX_HISTORY개만 남긴다 (같은 id는 한 번만) */
export function pushRecord(history: MatchRecord[], record: MatchRecord): MatchRecord[] {
  return [record, ...history.filter((r) => r.id !== record.id)].slice(0, MAX_HISTORY);
}

/** 직접 만든 포메이션은 최근 이만큼만 남긴다 */
export const MAX_CUSTOM_FORMATIONS = 8;

export const TEAM_COLORS = ['#c6ff3d', '#ff5d73', '#4dd7ff', '#ffb547', '#b38cff', '#ffffff'];
export const TEAM_EMOJIS = ['🦁', '🐯', '🦅', '🐉', '🦈', '🐺', '⚡', '🔥', '🌟', '🚀'];

interface State {
  teams: Team[];
  settings: AiSettings;
  /** 최근 경기 기록 (최신이 맨 앞, 최대 MAX_HISTORY개) */
  history: MatchRecord[];
  /** 직접 입력한 포메이션 id ("3-4-3" 형식, 오래된 것이 앞) */
  customFormations: string[];
  /** 리그·대회 (오래된 것이 앞, 최대 MAX_LEAGUES개) */
  leagueRuns: LeagueRun[];

  addTeam(name: string, emoji: string, color: string): string;
  updateTeam(teamId: string, patch: Partial<Pick<Team, 'name' | 'emoji' | 'color'>>): void;
  removeTeam(teamId: string): void;

  /** 팀 최대 인원(MAX_SQUAD)까지만 추가. 실제로 추가된 수를 돌려준다 */
  addPlayer(teamId: string, player: Omit<Player, 'id'>): number;
  /** 여러 명 한 번에 추가 + 선발 배치 방법. 남은 자리만큼만 앞에서부터 추가하고 추가된 수를 돌려준다 */
  addPlayers(teamId: string, players: Omit<Player, 'id'>[], placement: Placement): number;
  /** 선수 교환: 들어온 선수가 나간 선수의 자리·등번호를 물려받는다. 나간 선수가 없으면 false */
  swapPlayer(teamId: string, outId: string, incoming: Omit<Player, 'id'>): boolean;
  updatePlayer(teamId: string, player: Player): void;
  removePlayer(teamId: string, playerId: string): void;

  setLineup(teamId: string, lineup: Lineup): void;
  setFormation(teamId: string, formationId: string): void;
  autoArrange(teamId: string): void;

  /** 규칙에 맞고 프리셋·중복이 아니면 추가(true), 9번째부터 가장 오래된 것 삭제 */
  addCustomFormation(id: string): boolean;
  removeCustomFormation(id: string): void;

  updateSettings(patch: Partial<AiSettings>): void;
  loadDemo(): void;

  addMatchRecord(record: MatchRecord): void;
  clearHistory(): void;

  /** 대회 만들기 → 새 대회 id. 가득 차 있으면 leagueToReplace가 고른 끝난 대회를 지운다. 지울 대회가 없거나 규칙에 안 맞으면 Error */
  createLeague(input: NewRunInput): string;
  /** 내 경기 결과 기록 (그 라운드 내 경기가 끝나면 나머지 자동 계산·다음 단계 대진) */
  recordFixture(runId: string, fixtureId: string, score: Score, pens?: Score): void;
  /** 이번 라운드 남은 경기를 모두 빠른 결과로 ([결과만 보기]·쉬는 라운드) */
  simulateRound(runId: string): void;
  /** 중계 경기가 나오거나 대회가 끝날 때까지 빠른 결과로 진행 */
  simulateUntilWatched(runId: string): void;
  /** 중계로 볼 팀 바꾸기 (참가 팀만 남긴다. 빈 배열이면 모든 경기를 결과만) */
  setWatchTeams(runId: string, teamIds: string[]): void;
  removeLeague(runId: string): void;
}

const mapTeam = (teams: Team[], id: string, fn: (t: Team) => Team) => teams.map((t) => (t.id === id ? fn(t) : t));
const mapRun = (runs: LeagueRun[], id: string, fn: (r: LeagueRun) => LeagueRun) => runs.map((r) => (r.id === id ? fn(r) : r));

const COMP_KINDS: readonly CompKind[] = ['EPL', 'LALIGA', 'UCL', 'WC', 'CUSTOM'];

/** watchTeamIds 형식이 틀리면 그 필드만 지운다 (대회는 남기고 관전은 내 팀으로) */
const fixWatchTeams = (run: LeagueRun): LeagueRun => {
  const ids: unknown = run.watchTeamIds;
  if (ids === undefined || (Array.isArray(ids) && ids.every((id) => typeof id === 'string'))) return run;
  const fixed = { ...run };
  delete fixed.watchTeamIds;
  return fixed;
};

/** 저장된 대회가 지금 형식(v1)인지 (화면이 내 팀 하나 이상을 전제로 하므로 myTeamIds도 확인) */
const isLeagueRun = (r: unknown): r is LeagueRun => {
  if (!r || typeof r !== 'object') return false;
  const run = r as LeagueRun;
  return (
    run.v === 1 &&
    COMP_KINDS.includes(run.kind) &&
    Array.isArray(run.myTeamIds) &&
    run.myTeamIds.length > 0 &&
    run.myTeamIds.every((id) => typeof id === 'string') &&
    Array.isArray(run.teams) &&
    Array.isArray(run.fixtures)
  );
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      teams: [],
      settings: DEFAULT_SETTINGS,
      history: [],
      customFormations: [],
      leagueRuns: [],

      addTeam(name, emoji, color) {
        const id = uid('team-');
        set((s) => ({ teams: [...s.teams, { id, name, emoji, color, players: [], lineup: emptyLineup() }] }));
        return id;
      },
      updateTeam(teamId, patch) {
        set((s) => ({ teams: mapTeam(s.teams, teamId, (t) => ({ ...t, ...patch })) }));
      },
      removeTeam(teamId) {
        set((s) => ({ teams: s.teams.filter((t) => t.id !== teamId) }));
      },

      addPlayer(teamId, player) {
        return get().addPlayers(teamId, [player], { kind: 'none' });
      },
      addPlayers(teamId, players, placement) {
        const team = get().teams.find((t) => t.id === teamId);
        const room = team ? Math.max(0, MAX_SQUAD - team.players.length) : 0;
        const added = players.slice(0, room).map((p) => ({ ...p, id: uid('p-') }));
        if (added.length === 0) return 0;
        set((s) => ({
          teams: mapTeam(s.teams, teamId, (t) => {
            const all = [...t.players, ...added];
            const lineup =
              placement.kind === 'photo'
                ? lineupFromPhoto(added, placement.points, t.lineup.formationId)
                : placement.kind === 'auto'
                  ? autoLineup(all, t.lineup.formationId)
                  : t.lineup;
            return { ...t, players: all, lineup };
          }),
        }));
        return added.length;
      },
      swapPlayer(teamId, outId, incoming) {
        const team = get().teams.find((t) => t.id === teamId);
        const next = team && swapInTeam(team, outId, incoming, uid('p-'));
        if (!next) return false;
        set((s) => ({ teams: mapTeam(s.teams, teamId, () => next) }));
        return true;
      },
      updatePlayer(teamId, player) {
        set((s) => ({
          teams: mapTeam(s.teams, teamId, (t) => ({
            ...t,
            players: t.players.map((p) => (p.id === player.id ? (player.traits ? { ...player, traits: clampTraits(player.traits) } : player) : p)),
          })),
        }));
      },
      removePlayer(teamId, playerId) {
        set((s) => ({
          teams: mapTeam(s.teams, teamId, (t) => {
            const slots = { ...t.lineup.slots };
            for (const k of Object.keys(slots)) if (slots[k] === playerId) slots[k] = null;
            return { ...t, players: t.players.filter((p) => p.id !== playerId), lineup: { ...t.lineup, slots } };
          }),
        }));
      },

      setLineup(teamId, lineup) {
        set((s) => ({ teams: mapTeam(s.teams, teamId, (t) => ({ ...t, lineup })) }));
      },
      setFormation(teamId, formationId) {
        set((s) => ({
          teams: mapTeam(s.teams, teamId, (t) => ({ ...t, lineup: changeFormation(t.lineup, t.players, formationId) })),
        }));
      },
      autoArrange(teamId) {
        set((s) => ({
          teams: mapTeam(s.teams, teamId, (t) => ({ ...t, lineup: autoLineup(t.players, t.lineup.formationId) })),
        }));
      },

      addCustomFormation(id) {
        const list = get().customFormations;
        if (!parseFormationId(id) || list.includes(id) || FORMATIONS.some((f) => f.id === id)) return false;
        set({ customFormations: [...list, id].slice(-MAX_CUSTOM_FORMATIONS) });
        return true;
      },
      removeCustomFormation(id) {
        set((s) => ({ customFormations: s.customFormations.filter((f) => f !== id) }));
      },

      updateSettings(patch) {
        set((s) => ({ settings: { ...s.settings, ...patch } }));
      },
      loadDemo() {
        set((s) => ({ teams: [...s.teams, ...createDemoTeams()] }));
      },

      addMatchRecord(record) {
        set((s) => ({ history: pushRecord(s.history, record) }));
      },
      clearHistory() {
        set({ history: [] });
      },

      createLeague(input) {
        if (isLeagueFull(get().leagueRuns)) throw new Error('진행 중인 대회를 지워야 새로 만들 수 있어요');
        const run = createRun(input);
        set((s) => {
          const drop = leagueToReplace(s.leagueRuns);
          return { leagueRuns: [...s.leagueRuns.filter((r) => r !== drop), run] };
        });
        return run.id;
      },
      recordFixture(runId, fixtureId, score, pens) {
        set((s) => ({ leagueRuns: mapRun(s.leagueRuns, runId, (r) => recordFixture(r, fixtureId, score, s.teams, pens)) }));
      },
      simulateRound(runId) {
        set((s) => ({ leagueRuns: mapRun(s.leagueRuns, runId, (r) => simulateRound(r, s.teams)) }));
      },
      simulateUntilWatched(runId) {
        set((s) => ({ leagueRuns: mapRun(s.leagueRuns, runId, (r) => simulateUntilWatched(r, s.teams)) }));
      },
      setWatchTeams(runId, teamIds) {
        set((s) => ({
          leagueRuns: mapRun(s.leagueRuns, runId, (r) => ({ ...r, watchTeamIds: teamIds.filter((id) => r.teams.some((t) => t.id === id)) })),
        }));
      },
      removeLeague(runId) {
        set((s) => ({ leagueRuns: s.leagueRuns.filter((r) => r.id !== runId) }));
      },
    }),
    {
      name: 'card-football-v1',
      // 카드 사진이 커서 IndexedDB에 저장 (예전 localStorage 데이터는 자동 이전)
      storage: createJSONStorage(() => appStorage),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<State>;
        return {
          ...current,
          ...p,
          settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) },
          history: Array.isArray(p.history) ? p.history.slice(0, MAX_HISTORY) : [],
          customFormations: Array.isArray(p.customFormations)
            ? p.customFormations.filter((f) => typeof f === 'string' && parseFormationId(f)).slice(-MAX_CUSTOM_FORMATIONS)
            : [],
          leagueRuns: Array.isArray(p.leagueRuns) ? p.leagueRuns.filter(isLeagueRun).map(fixWatchTeams).slice(-MAX_LEAGUES) : [],
        };
      },
    },
  ),
);
