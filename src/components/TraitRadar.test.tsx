import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { statsFromOverall } from '../domain/playerFactory';
import { TraitRadar } from './TraitRadar';

const scanned = { name: '스캔 선수', position: 'ST', stats: statsFromOverall('FW', 80) };
const srItems = (html: string) => [...html.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1].replace(/<!-- -->/g, ''));

describe('TraitRadar', () => {
  it('6축을 12시부터 시계방향으로, 추정 선수는 "추정"', () => {
    const html = renderToString(<TraitRadar player={scanned} />);
    const items = srItems(html);
    expect(items.map((t) => t.replace(/ \d+%$/, ''))).toEqual(['터치', '기회 창출', '공중볼 경합 성공', '수비적 행동', '득점', '슛 시도']);
    expect(html).toContain('추정');
    expect(html).toContain('실제 기록이 없어');
    expect(html).not.toContain('새 선수');
  });

  it('특성 표 값이 있는 선수: 표에 없는 이름은 "추정"(스타일 근사), 값은 0~100으로 자른다', () => {
    const html = renderToString(<TraitRadar player={{ ...scanned, traits: { touches: 150, chancesCreated: -5, aerialWon: 0, defensiveActions: 50, goals: 99, shotAttempts: 1 } }} />);
    expect(srItems(html)).toEqual(['터치 100%', '기회 창출 0%', '공중볼 경합 성공 0%', '수비적 행동 50%', '득점 99%', '슛 시도 1%']);
    expect(html).toContain('추정');
    expect(html).toContain('포지션과 플레이 스타일로');
    expect(html).not.toContain('실측');
  });

  it('기억 근사 선수는 "기록 참고"', () => {
    const html = renderToString(<TraitRadar player={{ ...scanned, name: '엘링 홀란', traitSource: 'recalled', traits: { touches: 8, chancesCreated: 35, aerialWon: 88, defensiveActions: 10, goals: 100, shotAttempts: 99 } }} />);
    expect(html).toContain('기록 참고');
    expect(html).toContain('출처 미확인');
    expect(html).toContain('trait-radar__badge--accent');
  });

  it('비교 모드는 점선 다각형과 범례, 두 값을 읽어 준다', () => {
    const html = renderToString(<TraitRadar player={scanned} compare={{ ...scanned, position: 'CB' }} />);
    expect(html).toContain('trait-radar__compare');
    expect(html).toContain('━ 새 선수 · ┅ 내보낼 선수');
    expect(srItems(html)[0]).toMatch(/^터치 새 선수 \d+%, 내보낼 선수 \d+%$/);
  });
});
