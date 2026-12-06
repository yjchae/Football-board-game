import { describe, expect, it } from 'vitest';
import { clubCrest } from '../data/clubCrests';
import { EPL_2026_CLUBS, LALIGA_2026_CLUBS, UCL_2026_CLUBS } from '../data/competitions';
import { NATIONS } from '../data/nations/worldcup2026';
import { REAL_PLAYERS } from '../data/realPlayers';
import { createDemoTeams } from '../store/demoTeams';
import { useStore } from '../store/useStore';
import {
  champion,
  clubTeams,
  createRun,
  currentRound,
  fixtureWinner,
  groupTables,
  isLeagueFull,
  isWatched,
  knockout,
  leagueToReplace,
  MAX_LEAGUES,
  nextWatchedFixture,
  recordFixture,
  roundRobin,
  shootout,
  simulateRound,
  simulateUntilWatched,
  stageName,
  standings,
  swissLeaguePhase,
  thirdPlaceTable,
  type Fixture,
  type LeagueRun,
} from './league';
import { seededRng } from './localEngine';
import type { Team } from './types';

// ─────────────────────────────────────────────
// 리그·대회 엔진: 대진 규칙, 순위 정렬, 단계 진행
// ─────────────────────────────────────────────

/** 연습용 팀을 복사해 n개의 가짜 팀 */
function fakeTeams(n: number): Team[] {
  const [a, b] = createDemoTeams();
  return Array.from({ length: n }, (_, i) => ({ ...(i % 2 ? a : b), id: `t${i}`, name: `팀${String(i).padStart(2, '0')}` }));
}

const pairKey = (f: Fixture) => [f.homeId, f.awayId].sort().join('|');
const count = (list: string[]) => list.reduce((m, id) => m.set(id, (m.get(id) ?? 0) + 1), new Map<string, number>());

/** 내 팀 없이 끝까지 */
function playAll(run: LeagueRun, rng = seededRng(7)): LeagueRun {
  let next = run;
  for (let guard = 0; currentRound(next) !== undefined && guard < 100; guard++) next = simulateRound(next, [], rng);
  return next;
}

describe('리그전', () => {
  const ids = Array.from({ length: 20 }, (_, i) => `t${i}`);

  it('단판: 20팀 190경기, 모든 쌍이 한 번, 19라운드 라운드마다 10경기', () => {
    const fx = roundRobin(ids, 1);
    expect(fx).toHaveLength(190);
    expect(new Set(fx.map(pairKey)).size).toBe(190);
    for (let r = 0; r < 19; r++) {
      const round = fx.filter((f) => f.round === r);
      expect(round).toHaveLength(10);
      expect(new Set(round.flatMap((f) => [f.homeId, f.awayId])).size).toBe(20);
    }
  });

  it('홈·원정: 380경기, 팀마다 홈 19경기', () => {
    const fx = roundRobin(ids, 2);
    expect(fx).toHaveLength(380);
    expect([...count(fx.map((f) => f.homeId)).values()].every((n) => n === 19)).toBe(true);
    expect(Math.max(...fx.map((f) => f.round))).toBe(37);
  });

  it('홀수 팀이면 라운드마다 한 팀이 쉰다', () => {
    const fx = roundRobin(['a', 'b', 'c', 'd', 'e'], 1);
    expect(fx).toHaveLength(10);
    expect(new Set(fx.map(pairKey)).size).toBe(10);
  });
});

describe('순위표', () => {
  it('승점 → 골득실 → 다득점 → 이름 순', () => {
    const teams = ['다', '가', '나', '라'].map((name) => ({ id: name, name }));
    const f = (homeId: string, awayId: string, home: number, away: number): Fixture => ({ id: homeId + awayId, round: 0, stage: 'league', homeId, awayId, score: { home, away } });
    // 가·나·다 모두 승점 3. 가 +2(득 3), 나 +2(득 2), 다 +1
    const rows = standings(teams, [f('가', '라', 3, 1), f('나', '라', 2, 0), f('다', '라', 1, 0)]);
    expect(rows.map((r) => r.teamId)).toEqual(['가', '나', '다', '라']);
    expect(rows[3]).toMatchObject({ played: 3, lost: 3, gf: 1, ga: 6, gd: -5, pts: 0 });
    // 전부 같으면 이름 순
    expect(standings(teams, []).map((r) => r.name)).toEqual(['가', '나', '다', '라']);
  });
});

describe('챔스 스위스식 리그 페이즈', () => {
  it('36팀 각 8경기(홈 4·원정 4), 같은 상대 없음, 라운드마다 모두 1경기', () => {
    const ids = Array.from({ length: 36 }, (_, i) => `t${i}`);
    const fx = swissLeaguePhase(ids, seededRng(3));
    expect(fx).toHaveLength(144);
    expect(new Set(fx.map(pairKey)).size).toBe(144);
    const home = count(fx.map((f) => f.homeId));
    const away = count(fx.map((f) => f.awayId));
    for (const id of ids) expect([home.get(id), away.get(id)]).toEqual([4, 4]);
    for (let r = 0; r < 8; r++) expect(new Set(fx.filter((f) => f.round === r).flatMap((f) => [f.homeId, f.awayId])).size).toBe(36);
  });

  it('8라운드 후 상위 16팀 16강 → 8강 → 4강 → 결승 → 우승', () => {
    let run = createRun({ kind: 'UCL', name: '챔스', teams: fakeTeams(36), myTeamIds: [], legs: 2 }, seededRng(1));
    expect(run.legs).toBe(1);
    expect(stageName(run)).toBe('리그 페이즈 1차전');
    for (let r = 0; r < 8; r++) run = simulateRound(run, [], seededRng(r));
    const top16 = standings(run.teams, run.fixtures).slice(0, 16).map((r) => r.teamId);
    const r16 = run.fixtures.filter((f) => f.stage === 'knockout');
    expect(r16).toHaveLength(8);
    expect(new Set(r16.flatMap((f) => [f.homeId, f.awayId]))).toEqual(new Set(top16));
    expect(r16[0]).toMatchObject({ homeId: top16[0], awayId: top16[15] });
    expect(stageName(run)).toBe('16강');
    run = playAll(run);
    expect(run.fixtures.filter((f) => f.stage === 'knockout')).toHaveLength(15);
    expect(champion(run)).toBe(fixtureWinner(run.fixtures.at(-1)!));
    expect(champion(run)).toBeDefined();
    expect(stageName(run)).toBe('종료');
  });
});

describe('월드컵', () => {
  it('12개 조 72경기 → 1·2위 24 + 3위 상위 8 = 32강', () => {
    let run = createRun({ kind: 'WC', name: '월드컵', teams: fakeTeams(48), myTeamIds: [], legs: 1 });
    expect(run.fixtures).toHaveLength(72);
    expect(groupTables(run).map((g) => g.group)).toEqual('ABCDEFGHIJKL'.split(''));
    expect(stageName(run)).toBe('조별 리그 1차전');
    for (let r = 0; r < 3; r++) run = simulateRound(run, [], seededRng(r + 10));
    const r32 = run.fixtures.filter((f) => f.stage === 'knockout');
    expect(r32).toHaveLength(16);
    const qualified = new Set(r32.flatMap((f) => [f.homeId, f.awayId]));
    expect(qualified.size).toBe(32);
    for (const g of groupTables(run)) {
      expect(qualified.has(g.rows[0].teamId) && qualified.has(g.rows[1].teamId)).toBe(true);
      expect(qualified.has(g.rows[3].teamId)).toBe(false);
    }
    expect(stageName(run)).toBe('32강');
    // 3위 표: 조마다 한 팀, 앞 8팀이 진출 판정과 같다
    const thirds = thirdPlaceTable(run);
    expect(thirds).toHaveLength(12);
    expect(thirds.map((r, i) => qualified.has(r.teamId) === i < 8)).toEqual(Array(12).fill(true));
    run = playAll(run);
    expect(champion(run)).toBeDefined();
  });
});

describe('토너먼트', () => {
  it('1 대 마지막 시드, 1·2번 시드는 반대편', () => {
    const fx = knockout(['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'], 0);
    expect(fx.map((f) => `${f.homeId}-${f.awayId}`)).toEqual(['s1-s8', 's4-s5', 's2-s7', 's3-s6']);
  });

  it('승부차기는 항상 승자가 나온다', () => {
    const rng = seededRng(5);
    for (let i = 0; i < 200; i++) {
      const s = shootout(rng);
      expect(s.home).not.toBe(s.away);
    }
  });

  it('토너먼트 무승부를 기록하면 승부차기 점수가 붙고 승자가 올라간다', () => {
    const teams = fakeTeams(36);
    let run = createRun({ kind: 'UCL', name: '챔스', teams, myTeamIds: [], legs: 1 }, seededRng(2));
    for (let r = 0; r < 8; r++) run = simulateRound(run, [], seededRng(r));
    const first = run.fixtures.find((f) => f.stage === 'knockout')!;
    run = { ...run, myTeamIds: [first.homeId] };
    run = recordFixture(run, first.id, { home: 1, away: 1 }, teams, undefined, seededRng(9));
    const done = run.fixtures.find((f) => f.id === first.id)!;
    expect(done.pens).toBeDefined();
    expect(done.pens!.home).not.toBe(done.pens!.away);
    // 같은 라운드 다른 경기도 채워지고 8강 대진이 생겼다
    expect(stageName(run)).toBe('8강');
  });

  it('동점 승부차기 점수가 들어오면 새로 만들어 승자가 나온다', () => {
    const teams = fakeTeams(8);
    const run = createRun({ kind: 'WC', name: '컵', teams, myTeamIds: [], legs: 1 });
    const ko: LeagueRun = { ...run, myTeamIds: ['t0'], fixtures: knockout(['t0', 't1', 't2', 't3'], 0) };
    const next = recordFixture(ko, ko.fixtures[0].id, { home: 2, away: 2 }, teams, { home: 4, away: 4 }, seededRng(3));
    const done = next.fixtures.find((f) => f.id === ko.fixtures[0].id)!;
    expect(done.pens!.home).not.toBe(done.pens!.away);
    expect(fixtureWinner(done)).toBeDefined();
    expect(stageName(next)).toBe('결승');
  });

  it('남은 경기가 없는데 다음 대진이 안 만들어진 대회도 simulateRound가 진행시킨다', () => {
    let run = createRun({ kind: 'UCL', name: '챔스', teams: fakeTeams(36), myTeamIds: [], legs: 1 }, seededRng(2));
    for (let r = 0; r < 8; r++) run = simulateRound(run, [], seededRng(r));
    // 16강이 생기기 전(리그 페이즈만 끝난) 상태
    const stuck = { ...run, fixtures: run.fixtures.filter((f) => f.stage !== 'knockout') };
    expect(currentRound(stuck)).toBeUndefined();
    expect(stageName(simulateRound(stuck, []))).toBe('16강');
  });
});

describe('내 경기 진행', () => {
  it('내 경기 기록 → 같은 라운드 나머지 자동 계산, 다음 라운드 내 경기', () => {
    const [mine, ...rest] = fakeTeams(6);
    let run = createRun({ kind: 'CUSTOM', name: '우리 리그', teams: [mine, ...rest], myTeamIds: [mine.id, 'nope'], legs: 2 }, seededRng(4));
    expect(run.myTeamIds).toEqual([mine.id]);
    expect(run.fixtures).toHaveLength(30);
    const my = nextWatchedFixture(run)!;
    expect([my.homeId, my.awayId]).toContain(mine.id);
    // 이적으로 바뀐 내 팀(이름 변경)이 대회 복사본에 반영된다
    const live = [{ ...mine, name: '이적 후 FC' }];
    run = recordFixture(run, my.id, { home: 2, away: 0 }, live);
    expect(run.fixtures.filter((f) => f.round === 0).every((f) => f.score)).toBe(true);
    expect(run.teams.find((t) => t.id === mine.id)!.name).toBe('이적 후 FC');
    expect(currentRound(run)).toBe(1);
    expect(stageName(run)).toBe('리그 2라운드');
    // 지난 라운드 경기는 다시 기록되지 않는다
    expect(recordFixture(run, my.id, { home: 0, away: 9 }, live)).toBe(run);
  });

  it('watchTeamIds 없는 예전 대회는 내 팀 경기만 중계, createRun은 참가 팀만 남긴다', () => {
    const teams = fakeTeams(6);
    const old = createRun({ kind: 'CUSTOM', name: 'x', teams, myTeamIds: ['t0'], legs: 1 });
    expect('watchTeamIds' in old).toBe(false);
    expect(old.fixtures.filter((f) => isWatched(old, f)).every((f) => [f.homeId, f.awayId].includes('t0'))).toBe(true);
    expect(createRun({ kind: 'CUSTOM', name: 'x', teams, myTeamIds: ['t0'], watchTeamIds: ['t3', 'nope'], legs: 1 }).watchTeamIds).toEqual(['t3']);
  });

  it('관전 팀 경기만 중계: 내 팀 아닌 관전 팀 경기 기록 → 중계 안 하는 내 경기도 자동 결과', () => {
    const teams = fakeTeams(6);
    let run = createRun({ kind: 'CUSTOM', name: 'x', teams, myTeamIds: ['t0'], watchTeamIds: ['t3'], legs: 1 }, seededRng(1));
    const watched = nextWatchedFixture(run)!;
    expect([watched.homeId, watched.awayId]).toContain('t3');
    run = recordFixture(run, watched.id, { home: 1, away: 1 }, teams);
    expect(run.fixtures.filter((f) => f.round === 0).every((f) => f.score)).toBe(true);
    expect(currentRound(run)).toBe(1);
  });

  it('관전 팀끼리 경기는 한 번만, 다 끝나면 라운드 자동 마감', () => {
    const teams = fakeTeams(4);
    let run = createRun({ kind: 'CUSTOM', name: 'x', teams, myTeamIds: ['t0'], watchTeamIds: teams.map((t) => t.id), legs: 1 }, seededRng(2));
    // 4팀 전부 관전 → 라운드마다 2경기 중계
    const first = nextWatchedFixture(run)!;
    run = recordFixture(run, first.id, { home: 1, away: 0 }, teams);
    const second = nextWatchedFixture(run)!;
    expect(second.id).not.toBe(first.id);
    expect(second.round).toBe(0);
    run = recordFixture(run, second.id, { home: 0, away: 0 }, teams);
    expect(currentRound(run)).toBe(1);
    expect(run.fixtures.filter((f) => f.round === 0).every((f) => f.score)).toBe(true);
  });

  it('다음 중계 경기까지 진행: 관전 0개면 우승까지, 관전 팀 탈락해도 끝까지, 중계 경기가 있으면 그대로', () => {
    const league = { ...createRun({ kind: 'CUSTOM', name: 'x', teams: fakeTeams(6), myTeamIds: ['t0'], legs: 2 }, seededRng(3)), watchTeamIds: [] };
    expect(nextWatchedFixture(league)).toBeUndefined();
    expect(champion(simulateUntilWatched(league, [], seededRng(3)))).toBeDefined();

    const ucl = createRun({ kind: 'UCL', name: '챔스', teams: fakeTeams(36), myTeamIds: ['t0'], watchTeamIds: ['t5'], legs: 1 }, seededRng(4));
    let run = simulateUntilWatched(ucl, []);
    expect(run).toBe(ucl); // 1차전에 t5 경기가 있다
    for (let guard = 0; !champion(run) && guard < 100; guard++) {
      const f = nextWatchedFixture(run);
      // t5는 매번 진다 → 리그 페이즈 탈락 후 나머지는 자동 진행
      run = f ? recordFixture(run, f.id, f.homeId === 't5' ? { home: 0, away: 3 } : { home: 3, away: 0 }, []) : simulateUntilWatched(run, []);
    }
    expect(champion(run)).toBeDefined();
    expect(run.fixtures.some((f) => f.stage === 'knockout' && isWatched(run, f))).toBe(false);

    // 팀을 못 찾는 경기가 있어도 무한 반복 없이 멈춘다
    const broken = { ...league, teams: [] };
    expect(currentRound(simulateUntilWatched(broken, []))).toBe(0);
  });

  it('나만의 리그는 4~20팀, 내 팀 여러 개 가능', () => {
    expect(() => createRun({ kind: 'CUSTOM', name: 'x', teams: fakeTeams(3), myTeamIds: [], legs: 1 })).toThrow();
    expect(() => createRun({ kind: 'CUSTOM', name: 'x', teams: fakeTeams(21), myTeamIds: [], legs: 1 })).toThrow();
    const teams = fakeTeams(4);
    const run = createRun({ kind: 'CUSTOM', name: 'x', teams, myTeamIds: [teams[0].id, teams[1].id], legs: 1 });
    expect(run.myTeamIds).toHaveLength(2);
    const ended = playAll(run);
    expect(champion(ended)).toBe(standings(ended.teams, ended.fixtures)[0].teamId);
  });
});

describe('대회 저장 개수', () => {
  const at = (id: string, createdAt: string, finished: boolean): LeagueRun => ({
    v: 1,
    id,
    kind: 'CUSTOM',
    name: id,
    createdAt,
    myTeamIds: [],
    teams: fakeTeams(2),
    fixtures: [{ id: 'f', round: 0, stage: 'league', homeId: 't0', awayId: 't1', ...(finished && { score: { home: 1, away: 0 } }) }],
    legs: 1,
  });

  it('자리가 남으면 지울 대회 없음, 가득 차면 끝난 대회 중 가장 오래된 것 → 없으면 지우지 않고 가득 참', () => {
    const runs = Array.from({ length: MAX_LEAGUES - 1 }, (_, i) => at(`r${i + 1}`, `2026-01-${String(i + 1).padStart(2, '0')}`, false));
    expect(leagueToReplace(runs)).toBeUndefined();
    expect(isLeagueFull(runs)).toBe(false);
    const full = [...runs, at('r99', '2026-02-01', true), at('r98', '2026-01-31', true)].slice(1);
    expect(full).toHaveLength(MAX_LEAGUES);
    expect(leagueToReplace(full)!.id).toBe('r98');
    const allOpen = full.map((r) => ({ ...r, fixtures: [{ ...r.fixtures[0], score: undefined }] }));
    expect(leagueToReplace(allOpen)).toBeUndefined();
    expect(isLeagueFull(allOpen)).toBe(true);
  });
});

describe('대회 구단 데이터', () => {
  it('공식 대회 참가 구단은 모두 엠블럼 주소가 있다', () => {
    for (const club of [...EPL_2026_CLUBS, ...LALIGA_2026_CLUBS, ...UCL_2026_CLUBS]) {
      expect(clubCrest(club), club).toMatch(/^https:\/\/images\.fotmob\.com\//);
    }
  });
  it('월드컵 48개국 12개 조와 768장의 대회 전용 카드', () => {
    expect(NATIONS).toHaveLength(48);
    expect(NATIONS.map((nation) => nation.group).join('')).toBe([...('ABCDEFGHIJKL')].map((group) => group.repeat(4)).join(''));
    expect(NATIONS.map((nation) => nation.name).join('|')).toBe('멕시코|남아프리카 공화국|대한민국|체코|스위스|캐나다|보스니아 헤르체고비나|카타르|브라질|모로코|스코틀랜드|아이티|미국|오스트레일리아|파라과이|튀르키예|독일|코트디부아르|에콰도르|퀴라소|네덜란드|일본|스웨덴|튀니지|벨기에|이집트|이란|뉴질랜드|스페인|카보베르데|우루과이|사우디아라비아|프랑스|노르웨이|세네갈|이라크|아르헨티나|오스트리아|알제리|요르단|콜롬비아|포르투갈|콩고 민주 공화국|우즈베키스탄|잉글랜드|크로아티아|가나|파나마');
    expect(new Set(NATIONS.flatMap((nation) => nation.players.map((player) => player.name))).size).toBe(768);
    for (const nation of NATIONS) {
      expect(['GK', 'DF', 'MF', 'FW'].map((role) => nation.players.filter((player) => player.role === role).length), nation.name).toEqual([2, 5, 5, 4]);
      expect(REAL_PLAYERS.some((player) => player.club === nation.name)).toBe(false);
    }
  });

  it('EPL 승격과 강등, 챔스 36팀과 대회별 선수단', () => {
    expect(new Set(EPL_2026_CLUBS).size).toBe(20);
    expect(new Set(UCL_2026_CLUBS).size).toBe(36);
    expect(EPL_2026_CLUBS).toEqual(expect.arrayContaining(['헐 시티', '코번트리', '입스위치']));
    for (const relegated of ['울버햄프턴', '번리', '웨스트햄']) expect(EPL_2026_CLUBS).not.toContain(relegated);
    for (const club of [...EPL_2026_CLUBS, ...UCL_2026_CLUBS]) {
      const roster = REAL_PLAYERS.filter((player) => player.club === club);
      expect(roster.length, club).toBeGreaterThanOrEqual(16);
      expect(roster.some((player) => player.role === 'GK'), club).toBe(true);
    }
  });
  it('라리가 2026-27: 20개 구단, 강등 3팀 없음, 승격 3팀 포함, 구단마다 16명+·GK 1명+', () => {
    expect(LALIGA_2026_CLUBS).toHaveLength(20);
    for (const gone of ['레알 오비에도', '지로나', '마요르카']) expect(LALIGA_2026_CLUBS).not.toContain(gone);
    for (const up of ['라싱 산탄데르', '데포르티보 라코루냐', '말라가']) expect(LALIGA_2026_CLUBS).toContain(up);
    for (const club of LALIGA_2026_CLUBS) {
      const players = REAL_PLAYERS.filter((p) => p.club === club);
      expect(players.length, club).toBeGreaterThanOrEqual(16);
      expect(players.some((p) => p.role === 'GK'), club).toBe(true);
    }
  });

  it('이강인은 아틀레티코 마드리드 한 곳에만', () => {
    expect(REAL_PLAYERS.filter((p) => p.name === '이강인').map((p) => p.club)).toEqual(['아틀레티코 마드리드']);
  });

  it('실제 구단 팀은 4-3-3 선발 11명이 차고, 같은 구단은 같은 색', () => {
    const [a, b] = [clubTeams(LALIGA_2026_CLUBS), clubTeams(LALIGA_2026_CLUBS)];
    for (const t of a) expect(Object.values(t.lineup.slots).filter(Boolean), t.name).toHaveLength(11);
    expect(a.map((t) => t.color)).toEqual(b.map((t) => t.color));
    const run = playAll(createRun({ kind: 'LALIGA', name: '라리가', teams: a, myTeamIds: [], legs: 1 }));
    expect(run.fixtures).toHaveLength(190);
    expect(champion(run)).toBeDefined();
  });
});

describe('대회 저장 (store)', () => {
  it('가득 차면 진행 중 대회는 지우지 않고 Error, 내 경기 기록·관전 팀·자동 진행이 저장된다', () => {
    const [mine, ...rest] = fakeTeams(4);
    useStore.setState({ teams: [mine], leagueRuns: [] });
    const store = () => useStore.getState();
    const make = (i: number) => store().createLeague({ kind: 'CUSTOM', name: `리그${i}`, teams: [mine, ...rest], myTeamIds: [mine.id], legs: 1 });
    const ids = Array.from({ length: MAX_LEAGUES }, (_, i) => make(i));
    expect(() => make(99)).toThrow();
    expect(store().leagueRuns.map((r) => r.id)).toEqual(ids);
    store().simulateUntilWatched(ids[3]);
    expect(currentRound(store().leagueRuns[3])).toBe(0); // 1라운드에 내 팀(관전) 경기가 있어 그대로
    // 관전 팀을 비우고 끝까지 → 끝난 대회가 생기면 그것만 지운다
    store().setWatchTeams(ids[3], ['nope']);
    expect(store().leagueRuns[3].watchTeamIds).toEqual([]);
    store().simulateUntilWatched(ids[3]);
    expect(champion(store().leagueRuns[3])).toBeDefined();
    const newId = make(100);
    expect(store().leagueRuns.map((r) => r.id)).toEqual([...ids.filter((id) => id !== ids[3]), newId]);
    const run = store().leagueRuns[0];
    const my = nextWatchedFixture(run)!;
    // 직접 조정한 특성은 0~100 정수로 저장되고, 경기 기록 때 대회 복사본에도 반영된다
    const p = mine.players[0];
    const manual = { touches: 120, chancesCreated: -5, aerialWon: 33.6, defensiveActions: 50, goals: 99, shotAttempts: 0 };
    store().updatePlayer(mine.id, { ...p, traits: manual, traitSource: 'manual' });
    store().recordFixture(run.id, my.id, { home: 3, away: 1 });
    const copied = store().leagueRuns[0].teams.find((t) => t.id === mine.id)!.players.find((x) => x.id === p.id)!;
    expect(copied.traits).toEqual({ ...manual, touches: 100, chancesCreated: 0, aerialWon: 34 });
    expect(copied.traitSource).toBe('manual');
    expect(store().leagueRuns[0].fixtures.find((f) => f.id === my.id)!.score).toEqual({ home: 3, away: 1 });
    store().simulateRound(run.id);
    expect(currentRound(store().leagueRuns[0])).toBe(2);
    store().removeLeague(run.id);
    expect(store().leagueRuns).toHaveLength(MAX_LEAGUES - 1);
  });

  it('저장 데이터 불러올 때 v1·대회 종류·내 팀 있는 대회만, 최대 MAX_LEAGUES개', () => {
    const merge = useStore.persist.getOptions().merge!;
    const good = createRun({ kind: 'CUSTOM', name: 'x', teams: fakeTeams(4), myTeamIds: ['t0'], legs: 1 });
    const bad = [{ ...good, v: 2 }, { ...good, kind: 'MLS' }, { ...good, myTeamIds: [] }, { ...good, myTeamIds: undefined }, null, 'x'];
    const merged = merge({ leagueRuns: [good, ...bad, ...Array(MAX_LEAGUES).fill(good)] }, useStore.getState()) as ReturnType<typeof useStore.getState>;
    expect(merged.leagueRuns).toHaveLength(MAX_LEAGUES);
    expect(merged.leagueRuns.every((r) => r.v === 1)).toBe(true);
    // 관전 팀 형식이 틀리면 대회는 남기고 그 필드만 지운다 (→ 내 팀 중계)
    const odd = [{ ...good, watchTeamIds: 3 }, { ...good, watchTeamIds: [1] }, { ...good, watchTeamIds: ['t1'] }];
    const loaded = (merge({ leagueRuns: odd }, useStore.getState()) as ReturnType<typeof useStore.getState>).leagueRuns;
    expect(loaded.map((r) => r.watchTeamIds)).toEqual([undefined, undefined, ['t1']]);
    expect('watchTeamIds' in loaded[0]).toBe(false);
    expect((merge({ leagueRuns: 'broken' }, useStore.getState()) as ReturnType<typeof useStore.getState>).leagueRuns).toEqual([]);
  });
});
