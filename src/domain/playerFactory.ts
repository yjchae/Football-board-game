import { TRAITS } from '../data/traits';
import type { Player, PlayerStats, PlayerTraits, Role, TraitSource } from './types';

// ─────────────────────────────────────────────
// 종합 능력치(OVR) + 역할만으로 세부 능력치를 만들어 주는 도우미
// (연습용 팀 · 랜덤 선수 뽑기에서 함께 사용)
// ─────────────────────────────────────────────

/** 역할별로 OVR에서 얼마나 더하고 뺄지 */
const ROLE_BONUS: Record<Role, PlayerStats> = {
  GK: { pace: -25, shooting: -45, passing: -20, dribbling: -30, defending: -10, physical: -5 },
  DF: { pace: -6, shooting: -30, passing: -10, dribbling: -12, defending: 6, physical: 4 },
  MF: { pace: -4, shooting: -6, passing: 6, dribbling: 4, defending: -15, physical: -6 },
  FW: { pace: 5, shooting: 6, passing: -8, dribbling: 3, defending: -40, physical: -4 },
};

const clampStat = (n: number) => Math.min(99, Math.max(20, Math.round(n)));

export function statsFromOverall(role: Role, overall: number): PlayerStats {
  const bonus = ROLE_BONUS[role];
  return {
    pace: clampStat(overall + bonus.pace),
    shooting: clampStat(overall + bonus.shooting),
    passing: clampStat(overall + bonus.passing),
    dribbling: clampStat(overall + bonus.dribbling),
    defending: clampStat(overall + bonus.defending),
    physical: clampStat(overall + bonus.physical),
  };
}

// ─────────────── 선수 특성 6축 ───────────────
// 실존 선수에서 뽑을 때 붙은 특성 표(data/traits.ts) 값이 있으면 그 값, 없으면 능력치·세부 포지션으로 추정한다.
// 추정값은 "같은 역할의 OVR 75 선수 = 50"을 기준으로 한 백분위 근사다.

type TraitKey = keyof PlayerTraits;
const TRAIT_KEYS: TraitKey[] = ['touches', 'chancesCreated', 'aerialWon', 'defensiveActions', 'goals', 'shotAttempts'];

/** 능력치 → 특성 원점수 (백분위로 바꾸기 전) */
function rawTraits(s: PlayerStats): PlayerTraits {
  return {
    touches: (s.passing * 2 + s.dribbling) / 3,
    chancesCreated: (s.passing * 3 + s.dribbling) / 4,
    aerialWon: (s.physical * 2 + s.defending) / 3,
    defensiveActions: (s.defending * 2 + s.physical) / 3,
    goals: (s.shooting * 3 + s.dribbling) / 4,
    shotAttempts: (s.shooting * 2 + s.dribbling + s.pace) / 4,
  };
}

/** 세부 포지션 보정 (같은 역할·OVR이라도 ST와 LW가 다르게 나오도록) */
const WIDE_FW: Partial<PlayerTraits> = { touches: 8, chancesCreated: 5, aerialWon: -15, shotAttempts: 8 };
const FULLBACK: Partial<PlayerTraits> = { touches: 8, chancesCreated: 8, aerialWon: -5 };
const POSITION_ADJUST: Record<string, Partial<PlayerTraits>> = {
  ST: { touches: -10, chancesCreated: -5, aerialWon: 12, defensiveActions: -5, goals: 8, shotAttempts: 5 },
  CF: { touches: -5, aerialWon: 6, goals: 6, shotAttempts: 4 },
  LW: WIDE_FW,
  RW: WIDE_FW,
  LM: WIDE_FW,
  RM: WIDE_FW,
  CAM: { touches: 5, chancesCreated: 12, aerialWon: -8 },
  CM: { touches: 5 },
  CDM: { touches: 3, defensiveActions: 12, goals: -8, shotAttempts: -5 },
  CB: { chancesCreated: -10, aerialWon: 12, defensiveActions: 8, goals: -5 },
  LB: FULLBACK,
  RB: FULLBACK,
  LWB: FULLBACK,
  RWB: FULLBACK,
};

/** 세부 포지션 → 역할 (카드 표기가 낯설면 미드필더로 본다) */
function roleOfPosition(position: string): Role {
  const p = position.toUpperCase();
  if (p === 'GK') return 'GK';
  if (/B$/.test(p)) return 'DF';
  if (['ST', 'CF', 'LW', 'RW', 'LF', 'RF', 'FW'].includes(p)) return 'FW';
  return 'MF';
}

const clampTrait = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

/** 저장 전 특성 값을 0~100 정수로 (직접 조정한 값 검증) */
export function clampTraits(traits: PlayerTraits): PlayerTraits {
  const out = {} as PlayerTraits;
  for (const k of TRAIT_KEYS) out[k] = clampTrait(traits[k]);
  return out;
}

/** 능력치 + 세부 포지션 → 추정 특성 (0~100) */
export function traitsFromStats(stats: PlayerStats, position: string): PlayerTraits {
  const raw = rawTraits(stats);
  const base = rawTraits(statsFromOverall(roleOfPosition(position), 75));
  const adjust = POSITION_ADJUST[position.toUpperCase()] ?? {};
  const out = {} as PlayerTraits;
  for (const k of TRAIT_KEYS) out[k] = clampTrait(50 + (raw[k] - base[k]) * 3 + (adjust[k] ?? 0));
  return out;
}

/** 특성 표 (data/traits.ts, 키는 데이터 파일의 한국어 이름 그대로) — 실존 선수를 게임 선수로 바꿀 때(toGamePlayers)만 쓴다 */
export function measuredTraits(name: string): PlayerTraits | undefined {
  const row = Object.hasOwn(TRAITS, name) ? TRAITS[name] : undefined;
  if (!row) return undefined;
  const [touches, chancesCreated, aerialWon, defensiveActions, goals, shotAttempts] = row;
  return { touches, chancesCreated, aerialWon, defensiveActions, goals, shotAttempts };
}

/**
 * 화면·엔진이 쓰는 특성: 저장된 특성 표 값 → 없으면 능력치 추정.
 * 이름으로 표를 다시 찾지 않는다 — 사진으로 등록한 동명 선수가 스타 값을 받지 않도록.
 */
export function traitsOf(player: Pick<Player, 'stats' | 'position' | 'traits'>): PlayerTraits {
  return player.traits ?? traitsFromStats(player.stats, player.position);
}

/** 특성 표 값을 가진 선수인지 (실존 선수에서 뽑은 선수). 값의 근거 수준은 traitSource로 본다 */
export function isMeasured(player: Pick<Player, 'traits'>): boolean {
  return !!player.traits;
}

export function traitSource(player: Pick<Player, 'name' | 'traits' | 'traitSource'>): TraitSource | 'estimated' {
  if (!player.traits) return 'estimated';
  if (player.traitSource) return player.traitSource;
  const row = Object.hasOwn(TRAITS, player.name) && TRAITS[player.name];
  return row && TRAIT_KEYS.every((key, index) => player.traits![key] === row[index]) ? row[6] : 'styled';
}
