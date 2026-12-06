import { traitSource, traitsOf } from '../domain/playerFactory';
import type { Player, PlayerTraits, TraitSource } from '../domain/types';

// ─────────────────────────────────────────────
// 선수 특성 6축 육각 레이더 (SVG 직접, 같은 포지션 백분위 0~100)
// compare가 있으면 점선 다각형을 겹쳐 그린다 (이적시장: 새 선수 vs 내보낼 선수)
// ─────────────────────────────────────────────

type TraitPlayer = Pick<Player, 'name' | 'stats' | 'position' | 'traits' | 'traitSource'>;

/** 12시부터 시계방향 */
export const AXES: [keyof PlayerTraits, string[]][] = [
  ['touches', ['터치']],
  ['chancesCreated', ['기회 창출']],
  ['aerialWon', ['공중볼 경합', '성공']],
  ['defensiveActions', ['수비적 행동']],
  ['goals', ['득점']],
  ['shotAttempts', ['슛 시도']],
];
const C = 150;
const R = 72;
const LINE = 15;

export const clamp = (v: number) => Math.min(100, Math.max(0, Math.round(v)));
const angle = (i: number) => ((-90 + 60 * i) * Math.PI) / 180;
const at = (i: number, r: number) => [C + r * Math.cos(angle(i)), C + r * Math.sin(angle(i))];
const polygon = (values: number[]) => values.map((v, i) => at(i, (R * v) / 100).join(',')).join(' ');
const valuesOf = (t: PlayerTraits) => AXES.map(([k]) => clamp(t[k]));

/** 근거 수준 → [배지, 배지 색, 출처 줄] */
const SOURCE: Record<TraitSource | 'estimated', [string, string, string]> = {
  searched: ['기록 확인', 'ok', '공개 시즌 기록을 확인해 같은 포지션 대비로 환산한 값이에요.'],
  recalled: ['기록 참고', 'accent', '알려진 시즌 기록을 바탕으로 근사한 값이에요(출처 미확인).'],
  styled: ['추정', 'warn', '포지션과 플레이 스타일로 근사한 값이에요.'],
  manual: ['직접 조정', 'accent', '직접 조정한 값이에요.'],
  estimated: ['추정', 'warn', '실제 기록이 없어 능력치와 포지션으로 추정한 값이에요.'],
};

export function TraitRadar({ player, compare }: { player: TraitPlayer; compare?: TraitPlayer }) {
  const values = valuesOf(traitsOf(player));
  const other = compare && valuesOf(traitsOf(compare));
  const [badge, tone, source] = SOURCE[traitSource(player)];

  return (
    <figure className="trait-radar" data-testid="trait-radar">
      <div className="trait-radar__head">
        <h4>선수 특성</h4>
        <span className={`badge trait-radar__badge--${tone}`}>{badge}</span>
      </div>
      <p className="muted small">같은 포지션 선수와 비교한 백분위</p>
      <svg viewBox="0 0 300 300" aria-hidden="true">
        {[25, 50, 75, 100].map((v) => (
          <polygon key={v} className="trait-radar__grid" points={polygon(AXES.map(() => v))} />
        ))}
        {AXES.map(([k], i) => {
          const [x, y] = at(i, R);
          return <line key={k} className="trait-radar__grid" x1={C} y1={C} x2={x} y2={y} />;
        })}
        <polygon className="trait-radar__value" points={polygon(values)} />
        {other && <polygon className="trait-radar__compare" points={polygon(other)} />}
        {AXES.map(([k, lines], i) => {
          const [x, y] = at(i, R + 12);
          const rows = lines.length + 1;
          const side = Math.abs(x - C) < 1 ? 'middle' : x > C ? 'start' : 'end';
          // 위 꼭짓점은 글자를 위로, 아래 꼭짓점은 아래로, 옆은 가운데 맞춤
          const top = i === 0 ? y - rows * LINE + 11 : i === 3 ? y + 13 : y - (rows * LINE) / 2 + 11;
          return (
            <text key={k} x={x} y={top} textAnchor={side} className="trait-radar__label">
              {lines.map((l, j) => (
                <tspan key={l} x={x} dy={j ? LINE : 0}>{l}</tspan>
              ))}
              <tspan x={x} dy={LINE} className="trait-radar__num">{values[i]}%</tspan>
            </text>
          );
        })}
      </svg>
      {other && <p className="muted small center">━ 새 선수 · ┅ 내보낼 선수</p>}
      <ul className="sr-only">
        {AXES.map(([k, lines], i) => (
          <li key={k}>
            {lines.join(' ')} {other ? `새 선수 ${values[i]}%, 내보낼 선수 ${other[i]}%` : `${values[i]}%`}
          </li>
        ))}
      </ul>
      <figcaption className="muted small">
        {source}{' '}
        슛 시도가 높으면 슈팅 장면에, 기회 창출이 높으면 도움·패스·코너킥 장면에, 수비적 행동이 높으면 수비 장면에 더 자주 나와요. 기록 기반(확인·참고)이거나 직접 조정한 득점은 골 확률에도 반영돼요.
      </figcaption>
    </figure>
  );
}
