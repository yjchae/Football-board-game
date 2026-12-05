# 인수인계: 리그 생성 다음 단계 (③ 월드컵 → ④ 프리미어리그 → ⑤ 챔피언스리그)

작성 2026-12-05 · 기준 커밋 `9f3b78c` (master, 푸시됨)
대상: 이 저장소를 이어서 작업할 Codex(또는 다른 에이전트).
목적: 아래 "할 일" 3단계를 끝내면, 리그 탭의 "준비 중" 3종(프리미어리그·챔피언스리그·월드컵)이 활성화된다.

---

## 0. 원래 요청과 확정된 결정

대표 지시(원문 요약):
- 선수 특성 추가(FotMob "선수 특성" 레이더처럼): 실제 선수 정보를 검색해서 넣을 것
- 리그 생성: 프리미어리그 · 챔피언스리그 · 스페인리그 · 월드컵
- 월드컵: 국가별 대항전이므로 올해(2026) 출전국 국가대표 팀을 미리 만들 것
- 이강인: PSG에서 아틀레티코 마드리드로 이적 반영
- 선수 정보 최대한 최신화

대표 결정(확정):
| 항목 | 결정 |
|---|---|
| 특성 저장 | `Player.traits?` 선택 필드 + `src/data/traits.ts` 표 |
| 진행 중 대회 | 최대 5개. 6번째를 만들면 확인 후 삭제(끝난 대회 중 가장 오래된 것 → 없으면 가장 오래된 것) |
| 상대 팀 저장 | 대회 생성 시 `Team`을 통째로 복사 |
| 진행 방식 | 단계별 |
| 실측 특성 | 최소 OVR 상위 500명 |
| 특성의 경기 반영 | 반영함 |
| 나만의 리그 | 추가 |
| 챔스 형식 | 36팀 스위스식 8경기 → 상위 16팀 16강 단판 → 결승 |
| 월드컵 32강 대진 | 성적 순 시드(FIFA 대진표 아님) |
| 최신화 범위 | EPL · 라리가 · 챔스 36팀 · 이적 당사자 |
| 국가대표 선수 | 이적시장·랜덤 뽑기에 노출하지 않음(대회 전용) |

자세한 근거는 아래 문서에 있다(`.claude-office/`는 git에 없고 로컬에만 있다).
- `.claude-office/work/20261205-1930-traits-league-worldcup/01-기획서.md`: 맨 아래 "대표 결정" 절이 우선한다.
- `.claude-office/work/20261205-1930-traits-league-worldcup/01-디자인.md`: 화면 문구·상태·접근성.
- `.claude-office/work/20261205-1930-traits-league-worldcup/03-QA-2.md`: 남은 경미 결함.

## 1. 이미 끝난 것 (단계 ①·②, 커밋 `9f3b78c`)

- **선수 특성**
  - 타입: `PlayerTraits`, `TraitSource`(`src/domain/types.ts`)
  - 함수: `traitsFromStats`, `traitsOf`, `traitSource`, `isMeasured`(`src/domain/playerFactory.ts`)
  - `toGamePlayers`가 표에 있는 선수에게 `traits`를 붙인다(`src/domain/randomSquad.ts`).
- **특성 데이터** `src/data/traits.ts`: 505명(OVR 77 이상 필드 선수).
  - 행 형식: `[터치, 기회 창출, 공중볼, 수비적 행동, 득점, 슛 시도, 근거 수준]`
  - 근거 수준 분포: `recalled` 312명, `styled` 193명, `searched` 0명. **웹 검색 근거는 아직 0명**이다.
- **경기 반영** `src/domain/localEngine.ts`
  - 슈터는 슛 시도, 도움은 기회 창출, 수비 장면은 수비적 행동을 가중치로 쓴다.
  - 골 확률 배율 0.85~1.15는 `searched`·`recalled` 선수에게만 적용한다.
- **레이더 UI**
  - `src/components/TraitRadar.tsx`
  - 선수 수정 창(PlayerEditor)과 이적시장 3단계(비교 모드)에 붙어 있다.
  - 배지: 기록 확인 / 기록 참고 / 추정
- **대회 엔진** `src/domain/league.ts`: 순수 함수이고 테스트는 `league.test.ts`.
  - 리그전, 스위스식(UCL), 조별(WC), 토너먼트, 승부차기를 모두 구현했고 테스트를 통과한다. UCL·WC는 가짜 팀으로만 검증했다.
- **스토어** `src/store/useStore.ts`
  - 상태: `leagueRuns`
  - 액션: `createLeague`, `recordFixture`, `simulateRound`, `removeLeague`
  - 불러올 때 `isLeagueRun` 검사(v===1, kind 5종, myTeamIds 비어 있지 않음)
- **화면**
  - `src/screens/LeagueScreen.tsx`: 목록 → 만들기 모달 → 대회 화면 → LiveMatch → 우승 배너
  - `src/App.tsx`: NAV 🏆 리그
  - `src/screens/MatchScreen.tsx`: `LiveMatch` export, `onFinished` 추가
- **데이터**
  - 이강인을 `laliga.ts`의 아틀레티코로 옮겼다(`ligue1.ts`에서 삭제).
  - 라리가 2026-27을 반영했다(`src/data/competitions.ts`의 `LALIGA_2026_CLUBS`).
    - 강등: 오비에도·지로나·마요르카
    - 승격: 라싱 산탄데르·데포르티보 라코루냐·말라가
- **확인**: vitest 249개 통과(1 skip), `tsc -b` 오류 없음, `npm run build` 성공, `e2e/league.mjs` 통과.

## 2. 활성화 방법 (핵심 연결 지점)

`src/screens/LeagueScreen.tsx:46-47`
```ts
const COMP_CLUBS: Partial<Record<CompKind, readonly string[]>> = { LALIGA: LALIGA_2026_CLUBS };
const isReady = (kind: CompKind) => kind === 'CUSTOM' || !!COMP_CLUBS[kind];
```
- **EPL·UCL**: `src/data/competitions.ts`에 구단 이름 배열을 만들고 `COMP_CLUBS`에 넣으면 끝난다.
  - 팀 생성은 `clubTeams(clubs)`가 한다(`league.ts:100`, `buildRealTeam`, 16명 이상, 4-3-3).
- **WC**: 구단 기반이 아니라 별도 분기가 필요하다. `LeagueScreen.tsx:606`(후보 목록)과 `:642`(대회 생성 시 팀 목록)에 WC 분기를 넣는다.
  - `createRun`에 넘기는 `teams`는 **조 순서대로**(A조 4팀, B조 4팀 …) 정렬해야 한다. `groupsOf`가 앞에서부터 4팀씩 자른다.
- **나만의 리그의 "국가대표" 탭**: 지금은 disabled "준비 중"이다(`LeagueScreen.tsx:774`). 월드컵 데이터가 생기면 활성화한다.

## 3. 할 일

### ③ 월드컵 2026 (먼저)
1. 새 파일 `src/data/nations/worldcup2026.ts`
   - `NATIONS: { id, name, flag, group }[]`: 48개국
   - 나라별 선수 16명(GK 2 · DF 5 · MF 5 · FW 4). 행 형식은 `rows()`와 비슷하게 `[이름, 국가id, 포지션, 역할, OVR]`. 총 768행이다.
   - `REAL_PLAYERS`에 합치지 않는다. 구단 선수와 같은 이름이 생기므로, 이름 유일성은 국가대표 목록 안에서만 검사한다.
   - OVR은 같은 이름의 구단 선수가 있으면 그 값을 쓰고, 없으면 추정한다.
   - 조 순서대로 정렬한 `Team[]`을 만드는 함수: `buildRealTeam` 재사용, 이모지는 국기.
2. 번들 분리: 월드컵 데이터는 `import()`로 지연 로딩한다(지금 메인 번들이 607kB로 500kB 경고).
   - 리그 화면 2단계에 로딩 상태 `.status--busy` "⚽ 국가대표 명단을 불러오는 중…"을 붙인다.
   - 실패하면 `.status--error` + [다시 시도]를 붙인다. 문구는 디자인 문서 "상태" 표에 있다.
   - PWA 서비스워커(`public/sw.js`)가 동적 청크를 캐시하는지 확인한다.
3. 조 편성(Wikipedia "2026 FIFA World Cup"에서 확인). 대회는 2026-07-19에 끝났고 스페인이 우승했다.
   - A 멕시코·남아공·대한민국·체코 / B 스위스·캐나다·보스니아·카타르 / C 브라질·모로코·스코틀랜드·아이티
   - D 미국·호주·파라과이·튀르키예 / E 독일·코트디부아르·에콰도르·퀴라소 / F 네덜란드·일본·스웨덴·튀니지
   - G 벨기에·이집트·이란·뉴질랜드 / H 스페인·카보베르데·우루과이·사우디 / I 프랑스·노르웨이·세네갈·이라크
   - J 아르헨티나·오스트리아·알제리·요르단 / K 콜롬비아·포르투갈·DR콩고·우즈베키스탄 / L 잉글랜드·크로아티아·가나·파나마
4. 명단 출처: Wikipedia "2026 FIFA World Cup squads"(나라별 26인)에서 16명을 고른다. **나라마다 실제로 열어 확인**한다.
5. 테스트
   - 48개국, 조 A~L 각 4개국이고 위 편성과 같은지
   - 나라마다 16명 이상, GK 2명 이상인지
   - 국가대표 목록 안에서 이름이 유일한지
6. `e2e/league.mjs`에 월드컵 생성 → 조별리그 → 32강 흐름을 추가한다.

### ④ 프리미어리그 2026-27
- `src/data/leagues/epl.ts`를 다시 쓴다. 지금은 92명·13구단뿐이고 구단별로 묶여 있지도 않다.
  - 20개 구단, 구단마다 16명 이상, `// ── 구단 ──` 묶음으로 정리한다.
- 승격: 코번트리·입스위치·헐 시티 / 강등: 울버햄프턴·번리·웨스트햄. 출처는 NBC Sports "2026-27 Premier League teams".
- `EPL_2026_CLUBS`(20개)를 `competitions.ts`에 넣고 `COMP_CLUBS`에 연결한다.
- 테스트: 20개, 승격·강등 반영, 구단마다 16명 이상·GK 1명 이상(`league.test.ts`의 라리가 테스트 패턴).
- **주의**: 이름이 바뀌거나 새로 들어온 선수 중 OVR 77 이상이면 `traits.ts`에 행이 필요하다. 행이 없으면 "추정"으로 표시된다. 검사 스크립트로 빠진 이름을 확인한다.

### ⑤ 챔피언스리그 2026-27
- 리그 페이즈 36팀
  - 확인된 29팀: PSG, 애스턴 빌라, 아스널, 맨시티, 맨유, 리버풀, 인테르, 나폴리, 로마, 코모, 바르셀로나, 레알 마드리드, 비야레알, 아틀레티코, 베티스, 바이에른, 도르트문트, 라이프치히, 슈투트가르트, 랑스, 릴, PSV, 페예노르트, 포르투, 스포르팅, 브뤼헤, 슬라비아 프라하, 갈라타사라이, 샤흐타르
  - 나머지 7팀은 확인이 필요하다. 출처: UEFA "Meet the 2026/27 Champions League league phase teams", Wikipedia "2026–27 UEFA Champions League".
- 16명이 안 되는 구단(세리에 4팀, 에레디비시·포르투갈·튀르키예 구단, 브뤼헤·슬라비아·샤흐타르 등 약 15팀)은 16명으로 보충한다.
  - 벨기에·체코·우크라이나처럼 리그 파일이 없는 나라는 새 리그 id(예: `OTHER`)를 `shared.ts`의 `LeagueId`와 `index.ts`의 `LEAGUES`에 추가한다.
- `UCL_2026_CLUBS`(36개)를 만들고 `COMP_CLUBS`에 연결한다. 만들기 2단계 행에 소속 리그 이름을 보여 줘야 하므로 구단 → 리그를 알 수 있어야 한다(`RealPlayer.league`).
- 테스트: 36개, 구단마다 16명 이상.

### 함께 처리할 것
- **특성 웹 검색 근거화** (대표 지시의 핵심 미충족분)
  - 상위 선수부터 공개 시즌 통계를 웹으로 확인한다. 항목은 90분당 터치, 키패스, 공중볼 승리, 태클+인터셉트+클리어, 득점, 슈팅이다.
  - 포지션군 백분위로 환산해 행 값을 고치고, 7번째 값을 `'searched'`로 바꾼다. 행 주석에 시즌·수치·출처 URL을 적는다.
  - `recalled` 312행 중 167행은 근거 메모에 수치가 없다. 확인하지 못하면 `'styled'`로 내린다(QA-2 경미 1).
  - FotMob 페이지는 JS 렌더링이라 직접 못 읽을 수 있다. FBref 고급 지표는 2026-01에 내려갔다. Sofascore·WhoScored·Understat·Opta Analyst를 쓴다.
  - 참고: 이 세션에서 조사 담당이 `/private/tmp/claude-501/s/196822357195/scratchpad/traits-research.tsv`에 조사 결과를 쓰고 있었다. 임시 폴더라 사라졌을 수 있으니 있으면 쓰고, 없으면 새로 조사한다.
- **라리가 데이터 확인**
  - 말라가 승격 공식 확정 여부
  - 승격 3구단 명단과 보충 25명은 검색 없이 기억으로 작성했다(`laliga.ts` 머리말).
- **아틀레티코 동기 이적**: 휼만드·그리말도 영입, 그리즈만 MLS 이적(구단 확인 필요). 확인한 것만 반영한다.
- **면책 문구**: 단계가 끝날 때마다 `src/data/leagues/index.ts:22`, `src/components/TransferMarket.tsx:155`, `src/components/RandomDraft.tsx:131`(아직 "2025-26 무렵")을 실제 반영 범위에 맞춘다.
- **QA-2 경미 결함**(선택)
  - 근거 수준을 이름으로 조회해서, 이름을 바꾸면 수준이 섞인다(`playerFactory.ts:117-120`). 뽑을 때 근거 수준을 `traits`와 함께 저장하는 방식을 권한다.
  - 이번 기능 이전에 저장된 실존 선수에는 `traits`가 없다. persist 마이그레이션에서 사진이 없고 이름·OVR이 실존 명단과 일치하는 선수에게 붙이는 방안이 있다.
  - `league.ts:378`의 `stageName`은 쓰이지 않는다.

## 4. 지켜야 할 규칙

- 데이터 파일 머리말과 행 주석에 **기준일과 근거 수준을 정직하게** 적는다. 웹에서 확인하지 않은 수치를 "확인됨"으로 표시하지 않는다. QA-1이 이 이유로 반려했다.
- 이름 유일성 테스트를 지킨다: `src/domain/formationsMarket.test.ts:137`, `src/domain/randomSquad.test.ts:15`.
- 기존 테스트를 지킨다: `tacticsBalance.test.ts`, `match.fuzz.test.ts`, `tacticsEngine.test.ts`의 `BEFORE_TACTICS` 지문. 특성 데이터나 엔진이 바뀌어 지문이 바뀌면 근거를 주석에 남긴다.
- 저장 형식(`traits`, `leagueRuns`, `LeagueRun.v: 1`)은 이미 배포됐다. 필드 이름을 바꾸지 않는다. 바꿔야 하면 `v: 2`와 마이그레이션을 함께 만든다.
- 새 CSS 토큰은 만들지 않는다. 기존 토큰만 쓴다(다크 테마 전용). 360px 폭에서 가로 스크롤이 없어야 한다.
- 확인 명령: `npx vitest run`, `npx tsc -b`, `npm run build`
  - e2e: `npx vite preview --port 4173`를 띄운 뒤 `node e2e/league.mjs`.
  - 프로젝트에 playwright가 없어서 따로 설치해야 한다. devDependency로 넣는 것을 권장한다.
  - smoke·qa-regression·tactics e2e는 이전부터 이 환경에서 시간 초과가 났다(회귀 아님).
- 커밋은 단계별로 나눈다(③, ④, ⑤).
