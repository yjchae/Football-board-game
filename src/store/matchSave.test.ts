import { afterEach, describe, expect, it, vi } from 'vitest';
import { init, reducer, type MatchState } from '../hooks/useMatch';
import { createDemoTeams } from './demoTeams';
import { clearMatch, loadMatch, RESTORE_NOTICE, restoreState, saveMatch, shouldSave, toSaved } from './matchSave';
import { appStorage } from './storage';

const start = () => {
  const [home, away] = createDemoTeams();
  return init({ home, away });
};
const ctx = { kind: 'match' } as const;
/** JSON 왕복 (실제 저장소를 거친 것과 같은 모양) */
const roundTrip = (s: MatchState) => restoreState(JSON.parse(JSON.stringify(toSaved(s, 7, ctx))));

describe('경기 중간 저장', () => {
  afterEach(() => vi.restoreAllMocks());

  it('재생 중(구간 로드됨)·경기 종료는 저장하지 않는다', () => {
    let s = start();
    expect(shouldSave(s)).toBe(true); // ready
    s = reducer(s, { type: 'KICKOFF' });
    expect(shouldSave(s)).toBe(true); // 구간 경계
    s = reducer(s, { type: 'FETCH_DONE', result: { events: [] } });
    expect(shouldSave(s)).toBe(false);
    expect(shouldSave({ ...s, phase: 'fulltime' })).toBe(false);
  });

  it('저장본에는 queue·fetching·spotlight·notice가 없다', () => {
    const s = { ...start(), notice: 'x', fetching: true };
    const saved = toSaved(s, 1, ctx);
    for (const k of ['queue', 'fetching', 'spotlight', 'notice']) expect(k in saved.state).toBe(false);
  });

  it('재생 중이던 경기는 같은 구간의 작전 타임으로 복원된다', () => {
    let s = reducer(start(), { type: 'KICKOFF' });
    s = { ...s, timeoutRequested: true };
    const r = roundTrip(s);
    expect(r).toMatchObject({ phase: 'timeout', segIndex: 0, segmentLoaded: false, timeoutRequested: false, notice: RESTORE_NOTICE, queue: [], fetching: false });
    expect(r.events).toEqual(s.events);
    // 경기 재개 → playing, 같은 구간을 다시 요청할 수 있는 상태
    expect(reducer(r, { type: 'RESUME' })).toMatchObject({ phase: 'playing', segIndex: 0, segmentLoaded: false });
  });

  it('ready·timeout·halftime은 그 단계 그대로 복원된다', () => {
    for (const phase of ['ready', 'timeout', 'halftime'] as const) {
      const r = roundTrip({ ...start(), phase });
      expect(r.phase).toBe(phase);
      expect(r.notice).toBeUndefined();
    }
  });

  it('깨진 JSON·버전 불일치·잘못된 단계는 null이고 키를 지운다', async () => {
    const good = toSaved(start(), 3, ctx);
    const bad = ['{', JSON.stringify({ ...good, v: 2 }), JSON.stringify({ ...good, state: { ...good.state, phase: 'fulltime' } }), JSON.stringify({ ...good, state: { ...good.state, segIndex: 99 } })];
    const remove = vi.spyOn(appStorage, 'removeItem').mockResolvedValue(undefined);
    for (const raw of bad) {
      vi.spyOn(appStorage, 'getItem').mockResolvedValue(raw);
      expect(await loadMatch()).toBeNull();
    }
    expect(remove).toHaveBeenCalledTimes(bad.length);
  });

  it('save → load → clear', async () => {
    const box = new Map<string, string>();
    vi.spyOn(appStorage, 'setItem').mockImplementation(async (k, v) => void box.set(k, v));
    vi.spyOn(appStorage, 'getItem').mockImplementation(async (k) => box.get(k) ?? null);
    vi.spyOn(appStorage, 'removeItem').mockImplementation(async (k) => void box.delete(k));
    const league = { kind: 'league', runId: 'r1', fixtureId: 'f1' } as const;
    await saveMatch(toSaved(start(), 5, league));
    expect(await loadMatch()).toMatchObject({ v: 1, key: 5, context: league });
    await clearMatch();
    expect(await loadMatch()).toBeNull();
  });
});
