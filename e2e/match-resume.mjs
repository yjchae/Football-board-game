// ─────────────────────────────────────────────
// QA e2e: 진행 중 경기 중간 저장 · 새로고침 뒤 이어하기
// 실행: npm run build && npx vite preview --port 4173 & node e2e/match-resume.mjs
//
//  A. 전반 재생 중 새로고침 → 이어하기 카드 → 작전 타임 화면 + 복원 안내
//  B. 하프타임에서 새로고침 → 하프타임 그대로 → 끝까지 → 기록 1건, 카드 없음
//  C. 경기 나가기 → 카드 → 새 경기 시작 덮어쓰기 확인 취소 → 버리기 → 새로고침해도 없음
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
    localStorage.setItem('card-football-v1', JSON.stringify({ state: { teams: [], settings: { playbackMs: 40, sfx: false, voice: false } }, version: 0 }));
  }
});

const card = () => p.getByTestId('match-resume-card');
const resumeBtn = () => p.getByRole('button', { name: '▶ 경기 재개' });
const goMatchTab = () => p.getByRole('button', { name: /경기$/ }).click();
const reloadToMatchTab = async () => {
  await p.reload();
  await goMatchTab();
  await p.getByTestId('history').or(card()).first().waitFor();
  await p.waitForTimeout(300); // 저장본 로드 대기
};
/** testid가 보일 때까지 진행 (작전 타임은 바로 재개) */
async function playUntil(testid) {
  for (let i = 0; i < 600 && !(await p.getByTestId(testid).isVisible()); i++) {
    if (await resumeBtn().isVisible()) await resumeBtn().click();
    await p.waitForTimeout(100);
  }
  return p.getByTestId(testid).isVisible();
}

await p.goto(URL);
await p.getByText('연습용 팀 2개 불러오기').click();
await goMatchTab();
await p.waitForTimeout(300);
check((await card().count()) === 0, '저장본 없으면 이어하기 카드 없음');

// A. 전반 재생 중 새로고침
await p.getByRole('button', { name: '⚽ 경기 시작' }).click();
await p.getByTestId('kickoff').click();
await p.locator('.live-dot').waitFor();
await reloadToMatchTab();
check(await card().isVisible(), 'A 재생 중 새로고침 → 이어하기 카드');
await p.getByTestId('match-resume').click();
await resumeBtn().waitFor();
check(((await p.locator('.status--warn[role="status"]').textContent()) ?? '').includes('저장된 경기를 이어서 해요'), 'A 작전 타임 화면 + 복원 안내');
await resumeBtn().click();
check((await p.locator('.status--warn[role="status"]').count()) === 0, 'A 경기 재개 뒤 안내 사라짐');

// B. 하프타임에서 새로고침 → 끝까지
check(await playUntil('start-second-half'), 'B 하프타임 도달');
const scoreBefore = await p.getByTestId('score').textContent();
await reloadToMatchTab();
check(((await card().textContent()) ?? '').includes('하프타임'), 'B 카드에 "하프타임"');
await p.getByTestId('match-resume').click();
check(await p.getByTestId('start-second-half').isVisible(), 'B 하프타임 단계로 복원');
const scoreAfter = await p.getByTestId('score').textContent();
check(scoreBefore === scoreAfter, `B 점수판 동일 (${scoreAfter})`);
await p.getByTestId('start-second-half').click();
check(await playUntil('final'), 'B 경기 종료');
await p.getByRole('button', { name: '🔄 새 경기' }).click();
check((await p.getByTestId('history-item').count()) === 1, 'B 경기 기록 1건');
await reloadToMatchTab();
check((await card().count()) === 0 && (await p.getByTestId('history-item').count()) === 1, 'B 끝난 뒤 새로고침 → 카드 없음, 기록 1건');

// C. 나가기 → 덮어쓰기 취소 → 버리기
await p.getByRole('button', { name: '⚽ 경기 시작' }).click();
await p.getByTestId('kickoff').waitFor();
await p.getByRole('button', { name: '경기 나가기' }).click();
check(dialog.messages.at(-1)?.includes('진행 상황은 저장돼서 경기 탭에서 이어 할 수 있어요'), 'C 나가기 확인 문구');
await card().waitFor();
check(((await card().textContent()) ?? '').includes('경기 전'), 'C 나가기 뒤 카드 "경기 전"');
dialog.answer = 'dismiss';
await p.getByRole('button', { name: '⚽ 경기 시작' }).click();
await p.waitForTimeout(300);
check(dialog.messages.at(-1)?.includes('새 경기를 시작할까요?') && (await card().isVisible()), 'C 덮어쓰기 확인 취소 → 시작 안 함, 카드 유지');
await p.getByTestId('match-discard').click();
check(dialog.messages.at(-1)?.includes('를 버릴까요?') && (await card().isVisible()), 'C 버리기 취소 → 카드 유지');
dialog.answer = 'accept';
await p.getByTestId('match-discard').click();
// 카드는 저장본 삭제가 끝난 뒤 사라진다
check(await card().waitFor({ state: 'detached', timeout: 3000 }).then(() => true, () => false), 'C 버리기 → 카드 사라짐');
await reloadToMatchTab();
check((await card().count()) === 0 && (await p.getByTestId('history-item').count()) === 1, `C 새로고침해도 카드 없음(${await card().count()}), 기록 그대로(${await p.getByTestId('history-item').count()})`);

await browser.close();
check(errors.length === 0, `페이지 오류 없음${errors.length ? `: ${errors.join(' | ')}` : ''}`);
let failed = false;
for (const [ok, label] of results) {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) failed = true;
}
console.log(`\n${results.filter(([ok]) => ok).length} / ${results.length} 통과`);
process.exit(failed ? 1 : 0);
