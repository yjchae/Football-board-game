import {
  eventId,
  scoreOf,
  teamPower,
  type MatchEngine,
  type SegmentContext,
  type SegmentResult,
  type SideContext,
} from './match';
import {
  AMBIENCE,
  BUILD_UP,
  chooseGoalStyle,
  Commentator,
  CORNER,
  FOUL,
  goalSituation,
  goalText,
  INJURY,
  MISS,
  OFFSIDE,
  OWN_GOAL,
  PK_MISS,
  PK_SAVE,
  RED,
  SAVE,
  SHOT_ON_TARGET,
  summaryText,
  TACTIC_LINES,
  summaryTitle,
  YELLOW,
  type Localized,
  type SummaryVars,
} from './commentary';
import { analyzeTactic, tacticModifiers, type Modifiers, type ParsedTactic } from './tactics';
import { traitSource, traitsOf } from './playerFactory';
import type { MatchEvent, Player, PlayerTraits, Role, Side } from './types';

// ─────────────────────────────────────────────
// 오프라인 엔진: AI 키가 없거나 AI 호출이 실패했을 때 쓰는
// 능력치 기반 확률 시뮬레이터. (테스트를 위해 난수 함수 주입 가능)
//   1단계 planSegment: 능력치로 '무슨 일이' 일어날지 정한다
//   2단계 narrate:     시간 순서대로 점수 상황을 따라가며 해설을 붙인다
// 감독 전술 노트는 1단계의 확률 기준값·배율만 바꾼다. rng() 호출 순서는 그대로라서
// 두 팀 모두 균형(전술 없음)이면 같은 시드에서 예전과 완전히 같은 경기가 나온다.
// ─────────────────────────────────────────────

type Rng = () => number;

/** 시드 고정 난수 (테스트 재현용) */
export function seededRng(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const pickOne = <T,>(arr: T[], rng: Rng): T => arr[Math.floor(rng() * arr.length)];

/** 특성 값(0~100)에 비례해 한 명 고른다: 가중치 0.5~1.5배. rng()는 pickOne처럼 한 번만 쓴다 */
function pickWeighted(list: Player[], trait: keyof PlayerTraits, rng: Rng): Player {
  const weights = list.map((p) => 0.5 + traitsOf(p)[trait] / 100);
  let r = rng() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) {
    r -= weights[i];
    if (r < 0) return list[i];
  }
  return list[list.length - 1];
}

/** trait를 주면 그 특성이 높은 선수가 더 자주 뽑힌다 (없으면 균등) */
function pickPlayer(ctx: SideContext, roles: Role[], rng: Rng, excludeId?: string, trait?: keyof PlayerTraits): Player | undefined {
  const field = ctx.onPitch.filter((fp) => fp.player.id !== excludeId);
  const pool = field.filter((fp) => roles.includes(fp.slotRole)).map((fp) => fp.player);
  const fallback = field.filter((fp) => fp.slotRole !== 'GK').map((fp) => fp.player);
  const list = pool.length ? pool : fallback;
  if (!list.length) return undefined;
  return trait ? pickWeighted(list, trait, rng) : pickOne(list, rng);
}

/**
 * 슈터의 득점 특성 → 골 확률 배율 (득점 50 = 1배, 0~100 → 0.85~1.15배).
 * 선수별 기록 근거가 있는 값('searched'·'recalled')과 사용자가 직접 조정한 값('manual')만 반영한다.
 * 스타일 근사('styled')는 근거가 없고, 추정('estimated')은 능력치에서 나와 팀 전력(teamPower)에 이미 들어 있으므로 1배.
 */
const finishing = (shooter: Player) => {
  const source = traitSource(shooter);
  return source === 'searched' || source === 'recalled' || source === 'manual' ? 0.85 + (traitsOf(shooter).goals / 100) * 0.3 : 1;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// 1단계에서 정하는 "무슨 일이 일어났는지" (아직 문장 없음)
type Plan =
  | { kind: 'goal'; minute: number; side: Side; shooter: Player; assist?: Player; keeper?: Player }
  | { kind: 'ownGoal'; minute: number; side: Side; defender: Player }
  | { kind: 'saved'; minute: number; side: Side; shooter: Player; keeper: Player; defender: Player; penalty: boolean }
  | { kind: 'miss'; minute: number; side: Side; shooter: Player; defender: Player; midfielder: Player; penalty: boolean }
  | { kind: 'card'; minute: number; side: Side; type: 'foul' | 'yellow' | 'red'; player: Player }
  | { kind: 'injury' | 'corner' | 'offside' | 'mood'; minute: number; side: Side; player: Player };

const other = (side: Side): Side => (side === 'home' ? 'away' : 'home');

/** 세 언어 해설 → 이벤트의 text(한국어) / textEn(영어) / textId(인도네시아어) */
const says = (line: Localized) => ({ text: line.ko, textEn: line.en, textId: line.id });

export function createLocalEngine(rng: Rng = Math.random): MatchEngine {
  // 경기 하나 동안 같은 해설자가 문장 반복을 기억한다
  const voice = new Commentator(rng);

  return {
    label: '오프라인 엔진',
    async simulateSegment(ctx: SegmentContext): Promise<SegmentResult> {
      const tactics = { home: analyzeTactic(ctx.home.tactic), away: analyzeTactic(ctx.away.tactic) };
      const plans = planSegment(ctx, sideModifiers(tactics), rng);
      plans.sort((a, b) => a.minute - b.minute);
      const events = narrate(plans, ctx, tactics, voice, rng);
      const result: SegmentResult = { events };
      if (ctx.isLastOfHalf) result.summary = localSummary(ctx, events, voice);
      return result;
    },
  };
}

// ─────────────── 1단계: 능력치로 사건 정하기 ───────────────

type Tactics = Record<Side, ParsedTactic>;

/** 상성 계산에 두 팀 정보가 모두 필요해서 구간 시작 때 함께 계산한다 */
function sideModifiers(t: Tactics): Record<Side, Modifiers> {
  return { home: tacticModifiers(t.home, t.away), away: tacticModifiers(t.away, t.home) };
}

function planSegment(ctx: SegmentContext, mods: Record<Side, Modifiers>, rng: Rng): Plan[] {
  const { start, end } = ctx.segment;
  const minute = () => start + 1 + Math.floor(rng() * (end - start));
  const plans: Plan[] = [];

  for (const side of ['home', 'away'] as Side[]) {
    const me = ctx[side];
    const opp = ctx[other(side)];
    const my = teamPower(me);
    const their = teamPower(opp);
    const keeper = opp.onPitch.find((fp) => fp.slotRole === 'GK')?.player;
    const defender = () => pickPlayer(opp, ['DF'], rng, undefined, 'defensiveActions');
    // 전술 보정 (S = 우리 팀, O = 상대 팀). 균형이면 controlAdd 0, 배율 1 → 기존 식과 같다
    const S = mods[side];
    const O = mods[other(side)];

    // 중원 싸움이 기회 수를 결정
    const control = clamp(0.5 + (my.midfield - their.midfield) / 120 + (S.controlAdd - O.controlAdd), 0.25, 0.75);
    const chanceMul = clamp(S.chancesMul * O.concedeMul, 0.75, 1.3);
    const chances = Math.round((0.4 + control * 2 + rng() * 1.2) * chanceMul);
    const goalAdd = clamp(S.goalAdd + O.concedeGoalAdd, -0.03, 0.03);

    for (let i = 0; i < chances; i++) {
      const shooter = pickPlayer(me, ['FW', 'FW', 'MF'], rng, undefined, 'shotAttempts');
      if (!shooter) continue;
      const baseChance = clamp(0.12 + (my.attack - (their.defense + their.keeper) / 2) / 200, 0.04, 0.3);
      const goalChance = clamp((baseChance + goalAdd) * finishing(shooter), 0.04, 0.3);
      const roll = rng();
      const m = minute();

      if (roll < goalChance) {
        // 골 중 일부는 상대 수비수의 자책골 (골 확률 자체는 그대로)
        const og = rng() < 0.05 ? defender() : undefined;
        if (og) plans.push({ kind: 'ownGoal', minute: m, side, defender: og });
        else plans.push({ kind: 'goal', minute: m, side, shooter, assist: pickPlayer(me, ['MF', 'FW'], rng, shooter.id, 'chancesCreated'), keeper });
      } else if (roll < goalChance + 0.25 && keeper) {
        // 막힌 슈팅 일부는 골키퍼가 막아낸 페널티킥
        plans.push({ kind: 'saved', minute: m, side, shooter, keeper, defender: defender() ?? keeper, penalty: rng() < 0.005 });
      } else {
        const d = defender() ?? keeper ?? shooter;
        // 패스를 주는 선수는 슈팅한 선수와 다른 사람으로
        const passer =
          pickPlayer(me, ['MF'], rng, shooter.id, 'chancesCreated') ?? pickPlayer(me, ['DF', 'FW'], rng, shooter.id, 'chancesCreated') ?? shooter;
        // 빗나간 슈팅 일부는 페널티킥 실축
        plans.push({ kind: 'miss', minute: m, side, shooter, defender: d, midfielder: passer, penalty: rng() < 0.005 });
      }
    }

    const anyone = () => pickPlayer(me, ['DF', 'MF', 'FW'], rng);
    const p1 = anyone();
    if (p1 && rng() < Math.min(0.75, 0.5 * S.cornerMul)) plans.push({ kind: 'corner', minute: minute(), side, player: pickPlayer(me, ['MF'], rng, undefined, 'chancesCreated') ?? p1 });
    const fw = pickPlayer(me, ['FW'], rng);
    if (fw && rng() < Math.min(0.35, 0.2 * S.offsideMul)) plans.push({ kind: 'offside', minute: minute(), side, player: fw });

    const fouler = pickPlayer(me, ['DF', 'MF'], rng, undefined, 'defensiveActions');
    if (fouler && rng() < Math.min(0.6, 0.45 * S.foulMul)) {
      const r = rng();
      const type = r < 0.04 * S.cardMul ? 'red' : r < 0.3 * S.cardMul ? 'yellow' : 'foul';
      plans.push({ kind: 'card', minute: minute(), side, player: fouler, type });
    }
    const hurt = anyone();
    if (hurt && rng() < 0.06) plans.push({ kind: 'injury', minute: minute(), side, player: hurt });
  }

  // 분위기 해설은 구간당 최대 1개
  const moodSide: Side = rng() < 0.5 ? 'home' : 'away';
  const moodPlayer = pickPlayer(ctx[moodSide], ['DF', 'MF', 'FW'], rng);
  if (moodPlayer && rng() < 0.45) plans.push({ kind: 'mood', minute: minute(), side: moodSide, player: moodPlayer });
  return plans;
}

// ─────────────── 2단계: 시간 순서대로 해설 붙이기 ───────────────

/**
 * 전술이 있는 팀의 공격 전개 문장 하나를 전술 해설로 바꿀지 정한다.
 * 하프의 첫·마지막 구간에서 팀당 1번씩만 → 팀·하프당 최대 2번.
 * 문장은 분(minute)으로 고르므로 rng()를 쓰지 않는다 (난수 순서 보존).
 */
function tacticLine(t: ParsedTactic, ctx: SegmentContext, minute: number, vars: { team: string; s: string }): Localized | undefined {
  const middleOfHalf = ctx.segment.start % 45 === 15;
  const key = t.keys[minute % Math.max(1, t.keys.length)];
  if (middleOfHalf || !key || key === 'balanced') return undefined;
  const lines = TACTIC_LINES[key];
  return lines[minute % lines.length](vars);
}

function narrate(plans: Plan[], ctx: SegmentContext, tactics: Tactics, voice: Commentator, rng: Rng): MatchEvent[] {
  const score = { ...ctx.score };
  // 이번 구간에 전술 해설을 이미 쓴 팀
  const toldTactic = new Set<Side>();
  // 이번 경기 득점 기록 (해트트릭 판단용)
  const goalsBy = new Map<string, number>();
  for (const e of ctx.history) if (e.type === 'goal' && e.playerId) goalsBy.set(e.playerId, (goalsBy.get(e.playerId) ?? 0) + 1);

  const events: MatchEvent[] = [];
  const push = (e: Omit<MatchEvent, 'id'>) => events.push({ id: eventId(), ...e });

  for (const p of plans) {
    const team = ctx[p.side].teamName;
    const shotVars = (shooter: Player, keeper: Player, defender: Player) => ({ s: shooter.name, k: keeper.name, d: defender.name, team });

    switch (p.kind) {
      case 'goal': {
        const before = { mine: score[p.side], theirs: score[other(p.side)] };
        score[p.side] += 1;
        const count = (goalsBy.get(p.shooter.id) ?? 0) + 1;
        goalsBy.set(p.shooter.id, count);
        const line = goalText(voice, {
          shooter: p.shooter,
          assist: p.assist,
          keeper: p.keeper,
          team,
          style: chooseGoalStyle(p.shooter, rng),
          situation: goalSituation(before),
          scorerGoals: count,
          minute: p.minute,
          scoreText: `${score.home}:${score.away}`,
        });
        push({ minute: p.minute, type: 'goal', side: p.side, playerId: p.shooter.id, assistId: p.assist?.id, ...says(line), highlight: true });
        break;
      }
      case 'ownGoal': {
        score[p.side] += 1;
        const v = { d: p.defender.name, team, other: ctx[other(p.side)].teamName, score: `${score.home}:${score.away}` };
        push({ minute: p.minute, type: 'goal', side: p.side, ...says(voice.pick('owngoal', OWN_GOAL, v)), highlight: true });
        break;
      }
      case 'saved': {
        const v = shotVars(p.shooter, p.keeper, p.defender);
        if (p.penalty) {
          push({ minute: p.minute, type: 'save', side: other(p.side), playerId: p.keeper.id, ...says(voice.pick('pk-save', PK_SAVE, v)), highlight: true });
          break;
        }
        push({ minute: p.minute, type: 'shot', side: p.side, playerId: p.shooter.id, ...says(voice.pick('shot', SHOT_ON_TARGET, v)), highlight: false });
        push({ minute: p.minute, type: 'save', side: other(p.side), playerId: p.keeper.id, ...says(voice.pick('save', SAVE, v)), highlight: rng() < 0.4 });
        break;
      }
      case 'miss': {
        const v = { ...shotVars(p.shooter, p.defender, p.defender), m: p.midfielder.name };
        if (p.penalty) {
          push({ minute: p.minute, type: 'shot', side: p.side, playerId: p.shooter.id, ...says(voice.pick('pk-miss', PK_MISS, v)), highlight: true });
          break;
        }
        const buildUp = rng() < 0.35;
        let line = buildUp ? voice.pick('build', BUILD_UP, v) : voice.pick('miss', MISS, v);
        // 해설자는 원래대로 문장을 고른 뒤(난수 소비 동일), 전술 해설로 바꿔 끼운다
        const told = buildUp && !toldTactic.has(p.side) ? tacticLine(tactics[p.side], ctx, p.minute, v) : undefined;
        if (told) {
          line = told;
          toldTactic.add(p.side);
        }
        push({ minute: p.minute, type: buildUp ? 'chance' : 'shot', side: p.side, playerId: p.shooter.id, ...says(line), highlight: false });
        break;
      }
      case 'card': {
        const v = { team, p: p.player.name };
        const lines = p.type === 'red' ? RED : p.type === 'yellow' ? YELLOW : FOUL;
        push({ minute: p.minute, type: p.type, side: p.side, playerId: p.player.id, ...says(voice.pick(p.type, lines, v)), highlight: p.type === 'red' });
        break;
      }
      case 'corner':
      case 'offside':
      case 'injury': {
        const lines = { corner: CORNER, offside: OFFSIDE, injury: INJURY }[p.kind];
        push({ minute: p.minute, type: p.kind, side: p.side, playerId: p.player.id, ...says(voice.pick(p.kind, lines, { team, p: p.player.name })), highlight: false });
        break;
      }
      case 'mood': {
        const v = { team, other: ctx[other(p.side)].teamName, p: p.player.name };
        push({ minute: p.minute, type: 'info', side: null, ...says(voice.pick('mood', AMBIENCE, v)), highlight: false });
        break;
      }
    }
  }
  return events;
}

// ─────────────── 하프 정리 ───────────────

function localSummary(ctx: SegmentContext, newEvents: MatchEvent[], voice: Commentator) {
  const all = [...ctx.history, ...newEvents];
  const half = ctx.segment.half;
  const halfEvents = all.filter((e) => (half === 1 ? e.minute <= 45 : e.minute > 45));
  const score = scoreOf(all);
  const home = ctx.home.teamName;
  const away = ctx.away.teamName;

  // MVP: 이번 하프 최다 득점자
  const scorerCount = new Map<string, number>();
  for (const g of halfEvents) if (g.type === 'goal' && g.playerId) scorerCount.set(g.playerId, (scorerCount.get(g.playerId) ?? 0) + 1);
  const [mvpPlayerId, mvpGoals = 0] = [...scorerCount.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];

  // 가장 많이 막은 골키퍼
  const saveCount = new Map<string, number>();
  for (const e of halfEvents) if (e.type === 'save' && e.playerId) saveCount.set(e.playerId, (saveCount.get(e.playerId) ?? 0) + 1);
  const [keeperId, saves = 0] = [...saveCount.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];

  // 경기장·벤치 선수에서 이름 찾기 (이미 교체되어 나간 선수는 이름 생략)
  const everyone = [ctx.home, ctx.away].flatMap((t) => [...t.onPitch.map((f) => f.player), ...t.bench]);
  const nameOf = (id?: string) => everyone.find((p) => p.id === id)?.name;

  const vars: SummaryVars = {
    half: half === 1 ? '전반전' : '후반전',
    home,
    away,
    hs: score.home,
    as: score.away,
    leader: score.home === score.away ? undefined : score.home > score.away ? home : away,
    trailer: score.home === score.away ? undefined : score.home > score.away ? away : home,
    mvp: nameOf(mvpPlayerId),
    mvpGoals,
    shots: halfEvents.filter((e) => e.type === 'shot' || e.type === 'goal').length,
    saves,
    topKeeper: nameOf(keeperId),
  };
  const title = summaryTitle(voice, vars);
  const text = summaryText(voice, vars);
  return { title: title.ko, titleEn: title.en, titleId: title.id, text: text.ko, textEn: text.en, textId: text.id, mvpPlayerId };
}
