import { SEGMENTS } from '../domain/match';
import type { MatchState } from '../hooks/useMatch';
import { appStorage } from './storage';

// ─────────────────────────────────────────────
// 진행 중 경기 중간 저장 (슬롯 1개)
//
// 구간 경계(재생 중이 아닐 때)에서만 저장하고, 재생 중이던 경기는
// 그 구간 처음의 작전 타임 화면으로 되돌려 놓는다.
// 형식이 바뀌면 v를 올리고 예전 저장본은 버린다.
// ─────────────────────────────────────────────

const KEY = 'card-football-match-v1';

export type SaveContext = { kind: 'match' } | { kind: 'league'; runId: string; fixtureId: string };

export interface SavedMatch {
  v: 1;
  savedAt: number;
  /** matchId = `m-${key}` 재사용 → 결과 기록 1회 보장 */
  key: number;
  context: SaveContext;
  state: Omit<MatchState, 'queue' | 'fetching' | 'spotlight' | 'notice'>;
}

export const RESTORE_NOTICE = '💾 저장된 경기를 이어서 해요. ▶ 경기 재개를 눌러 주세요.';

/** 저장해도 되는 시점인가 (경기 종료 전, 그리고 구간을 재생하는 중이 아닐 때) */
export function shouldSave(state: MatchState): boolean {
  return state.phase !== 'fulltime' && (state.phase !== 'playing' || !state.segmentLoaded);
}

export function toSaved(state: MatchState, key: number, context: SaveContext): SavedMatch {
  const { queue: _q, fetching: _f, spotlight: _s, notice: _n, ...rest } = state;
  return { v: 1, savedAt: Date.now(), key, context, state: rest };
}

/** 저장본 → useMatch 초기 상태. 재생 중이었다면 같은 구간 처음의 작전 타임으로 */
export function restoreState(saved: SavedMatch): MatchState {
  const state: MatchState = { ...saved.state, queue: [], fetching: false };
  if (state.phase !== 'playing') return state;
  return { ...state, phase: 'timeout', segmentLoaded: false, timeoutRequested: false, notice: RESTORE_NOTICE };
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null;

function isValid(x: unknown): x is SavedMatch {
  if (!isObj(x) || x.v !== 1 || typeof x.key !== 'number' || !isObj(x.context) || !isObj(x.state)) return false;
  const s = x.state as Partial<MatchState>;
  return (
    (s.phase === 'ready' || s.phase === 'playing' || s.phase === 'timeout' || s.phase === 'halftime') &&
    typeof s.segIndex === 'number' &&
    s.segIndex >= 0 &&
    s.segIndex < SEGMENTS.length &&
    isObj(s.home?.team?.lineup) &&
    isObj(s.away?.team?.lineup) &&
    Array.isArray(s.events) &&
    Array.isArray(s.summaries) &&
    isObj(s.tactics?.home) &&
    isObj(s.tactics?.away)
  );
}

/** 저장본 읽기. 깨졌거나 버전이 다르면 지우고 null */
export async function loadMatch(): Promise<SavedMatch | null> {
  const raw = await appStorage.getItem(KEY);
  if (raw == null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isValid(parsed)) return parsed;
  } catch {
    /* 아래에서 지운다 */
  }
  await clearMatch();
  return null;
}

export async function saveMatch(saved: SavedMatch): Promise<void> {
  await appStorage.setItem(KEY, JSON.stringify(saved));
}

export async function clearMatch(): Promise<void> {
  await appStorage.removeItem(KEY);
}
