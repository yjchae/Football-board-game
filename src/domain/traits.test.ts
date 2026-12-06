import { describe, expect, it } from 'vitest';
import { REAL_PLAYERS } from '../data/realPlayers';
import { TRAITS } from '../data/traits';
import { createDemoTeams } from '../store/demoTeams';
import { createLocalEngine, seededRng } from './localEngine';
import { buildSideContext, createMatchSide, SEGMENTS } from './match';
import { isMeasured, statsFromOverall, traitSource, traitsFromStats, traitsOf } from './playerFactory';
import { toGamePlayers } from './randomSquad';
import type { Player, PlayerTraits, Team, TraitSource } from './types';

// ─────────────────────────────────────────────
// 선수 특성 6축: 추정·실측 우선순위, 실측 데이터 범위, 경기 엔진 반영
// ─────────────────────────────────────────────

describe('선수 특성', () => {
  it('같은 역할·OVR이라도 ST와 LW 추정값이 다르다', () => {
    const stats = statsFromOverall('FW', 80);
    const st = traitsFromStats(stats, 'ST');
    const lw = traitsFromStats(stats, 'LW');
    expect(st).not.toEqual(lw);
    expect(st.aerialWon).toBeGreaterThan(lw.aerialWon);
    expect(lw.touches).toBeGreaterThan(st.touches);
  });

  it('추정값은 0~100, OVR이 높을수록 높다', () => {
    for (const pos of ['GK', 'CB', 'LB', 'CDM', 'CAM', 'ST', 'XX']) {
      const lo = traitsFromStats(statsFromOverall('MF', 40), pos);
      const hi = traitsFromStats(statsFromOverall('MF', 99), pos);
      for (const v of [...Object.values(lo), ...Object.values(hi)]) expect(v >= 0 && v <= 100).toBe(true);
      expect(hi.touches).toBeGreaterThanOrEqual(lo.touches);
    }
  });

  it('저장된 특성 표 값 우선, 없으면 추정 — 이름만 같은 선수(사진 등록·이전 저장)는 추정', () => {
    const old: Player = { id: 'x', name: '사진 스캔 선수', number: 7, role: 'FW', position: 'LW', overall: 80, stats: statsFromOverall('FW', 80) };
    expect(isMeasured(old)).toBe(false);
    expect(traitSource(old)).toBe('estimated');
    expect(traitsOf(old)).toEqual(traitsFromStats(old.stats, 'LW'));

    // 사진으로 등록한 동명 선수: 이름으로 표를 찾지 않는다
    const sameName = { ...old, name: '우스만 뎀벨레' };
    expect(isMeasured(sameName)).toBe(false);
    expect(traitSource(sameName)).toBe('estimated');
    expect(traitsOf(sameName)).toEqual(traitsFromStats(old.stats, 'LW'));

    // 실존 선수에서 뽑은 선수: 저장된 traits + 표의 근거 수준
    const [star] = toGamePlayers(REAL_PLAYERS.filter((p) => p.name === '우스만 뎀벨레'));
    expect(isMeasured(star)).toBe(true);
    expect(traitsOf(star).touches).toBe(TRAITS['우스만 뎀벨레'][0]);
    expect(traitSource(star)).toBe('searched');
    expect(traitSource({ ...star, name: '내 선수' })).toBe('searched');

    const own: PlayerTraits = { touches: 1, chancesCreated: 2, aerialWon: 3, defensiveActions: 4, goals: 5, shotAttempts: 6 };
    expect(traitsOf({ ...star, traits: own })).toBe(own);
    // 직접 조정한 값: 그대로 쓰고 근거는 manual
    const manual = { ...old, traits: own, traitSource: 'manual' as const };
    expect(traitSource(manual)).toBe('manual');
    expect(traitsOf(manual)).toBe(own);
  });

  it('실측 선수는 500명 이상, 값은 0~100, 모두 실존 선수 명단에 있다', () => {
    const names = new Set(REAL_PLAYERS.map((p) => p.name));
    const entries = Object.entries(TRAITS);
    expect(entries.filter(([, row]) => row[6] === 'searched').length).toBeGreaterThanOrEqual(500);
    for (const [name, row] of entries) {
      expect(row, name).toHaveLength(7);
      for (const v of row.slice(0, 6) as number[]) expect(v >= 0 && v <= 100, name).toBe(true);
      expect(['searched', 'recalled', 'styled'], name).toContain(row[6]);
    }
    expect(entries.map(([n]) => n).filter((n) => !names.has(n))).toEqual([]);
  });

  it('실존 선수를 게임 선수로 바꿀 때 실측 특성을 붙인다', () => {
    const real = REAL_PLAYERS.filter((p) => p.name === '우스만 뎀벨레' || !Object.hasOwn(TRAITS, p.name)).slice(0, 50);
    const game = toGamePlayers(real);
    for (const p of game) expect(!!p.traits).toBe(Object.hasOwn(TRAITS, p.name));
  });
});

describe('특성의 경기 반영 (오프라인 엔진)', () => {
  const flat = (goals: number): PlayerTraits => ({ touches: 50, chancesCreated: 50, aerialWon: 50, defensiveActions: 50, goals, shotAttempts: 50 });
  /** 표에서 근거 수준이 source인 이름 두 개 */
  const namesOf = (source: string) => Object.keys(TRAITS).filter((n) => TRAITS[n][6] === source).slice(0, 2);

  /** 4-3-3 공격수 3명 중 둘에게 능력치는 같고 득점 특성만 다른 값(기본 95 vs 5)을 주고, 400경기 각자 골 수 */
  async function goalsOfPair([sharpName, bluntName]: string[], [hi, lo] = [95, 5], source?: TraitSource): Promise<[number, number]> {
    const [base, away] = createDemoTeams();
    const fws = base.players.filter((p) => p.role === 'FW').slice(0, 3);
    const [sharp, blunt] = [fws[0], fws[1]];
    const home: Team = {
      ...base,
      players: base.players.map((p) =>
        p.id === sharp.id
          ? { ...p, name: sharpName, traitSource: source ?? TRAITS[sharpName][6], stats: fws[2].stats, traits: flat(hi) }
          : p.id === blunt.id
            ? { ...p, name: bluntName, traitSource: source ?? TRAITS[bluntName][6], stats: fws[2].stats, traits: flat(lo) }
            : p,
      ),
    };
    const goals = new Map<string, number>();
    for (let seed = 1; seed <= 400; seed++) {
      const engine = createLocalEngine(seededRng(seed));
      for (const segment of SEGMENTS) {
        const r = await engine.simulateSegment({
          segment,
          isLastOfHalf: false,
          home: buildSideContext('home', createMatchSide(home)),
          away: buildSideContext('away', createMatchSide(away)),
          score: { home: 0, away: 0 },
          history: [],
        });
        for (const e of r.events) if (e.type === 'goal' && e.playerId) goals.set(e.playerId, (goals.get(e.playerId) ?? 0) + 1);
      }
    }
    return [goals.get(sharp.id) ?? 0, goals.get(blunt.id) ?? 0];
  }

  it('기록 근거(recalled)가 있는 득점 특성이 높은 공격수가 더 자주 득점한다 (시드 고정)', async () => {
    const [a, b] = await goalsOfPair(namesOf('recalled'));
    expect(a).toBeGreaterThan(b * 1.15);
  });

  it('직접 조정(manual)한 득점 특성도 골 확률에 반영된다 (시드 고정)', async () => {
    const [a, b] = await goalsOfPair(namesOf('styled'), [95, 5], 'manual');
    expect(a).toBeGreaterThan(b * 1.15);
  });

  it('스타일 근사(styled) 값은 골 확률을 바꾸지 않는다 (득점 특성을 맞바꿔도 같은 시드면 골 수 그대로)', async () => {
    const names = namesOf('styled');
    expect(await goalsOfPair(names, [95, 5])).toEqual(await goalsOfPair(names, [5, 95]));
  });
});
