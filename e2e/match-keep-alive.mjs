// ─────────────────────────────────────────────
// QA e2e: 일반 경기 중 다른 탭에 갔다 와도 경기가 멈추지 않는다
// 실행: npm run build && npx vite preview --port 4173 & node e2e/match-keep-alive.mjs
//
//  A. 전반 재생 중 팀 관리·AI 설정·리그 탭 → 상단 메뉴 정상(is-playing 없음), 돌아오면 같은 경기가 더 진행돼 있음
//  B. 하프타임에서 다른 탭 갔다 오기 → 하프타임 · 점수 그대로
//  C. 일반 경기가 살아 있는 채로 리그 경기 시작 → 확인 취소면 시작 안 함, 확인하면 일반 경기를 버리고 리그 경기
// ─────────────────────────────────────────────
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const pw = await import('playwright').catch(() => {
  const globalRoot = execSync('npm root -g').toString().trim();
  return import(pathToFileURL(`${globalRoot}/playwright/index.js`).href);
});
const { chromium } = pw.default ?? pw;
const URL = process.env.APP_URL ?? 'http://localhost:4173/';

const browser = await chromium.launch();
const results = [];
const check = (ok, label) => results.push([Boolean(ok), label]);
const errors = [];

const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
const p = await ctx.newPage();
const dialog = { answer: 'accept', messages: [] };
p.on('dialog', (d) => {
  dialog.messages.push(d.message());
  return dialog.answer === 'accept' ? d.accept() : d.dismiss();
});
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
await p.addInitScript(() => {
  if (!localStorage.getItem('card-football-v1')) {
    localStorage.setItem('card-football-v1', JSON.stringify({ state: { teams: [], settings: { playbackMs: 500, sfx: false, voice: false } }, version: 0 }));
  }
});

const tab = (name) => p.locator('.nav button', { hasText: name }).click();
const clock = async () => Number((await p.locator('.scoreboard__clock b').textContent())?.replace("'", ''));
const isPlayingClass = () => p.evaluate(() => document.body.classList.contains('is-playing'));
const resumeBtn = () => p.getByRole('button', { name: '▶ 경기 재개' });

await p.goto(URL);
await p.getByText('연습용 팀 2개 불러오기').click();

// A. 전반 재생 중 다른 탭들
await tab('경기');
await p.getByRole('button', { name: '⚽ 경기 시작' }).click();
await p.getByTestId('kickoff').click();
await p.locator('.live-dot').waitFor();
check(await isPlayingClass(), 'A 경기 탭 재생 중 is-playing 켜짐');
for (const name of ['팀 관리', 'AI 설정', '리그']) {
  const before = await clock();
  await tab(name);
  check(!(await isPlayingClass()) && (await p.locator('.topbar').isVisible()), `A ${name}: is-playing 없음, 상단 메뉴 보임`);
  check(!(await p.locator('.live').isVisible()), `A ${name}: 경기 화면 숨김`);
  await p.waitForTimeout(1500);
  await tab('경기');
  const after = await clock();
  check(await p.locator('.live').isVisible() && after > before, `A ${name} 다녀오면 같은 경기 진행됨 (${before}' → ${after}')`);
  check((await p.getByTestId('match-resume-card').count()) === 0, `A ${name} 다녀와도 이어하기 카드 아님`);
}

// B. 하프타임에서 다른 탭 갔다 오기
for (let i = 0; i < 600 && !(await p.getByTestId('start-second-half').isVisible()); i++) {
  if (await resumeBtn().isVisible()) await resumeBtn().click();
  await p.waitForTimeout(100);
}
const score = await p.getByTestId('score').textContent();
await tab('AI 설정');
await p.waitForTimeout(500);
await tab('경기');
check(await p.getByTestId('start-second-half').isVisible(), 'B 하프타임 그대로');
check((await p.getByTestId('score').textContent()) === score, `B 점수 그대로 (${score})`);
check(!(await isPlayingClass()), 'B 하프타임 is-playing 없음');

// C. 일반 경기가 살아 있는 채로 리그 경기 시작
await tab('리그');
await p.getByTestId('league-new').click();
await p.getByTestId('league-kind-LALIGA').click();
await p.getByTestId('league-search').fill('아틀레티코');
await p.getByTestId('league-real-list').getByRole('button', { name: /아틀레티코 마드리드/ }).click();
await p.getByTestId('league-next-step').click();
await p.getByTestId('league-create').click();
await p.getByTestId('league-next').waitFor();
dialog.answer = 'dismiss';
await p.getByTestId('league-play').click();
await p.waitForTimeout(300);
check(dialog.messages.at(-1)?.includes('새 경기를 시작할까요?'), 'C 리그 경기 시작 전 확인 창');
check(await p.getByTestId('league-run').isVisible(), 'C 취소 → 리그 경기 시작 안 함');
await tab('경기');
check(await p.getByTestId('start-second-half').isVisible(), 'C 취소 → 일반 경기 그대로 (하프타임)');
await tab('리그');
await p.locator('.league-row').first().click(); // 탭을 나가면 대회 목록으로 돌아온다
dialog.answer = 'accept';
await p.getByTestId('league-play').click();
await p.getByRole('button', { name: '🎉 킥오프!' }).waitFor();
await p.waitForTimeout(300);
await tab('경기');
await p.waitForTimeout(300);
check((await p.locator('.live').count()) === 0, 'C 확인 → 일반 경기 버려짐 (경기 준비 화면)');
const card = await p.getByTestId('match-resume-card').textContent().catch(() => '');
check(card?.includes('진행 중인 대회 경기'), 'C 저장본은 리그 경기 것 (최신으로 다시 읽음)');

await browser.close();
check(errors.length === 0, `페이지 오류 없음${errors.length ? `: ${errors.join(' | ')}` : ''}`);
let failed = false;
for (const [ok, label] of results) {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) failed = true;
}
console.log(`\n${results.filter(([ok]) => ok).length} / ${results.length} 통과`);
process.exit(failed ? 1 : 0);
