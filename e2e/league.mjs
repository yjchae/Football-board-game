// ─────────────────────────────────────────────
// QA: 선수 특성 레이더 + 🏆 리그 탭 (라리가 대회·나만의 리그) — 360px 폰 화면
// 실행: npm run build && npx vite preview --port 4173 & node e2e/league.mjs
// ─────────────────────────────────────────────
import { mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const pw = await import('playwright').catch(() => {
  const globalRoot = execSync('npm root -g').toString().trim();
  return import(pathToFileURL(`${globalRoot}/playwright/index.js`).href);
});
const { chromium } = pw.default ?? pw;

const URL = process.env.APP_URL ?? 'http://localhost:4173/';
const OUT = 'e2e/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const errors = [];
const fail = (msg) => {
  throw new Error(msg);
};

const context = await browser.newContext({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true });
const page = await context.newPage();
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
page.on('dialog', (d) => d.accept());
await page.addInitScript(() => {
  if (!localStorage.getItem('card-football-v1')) {
    localStorage.setItem('card-football-v1', JSON.stringify({ state: { teams: [], settings: { playbackMs: 40, voice: false, sfx: false } }, version: 0 }));
  }
});
await page.goto(URL);
const shot = (n) => page.screenshot({ path: `${OUT}/league-${n}.png` });
const noHScroll = async (where) => {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (over > 0) fail(`${where}: 가로 스크롤 ${over}px`);
};

// 1) 선수 수정 창 레이더 (새 등록 창에는 없음)
await page.getByText('연습용 팀 2개 불러오기').click();
await page.getByText('한별').first().click();
const radar = page.getByTestId('trait-radar');
await radar.waitFor();
const axes = await radar.locator('ul.sr-only li').allInnerTexts();
if (axes.length !== 6 || !/^터치 \d+%$/.test(axes[0])) fail(`레이더 축 이상: ${axes}`);
if (!(await radar.getByText('추정', { exact: true }).isVisible())) fail('연습용 선수는 "추정"이어야 함');
await shot('01-radar');
// 특성 직접 조정: 슬라이더 6개, 움직이면 "직접 조정", 되돌리기 → "추정"
const traitSliders = page.getByTestId('trait-sliders').locator('input[type=range]');
if ((await traitSliders.count()) !== 6) fail('특성 슬라이더 6개여야 함');
const firstLabel = await page.getByTestId('trait-sliders').locator('label').first().innerText();
if (firstLabel.replace(/\s+/g, ' ') !== axes[0]) fail(`슬라이더 값이 레이더와 달라요: ${firstLabel} / ${axes[0]}`);
const traitReset = page.getByTestId('trait-reset');
if (!(await traitReset.isDisabled())) fail('연 직후 되돌리기는 disabled');
await traitSliders.first().fill('90');
await radar.getByText('직접 조정', { exact: true }).waitFor();
if (!(await radar.locator('ul.sr-only li').first().innerText()).includes('90%')) fail('레이더가 슬라이더 값을 따라가야 함');
await traitReset.click();
await radar.getByText('추정', { exact: true }).waitFor();
if (!(await traitReset.isDisabled())) fail('되돌린 뒤 되돌리기는 disabled');
await page.getByRole('button', { name: '닫기', exact: true }).click();
await page.getByText('선수 등록').click();
if (await page.getByTestId('trait-radar').count()) fail('새 등록 창에 레이더가 있으면 안 됨');
if (await page.getByTestId('trait-sliders').count()) fail('새 등록 창에 특성 슬라이더가 있으면 안 됨');
await page.getByRole('button', { name: '닫기', exact: true }).click();

// 2) NAV 4개 한 줄 + 리그 빈 화면
const navTops = await page.locator('.nav button').evaluateAll((bs) => bs.map((b) => b.getBoundingClientRect().top));
if (navTops.length !== 4 || new Set(navTops).size !== 1) fail(`NAV가 한 줄이 아님: ${navTops}`);
await page.getByRole('button', { name: '🏆 리그' }).click();
await page.getByText('아직 만든 대회가 없어요').waitFor();
await noHScroll('리그 빈 화면');

// 3) 라리가 대회 만들기 → 결과만 보기 → 순위표 반영
await page.getByTestId('league-new').click();
for (const kind of ['EPL', 'UCL', 'WC']) {
  if (!(await page.getByTestId('league-kind-' + kind).isEnabled())) fail(kind + ' 대회를 만들 수 있어야 함');
}
await page.getByTestId('league-kind-LALIGA').click();
await page.getByTestId('league-search').fill('아틀레티코');
await page.getByTestId('league-real-list').getByRole('button', { name: /아틀레티코 마드리드/ }).click();
await page.getByTestId('league-next-step').click();
await page.getByText('단판 · 팀당 19경기').waitFor();
await page.getByText('홈·원정 · 팀당 38경기').waitFor();
await page.getByTestId('league-create').click();
await page.getByTestId('league-next').waitFor();
await shot('02-run');
await page.getByTestId('league-quick').click();
await page.getByRole('status').filter({ hasText: '같은 라운드 다른 경기 9개' }).waitFor();
const played = await page.getByTestId('league-standings').locator('tbody tr td:nth-child(3)').allInnerTexts();
if (played.length !== 20 || played.some((p) => p !== '1')) fail(`1라운드 후 모든 팀 1경기여야 함: ${played}`);
const meRow = await page.getByTestId('league-standings').locator('tr.is-me').innerText();
if (!meRow.includes('아틀레티코')) fail('내 팀 행 강조 없음');
await noHScroll('순위표');
await shot('03-standings');

// 4) 내 경기 직접 → 종료 → 대회로 돌아가기 → 2경기 반영
await page.getByTestId('league-play').click();
await page.getByRole('button', { name: '🎉 킥오프!' }).click();
const resumeBtn = page.getByRole('button', { name: '▶ 경기 재개' });
for (let i = 0; i < 400 && !(await page.getByTestId('final').isVisible()); i++) {
  if (await resumeBtn.isVisible()) await resumeBtn.click();
  if (await page.getByTestId('start-second-half').isVisible()) await page.getByTestId('start-second-half').click();
  await page.waitForTimeout(250);
}
await page.getByRole('button', { name: '🏆 대회로 돌아가기' }).click();
await page.getByTestId('league-run').waitFor();
await page.getByRole('status').filter({ hasText: '같은 라운드 다른 경기 9개' }).waitFor();
const played2 = await page.getByTestId('league-standings').locator('tbody tr td:nth-child(3)').allInnerTexts();
if (played2.some((p) => p !== '2')) fail(`2라운드 후 모든 팀 2경기여야 함: ${played2}`);

// 4-1) 중계 팀: 기본은 내 팀 → 다른 팀으로 바꾸면 그 팀 경기가 다음 중계 경기, 결과 배너는 중립
const watch = page.getByTestId('league-watch');
if (await watch.evaluate((d) => d.open)) fail('중계 팀 패널은 기본 닫힘');
if (!(await watch.locator('summary').innerText()).includes('📺 중계로 볼 팀 · 아틀레티코 마드리드')) fail('기존 중계 팀 요약 이상');
await watch.locator('summary').click();
const watchRows = watch.locator('.market-list button');
if (!(await watchRows.first().innerText()).includes('내 팀 · ')) fail('중계 팀 목록 첫 행은 내 팀');
await watch.getByTestId('league-watch-search').fill('없는팀');
await watch.getByText('조건에 맞는 팀이 없어요.').waitFor();
await watch.getByTestId('league-watch-search').fill('레알 마드리드');
await watchRows.first().click();
if ((await watchRows.first().getAttribute('aria-pressed')) !== 'true') fail('중계 팀 토글 aria-pressed');
await watch.getByRole('button', { name: '아틀레티코 마드리드 빼기' }).click();
await page.getByTestId('league-next').getByText('레알 마드리드').waitFor();
await page.getByTestId('league-next').getByText('중계하지 않는 경기는 자동으로 결과가 나와요.').waitFor();
if (!(await page.getByTestId('league-next').innerText()).includes('다음 중계 경기 · ')) fail('카드 머리글');
// 레알이 하필 내 팀(아틀레티코)과 붙는 라운드면 내 팀 배너가 맞으므로 중립 검사는 건너뛴다
const vsMine = (await page.getByTestId('league-next').innerText()).includes('아틀레티코');
await page.getByTestId('league-quick').click();
const neutral = page.locator('.league-banner');
await neutral.waitFor();
if (!vsMine) {
  if (!(await neutral.innerText()).includes('경기 종료')) fail('중립 배너는 "경기 종료"');
  if (/승리|패배|무승부|탈락했어요/.test(await neutral.innerText())) fail('중립 배너에 1인칭 문구');
  if (await page.locator('.league-banner.status--ok, .league-banner.status--error').count()) fail('중립 배너 색');
}
await page.waitForTimeout(500); // IndexedDB 저장(비동기)을 기다린 뒤 새로고침
await page.reload();
await page.getByRole('button', { name: '🏆 리그' }).click();
await page.getByText('이어서 하기').first().waitFor();
await page.getByText('치른 경기 30/190').waitFor();
await page.getByRole('button', { name: /라리가/ }).click();
await page.getByTestId('league-next').getByText('레알 마드리드').waitFor();
// 중계 팀 0개 → 대회 끝까지 결과 보기 → 우승
await page.getByTestId('league-watch').locator('summary').click();
await page.getByRole('button', { name: '레알 마드리드 빼기' }).click();
if (await page.getByTestId('league-next').count()) fail('중계 팀 0개면 다음 경기 카드 없음');
await page.getByTestId('league-skip-to-watch').filter({ hasText: '⏭ 대회 끝까지 결과 보기' }).click();
await page.getByTestId('league-champion').waitFor();
if (await page.getByTestId('league-watch').count()) fail('끝난 대회에는 중계 패널 없음');

// 5) 나만의 리그: 내 팀 2 + 실제 구단 2 = 4팀
await page.getByRole('button', { name: '← 대회 목록' }).click();
await page.getByText('저장된 대회 1/10').waitFor();
await page.getByTestId('league-new').click();
await page.getByTestId('league-kind-CUSTOM').click();
await page.getByTestId('league-name').fill('동네 리그');
for (const b of await page.getByTestId('league-my-list').getByRole('button').all()) await b.click();
const real = page.getByTestId('league-real-list').getByRole('button');
await real.nth(0).click();
if (!(await page.getByTestId('league-next-step').isDisabled())) fail('3팀이면 [다음] disabled여야 함');
await page.getByRole('radio', { name: '국가대표' }).click();
await real.filter({ hasText: '대한민국' }).click();
await page.getByTestId('league-next-step').click();
await page.getByText('단판 · 팀당 3경기').waitFor();
await page.getByTestId('league-create').click();
await page.getByRole('heading', { name: /동네 리그/ }).waitFor();
const rows = await page.getByTestId('league-standings').locator('tbody tr').count();
if (rows !== 4) fail(`나만의 리그 4팀이어야 함: ${rows}`);
await noHScroll('나만의 리그');
await shot('04-custom');

// 6) 새로고침 후 유지 + 삭제
await page.reload();
await page.getByRole('button', { name: '🏆 리그' }).click();
await page.getByText('저장된 대회 2/10').waitFor();
await page.getByRole('button', { name: /동네 리그/ }).click();
await page.getByTestId('league-delete').click();
await page.getByText('저장된 대회 1/10').waitFor();

for (const [kind, team, count] of [['EPL', '코번트리', 20], ['UCL', '코모', 36], ['WC', '대한민국', 48]]) {
  await page.getByTestId('league-new').click();
  await page.getByTestId('league-kind-' + kind).click();
  const candidates = page.getByTestId('league-real-list').getByRole('button');
  await candidates.filter({ hasText: team }).click();
  if (await candidates.count() !== count) fail(kind + ' 참가팀 수 오류');
  await page.getByTestId('league-next-step').click();
  await page.getByTestId('league-create').click();
  await page.getByTestId('league-run').waitFor();
  if (kind === 'WC' || kind === 'UCL') {
    const rounds = kind === 'WC' ? 3 : 8;
    for (let round = 0; round < rounds; round++) await page.getByTestId('league-quick').click();
    await page.getByRole('tab', { name: '토너먼트' }).click();
    const matches = await page.getByTestId('league-bracket').locator('li').count();
    if (matches !== (kind === 'WC' ? 16 : 8)) fail(kind + ' 토너먼트 대진 수 오류: ' + matches);
  }
  if (kind === 'WC') {
    // 32강 모든 팀 중계 → 첫 경기 배너는 "16강 진출"이어야 함 (다음 대진이 아직 없어도 "우승" 아님)
    const watch = page.getByTestId('league-watch');
    await watch.locator('summary').click();
    const off = watch.locator('.market-list button[aria-pressed=false]');
    while (await off.count()) await off.first().click();
    await page.getByTestId('league-quick').click();
    const text = await page.locator('.league-banner').innerText();
    if (!/(16강 진출|탈락했어요)/.test(text) || text.includes('우승')) fail('32강 첫 중계 경기 배너 이상: ' + text);
  }
  await noHScroll(kind);
  await page.getByRole('button', { name: '← 대회 목록' }).click();
}

const rosterChunk = await page.evaluate(() => performance.getEntriesByType('resource').find((entry) => entry.name.includes('/worldcup2026-'))?.name);
if (!rosterChunk) fail('국가대표 명단이 별도 청크로 로드되어야 함');
await page.waitForFunction(async (url) => !!(await caches.match(url)), rosterChunk);
await context.setOffline(true);
await page.reload();
await page.getByRole('button', { name: '🏆 리그' }).click();
await page.getByTestId('league-new').click();
await page.getByTestId('league-kind-WC').click();
await page.getByTestId('league-real-list').getByRole('button', { name: /대한민국/ }).waitFor();
await context.close();
await browser.close();

if (errors.length) {
  console.error('❌ 오류 발견:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('✅ E2E 리그·레이더 테스트 통과');
