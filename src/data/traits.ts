import type { TraitSource } from '../domain/types';

// 2026-12-05 · 터치, 기회 창출, 공중볼, 수비 행동, 득점, 슛 시도.
// searched: FotMob이 공개한 포지션 대비 백분위. recalled·styled는 이전 카드의 기록·스타일 추정치.
export const TRAITS: Record<string, readonly [number, number, number, number, number, number, TraitSource]> = {
  "윌리엄 살리바": [71, 53, 48, 11, 35, 5, 'searched'], // 2026/2027 Premier League · 90분 · https://www.fotmob.com/players/955406
  "크리스티안 모스케라": [69, 79, 52, 19, 0, 25, 'searched'], // 2026/2027 Premier League · 169분 · https://www.fotmob.com/players/1298907
  "벤 화이트": [48, 53, 71, 35, 78, 23, 'searched'], // 26-27 PL 595분, FB 대비: 터치 476·기회창출 8·공중볼 11·수비기여 34·xG 0.18·슈팅 1 · https://www.fotmob.com/players/776151
  "피에로 인카피에": [46, 25, 86, 85, 54, 39, 'searched'], // 2026/2027 Premier League · 202분 · https://www.fotmob.com/players/1137667
  "가브리엘 마갈량이스": [56, 43, 71, 46, 60, 81, 'searched'], // 26-27 PL 1170분, CB 대비: 터치 928·기회창출 3·공중볼 29·수비기여 112·xG 2.00·1골·슈팅 11 · https://www.fotmob.com/players/795179
  "쥐리엔 팀버르": [21, 49, 73, 31, 93, 68, 'searched'], // 26-27 PL 545분, FB 대비: 터치 354·기회창출 7·공중볼 11·수비기여 28·xG 0.56·1골·슈팅 4 · https://www.fotmob.com/players/942381
  "에즈리 콘사": [49, 21, 14, 1, 82, 31, 'searched'], // 2026/2027 Premier League · 911분 · https://www.fotmob.com/players/710159
  "리카르도 칼라피오리": [20, 22, 96, 21, 77, 90, 'searched'], // 26-27 PL 906분, FB 대비: 터치 513·기회창출 9·공중볼 24·수비기여 49·xG 1.26·1골·슈팅 10 · https://www.fotmob.com/players/1105912
  "마르틴 외데고르": [86, 98, 2, 1, 82, 83, 'searched'], // 26-27 PL 1066분, MF 대비: 터치 908·기회창출 28·수비기여 58·xG 2.55·3골·슈팅 19 · https://www.fotmob.com/players/534670
  "에베레치 에제": [53, 40, 57, 4, 53, 76, 'searched'], // 26-27 PL 423분, AM/W 대비: 터치 247·기회창출 4·공중볼 6·수비기여 29·xG 1.58·2골·슈팅 12 · https://www.fotmob.com/players/818975
  "미켈 메리노": [43, 70, 98, 55, 97, 91, 'searched'], // 26-27 PL 341분(표본 적음), MF 대비: 터치 265·기회창출 1·공중볼 7·수비기여 33·xG 1.52·슈팅 12 · https://www.fotmob.com/players/574645
  "마르틴 수비멘디": [70, 29, 92, 66, 61, 24, 'searched'], // 2026/2027 Premier League · 100분 · https://www.fotmob.com/players/1031325
  "브루누 기마랑이스": [86, 90, 37, 49, 90, 84, 'searched'], // 26-27 PL(아스널) 611분, MF 대비: 터치 526·기회창출 7·공중볼 9·수비기여 70·xG 0.86·2골·슈팅 10 · https://www.fotmob.com/players/850354
  "데클란 라이스": [88, 88, 72, 51, 62, 52, 'searched'], // 26-27 PL 946분, MF 대비: 터치 901·기회창출 18·공중볼 13·수비기여 93·xG 0.59·슈팅 13 · https://www.fotmob.com/players/654096
  "Myles Lewis-Skelly": [67, 34, 44, 13, 22, 18, 'searched'], // 2026/2027 Premier League · 495분 · https://www.fotmob.com/players/1406436
  "부카요 사카": [58, 84, 67, 59, 79, 91, 'searched'], // 26-27 PL 598분, AM/W 대비: 터치 382·기회창출 10·공중볼 3·수비기여 46·xG 3.62·3골·슈팅 17 · https://www.fotmob.com/players/961995
  "빅토르 요케레스": [15, 65, 32, 22, 81, 37, 'searched'], // 2026/2027 Premier League · 299분 · https://www.fotmob.com/players/664500
  "흐리스토스 졸리스": [71, 98, 78, 31, 85, 78, 'searched'], // 2026/2027 Premier League · 607분 · https://www.fotmob.com/players/1157237
  "노니 마두에케": [64, 80, 45, 25, 68, 67, 'searched'], // 2026/2027 Premier League · 677분 · https://www.fotmob.com/players/1084981
  "카이 하베르츠": [84, 75, 76, 56, 68, 35, 'searched'], // 26-27 PL 920분, FW 대비: 터치 371·기회창출 6·공중볼 25·수비기여 32·xG 3.45·4골·슈팅 19 · https://www.fotmob.com/players/749736
  "Max Dowman": [71, 80, 5, 29, 91, 83, 'searched'], // 2026/2027 Premier League · 29분 · https://www.fotmob.com/players/1635773
  "후벵 디아스": [95, 71, 61, 10, 36, 49, 'searched'], // 26-27 PL 990분, CB 대비: 터치 1142·기회창출 4·공중볼 28·수비기여 54·xG 0.92·슈팅 7 · https://www.fotmob.com/players/614006
  "마크 게히": [96, 78, 59, 12, 81, 69, 'searched'], // 26-27 PL(맨시티) 990분, CB 대비: 터치 999·기회창출 8·공중볼 22·수비기여 71·xG 0.95·1골·슈팅 3 · https://www.fotmob.com/players/844425
  "요슈코 그바르디올": [85, 15, 92, 78, 63, 77, 'searched'], // 26-27 PL 894분, FotMob 비교군 FB(왼쪽 풀백 기용, 게임 포지션 CB와 다름): 터치 709·기회창출 9·공중볼 25·수비기여 71·xG 1.00·1골·슈팅 11 · https://www.fotmob.com/players/1070712
  "마테우스 누네스": [96, 41, 80, 36, 0, 4, 'searched'], // 2026/2027 Premier League · 694분 · https://www.fotmob.com/players/955529
  "니코 오라일리": [72, 32, 83, 34, 95, 87, 'searched'], // 2026/2027 Premier League · 472분 · https://www.fotmob.com/players/1300526
  "압두코디르 후사노프": [79, 50, 11, 37, 0, 11, 'searched'], // 2026/2027 Premier League · 823분 · https://www.fotmob.com/players/1362998
  "리코 루이스": [95, 91, 3, 5, 94, 73, 'searched'], // 2026/2027 Premier League · 102분 · https://www.fotmob.com/players/1288450
  "엘리엇 앤더슨": [96, 62, 93, 80, 54, 68, 'searched'], // 2026/2027 Premier League · 1043분 · https://www.fotmob.com/players/1089691
  "마테오 코바치치": [91, 60, 14, 4, 41, 61, 'searched'], // 2026/2027 Premier League · 120분 · https://www.fotmob.com/players/239219
  "라얀 셰르키": [99, 96, 5, 11, 84, 77, 'searched'], // 26-27 PL 585분, AM/W 대비: 터치 573·기회창출 20·수비기여 32·xG 1.97·5골·슈팅 19 · https://www.fotmob.com/players/1104053
  "엔소 페르난데스": [99, 72, 54, 66, 66, 41, 'searched'], // 26-27 PL(맨시티) 779분, FotMob 비교군 AM/W(게임 포지션 CM과 다름): 터치 700·기회창출 15·공중볼 5·수비기여 50·xG 1.94·3골·슈팅 17 · https://www.fotmob.com/players/1137705
  "아유브 부아디": [74, 30, 55, 42, 18, 9, 'searched'], // 2026/2027 Premier League · 442분 · https://www.fotmob.com/players/1561552
  "일리만 은디아예": [62, 32, 31, 43, 20, 30, 'searched'], // 2026/2027 Premier League · 988분 · https://www.fotmob.com/players/965764
  "엘링 홀란": [0, 26, 61, 13, 97, 87, 'searched'], // 26-27 PL 1160분, FW 대비: 터치 321·기회창출 7·공중볼 31(63.3%)·수비기여 48·xG 9.04·슈팅 47 · https://www.fotmob.com/players/737066
  "제레미 도쿠": [89, 94, 1, 15, 34, 38, 'searched'], // 26-27 PL 635분, AM/W 대비: 터치 487·기회창출 16·수비기여 41·xG 0.99·1골·슈팅 14 · https://www.fotmob.com/players/942368
  "Allan": [44, 50, 48, 70, 33, 54, 'searched'], // 2026/2027 Premier League · 41분 · https://www.fotmob.com/players/1721789
  "앙투안 세메뇨": [27, 26, 80, 52, 85, 53, 'searched'], // 2026/2027 Premier League · 581분 · https://www.fotmob.com/players/933576
  "필 포든": [93, 74, 20, 16, 34, 59, 'searched'], // 26-27 PL 457분, AM/W 대비: 터치 386·기회창출 15·공중볼 5·수비기여 27·xG 2.39·1골·슈팅 13 · https://www.fotmob.com/players/815006
  "Ryan McAidoo": [71, 79, 36, 76, 86, 82, 'searched'], // 2026/2027 Premier League 2 · 62분 · https://www.fotmob.com/players/1680328
  "조 고메즈": [68, 7, 96, 76, 0, 47, 'searched'], // 2026/2027 Premier League · 19분 · https://www.fotmob.com/players/568571
  "버질 반 다이크": [84, 53, 95, 36, 96, 91, 'searched'], // 26-27 PL 1170분, CB 대비: 터치 1056·기회창출 6·공중볼 57·수비기여 123·xG 0.75·슈팅 11 · https://www.fotmob.com/players/209405
  "제레미 자케": [65, 90, 44, 36, 0, 60, 'searched'], // 2026/2027 Premier League · 1135분 · https://www.fotmob.com/players/1473534
  "밀로시 케르케즈": [49, 55, 66, 48, 49, 42, 'searched'], // 26-27 PL 1032분, FB 대비: 터치 787·기회창출 8·공중볼 19·수비기여 76·xG 0.19·슈팅 4 · https://www.fotmob.com/players/1195281
  "Konstantinos Tsimikas": [61, 90, 25, 28, 49, 51, 'searched'], // 2026/2027 Premier League · 138분 · https://www.fotmob.com/players/671529
  "제레미 프림퐁": [26, 78, 26, 6, 74, 53, 'searched'], // 2026/2027 Premier League · 292분 · https://www.fotmob.com/players/966018
  "로날드 아라우호": [81, 1, 100, 87, 91, 93, 'searched'], // 26-27 PL(리버풀) 851분, FotMob 비교군 FB(게임 포지션 CB와 다름): 터치 625·기회창출 2·공중볼 36·수비기여 78·xG 1.16·슈팅 8 · https://www.fotmob.com/players/921253
  "플로리안 비르츠": [97, 95, 38, 40, 89, 74, 'searched'], // 26-27 PL 1064분, AM/W 대비: 터치 848·기회창출 42·공중볼 7·수비기여 89·xG 2.77·3골·슈팅 31 · https://www.fotmob.com/players/1152455
  "도미니크 소보슬러이": [91, 99, 42, 21, 95, 93, 'searched'], // 26-27 PL 844분, MF 대비: 터치 824·기회창출 28·공중볼 7·수비기여 84·xG 2.14·3골·슈팅 29 · https://www.fotmob.com/players/846005
  "알렉시스 맥알리스터": [67, 63, 49, 44, 85, 86, 'searched'], // 26-27 PL 947분, MF 대비: 터치 773·기회창출 11·공중볼 9·수비기여 119·xG 1.33·1골·슈팅 24 · https://www.fotmob.com/players/831489
  "라이언 흐라번베르흐": [57, 38, 51, 58, 45, 62, 'searched'], // 26-27 PL 344분(표본 적음), MF 대비: 터치 237·기회창출 5·공중볼 8·수비기여 44·xG 0.17·슈팅 5 · https://www.fotmob.com/players/956683
  "Trey Nyoni": [97, 72, 24, 83, 67, 88, 'searched'], // 2026/2027 Premier League · 336분 · https://www.fotmob.com/players/1436258
  "알렉산데르 이사크": [19, 55, 22, 3, 80, 51, 'searched'], // 26-27 PL 1015분, FW 대비: 터치 291·기회창출 9·공중볼 9·수비기여 28·xG 7.45·7골·슈팅 35 · https://www.fotmob.com/players/690107
  "코디 학포": [16, 63, 89, 42, 63, 74, 'searched'], // 26-27 PL 604분, AM/W 대비: 터치 336·기회창출 15·공중볼 11·수비기여 47·xG 1.24·1골·슈팅 17 · https://www.fotmob.com/players/806552
  "위고 에키티케": [82, 72, 36, 52, 77, 88, 'searched'], // FotMob 특성 25-26 PL 1810분, FW 대비: 터치 745·기회창출 21·공중볼 31·수비기여 85·xG 9.91·11골·슈팅 65 · https://www.fotmob.com/players/1197030
  "빅토르 무뇨스": [35, 20, 58, 30, 68, 91, 'searched'], // 2026/2027 Premier League · 570분 · https://www.fotmob.com/players/1553105
  "브래들리 바르콜라": [38, 69, 63, 52, 83, 77, 'searched'], // 26-27 PL(리버풀) 757분, AM/W 대비: 터치 401·기회창출 14·공중볼 3·수비기여 69·xG 2.83·1골·슈팅 20 · https://www.fotmob.com/players/1297165
  "Lewis Koumas": [42, 21, 18, 91, 18, 9, 'searched'], // 2026/2027 Premier League · 149분 · https://www.fotmob.com/players/1364042
  "Rio Ngumoha": [63, 56, 10, 5, 30, 63, 'searched'], // 2026/2027 Premier League · 403분 · https://www.fotmob.com/players/1597668
  "자우엔 하잠": [70, 38, 68, 56, 65, 82, 'searched'], // 2026/2027 Premier League · 57분 · https://www.fotmob.com/players/1178324
  "파스칼 스트라위크": [59, 91, 92, 64, 0, 81, 'searched'], // 2026/2027 Premier League · 292분 · https://www.fotmob.com/players/796974
  "Lewis Dunk": [99, 73, 77, 21, 72, 69, 'searched'], // 2026/2027 Premier League · 839분 · https://www.fotmob.com/players/201690
  "코스티냐": [85, 42, 99, 90, 44, 79, 'searched'], // 2026/2027 Premier League · 533분 · https://www.fotmob.com/players/1079456
  "Olivier Boscagli": [99, 72, 82, 68, 42, 43, 'searched'], // 2026/2027 Premier League · 897분 · https://www.fotmob.com/players/613715
  "페르디 카디올루": [52, 51, 37, 12, 51, 76, 'searched'], // 2026/2027 Premier League · 687분 · https://www.fotmob.com/players/774448
  "마츠 비퍼르": [74, 44, 93, 69, 95, 85, 'searched'], // 2026/2027 Premier League · 262분 · https://www.fotmob.com/players/970243
  "미하엘 스보보다": [94, 82, 91, 74, 87, 51, 'searched'], // 2026/2027 Premier League · 95분 · https://www.fotmob.com/players/951921
  "루카 부슈코비치": [81, 59, 96, 92, 97, 99, 'searched'], // 2026/2027 Premier League · 1112분 · https://www.fotmob.com/players/1413996
  "Jack Hinshelwood": [16, 9, 64, 72, 62, 62, 'searched'], // 2026/2027 Premier League · 261분 · https://www.fotmob.com/players/1251334
  "파스칼 그로스": [88, 98, 44, 25, 73, 70, 'searched'], // 2026/2027 Premier League · 1151분 · https://www.fotmob.com/players/167008
  "Chema Andrés": [54, 52, 99, 97, 84, 49, 'searched'], // 2026/2027 Premier League · 722분 · https://www.fotmob.com/players/1586552
  "야신 아야리": [28, 55, 21, 19, 94, 92, 'searched'], // 2026/2027 Premier League · 913분 · https://www.fotmob.com/players/1168311
  "Malick Junior Yalcouyé": [91, 47, 56, 83, 73, 27, 'searched'], // 2026/2027 Premier League · 324분 · https://www.fotmob.com/players/1602352
  "Georginio Rutter": [91, 83, 28, 96, 23, 82, 'searched'], // 2026/2027 Premier League · 338분 · https://www.fotmob.com/players/956925
  "Yankuba Minteh": [31, 23, 54, 73, 28, 16, 'searched'], // 2026/2027 Premier League · 54분 · https://www.fotmob.com/players/1400227
  "프로미스 데이비드": [28, 61, 85, 81, 54, 96, 'searched'], // 2026/2027 Premier League · 23분 · https://www.fotmob.com/players/1252132
  "Ibrahim Osman": [37, 38, 73, 67, 36, 92, 'searched'], // 2026/2027 Premier League · 53분 · https://www.fotmob.com/players/1215410
  "하랄람포스 코스툴라스": [93, 85, 75, 89, 34, 93, 'searched'], // 2026/2027 Premier League · 840분 · https://www.fotmob.com/players/1561249
  '미토마 가오루': [65, 80, 15, 35, 70, 65, 'recalled'], // LW · 근거: 드리블 돌파, 24-25 PL 10골
  "디에고 고메스": [49, 32, 98, 99, 22, 45, 'searched'], // 2026/2027 Premier League · 1103분 · https://www.fotmob.com/players/1354561
  "막심 더 카위퍼르": [90, 85, 49, 91, 28, 13, 'searched'], // 2026/2027 Premier League · 1077분 · https://www.fotmob.com/players/1134871
  "Zadok Yohanna": [64, 22, 96, 87, 57, 92, 'searched'], // 2026/2027 Premier League · 12분 · https://www.fotmob.com/players/1782648
  "Femi Azeez": [23, 78, 96, 81, 47, 64, 'searched'], // 2026/2027 Premier League · 11분 · https://www.fotmob.com/players/1083185
  "아드리앵 트뤼페르": [68, 29, 60, 91, 30, 31, 'searched'], // 2026/2027 Premier League · 1164분 · https://www.fotmob.com/players/1177358
  "James Hill": [42, 96, 98, 97, 0, 64, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/959407
  "안토니우 실바": [80, 75, 84, 64, 37, 76, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/1292092
  "애덤 스미스": [3, 21, 53, 45, 0, 3, 'searched'], // 2026/2027 Premier League · 1105분 · https://www.fotmob.com/players/160447
  "바포데 디아키테": [33, 49, 30, 71, 0, 23, 'searched'], // 2026/2027 Premier League · 33분 · https://www.fotmob.com/players/979752
  "Lewis Cook": [38, 51, 66, 86, 37, 7, 'searched'], // 2026/2027 Premier League · 401분 · https://www.fotmob.com/players/562724
  "Alex Scott": [55, 67, 70, 81, 69, 81, 'searched'], // 2026/2027 Premier League · 565분 · https://www.fotmob.com/players/1233655
  "라이언 크리스티": [61, 75, 80, 53, 93, 94, 'searched'], // 2026/2027 Premier League · 567분 · https://www.fotmob.com/players/439369
  "벤 개넌도크": [43, 85, 11, 18, 0, 96, 'searched'], // 2026/2027 Premier League · 97분 · https://www.fotmob.com/players/1324871
  "타일러 애덤스": [74, 8, 67, 91, 22, 2, 'searched'], // 2026/2027 Premier League · 980분 · https://www.fotmob.com/players/729769
  "저스틴 클라위버르트": [23, 77, 62, 60, 82, 65, 'searched'], // 2026/2027 Premier League · 624분 · https://www.fotmob.com/players/794253
  "Junior Kroupi": [13, 30, 30, 80, 98, 76, 'searched'], // 2026/2027 Premier League · 190분 · https://www.fotmob.com/players/1460534
  "Juanlu Sánchez": [18, 60, 14, 37, 0, 40, 'searched'], // 2026/2027 Premier League · 18분 · https://www.fotmob.com/players/1158512
  "Alex Tóth": [83, 54, 24, 96, 0, 47, 'searched'], // 2026/2027 Premier League · 17분 · https://www.fotmob.com/players/1449690
  "David Brooks": [59, 94, 50, 45, 73, 87, 'searched'], // 2026/2027 Premier League · 125분 · https://www.fotmob.com/players/674014
  "Evanilson": [36, 67, 46, 66, 31, 38, 'searched'], // 2026/2027 Premier League · 1096분 · https://www.fotmob.com/players/1098096
  "Marcus Tavernier": [69, 79, 66, 48, 80, 56, 'searched'], // 2026/2027 Premier League · 1053분 · https://www.fotmob.com/players/789630
  "아민 아들리": [57, 31, 99, 96, 91, 40, 'searched'], // 2026/2027 Premier League · 89분 · https://www.fotmob.com/players/1079557
  "다니엘 제비슨": [45, 82, 65, 89, 3, 2, 'searched'], // 2026/2027 Premier League · 31분 · https://www.fotmob.com/players/1253827
  "Álvaro Rodríguez": [88, 56, 99, 79, 25, 72, 'searched'], // 2026/2027 Premier League · 74분 · https://www.fotmob.com/players/1327406
  "하양": [9, 17, 97, 65, 93, 80, 'searched'], // 2026/2027 Premier League · 1125분 · https://www.fotmob.com/players/1478295
  "에런 히키": [45, 3, 73, 73, 64, 64, 'searched'], // 2026/2027 Premier League · 352분 · https://www.fotmob.com/players/1002039
  "세프 판 덴 베르흐": [29, 37, 97, 41, 0, 65, 'searched'], // 2026/2027 Premier League · 590분 · https://www.fotmob.com/players/919435
  "크리스토페르 아예르": [15, 34, 72, 61, 72, 24, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/552718
  "Nathan Collins": [46, 90, 88, 45, 91, 88, 'searched'], // 2026/2027 Premier League · 242분 · https://www.fotmob.com/players/961306
  "Keane Lewis-Potter": [4, 81, 38, 2, 99, 99, 'searched'], // 2026/2027 Premier League · 1023분 · https://www.fotmob.com/players/1010426
  "Malick Diouf": [47, 67, 95, 69, 33, 58, 'searched'], // 2026/2027 Premier League · 215분 · https://www.fotmob.com/players/1451265
  "Michael Kayode": [32, 38, 75, 40, 68, 36, 'searched'], // 2026/2027 Premier League · 1015분 · https://www.fotmob.com/players/1429912
  "Jannik Schuster": [86, 84, 93, 77, 59, 49, 'searched'], // 2026/2027 Premier League · 298분 · https://www.fotmob.com/players/1572340
  "Yehor Yarmoliuk": [60, 11, 80, 56, 47, 16, 'searched'], // 2026/2027 Premier League · 474분 · https://www.fotmob.com/players/1157236
  "Mathias Jensen": [85, 49, 12, 70, 7, 7, 'searched'], // 2026/2027 Premier League · 365분 · https://www.fotmob.com/players/650616
  "Mamadou Sangaré": [79, 74, 58, 86, 52, 90, 'searched'], // 2026/2027 Premier League · 779분 · https://www.fotmob.com/players/1185211
  "Mikkel Damsgaard": [96, 89, 72, 76, 42, 15, 'searched'], // 2026/2027 Premier League · 605분 · https://www.fotmob.com/players/888912
  "Vitaly Janelt": [59, 56, 50, 85, 71, 11, 'searched'], // 2026/2027 Premier League · 1072분 · https://www.fotmob.com/players/688273
  "케빈 샤데": [5, 5, 98, 69, 75, 42, 'searched'], // 2026/2027 Premier League · 932분 · https://www.fotmob.com/players/1083796
  "이고르 치아구": [49, 23, 82, 92, 71, 27, 'searched'], // 2026/2027 Premier League · 826분 · https://www.fotmob.com/players/1302005
  "당고 와타라": [12, 44, 95, 79, 41, 51, 'searched'], // 2026/2027 Premier League · 686분 · https://www.fotmob.com/players/1250253
  "칼럼 윌슨": [24, 48, 43, 10, 78, 80, 'searched'], // 2026/2027 Premier League · 200분 · https://www.fotmob.com/players/184321
  "Jaidon Anthony": [52, 47, 42, 65, 35, 41, 'searched'], // 2026/2027 Premier League · 725분 · https://www.fotmob.com/players/1171140
  "타리크 무하레모비치": [57, 27, 72, 89, 77, 67, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/1250485
  "조 로던": [20, 67, 64, 17, 0, 61, 'searched'], // 2026/2027 Premier League · 219분 · https://www.fotmob.com/players/717174
  "Jaka Bijol": [30, 58, 94, 91, 0, 76, 'searched'], // 2026/2027 Premier League · 258분 · https://www.fotmob.com/players/861805
  "James Justin": [12, 89, 48, 41, 94, 98, 'searched'], // 2026/2027 Premier League · 1108분 · https://www.fotmob.com/players/710158
  "Melvin Bard": [62, 10, 82, 85, 44, 20, 'searched'], // 2026/2027 Premier League · 161분 · https://www.fotmob.com/players/1092403
  "니코 엘베디": [66, 82, 56, 80, 33, 22, 'searched'], // 2026/2027 Premier League · 940분 · https://www.fotmob.com/players/517346
  "Jayden Bogle": [2, 55, 54, 38, 60, 74, 'searched'], // 2026/2027 Premier League · 990분 · https://www.fotmob.com/players/789646
  "가브리엘 구드문드손": [10, 16, 30, 27, 32, 42, 'searched'], // 2026/2027 Premier League · 803분 · https://www.fotmob.com/players/744494
  "Ethan Ampadu": [78, 22, 91, 95, 16, 34, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/780432
  "Sean Longstaff": [76, 54, 86, 97, 94, 36, 'searched'], // 2026/2027 Premier League · 338분 · https://www.fotmob.com/players/820024
  "브렌든 에런슨": [30, 20, 80, 58, 51, 32, 'searched'], // 2026/2027 Premier League · 334분 · https://www.fotmob.com/players/952322
  "Anton Stach": [41, 96, 95, 89, 84, 94, 'searched'], // 2026/2027 Premier League · 746분 · https://www.fotmob.com/players/881735
  "노아 오카포르": [11, 44, 78, 26, 91, 52, 'searched'], // 2026/2027 Premier League · 699분 · https://www.fotmob.com/players/915797
  "다나카 아오": [66, 32, 49, 78, 59, 67, 'searched'], // 2026/2027 Premier League · 842분 · https://www.fotmob.com/players/935728
  "Daniel James": [10, 21, 64, 43, 40, 61, 'searched'], // 2026/2027 Premier League · 162분 · https://www.fotmob.com/players/717176
  "Dominic Calvert-Lewin": [21, 8, 94, 54, 75, 35, 'searched'], // 2026/2027 Premier League · 1123분 · https://www.fotmob.com/players/612150
  "Harry Wilson": [19, 70, 29, 45, 49, 65, 'searched'], // 2026/2027 Premier League · 394분 · https://www.fotmob.com/players/494417
  "Lukas Nmecha": [64, 76, 68, 44, 16, 45, 'searched'], // 2026/2027 Premier League · 231분 · https://www.fotmob.com/players/861197
  "앤디 로버트슨": [86, 94, 28, 2, 59, 54, 'searched'], // 26-27 PL(토트넘) 785분, FB 대비: 터치 760·기회창출 15·공중볼 6·수비기여 36·xG 0.28·슈팅 5 · https://www.fotmob.com/players/357880
  "Tosin Adarabioyo": [98, 18, 99, 79, 98, 72, 'searched'], // 2026/2027 Premier League · 76분 · https://www.fotmob.com/players/683402
  "마르코스 세네시": [91, 91, 69, 85, 0, 36, 'searched'], // 2026/2027 Premier League · 314분 · https://www.fotmob.com/players/785411
  "얀 파울 판헤케": [98, 93, 94, 49, 70, 76, 'searched'], // 2026/2027 Premier League · 1125분 · https://www.fotmob.com/players/974618
  "데스티니 우도지": [30, 20, 53, 37, 0, 1, 'searched'], // 26-27 PL 327분(표본 적음), FB 대비: 터치 263·기회창출 3·공중볼 11·수비기여 21·슈팅 0 · https://www.fotmob.com/players/1052898
  "페드로 포로": [89, 92, 28, 62, 79, 94, 'searched'], // 26-27 PL 469분, FB 대비: 터치 424·기회창출 8·공중볼 1·수비기여 17·xG 0.61·슈팅 12 · https://www.fotmob.com/players/941573
  "Ben Davies": [90, 50, 21, 9, 100, 78, 'searched'], // 2026/2027 Premier League · 22분 · https://www.fotmob.com/players/276121
  "미키 판더펜": [43, 49, 19, 4, 33, 32, 'searched'], // 26-27 PL 916분, CB 대비: 터치 992·기회창출 5·공중볼 22·수비기여 58·xG 0.71·슈팅 5 · https://www.fotmob.com/players/1097466
  "코너 갤러거": [84, 7, 76, 97, 26, 8, 'searched'], // 2026/2027 Premier League · 471분 · https://www.fotmob.com/players/966027
  "제임스 매디슨": [68, 97, 4, 14, 84, 56, 'searched'], // 26-27 PL 330분(표본 적음), MF 대비: 터치 342·공중볼 1·수비기여 35·xG 0.98·3골·슈팅 11 · https://www.fotmob.com/players/493165
  "아치 그레이": [8, 22, 24, 14, 76, 47, 'searched'], // 2026/2027 Premier League · 896분 · https://www.fotmob.com/players/1323305
  "루카스 베리발": [42, 18, 23, 76, 43, 65, 'searched'], // 2026/2027 Premier League · 215분 · https://www.fotmob.com/players/1386775
  "산드로 토날리": [71, 50, 20, 40, 53, 73, 'searched'], // 26-27 PL(토트넘) 1058분, MF 대비: 터치 885·기회창출 11·공중볼 6·수비기여 108·xG 1.17·슈팅 18 · https://www.fotmob.com/players/867414
  "Mateus Fernandes": [83, 66, 28, 80, 65, 47, 'searched'], // 2026/2027 Premier League · 696분 · https://www.fotmob.com/players/1356312
  "데얀 쿨루셰프스키": [15, 18, 13, 99, 32, 17, 'searched'], // 2026/2027 Premier League · 62분 · https://www.fotmob.com/players/935379
  "로드리고 벤탕쿠르": [80, 13, 87, 98, 0, 10, 'searched'], // 2026/2027 Premier League · 499분 · https://www.fotmob.com/players/620618
  "히샤를리송": [46, 42, 81, 87, 62, 59, 'searched'], // 2026/2027 Premier League · 68분 · https://www.fotmob.com/players/654908
  "Mathys Tel": [70, 90, 73, 36, 17, 68, 'searched'], // 2026/2027 Premier League · 482분 · https://www.fotmob.com/players/1288111
  "Sávio": [86, 65, 0, 26, 64, 88, 'searched'], // 2026/2027 Premier League · 356분 · https://www.fotmob.com/players/1174337
  "도미닉 솔란케": [30, 19, 49, 84, 45, 31, 'searched'], // 2026/2027 Premier League · 644분 · https://www.fotmob.com/players/591734
  "모하메드 쿠두스": [82, 43, 18, 27, 5, 48, 'searched'], // 26-27 PL 749분, AM/W 대비: 터치 561·기회창출 14·공중볼 3·수비기여 71·xG 1.37·0골·슈팅 16 · https://www.fotmob.com/players/891743
  "오마르 마르무시": [74, 49, 8, 33, 43, 49, 'searched'], // 26-27 PL(토트넘) 840분, FW 대비: 터치 360·기회창출 9·공중볼 5·수비기여 42·xG 1.19·1골·슈팅 23 · https://www.fotmob.com/players/839204
  "Mykhaylo Mudryk": [29, 88, 68, 7, 80, 20, 'searched'], // 2026/2027 Premier League · 16분 · https://www.fotmob.com/players/976506
  "웨슬리 포파나": [91, 38, 81, 90, 0, 26, 'searched'], // 2026/2027 Premier League · 641분 · https://www.fotmob.com/players/917802
  "막상스 라크루아": [48, 16, 81, 77, 51, 54, 'searched'], // 2026/2027 Premier League · 634분 · https://www.fotmob.com/players/950485
  "레비 콜윌": [82, 20, 74, 14, 68, 54, 'searched'], // 26-27 PL 961분, CB 대비: 터치 859·기회창출 2·공중볼 32·수비기여 73·xG 0.55·1골·슈팅 7 · https://www.fotmob.com/players/1096400
  "조렐 하토": [67, 28, 76, 77, 70, 31, 'searched'], // 2026/2027 Premier League · 414분 · https://www.fotmob.com/players/1413846
  "말로 귀스토": [77, 54, 24, 24, 58, 27, 'searched'], // 2026/2027 Premier League · 386분 · https://www.fotmob.com/players/1197250
  "Pep Chavarría": [67, 46, 43, 52, 0, 16, 'searched'], // 2026/2027 Premier League · 640분 · https://www.fotmob.com/players/988805
  "Josh Acheampong": [59, 18, 80, 65, 51, 37, 'searched'], // 2026/2027 Premier League · 767분 · https://www.fotmob.com/players/1400216
  "Marco Palestra": [9, 50, 25, 11, 23, 45, 'searched'], // 2026/2027 Premier League · 185분 · https://www.fotmob.com/players/1473806
  "발렌틴 바르코": [96, 93, 10, 32, 84, 73, 'searched'], // 2026/2027 Premier League · 125분 · https://www.fotmob.com/players/1272440
  "콜 파머": [65, 58, 4, 16, 78, 80, 'searched'], // 26-27 PL 1150분, AM/W 대비: 터치 720·기회창출 28·수비기여 72·xG 2.72·3골·슈팅 35 · https://www.fotmob.com/players/1096353
  "조던 헨더슨": [78, 56, 46, 10, 75, 6, 'searched'], // 2026/2027 Premier League · 662분 · https://www.fotmob.com/players/156008
  "리스 제임스": [87, 48, 54, 54, 25, 58, 'searched'], // 2026/2027 Premier League · 292분 · https://www.fotmob.com/players/807729
  "모이세스 카이세도": [93, 52, 40, 75, 44, 29, 'searched'], // 26-27 PL 644분, MF 대비: 터치 663·기회창출 3·공중볼 7·수비기여 80·xG 0.10·슈팅 3 · https://www.fotmob.com/players/1137668
  "로메오 라비아": [81, 11, 36, 48, 35, 17, 'searched'], // 2026/2027 Premier League · 717분 · https://www.fotmob.com/players/1190867
  "페드루 네투": [64, 66, 38, 14, 42, 21, 'searched'], // 26-27 PL 951분, AM/W 대비: 터치 562·기회창출 20·공중볼 5·수비기여 73·xG 1.94·3골·슈팅 21 · https://www.fotmob.com/players/843040
  "주앙 페드루": [76, 30, 74, 39, 89, 56, 'searched'], // 26-27 PL 521분, FW 대비: 터치 221·기회창출 7·공중볼 22·수비기여 17·xG 3.03·5골·슈팅 16 · https://www.fotmob.com/players/1021382
  "모건 로저스": [45, 65, 82, 47, 78, 67, 'searched'], // 26-27 PL(첼시) 1153분, AM/W 대비: 터치 710·기회창출 25·공중볼 21·수비기여 89·xG 3.54·5골·슈팅 32 · https://www.fotmob.com/players/883080
  "대니 웰벡": [24, 25, 25, 62, 53, 19, 'searched'], // 2026/2027 Premier League · 212분 · https://www.fotmob.com/players/113836
  "Emanuel Emegha": [0, 8, 47, 41, 95, 61, 'searched'], // 2026/2027 Premier League · 202분 · https://www.fotmob.com/players/1183148
  "Geovany Quenda": [66, 48, 22, 66, 19, 22, 'searched'], // 2026/2027 Premier League · 134분 · https://www.fotmob.com/players/1530314
  "Estêvão": [61, 67, 28, 31, 72, 96, 'searched'], // 2026/2027 Premier League · 271분 · https://www.fotmob.com/players/1580774
  "Valentino Livramento": [65, 22, 52, 7, 0, 11, 'searched'], // 2026/2027 Premier League · 163분 · https://www.fotmob.com/players/1107910
  "Lewis Hall": [91, 76, 55, 78, 42, 62, 'searched'], // 2026/2027 Premier League · 1167분 · https://www.fotmob.com/players/1197655
  "스벤 보트만": [75, 23, 96, 79, 84, 86, 'searched'], // 26-27 PL 631분, CB 대비: 터치 537·공중볼 34·수비기여 80·xG 0.21·1골·슈팅 5 · https://www.fotmob.com/players/956682
  "Fabian Schär": [84, 82, 91, 75, 0, 99, 'searched'], // 2026/2027 Premier League · 210분 · https://www.fotmob.com/players/189982
  "말릭 티아우": [39, 55, 87, 51, 86, 66, 'searched'], // 2026/2027 Premier League · 986분 · https://www.fotmob.com/players/1137407
  "댄 번": [23, 66, 96, 86, 73, 84, 'searched'], // 2026/2027 Premier League · 542분 · https://www.fotmob.com/players/188058
  "아마르 데디치": [35, 68, 37, 26, 0, 75, 'searched'], // 2026/2027 Premier League · 766분 · https://www.fotmob.com/players/958010
  "Nico González": [94, 59, 88, 79, 31, 22, 'searched'], // 2026/2027 Premier League · 587분 · https://www.fotmob.com/players/1280132
  "조엘린통": [40, 39, 100, 84, 74, 77, 'searched'], // 2026/2027 Premier League · 280분 · https://www.fotmob.com/players/535936
  "Aladji Bamba": [43, 64, 87, 91, 0, 1, 'searched'], // 2026/2027 Premier League · 34분 · https://www.fotmob.com/players/1695681
  "Sean Steur": [63, 57, 9, 12, 26, 46, 'searched'], // 2026/2027 Premier League · 375분 · https://www.fotmob.com/players/1643770
  "조 윌록": [39, 34, 56, 82, 18, 43, 'searched'], // 2026/2027 Premier League · 792분 · https://www.fotmob.com/players/860975
  "Jacob Ramsey": [33, 45, 41, 43, 57, 41, 'searched'], // 2026/2027 Premier League · 291분 · https://www.fotmob.com/players/1021929
  "Lewis Miley": [56, 16, 97, 43, 71, 34, 'searched'], // 2026/2027 Premier League · 847분 · https://www.fotmob.com/players/1296763
  "요안 위사": [35, 17, 52, 43, 35, 51, 'searched'], // 26-27 PL 763분, FW 대비: 터치 307·기회창출 5·공중볼 20·수비기여 49·xG 3.46·1골·슈팅 22 · https://www.fotmob.com/players/666857
  "William Osula": [1, 47, 16, 20, 39, 10, 'searched'], // 2026/2027 Premier League · 577분 · https://www.fotmob.com/players/1258092
  "Harvey Barnes": [17, 37, 58, 9, 92, 73, 'searched'], // 2026/2027 Premier League · 1156분 · https://www.fotmob.com/players/760359
  "바주마나 투레": [50, 63, 92, 83, 80, 41, 'searched'], // 2026/2027 Premier League · 117분 · https://www.fotmob.com/players/1624586
  "안토니 엘랑가": [17, 9, 68, 4, 57, 26, 'searched'], // 2026/2027 Premier League · 553분 · https://www.fotmob.com/players/1050166
  "마티아스 페르난데스파르도": [59, 72, 3, 11, 7, 22, 'searched'], // 2026/2027 Premier League · 321분 · https://www.fotmob.com/players/1444231
  "Jacob Murphy": [38, 49, 31, 81, 13, 22, 'searched'], // 2026/2027 Premier League · 523분 · https://www.fotmob.com/players/521148
  "Lewie Coyle": [9, 23, 51, 39, 0, 21, 'searched'], // 2026/2027 Premier League · 894분 · https://www.fotmob.com/players/709148
  "Ryan Giles": [2, 73, 22, 19, 0, 5, 'searched'], // 2026/2027 Premier League · 782분 · https://www.fotmob.com/players/933635
  "세미 아자이": [2, 39, 50, 25, 63, 44, 'searched'], // 2026/2027 Premier League · 1123분 · https://www.fotmob.com/players/410836
  "John Egan": [1, 40, 83, 85, 58, 55, 'searched'], // 2026/2027 Premier League · 933분 · https://www.fotmob.com/players/295062
  "패트릭 맥네어": [25, 79, 15, 4, 0, 35, 'searched'], // 2026/2027 Premier League · 26분 · https://www.fotmob.com/players/575780
  "루카스 헤링턴": [80, 35, 61, 34, 36, 6, 'searched'], // 2026/2027 Premier League · 443분 · https://www.fotmob.com/players/1686118
  "Nobel Mendy": [14, 9, 50, 97, 76, 67, 'searched'], // 2026/2027 Premier League · 793분 · https://www.fotmob.com/players/1428427
  "모리타 히데마사": [67, 46, 86, 78, 29, 14, 'searched'], // 2026/2027 Premier League · 106분 · https://www.fotmob.com/players/915102
  "Mohamed Belloumi": [43, 46, 62, 96, 80, 90, 'searched'], // 2026/2027 Premier League · 940분 · https://www.fotmob.com/players/1231090
  "조 겔하트": [21, 6, 71, 89, 83, 57, 'searched'], // 2026/2027 Premier League · 128분 · https://www.fotmob.com/players/956161
  "Jens Hjertø-Dahl": [9, 17, 40, 7, 99, 95, 'searched'], // 2026/2027 Premier League · 30분 · https://www.fotmob.com/players/1377949
  "Brooke Norton-Cuffy": [8, 48, 18, 24, 62, 45, 'searched'], // 2026/2027 Premier League · 279분 · https://www.fotmob.com/players/1214915
  "엘리엇 스트라우드": [17, 67, 13, 51, 81, 65, 'searched'], // 2026/2027 Premier League · 706분 · https://www.fotmob.com/players/1272349
  "Matt Crooks": [2, 32, 93, 87, 64, 40, 'searched'], // 2026/2027 Premier League · 533분 · https://www.fotmob.com/players/280507
  "Regan Slater": [2, 43, 65, 60, 35, 31, 'searched'], // 2026/2027 Premier League · 1124분 · https://www.fotmob.com/players/807930
  "Lucas Gourna-Douath": [27, 13, 68, 61, 0, 11, 'searched'], // 2026/2027 Premier League · 372분 · https://www.fotmob.com/players/1137106
  "Christos Mouzakitis": [72, 89, 23, 22, 42, 87, 'searched'], // 2026/2027 Premier League · 18분 · https://www.fotmob.com/players/1574198
  "Tim Iroegbunam": [6, 10, 73, 96, 46, 38, 'searched'], // 2026/2027 Premier League · 408분 · https://www.fotmob.com/players/1203512
  "소바 토마스": [55, 85, 16, 6, 19, 9, 'searched'], // 2026/2027 Premier League · 486분 · https://www.fotmob.com/players/812982
  "올리버 맥버니": [53, 50, 96, 94, 43, 12, 'searched'], // 2026/2027 Premier League · 1152분 · https://www.fotmob.com/players/509151
  "로비니오 바즈": [72, 14, 51, 22, 4, 1, 'searched'], // 2026/2027 Premier League · 50분 · https://www.fotmob.com/players/1705134
  "Mohamed-Ali Cho": [12, 21, 59, 6, 18, 31, 'searched'], // 2026/2027 Premier League · 252분 · https://www.fotmob.com/players/1180718
  "Matty Cash": [37, 30, 29, 51, 29, 74, 'searched'], // 2026/2027 Premier League · 770분 · https://www.fotmob.com/players/729731
  "Victor Nilsson Lindelöf": [35, 24, 9, 5, 0, 10, 'searched'], // 2026/2027 Premier League · 1080분 · https://www.fotmob.com/players/258269
  "Taylor Harwood-Bellis": [95, 78, 88, 59, 85, 86, 'searched'], // 2026/2027 Premier League · 293분 · https://www.fotmob.com/players/966021
  "Tyrone Mings": [54, 25, 39, 21, 59, 72, 'searched'], // 2026/2027 Premier League · 441분 · https://www.fotmob.com/players/419664
  "Matteo Ruggeri": [55, 75, 42, 83, 0, 10, 'searched'], // 2026/2027 Premier League · 158분 · https://www.fotmob.com/players/1051097
  "파우 토레스": [47, 44, 7, 1, 0, 70, 'searched'], // 2026/2027 Premier League · 742분 · https://www.fotmob.com/players/792645
  "Ian Maatsen": [50, 54, 16, 54, 0, 73, 'searched'], // 2026/2027 Premier League · 870분 · https://www.fotmob.com/players/966026
  "아론 완비사카": [29, 29, 54, 87, 0, 1, 'searched'], // 2026/2027 Premier League · 364분 · https://www.fotmob.com/players/760320
  "로스 바클리": [53, 68, 77, 19, 97, 90, 'searched'], // 2026/2027 Premier League · 416분 · https://www.fotmob.com/players/215384
  "부바카르 카마라": [53, 14, 91, 88, 0, 5, 'searched'], // 2026/2027 Premier League · 1108분 · https://www.fotmob.com/players/816325
  "Lamare Bogarde": [33, 0, 71, 71, 0, 0, 'searched'], // 2026/2027 Premier League · 16분 · https://www.fotmob.com/players/1190033
  "레온 고레츠카": [85, 56, 75, 46, 93, 91, 'searched'], // 2026/2027 Premier League · 271분 · https://www.fotmob.com/players/343748
  "João Gomes": [55, 19, 46, 94, 66, 32, 'searched'], // 2026/2027 Premier League · 558분 · https://www.fotmob.com/players/1174672
  "요안 만잠비": [35, 54, 61, 23, 94, 98, 'searched'], // 2026/2027 Premier League · 702분 · https://www.fotmob.com/players/1520063
  "George Hemmings": [29, 39, 71, 93, 0, 24, 'searched'], // 2026/2027 Premier League · 318분 · https://www.fotmob.com/players/1607333
  "존 맥긴": [22, 84, 43, 32, 69, 14, 'searched'], // 2026/2027 Premier League · 993분 · https://www.fotmob.com/players/356406
  "Emiliano Buendía": [51, 54, 77, 95, 58, 64, 'searched'], // 2026/2027 Premier League · 693분 · https://www.fotmob.com/players/610184
  "니콜라 작송": [56, 88, 34, 19, 72, 71, 'searched'], // 2026/2027 Premier League · 957분 · https://www.fotmob.com/players/1197347
  "알레한드로 가르나초": [61, 59, 36, 20, 78, 98, 'searched'], // 2026/2027 Premier League · 34분 · https://www.fotmob.com/players/1203665
  "태미 에이브러햄": [3, 38, 57, 53, 91, 11, 'searched'], // 2026/2027 Premier League · 71분 · https://www.fotmob.com/players/749661
  "이브라힘 음바예": [66, 73, 72, 9, 91, 55, 'searched'], // 2026/2027 Premier League · 201분 · https://www.fotmob.com/players/1593857
  "Alysson Edward": [32, 26, 87, 89, 69, 43, 'searched'], // 2026/2027 Premier League · 535분 · https://www.fotmob.com/players/1656860
  "에인슬리 메이틀랜드나일스": [38, 73, 51, 41, 79, 37, 'searched'], // 2026/2027 Premier League · 377분 · https://www.fotmob.com/players/604089
  "재러드 브랜스웨이트": [22, 81, 94, 84, 61, 79, 'searched'], // 2026/2027 Premier League · 1071분 · https://www.fotmob.com/players/1030829
  "Michael Keane": [19, 3, 99, 80, 55, 87, 'searched'], // 2026/2027 Premier League · 233분 · https://www.fotmob.com/players/290410
  "제임스 타코우스키": [15, 74, 94, 76, 78, 73, 'searched'], // 2026/2027 Premier League · 940분 · https://www.fotmob.com/players/243138
  "Jake O'Brien": [10, 6, 99, 81, 55, 27, 'searched'], // 2026/2027 Premier League · 487분 · https://www.fotmob.com/players/1098607
  "Vitaliy Mykolenko": [42, 34, 86, 71, 0, 13, 'searched'], // 2026/2027 Premier League · 1064분 · https://www.fotmob.com/players/874025
  "Merlin Röhl": [0, 12, 81, 37, 57, 50, 'searched'], // 2026/2027 Premier League · 751분 · https://www.fotmob.com/players/1210384
  "Kiernan Dewsbury-Hall": [75, 41, 48, 61, 49, 47, 'searched'], // 2026/2027 Premier League · 1142분 · https://www.fotmob.com/players/886016
  "브레넌 존슨": [3, 27, 46, 63, 2, 13, 'searched'], // 2026/2027 Premier League · 441분 · https://www.fotmob.com/players/1076756
  "Hayden Hackney": [93, 97, 13, 29, 76, 96, 'searched'], // 2026/2027 Premier League · 345분 · https://www.fotmob.com/players/982394
  "James Garner": [77, 84, 34, 92, 49, 43, 'searched'], // 2026/2027 Premier League · 1045분 · https://www.fotmob.com/players/950474
  "Harrison Armstrong": [6, 33, 47, 42, 28, 49, 'searched'], // 2026/2027 Premier League · 992분 · https://www.fotmob.com/players/1559637
  "Jack Grealish": [47, 92, 4, 54, 0, 16, 'searched'], // 2026/2027 Premier League · 531분 · https://www.fotmob.com/players/312765
  "Thierno Barry": [29, 42, 97, 67, 83, 45, 'searched'], // 2026/2027 Premier League · 1095분 · https://www.fotmob.com/players/1398392
  "Tyrique George": [56, 32, 27, 26, 26, 57, 'searched'], // 2026/2027 Premier League · 703분 · https://www.fotmob.com/players/1424875
  "Tyler Dibling": [60, 33, 53, 93, 0, 21, 'searched'], // 2026/2027 Premier League · 193분 · https://www.fotmob.com/players/1292833
  "Ethan Pinnock": [8, 19, 82, 78, 0, 45, 'searched'], // 2026/2027 Premier League · 1002분 · https://www.fotmob.com/players/711357
  "Jay Dasilva": [59, 47, 42, 18, 31, 8, 'searched'], // 2026/2027 Premier League · 985분 · https://www.fotmob.com/players/759814
  "Bobby Thomas": [36, 97, 84, 71, 48, 94, 'searched'], // 2026/2027 Premier League · 948분 · https://www.fotmob.com/players/1161885
  "Stephen Mfuni": [53, 5, 95, 97, 56, 60, 'searched'], // 2026/2027 Premier League · 577분 · https://www.fotmob.com/players/1613300
  "오렐 아멘다": [85, 64, 93, 48, 0, 31, 'searched'], // 2026/2027 Premier League · 360분 · https://www.fotmob.com/players/1257648
  "Milan van Ewijk": [41, 58, 62, 78, 0, 6, 'searched'], // 2026/2027 Premier League · 1080분 · https://www.fotmob.com/players/1074750
  "Jack Rudoni": [76, 76, 85, 44, 70, 44, 'searched'], // 2026/2027 Premier League · 979분 · https://www.fotmob.com/players/1030830
  "Matt Grimes": [91, 65, 81, 36, 36, 16, 'searched'], // 2026/2027 Premier League · 901분 · https://www.fotmob.com/players/478357
  "케일럽 이렌치": [32, 99, 41, 8, 80, 36, 'searched'], // 2026/2027 Premier League · 651분 · https://www.fotmob.com/players/1615927
  "Frank Onyeka": [10, 4, 60, 70, 31, 29, 'searched'], // 2026/2027 Premier League · 476분 · https://www.fotmob.com/players/856685
  "Victor Torp": [46, 82, 87, 45, 94, 96, 'searched'], // 2026/2027 Premier League · 390분 · https://www.fotmob.com/players/845985
  "Yann Gboho": [33, 56, 3, 12, 71, 51, 'searched'], // 2026/2027 Premier League · 319분 · https://www.fotmob.com/players/955411
  "Tatsuhiro Sakamoto": [7, 9, 87, 60, 48, 10, 'searched'], // 2026/2027 Premier League · 644분 · https://www.fotmob.com/players/1025603
  "Ellis Simms": [2, 16, 91, 19, 60, 67, 'searched'], // 2026/2027 Premier League · 144분 · https://www.fotmob.com/players/982284
  "Ephron Mason-Clark": [8, 65, 91, 53, 66, 40, 'searched'], // 2026/2027 Premier League · 343분 · https://www.fotmob.com/players/798654
  "Taiwo Awoniyi": [15, 74, 34, 22, 77, 44, 'searched'], // 2026/2027 Premier League · 491분 · https://www.fotmob.com/players/643717
  "Loum Tchaouna": [28, 39, 51, 25, 28, 66, 'searched'], // 2026/2027 Premier League · 217분 · https://www.fotmob.com/players/1283034
  "브랜던 토머스아산테": [2, 1, 91, 43, 65, 70, 'searched'], // 2026/2027 Premier League · 634분 · https://www.fotmob.com/players/776184
  "Gustavo Hamer": [78, 93, 26, 63, 41, 58, 'searched'], // 2026/2027 Premier League · 153분 · https://www.fotmob.com/players/775355
  "Sidiki Cherif": [5, 4, 35, 6, 30, 9, 'searched'], // 2026/2027 Premier League · 365분 · https://www.fotmob.com/players/1524069
  "우스망 디오망데": [56, 7, 68, 21, 44, 66, 'searched'], // 2026/2027 Premier League · 434분 · https://www.fotmob.com/players/1425182
  "Neco Williams": [51, 66, 65, 67, 59, 91, 'searched'], // 2026/2027 Premier League · 1146분 · https://www.fotmob.com/players/1078788
  "Murillo": [33, 94, 12, 69, 38, 90, 'searched'], // 2026/2027 Premier League · 1168분 · https://www.fotmob.com/players/1458711
  "Jair Cunha": [22, 64, 30, 18, 52, 56, 'searched'], // 2026/2027 Premier League · 985분 · https://www.fotmob.com/players/1391209
  "니콜라 밀렌코비치": [3, 29, 72, 61, 0, 17, 'searched'], // 2026/2027 Premier League · 720분 · https://www.fotmob.com/players/766611
  "올라 에이나": [42, 33, 72, 71, 0, 47, 'searched'], // 2026/2027 Premier League · 445분 · https://www.fotmob.com/players/682548
  "이브라힘 상가레": [57, 21, 78, 97, 21, 24, 'searched'], // 2026/2027 Premier League · 170분 · https://www.fotmob.com/players/795371
  "니콜라스 도밍게스": [54, 51, 88, 86, 56, 82, 'searched'], // 2026/2027 Premier League · 75분 · https://www.fotmob.com/players/827315
  "모건 깁스화이트": [47, 71, 71, 15, 90, 59, 'searched'], // 2026/2027 Premier League · 1080분 · https://www.fotmob.com/players/789502
  "크사버 슐라거": [58, 43, 63, 49, 37, 47, 'searched'], // 2026/2027 Premier League · 976분 · https://www.fotmob.com/players/620027
  "Ryan Yates": [36, 36, 95, 58, 81, 92, 'searched'], // 2026/2027 Premier League · 252분 · https://www.fotmob.com/players/775614
  "제임스 매커티": [49, 87, 27, 30, 38, 87, 'searched'], // 2026/2027 Premier League · 999분 · https://www.fotmob.com/players/1107648
  "Luca Netz": [7, 28, 29, 73, 0, 3, 'searched'], // 2026/2027 Premier League · 76분 · https://www.fotmob.com/players/1155130
  "다니엘 무뇨스": [33, 83, 83, 83, 71, 70, 'searched'], // 2026/2027 Premier League · 901분 · https://www.fotmob.com/players/859282
  "캘럼 허드슨오도이": [44, 89, 9, 11, 55, 36, 'searched'], // 2026/2027 Premier League · 45분 · https://www.fotmob.com/players/846383
  "크리스 우드": [17, 38, 93, 10, 7, 6, 'searched'], // 2026/2027 Premier League · 165분 · https://www.fotmob.com/players/169719
  "Igor Jesus": [66, 21, 90, 81, 33, 53, 'searched'], // 2026/2027 Premier League · 449분 · https://www.fotmob.com/players/1082102
  "단 은도예": [27, 25, 64, 62, 72, 85, 'searched'], // 2026/2027 Premier League · 688분 · https://www.fotmob.com/players/1022649
  "아르노 칼리뮈앙도": [41, 74, 19, 13, 38, 7, 'searched'], // 2026/2027 Premier League · 67분 · https://www.fotmob.com/players/1095445
  "Liam Delap": [33, 43, 45, 73, 12, 61, 'searched'], // 2026/2027 Premier League · 914분 · https://www.fotmob.com/players/1113903
  "케니 테테": [79, 33, 78, 99, 0, 84, 'searched'], // 2026/2027 Premier League · 405분 · https://www.fotmob.com/players/469804
  "캘빈 배시": [86, 34, 21, 23, 35, 58, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/877401
  "Jorge Cuenca": [73, 84, 43, 95, 0, 6, 'searched'], // 2026/2027 Premier League · 90분 · https://www.fotmob.com/players/821728
  "Joachim Andersen": [97, 75, 79, 51, 68, 50, 'searched'], // 2026/2027 Premier League · 190분 · https://www.fotmob.com/players/503659
  "티모티 카스타뉴": [60, 46, 68, 68, 0, 38, 'searched'], // 2026/2027 Premier League · 769분 · https://www.fotmob.com/players/465750
  "다비드 아펜그루버": [91, 33, 45, 75, 63, 79, 'searched'], // 2026/2027 Premier League · 900분 · https://www.fotmob.com/players/1073980
  "라이언 세시니온": [41, 60, 35, 65, 89, 96, 'searched'], // 2026/2027 Premier League · 392분 · https://www.fotmob.com/players/773991
  "앤토니 로빈슨": [85, 69, 69, 88, 53, 34, 'searched'], // 2026/2027 Premier League · 931분 · https://www.fotmob.com/players/662428
  "Tom Cairney": [99, 83, 86, 6, 91, 84, 'searched'], // 2026/2027 Premier League · 60분 · https://www.fotmob.com/players/182962
  "Hugo Larsson": [48, 27, 12, 23, 81, 32, 'searched'], // 2026/2027 Premier League · 175분 · https://www.fotmob.com/players/1339269
  "사네르 베르게": [86, 15, 80, 41, 0, 16, 'searched'], // 2026/2027 Premier League · 1009분 · https://www.fotmob.com/players/540963
  "앨릭스 이워비": [95, 71, 11, 11, 9, 9, 'searched'], // 2026/2027 Premier League · 1036분 · https://www.fotmob.com/players/604785
  "Shea Charles": [69, 58, 85, 79, 82, 61, 'searched'], // 2026/2027 Premier League · 994분 · https://www.fotmob.com/players/1281452
  "Joshua King": [38, 20, 34, 61, 26, 50, 'searched'], // 2026/2027 Premier League · 1044분 · https://www.fotmob.com/players/1422593
  "Emile Smith Rowe": [54, 17, 31, 56, 18, 19, 'searched'], // 2026/2027 Premier League · 41분 · https://www.fotmob.com/players/889534
  "Gonzalo García": [36, 30, 56, 41, 38, 19, 'searched'], // 2026/2027 Premier League · 917분 · https://www.fotmob.com/players/1413847
  "César Palacios": [93, 43, 58, 90, 68, 55, 'searched'], // 2026/2027 Premier League · 327분 · https://www.fotmob.com/players/1403691
  "Rodrigo Muniz": [23, 13, 100, 78, 41, 85, 'searched'], // 2026/2027 Premier League · 340분 · https://www.fotmob.com/players/1128945
  "Kevin": [71, 18, 53, 87, 48, 74, 'searched'], // 2026/2027 Premier League · 75분 · https://www.fotmob.com/players/1318400
  "오스카르 보브": [62, 68, 21, 41, 24, 15, 'searched'], // 2026/2027 Premier League · 816분 · https://www.fotmob.com/players/1113790
  "Darnell Furlong": [43, 12, 96, 58, 37, 25, 'searched'], // 2026/2027 Premier League · 107분 · https://www.fotmob.com/players/609733
  "Leif Davis": [38, 95, 72, 19, 87, 46, 'searched'], // 2026/2027 Premier League · 1163분 · https://www.fotmob.com/players/980381
  "이사 디오프": [46, 5, 16, 20, 69, 4, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/696443
  "Jacob Greaves": [57, 94, 91, 81, 55, 39, 'searched'], // 2026/2027 Premier League · 454분 · https://www.fotmob.com/players/1079103
  "Dara O'Shea": [70, 88, 95, 64, 32, 79, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/789578
  "Abdoul Ouattara": [55, 11, 13, 16, 68, 78, 'searched'], // 2026/2027 Premier League · 812분 · https://www.fotmob.com/players/1343053
  "Azor Matusiwa": [47, 36, 84, 76, 23, 2, 'searched'], // 2026/2027 Premier League · 48분 · https://www.fotmob.com/players/797594
  "훌리오 엔시소": [24, 43, 47, 10, 70, 88, 'searched'], // 2026/2027 Premier League · 1099분 · https://www.fotmob.com/players/1073742
  "Florentino": [58, 21, 61, 99, 33, 13, 'searched'], // 2026/2027 Premier League · 465분 · https://www.fotmob.com/players/793255
  "사샤 루키치": [39, 57, 67, 96, 27, 19, 'searched'], // 2026/2027 Premier League · 759분 · https://www.fotmob.com/players/556972
  "에세키엘 팔라시오스": [99, 46, 11, 65, 0, 3, 'searched'], // 2026/2027 Premier League · 873분 · https://www.fotmob.com/players/693599
  "Marcelino Núñez": [57, 83, 30, 78, 11, 37, 'searched'], // 2026/2027 Premier League · 142분 · https://www.fotmob.com/players/1129081
  "압둘 파타우": [41, 27, 78, 72, 29, 50, 'searched'], // 2026/2027 Premier League · 758분 · https://www.fotmob.com/players/1265626
  "Sindre Walle Egeli": [22, 1, 51, 49, 81, 68, 'searched'], // 2026/2027 Premier League · 19분 · https://www.fotmob.com/players/1307961
  "Zian Flemming": [32, 16, 79, 100, 78, 84, 'searched'], // 2026/2027 Premier League · 279분 · https://www.fotmob.com/players/873559
  "Jaden Philogene-Bidace": [65, 8, 26, 79, 91, 75, 'searched'], // 2026/2027 Premier League · 372분 · https://www.fotmob.com/players/1089645
  "Emersonn": [29, 56, 90, 63, 29, 28, 'searched'], // 2026/2027 Premier League · 822분 · https://www.fotmob.com/players/1320949
  "케이시 맥아티어": [19, 28, 40, 87, 51, 38, 'searched'], // 2026/2027 Premier League · 42분 · https://www.fotmob.com/players/1113915
  "추바 아크폼": [77, 5, 70, 32, 44, 51, 'searched'], // 2026/2027 Premier League · 124분 · https://www.fotmob.com/players/413158
  "마에다 다이젠": [1, 5, 67, 88, 67, 25, 'searched'], // 2026/2027 Premier League · 572분 · https://www.fotmob.com/players/728765
  "Jack Clarke": [70, 80, 76, 74, 96, 42, 'searched'], // 2026/2027 Premier League · 427분 · https://www.fotmob.com/players/914402
  "케빈 단소": [61, 73, 91, 82, 39, 82, 'searched'], // 2026/2027 Premier League · 467분 · https://www.fotmob.com/players/754126
  "Daniel Ballard": [26, 84, 97, 89, 0, 93, 'searched'], // 2026/2027 Premier League · 450분 · https://www.fotmob.com/players/974268
  "토마 뫼니에": [68, 30, 64, 39, 38, 62, 'searched'], // 2026/2027 Premier League · 640분 · https://www.fotmob.com/players/277771
  "Luke O'Nien": [26, 86, 45, 30, 0, 57, 'searched'], // 2026/2027 Premier League · 638분 · https://www.fotmob.com/players/480253
  "오마르 알데레테": [11, 58, 75, 67, 0, 80, 'searched'], // 2026/2027 Premier League · 210분 · https://www.fotmob.com/players/751998
  "헤이닐두 만다바": [23, 8, 85, 83, 0, 3, 'searched'], // 2026/2027 Premier League · 1063분 · https://www.fotmob.com/players/600524
  "노르디 무키엘레": [55, 42, 97, 96, 60, 84, 'searched'], // 2026/2027 Premier League · 951분 · https://www.fotmob.com/players/602304
  "Trai Hume": [46, 8, 94, 100, 4, 4, 'searched'], // 2026/2027 Premier League · 912분 · https://www.fotmob.com/players/1067763
  "Dayann Méthalie": [5, 4, 56, 80, 84, 33, 'searched'], // 2026/2027 Premier League · 108분 · https://www.fotmob.com/players/1664716
  "Chris Rigg": [10, 41, 81, 91, 6, 26, 'searched'], // 2026/2027 Premier League · 342분 · https://www.fotmob.com/players/1327319
  "하비브 디아라": [13, 3, 52, 26, 45, 30, 'searched'], // 2026/2027 Premier League · 70분 · https://www.fotmob.com/players/1285866
  "노아 사디키": [13, 30, 24, 37, 17, 35, 'searched'], // 2026/2027 Premier League · 1109분 · https://www.fotmob.com/players/1359649
  "Enzo Le Fée": [61, 80, 54, 85, 45, 20, 'searched'], // 2026/2027 Premier League · 1026분 · https://www.fotmob.com/players/1049999
  "Jules Ahoka": [31, 7, 98, 99, 53, 80, 'searched'], // 2026/2027 Premier League · 381분 · https://www.fotmob.com/players/1811265
  "그라니트 자카": [88, 72, 69, 24, 34, 38, 'searched'], // 2026/2027 Premier League · 814분 · https://www.fotmob.com/players/207236
  "솀스딘 탈비": [6, 4, 5, 2, 35, 16, 'searched'], // 2026/2027 Premier League · 403분 · https://www.fotmob.com/players/1368654
  "브라이언 브로비": [3, 34, 80, 27, 31, 8, 'searched'], // 2026/2027 Premier League · 623분 · https://www.fotmob.com/players/940446
  "닐손 앙훌로": [31, 15, 74, 87, 38, 8, 'searched'], // 2026/2027 Premier League · 572분 · https://www.fotmob.com/players/1287010
  "윌송 이지도르": [4, 2, 48, 57, 49, 80, 'searched'], // 2026/2027 Premier League · 506분 · https://www.fotmob.com/players/887703
  "Jocelin Ta Bi": [34, 14, 0, 78, 35, 78, 'searched'], // 2026/2027 Premier League · 25분 · https://www.fotmob.com/players/1690655
  "Malick Fofana": [33, 7, 9, 33, 50, 69, 'searched'], // 2026/2027 Premier League · 145분 · https://www.fotmob.com/players/1364069
  "Timur Tuterov": [40, 23, 31, 46, 68, 33, 'searched'], // 2026/2027 Premier League · 84분 · https://www.fotmob.com/players/1421003
  "디오구 달로트": [51, 69, 94, 57, 0, 68, 'searched'], // 2026/2027 Premier League · 910분 · https://www.fotmob.com/players/751550
  "누사이르 마즈라위": [82, 47, 87, 90, 36, 26, 'searched'], // 2026/2027 Premier League · 258분 · https://www.fotmob.com/players/775539
  "마테이스 더리흐트": [40, 21, 100, 8, 98, 97, 'searched'], // 2026/2027 Premier League · 171분 · https://www.fotmob.com/players/769895
  "Harry Maguire": [39, 53, 85, 24, 39, 95, 'searched'], // 2026/2027 Premier League · 1013분 · https://www.fotmob.com/players/255610
  "리산드로 마르티네스": [83, 73, 9, 14, 62, 64, 'searched'], // 26-27 PL 793분, CB 대비: 터치 627·기회창출 3·공중볼 13·수비기여 53·xG 0.29·슈팅 9 · https://www.fotmob.com/players/847983
  "Leny Yoro": [47, 86, 27, 71, 0, 34, 'searched'], // 2026/2027 Premier League · 629분 · https://www.fotmob.com/players/1358581
  "Luke Shaw": [44, 17, 90, 74, 61, 25, 'searched'], // 2026/2027 Premier League · 560분 · https://www.fotmob.com/players/362694
  "에이든 헤븐": [43, 16, 43, 26, 0, 25, 'searched'], // 2026/2027 Premier League · 234분 · https://www.fotmob.com/players/1559639
  "Mason Mount": [60, 51, 7, 74, 76, 80, 'searched'], // 2026/2027 Premier League · 196분 · https://www.fotmob.com/players/750032
  "브루누 페르난드스": [95, 99, 39, 36, 74, 71, 'searched'], // 2026/2027 Premier League · 1080분 · https://www.fotmob.com/players/422685
  "안드레이 산투스": [87, 16, 64, 84, 45, 12, 'searched'], // 2026/2027 Premier League · 347분 · https://www.fotmob.com/players/1372921
  "유리 틸레만스": [66, 82, 65, 47, 67, 57, 'searched'], // 26-27 PL(맨유) 881분, MF 대비: 터치 776·기회창출 17·공중볼 10·수비기여 103·xG 1.05·1골·슈팅 14 · https://www.fotmob.com/players/465960
  "카를로스 발레바": [37, 10, 84, 69, 0, 51, 'searched'], // 2026/2027 Premier League · 235분 · https://www.fotmob.com/players/1352713
  "코비 마이누": [89, 54, 52, 43, 21, 33, 'searched'], // 2026/2027 Premier League · 836분 · https://www.fotmob.com/players/1292810
  "마커스 래시퍼드": [85, 92, 32, 9, 81, 98, 'searched'], // 26-27 PL(맨유) 356분(표본 적음), AM/W 대비: 터치 234·기회창출 13·공중볼 3·수비기여 18·xG 0.77·슈팅 13 · https://www.fotmob.com/players/696365
  "마테우스 쿠냐": [54, 28, 65, 68, 91, 87, 'searched'], // 26-27 PL 807분, AM/W 대비: 터치 482·기회창출 15·공중볼 4·수비기여 54·xG 1.73·1골·슈팅 23 · https://www.fotmob.com/players/863098
  "조슈아 지르크제이": [97, 96, 39, 65, 69, 78, 'searched'], // 2026/2027 Premier League · 287분 · https://www.fotmob.com/players/950830
  "파트리크 도르구": [67, 41, 97, 99, 77, 40, 'searched'], // 2026/2027 Premier League · 375분 · https://www.fotmob.com/players/1526560
  "아마드 디알로": [51, 48, 22, 55, 39, 67, 'searched'], // 2026/2027 Premier League · 476분 · https://www.fotmob.com/players/1070052
  "브라이언 음뵈모": [83, 93, 13, 25, 22, 32, 'searched'], // 26-27 PL 1005분, FotMob 비교군 FW(게임 포지션 RW와 다름): 터치 476·기회창출 22·공중볼 6·수비기여 46·xG 5.18·4골·슈팅 34 · https://www.fotmob.com/players/923312
  "베냐민 셰슈코": [24, 0, 87, 4, 97, 88, 'searched'], // 2026/2027 Premier League · 76분 · https://www.fotmob.com/players/1073977
  "Shea Lacey": [80, 56, 2, 52, 100, 100, 'searched'], // 2026/2027 Premier League 2 · 60분 · https://www.fotmob.com/players/1436260
  "샤디 리아드": [51, 19, 55, 20, 67, 46, 'searched'], // 2026/2027 Premier League · 72분 · https://www.fotmob.com/players/1187506
  "악셀 디사시": [16, 19, 26, 45, 44, 40, 'searched'], // 2026/2027 Premier League · 590분 · https://www.fotmob.com/players/696646
  "Jaydee Canvot": [48, 29, 57, 64, 0, 13, 'searched'], // 2026/2027 Premier League · 827분 · https://www.fotmob.com/players/1664722
  "도미야스 다케히로": [73, 60, 76, 55, 0, 33, 'searched'], // 2026/2027 Premier League · 190분 · https://www.fotmob.com/players/664444
  "Honest Ahanor": [30, 28, 42, 79, 0, 37, 'searched'], // 2026/2027 Premier League · 161분 · https://www.fotmob.com/players/1669629
  "크리스 리처즈": [63, 43, 83, 77, 63, 68, 'searched'], // 2026/2027 Premier League · 1170분 · https://www.fotmob.com/players/950829
  "벤 칠웰": [76, 9, 15, 68, 47, 22, 'searched'], // 2026/2027 Premier League · 69분 · https://www.fotmob.com/players/672469
  "Tyrick Mitchell": [16, 59, 39, 53, 60, 54, 'searched'], // 2026/2027 Premier League · 1101분 · https://www.fotmob.com/players/1120224
  "헤페르손 레르마": [32, 88, 76, 15, 40, 94, 'searched'], // 2026/2027 Premier League · 404분 · https://www.fotmob.com/players/466672
  "Edward Nketiah": [4, 11, 87, 49, 99, 95, 'searched'], // 2026/2027 Premier League · 317분 · https://www.fotmob.com/players/860920
  "Yéremi Pino": [72, 79, 75, 73, 36, 39, 'searched'], // 2026/2027 Premier League · 840분 · https://www.fotmob.com/players/1047676
  "Zavier Gozo": [5, 73, 24, 47, 99, 100, 'searched'], // 2026/2027 Premier League · 36분 · https://www.fotmob.com/players/1455818
  "가마다 다이치": [32, 71, 10, 20, 79, 35, 'searched'], // 2026/2027 Premier League · 1133분 · https://www.fotmob.com/players/621515
  "Will Hughes": [45, 55, 63, 63, 0, 37, 'searched'], // 2026/2027 Premier League · 44분 · https://www.fotmob.com/players/295067
  "애덤 워튼": [50, 76, 59, 55, 29, 57, 'searched'], // 2026/2027 Premier League · 1155분 · https://www.fotmob.com/players/1296650
  "크빈턴 팀버르": [23, 40, 9, 41, 42, 63, 'searched'], // 2026/2027 Premier League · 588분 · https://www.fotmob.com/players/970563
  "다리오 오소리오": [13, 87, 8, 23, 90, 100, 'searched'], // 2026/2027 Premier League · 90분 · https://www.fotmob.com/players/1329007
  "Anan Khalaili": [38, 83, 90, 62, 89, 81, 'searched'], // 2026/2027 Premier League · 865분 · https://www.fotmob.com/players/1477878
  "Óscar Mingueza": [75, 45, 25, 61, 0, 2, 'searched'], // 2026/2027 Premier League · 234분 · https://www.fotmob.com/players/952095
  "Dwight McNeil": [13, 18, 34, 88, 4, 27, 'searched'], // 2026/2027 Premier League · 521분 · https://www.fotmob.com/players/939542
  "장필리프 마테타": [10, 20, 78, 58, 51, 40, 'searched'], // 2026/2027 Premier League · 236분 · https://www.fotmob.com/players/706297
  "예르겐 스트란드 라르센": [47, 14, 77, 71, 46, 42, 'searched'], // 2026/2027 Premier League · 707분 · https://www.fotmob.com/players/821100
  "에방 게상": [17, 0, 89, 90, 60, 33, 'searched'], // 2026/2027 Premier League · 147분 · https://www.fotmob.com/players/1087966
  '라울 아센시오': [70, 20, 65, 75, 25, 20, 'styled'], // CB · 근사: 25-26 레알 출전 증가
  '에데르 밀리탕': [65, 25, 80, 70, 40, 45, 'styled'], // CB · 근거: 스피드 커버, 부상 잦음
  "딘 하위선": [97, 56, 37, 63, 56, 75, 'searched'], // 26-27 라리가 1124분, CB 대비: 터치 1048·기회창출 4·공중볼 26·수비기여 122·xG 0.75·슈팅 8 · https://www.fotmob.com/players/1367619
  "트렌트 알렉산더아널드": [91, 99, 2, 3, 0, 73, 'searched'], // 26-27 라리가 413분, FB 대비: 터치 379·기회창출 12·수비기여 19·xG 0.17·0골·슈팅 4 · https://www.fotmob.com/players/760712
  "이브라히마 코나테": [41, 12, 62, 26, 32, 27, 'searched'], // 26-27 라리가(레알 마드리드) 1170분, CB 대비: 터치 847·기회창출 2·공중볼 17·수비기여 76·xG 0.40·슈팅 6 · https://www.fotmob.com/players/820140
  "마르크 쿠쿠레야": [71, 42, 56, 38, 28, 17, 'searched'], // 26-27 라리가(레알 마드리드) 1040분, FB 대비: 터치 934·기회창출 5·공중볼 8·수비기여 92·xG 0.03·슈팅 1 · https://www.fotmob.com/players/873289
  "알바로 카레라스": [95, 66, 58, 61, 69, 12, 'searched'], // 2026/2027 LaLiga · 311분 · https://www.fotmob.com/players/1190025
  "안토니오 뤼디거": [64, 5, 18, 2, 91, 62, 'searched'], // 26-27 라리가 396분, CB 대비: 터치 320·기회창출 1·공중볼 5·수비기여 37·xG 0.38·2골·슈팅 4 · https://www.fotmob.com/players/276738
  '페를랑 멘디': [60, 35, 30, 70, 15, 15, 'styled'], // LB · 근거: 1:1 수비, 부상 잦음
  "덴절 뒴프리스": [5, 68, 79, 11, 65, 92, 'searched'], // 26-27 라리가(레알 마드리드) 457분, FB 대비: 터치 253·기회창출 5·공중볼 4·수비기여 23·xG 0.35·슈팅 6 · https://www.fotmob.com/players/593118
  "주드 벨링엄": [92, 70, 83, 88, 87, 62, 'searched'], // 26-27 라리가 1135분, AM/W 대비: 터치 860·기회창출 30·수비기여 51·xG 3.82·5골·슈팅 35 · https://www.fotmob.com/players/1077894
  "에두아르도 카마빙가": [90, 41, 46, 97, 21, 26, 'searched'], // 26-27 라리가 463분, MF 대비: 터치 418·기회창출 5·공중볼 5·수비기여 31·xG 0.53·1골·슈팅 2 · https://www.fotmob.com/players/1015185
  "페데리코 발베르데": [75, 74, 33, 9, 100, 97, 'searched'], // 26-27 라리가 1104분, FotMob 비교군 FB(우측 풀백 기용, 게임 포지션 CM과 다름): 터치 838·기회창출 10·수비기여 53·xG 0.54·1골·슈팅 13 · https://www.fotmob.com/players/743533
  "호드리구": [37, 100, 0, 3, 99, 98, 'searched'], // FotMob 특성 25-26 라리가 676분, MF(측면) 대비: 터치 532·기회창출 17·수비기여 20·xG 2.57·1골·슈팅 27 · https://www.fotmob.com/players/895362
  "오렐리앵 추아메니": [80, 46, 92, 82, 32, 65, 'searched'], // 2026/2027 LaLiga · 763분 · https://www.fotmob.com/players/914458
  "아르다 귈레르": [98, 98, 24, 43, 38, 70, 'searched'], // 26-27 라리가 974분, AM/W 대비: 터치 876·기회창출 54·공중볼 4·수비기여 32·xG 3.41·4골·슈팅 30 · https://www.fotmob.com/players/1253890
  "베르나르두 실바": [91, 71, 3, 24, 57, 45, 'searched'], // 26-27 라리가(레알 마드리드) 656분, MF 대비: 터치 549·기회창출 11·공중볼 2·수비기여 26·xG 0.80·슈팅 5 · https://www.fotmob.com/players/488139
  "비니시우스 주니오르": [95, 96, 0, 7, 70, 80, 'searched'], // 26-27 라리가 798분, FW 대비: 터치 494·기회창출 20·수비기여 11·xG 3.66·2골·슈팅 32 · https://www.fotmob.com/players/846033
  "엔드리키": [12, 65, 35, 23, 92, 99, 'searched'], // 2026/2027 LaLiga · 103분 · https://www.fotmob.com/players/1406729
  "킬리안 음바페": [95, 95, 1, 0, 99, 100, 'searched'], // 26-27 라리가 1336분, FW 대비: 터치 793·기회창출 28·xG 16.08·14골·슈팅 77 · https://www.fotmob.com/players/701154
  "Carlos Espí": [38, 12, 83, 88, 99, 98, 'searched'], // 2026/2027 LaLiga · 81분 · https://www.fotmob.com/players/1610744
  "브라힘 디아스": [53, 55, 17, 5, 52, 28, 'searched'], // 2026/2027 LaLiga · 194분 · https://www.fotmob.com/players/750027
  "얀 디오망데": [88, 88, 20, 39, 68, 23, 'searched'], // 2026/2027 LaLiga · 910분 · https://www.fotmob.com/players/1735453
  "주앙 칸셀루": [93, 81, 46, 46, 94, 88, 'searched'], // 2026/2027 LaLiga · 569분 · https://www.fotmob.com/players/361757
  "알레한드로 발데": [92, 43, 11, 1, 0, 20, 'searched'], // 2026/2027 LaLiga · 100분 · https://www.fotmob.com/players/1254166
  "파우 쿠바르시": [100, 60, 51, 19, 32, 19, 'searched'], // 26-27 라리가 962분, CB 대비: 터치 1176·기회창출 3·공중볼 30·수비기여 78·xG 0.64·슈팅 5 · https://www.fotmob.com/players/1532137
  "Xavi Espart": [97, 47, 57, 82, 98, 95, 'searched'], // 2026/2027 LaLiga · 650분 · https://www.fotmob.com/players/1815149
  "안드레아스 크리스텐센": [99, 6, 33, 9, 85, 97, 'searched'], // 2026/2027 LaLiga · 467분 · https://www.fotmob.com/players/449232
  "Gerard Martín": [100, 61, 29, 25, 34, 20, 'searched'], // 2026/2027 LaLiga · 1029분 · https://www.fotmob.com/players/1598982
  "쥘 쿤데": [100, 62, 72, 35, 69, 29, 'searched'], // 26-27 라리가 468분, FB 대비: 터치 553·기회창출 6·공중볼 6·수비기여 20·xG 0.81·1골·슈팅 2 · https://www.fotmob.com/players/705450
  "에리크 가르시아": [100, 32, 81, 81, 32, 67, 'searched'], // 2026/2027 LaLiga · 859분 · https://www.fotmob.com/players/940573
  "가비": [87, 67, 96, 70, 0, 3, 'searched'], // 2026/2027 LaLiga · 205분 · https://www.fotmob.com/players/1279040
  "페르민 로페스": [88, 73, 30, 82, 83, 93, 'searched'], // 26-27 라리가 844분, AM/W 대비: 터치 620·기회창출 22·공중볼 7·수비기여 19·xG 4.40·8골·슈팅 26 · https://www.fotmob.com/players/1404415
  "페드리": [98, 96, 10, 12, 29, 39, 'searched'], // 26-27 라리가 1116분, MF 대비: 터치 1252·기회창출 32·수비기여 35·xG 0.74·슈팅 12 · https://www.fotmob.com/players/1083323
  "로드리": [100, 67, 89, 58, 56, 41, 'searched'], // 26-27 라리가(바르셀로나) 810분, MF 대비: 터치 1121·기회창출 12·공중볼 9·수비기여 52·슈팅 6 · https://www.fotmob.com/players/675088
  "다니 올모": [91, 87, 61, 55, 25, 81, 'searched'], // 26-27 라리가 507분, AM/W 대비: 터치 461·기회창출 21·공중볼 2·수비기여 19·xG 1.84·2골·슈팅 21 · https://www.fotmob.com/players/614834
  "프렝키 더 용": [98, 80, 47, 28, 27, 1, 'searched'], // 2026/2027 LaLiga · 298분 · https://www.fotmob.com/players/638622
  "Marc Bernal": [84, 18, 84, 80, 89, 46, 'searched'], // 2026/2027 LaLiga · 519분 · https://www.fotmob.com/players/1573126
  "Gabriel Jesus": [92, 46, 51, 78, 90, 91, 'searched'], // 2026/2027 LaLiga · 231분 · https://www.fotmob.com/players/576165
  "라민 야말": [98, 97, 1, 36, 100, 100, 'searched'], // 26-27 라리가 1237분, AM/W 대비: 터치 1119·기회창출 46·수비기여 24·xG 9.85·12골·슈팅 81 · https://www.fotmob.com/players/1467236
  "하피냐": [96, 100, 5, 20, 100, 94, 'searched'], // 26-27 라리가 1083분, FW 대비: 터치 562·기회창출 28·공중볼 4·xG 14.13·19골·슈팅 48 · https://www.fotmob.com/players/696679
  "카림 아데예미": [60, 40, 44, 17, 98, 87, 'searched'], // 2026/2027 LaLiga · 524분 · https://www.fotmob.com/players/959594
  "앤서니 고든": [37, 59, 12, 13, 95, 73, 'searched'], // 26-27 라리가(바르셀로나) 875분, AM/W 대비: 터치 527·기회창출 20·공중볼 2·수비기여 17·xG 3.73·2골·슈팅 30 · https://www.fotmob.com/players/906937
  "Héctor Bellerín": [63, 48, 34, 14, 72, 24, 'searched'], // 2026/2027 LaLiga · 1000분 · https://www.fotmob.com/players/427438
  "디에고 요렌테": [53, 41, 60, 91, 46, 32, 'searched'], // 2026/2027 LaLiga · 377분 · https://www.fotmob.com/players/420568
  "Natan": [23, 18, 38, 75, 34, 9, 'searched'], // 2026/2027 LaLiga · 1080분 · https://www.fotmob.com/players/1188375
  "Marc Bartra": [51, 37, 70, 94, 98, 92, 'searched'], // 2026/2027 LaLiga · 715분 · https://www.fotmob.com/players/195305
  "프란 가르시아": [69, 22, 16, 50, 40, 14, 'searched'], // 2026/2027 LaLiga · 976분 · https://www.fotmob.com/players/750028
  "Ángel Ortiz": [78, 73, 5, 86, 0, 47, 'searched'], // 2026/2027 LaLiga · 233분 · https://www.fotmob.com/players/1580522
  "Valentín Gómez": [71, 3, 91, 97, 41, 1, 'searched'], // 2026/2027 LaLiga · 438분 · https://www.fotmob.com/players/1338016
  "Júnior Firpo": [67, 62, 77, 91, 75, 7, 'searched'], // 2026/2027 LaLiga · 194분 · https://www.fotmob.com/players/743192
  "Aitor Ruibal": [31, 70, 3, 55, 96, 95, 'searched'], // 2026/2027 LaLiga · 125분 · https://www.fotmob.com/players/676533
  "Facundo Bernal": [65, 1, 59, 88, 0, 73, 'searched'], // 2026/2027 LaLiga · 468분 · https://www.fotmob.com/players/1436133
  "파블로 포르날스": [98, 96, 58, 51, 32, 20, 'searched'], // 2026/2027 LaLiga · 957분 · https://www.fotmob.com/players/683450
  "알바로 피달고": [72, 69, 25, 8, 57, 42, 'searched'], // 2026/2027 LaLiga · 66분 · https://www.fotmob.com/players/895954
  "Nelson Deossa": [68, 38, 97, 68, 55, 98, 'searched'], // 2026/2027 LaLiga · 477분 · https://www.fotmob.com/players/1315711
  "조바니 로 셀소": [98, 89, 22, 25, 30, 22, 'searched'], // 2026/2027 LaLiga · 92분 · https://www.fotmob.com/players/604126
  "Marc Roca": [67, 40, 30, 73, 19, 30, 'searched'], // 2026/2027 LaLiga · 956분 · https://www.fotmob.com/players/640220
  "Isco": [98, 98, 27, 40, 69, 83, 'searched'], // 2026/2027 LaLiga · 794분 · https://www.fotmob.com/players/191315
  "다니 세바요스": [97, 82, 11, 43, 0, 10, 'searched'], // 2026/2027 LaLiga · 258분 · https://www.fotmob.com/players/531629
  "Antony": [87, 77, 37, 50, 42, 96, 'searched'], // 2026/2027 LaLiga · 841분 · https://www.fotmob.com/players/967622
  "Juan Hernández": [74, 77, 42, 14, 55, 69, 'searched'], // 2026/2027 LaLiga · 652분 · https://www.fotmob.com/players/852071
  "압드 에잘줄리": [67, 53, 79, 48, 64, 86, 'searched'], // 2026/2027 LaLiga · 842분 · https://www.fotmob.com/players/1209399
  "Rodrigo Riquelme": [67, 33, 10, 50, 97, 86, 'searched'], // 2026/2027 LaLiga · 490분 · https://www.fotmob.com/players/1072200
  "트로이 패럿": [60, 70, 59, 40, 73, 68, 'searched'], // 2026/2027 LaLiga · 442분 · https://www.fotmob.com/players/942365
  "마르코스 요렌테": [78, 39, 15, 53, 48, 56, 'searched'], // 26-27 라리가 1130분, FB 대비: 터치 1060·기회창출 11·공중볼 7·수비기여 86·xG 0.43·슈팅 8 · https://www.fotmob.com/players/602563
  "다비드 한츠코": [66, 92, 16, 15, 83, 91, 'searched'], // 26-27 라리가 1203분, CB 대비: 터치 1137·기회창출 6·공중볼 17·수비기여 106·xG 0.97·슈팅 14 · https://www.fotmob.com/players/727897
  "마르크 푸빌": [52, 61, 66, 35, 81, 43, 'searched'], // 2026/2027 LaLiga · 853분 · https://www.fotmob.com/players/1323897
  "크리스티안 로메로": [78, 83, 86, 58, 98, 87, 'searched'], // 26-27 라리가(아틀레티코) 435분, CB 대비: 터치 421·공중볼 13·수비기여 35·xG 0.93·1골·슈팅 6 · https://www.fotmob.com/players/789066
  "로뱅 르노르망": [31, 6, 77, 53, 73, 30, 'searched'], // 26-27 라리가 563분, CB 대비: 터치 410·공중볼 15·수비기여 52·xG 0.71·1골·슈팅 4 · https://www.fotmob.com/players/609516
  "Jorge Domínguez": [62, 68, 0, 1, 100, 99, 'searched'], // 2026/2027 LaLiga · 45분 · https://www.fotmob.com/players/1842329
  "로드리 멘도사": [58, 10, 57, 42, 50, 80, 'searched'], // 2026/2027 LaLiga · 200분 · https://www.fotmob.com/players/1419969
  "조니 카르도주": [70, 3, 65, 95, 53, 25, 'searched'], // 2026/2027 LaLiga · 435분 · https://www.fotmob.com/players/1173678
  "코케": [95, 74, 3, 29, 36, 5, 'searched'], // 26-27 라리가 717분, MF 대비: 터치 787·기회창출 13·공중볼 2·수비기여 33·xG 0.12·슈팅 2 · https://www.fotmob.com/players/184533
  "Pablo Barrios": [89, 79, 31, 43, 29, 55, 'searched'], // 2026/2027 LaLiga · 818분 · https://www.fotmob.com/players/1338192
  "알렉스 바에나": [57, 96, 4, 15, 88, 95, 'searched'], // 26-27 라리가 962분, FotMob 비교군 MF(게임 포지션 CAM과 다름): 터치 706·기회창출 37·공중볼 2·수비기여 25·xG 2.80·6골·슈팅 31 · https://www.fotmob.com/players/942372
  "아데몰라 루크먼": [2, 82, 26, 2, 98, 96, 'searched'], // 26-27 라리가(아틀레티코) 609분, FotMob 비교군 MF(게임 포지션 LW와 다름): 터치 290·기회창출 12·수비기여 6·xG 1.57·1골·슈팅 15 · https://www.fotmob.com/players/690516
  "줄리아노 시메오네": [33, 57, 83, 27, 87, 68, 'searched'], // 2026/2027 LaLiga · 1127분 · https://www.fotmob.com/players/1226147
  "알레한드로 그리말도": [96, 95, 18, 26, 99, 98, 'searched'], // 26-27 라리가(아틀레티코) 1197분, FB 대비: 터치 972·기회창출 14·공중볼 7·수비기여 70·xG 4.11·6골·슈팅 20 · https://www.fotmob.com/players/288406
  "모르텐 힐마냐": [82, 45, 74, 67, 17, 42, 'searched'], // 26-27 라리가(아틀레티코) 676분, MF 대비: 터치 585·기회창출 9·공중볼 10·수비기여 51·xG 0.43·슈팅 8 · https://www.fotmob.com/players/950199
  "이강인": [100, 98, 6, 22, 2, 23, 'searched'], // 26-27 라리가(아틀레티코) 926분, FotMob 비교군 FW(게임 포지션 CAM과 다름): 터치 645·기회창출 18·공중볼 5·수비기여 20·xG 1.85·3골·슈팅 32 · https://www.fotmob.com/players/940976
  "알렉산데르 쇨로트": [67, 10, 95, 74, 67, 70, 'searched'], // 2026/2027 LaLiga · 108분 · https://www.fotmob.com/players/440330
  "조너선 데이비드": [77, 91, 14, 36, 58, 33, 'searched'], // 26-27 라리가(아틀레티코) 401분, FW 대비: 터치 159·기회창출 11·공중볼 2·수비기여 10·xG 3.54·4골·슈팅 16 · https://www.fotmob.com/players/939569
  "Arnau Ortiz": [58, 33, 17, 17, 32, 96, 'searched'], // 2026/2027 LaLiga · 166분 · https://www.fotmob.com/players/1297989
  "훌리안 알바레스": [94, 94, 3, 17, 50, 69, 'searched'], // 26-27 라리가 675분, FW 대비: 터치 430·기회창출 20·공중볼 1·수비기여 6·xG 2.88·2골·슈팅 32 · https://www.fotmob.com/players/974753
  "로강 코스타": [83, 88, 36, 54, 0, 76, 'searched'], // 2026/2027 LaLiga · 353분 · https://www.fotmob.com/players/922877
  "앨릭스 프리먼": [95, 46, 94, 75, 70, 48, 'searched'], // 2026/2027 LaLiga · 800분 · https://www.fotmob.com/players/1338696
  "Pau Navarro": [28, 15, 4, 63, 0, 1, 'searched'], // 2026/2027 LaLiga · 522분 · https://www.fotmob.com/players/1531887
  "후안 포이스": [84, 82, 17, 74, 0, 23, 'searched'], // 2026/2027 LaLiga · 481분 · https://www.fotmob.com/players/833219
  "헤나투 베이가": [72, 30, 43, 54, 0, 34, 'searched'], // 2026/2027 LaLiga · 1131분 · https://www.fotmob.com/players/1343750
  "Santiago Mouriño": [81, 11, 88, 99, 76, 45, 'searched'], // 2026/2027 LaLiga · 624분 · https://www.fotmob.com/players/1407468
  "Carlos Romero": [23, 18, 9, 59, 92, 87, 'searched'], // 2026/2027 LaLiga · 697분 · https://www.fotmob.com/players/1395964
  "세르지 카르도나": [58, 36, 58, 84, 81, 72, 'searched'], // 2026/2027 LaLiga · 552분 · https://www.fotmob.com/players/1059657
  "알베르토 모레이로": [15, 90, 1, 2, 82, 84, 'searched'], // 2026/2027 LaLiga · 814분 · https://www.fotmob.com/players/1184694
  "Santi Comesaña": [49, 31, 60, 71, 41, 15, 'searched'], // 2026/2027 LaLiga · 753분 · https://www.fotmob.com/players/671865
  "Carlos Maciá": [65, 7, 66, 86, 0, 35, 'searched'], // 2026/2027 LaLiga · 483분 · https://www.fotmob.com/players/1841906
  "테이존 뷰캐넌": [8, 66, 14, 14, 86, 89, 'searched'], // 2026/2027 LaLiga · 797분 · https://www.fotmob.com/players/1026135
  "파페 게예": [63, 41, 54, 65, 92, 89, 'searched'], // 2026/2027 LaLiga · 989분 · https://www.fotmob.com/players/844544
  "니콜라 페페": [40, 88, 39, 1, 96, 97, 'searched'], // 2026/2027 LaLiga · 523분 · https://www.fotmob.com/players/575735
  "나탕 살리바": [41, 34, 69, 72, 63, 87, 'searched'], // 2026/2027 LaLiga · 360분 · https://www.fotmob.com/players/1216798
  "Gerard Moreno": [98, 95, 39, 47, 55, 39, 'searched'], // 2026/2027 LaLiga · 438분 · https://www.fotmob.com/players/246438
  "Georges Mikautadze": [55, 81, 5, 2, 65, 62, 'searched'], // 2026/2027 LaLiga · 824분 · https://www.fotmob.com/players/1117069
  "Ilias Akhomach": [52, 28, 7, 60, 5, 56, 'searched'], // 2026/2027 LaLiga · 388분 · https://www.fotmob.com/players/1311915
  "타니 올루와세이": [37, 20, 72, 92, 41, 32, 'searched'], // 2026/2027 LaLiga · 383분 · https://www.fotmob.com/players/1338740
  "아요세 페레스": [70, 93, 23, 50, 28, 38, 'searched'], // 2026/2027 LaLiga · 667분 · https://www.fotmob.com/players/479020
  "Juan Iglesias": [18, 24, 61, 96, 32, 61, 'searched'], // 2026/2027 LaLiga · 1242분 · https://www.fotmob.com/players/1102289
  "Julio Díaz": [34, 82, 53, 8, 0, 24, 'searched'], // 2026/2027 LaLiga · 104분 · https://www.fotmob.com/players/1447089
  "Kike Salas": [38, 58, 93, 93, 94, 91, 'searched'], // 2026/2027 LaLiga · 1078분 · https://www.fotmob.com/players/1327489
  "Andrés López": [13, 36, 18, 71, 55, 59, 'searched'], // 2026/2027 LaLiga · 1036분 · https://www.fotmob.com/players/1334767
  "아루나 상강테": [38, 81, 76, 71, 0, 37, 'searched'], // 2026/2027 LaLiga · 357분 · https://www.fotmob.com/players/1244272
  "Gabriel Suazo": [49, 59, 55, 87, 0, 10, 'searched'], // 2026/2027 LaLiga · 1257분 · https://www.fotmob.com/players/659490
  "José Ángel Carmona": [34, 98, 23, 14, 0, 81, 'searched'], // 2026/2027 LaLiga · 85분 · https://www.fotmob.com/players/1281461
  "Lucien Agoumé": [34, 30, 86, 92, 0, 13, 'searched'], // 2026/2027 LaLiga · 1236분 · https://www.fotmob.com/players/971790
  "Alfon González": [2, 86, 57, 8, 83, 99, 'searched'], // 2026/2027 LaLiga · 65분 · https://www.fotmob.com/players/926643
  "Giorgi Kochorashvili": [84, 50, 29, 66, 0, 42, 'searched'], // 2026/2027 LaLiga · 336분 · https://www.fotmob.com/players/953958
  "Peque Fernández": [28, 30, 81, 67, 80, 34, 'searched'], // 2026/2027 LaLiga · 234분 · https://www.fotmob.com/players/1132607
  "Manu Bueno": [19, 55, 24, 10, 96, 71, 'searched'], // 2026/2027 LaLiga · 143분 · https://www.fotmob.com/players/1428849
  "혼 구리디": [28, 20, 91, 94, 7, 3, 'searched'], // 2026/2027 LaLiga · 475분 · https://www.fotmob.com/players/678192
  "치데라 에주케": [21, 75, 14, 3, 89, 84, 'searched'], // 2026/2027 LaLiga · 488분 · https://www.fotmob.com/players/837270
  "Youssouf Fofana": [5, 66, 22, 10, 69, 86, 'searched'], // 2026/2027 LaLiga · 887분 · https://www.fotmob.com/players/954621
  "Robbie Ure": [43, 73, 35, 23, 96, 53, 'searched'], // 2026/2027 LaLiga · 603분 · https://www.fotmob.com/players/1399218
  "루벤 바르가스": [48, 71, 77, 39, 46, 52, 'searched'], // 2026/2027 LaLiga · 321분 · https://www.fotmob.com/players/860752
  "Isaac Romero": [84, 66, 69, 96, 35, 47, 'searched'], // 2026/2027 LaLiga · 455분 · https://www.fotmob.com/players/1130991
  "Lucas Stassin": [50, 89, 26, 9, 18, 48, 'searched'], // 2026/2027 LaLiga · 602분 · https://www.fotmob.com/players/1398377
  "Félix Correia": [39, 31, 55, 59, 22, 19, 'searched'], // 2026/2027 LaLiga · 750분 · https://www.fotmob.com/players/942358
  "Jon Aramburu": [50, 4, 92, 98, 51, 30, 'searched'], // 2026/2027 LaLiga · 858분 · https://www.fotmob.com/players/1249284
  "아이엔 무뇨스": [35, 10, 40, 86, 78, 42, 'searched'], // 2026/2027 LaLiga · 257분 · https://www.fotmob.com/players/999159
  "Igor Zubeldia": [34, 27, 56, 74, 50, 12, 'searched'], // 2026/2027 LaLiga · 654분 · https://www.fotmob.com/players/698653
  "Jon Martín": [65, 3, 86, 82, 74, 69, 'searched'], // 2026/2027 LaLiga · 1086분 · https://www.fotmob.com/players/1523234
  "Jon Pacheco": [16, 41, 39, 45, 0, 9, 'searched'], // 2026/2027 LaLiga · 20분 · https://www.fotmob.com/players/1112072
  "Sergio Gómez": [88, 86, 31, 60, 69, 35, 'searched'], // 2026/2027 LaLiga · 1093분 · https://www.fotmob.com/players/844477
  "마마두 사르": [83, 24, 5, 9, 49, 20, 'searched'], // 2026/2027 LaLiga · 778분 · https://www.fotmob.com/players/1426170
  "Héctor Fort": [49, 29, 4, 68, 98, 86, 'searched'], // 2026/2027 LaLiga · 320분 · https://www.fotmob.com/players/1490110
  "Jon Gorrotxategi": [84, 19, 81, 82, 0, 4, 'searched'], // 2026/2027 LaLiga · 573분 · https://www.fotmob.com/players/1323827
  "Beñat Turrientes": [69, 50, 41, 52, 80, 76, 'searched'], // 2026/2027 LaLiga · 507분 · https://www.fotmob.com/players/1210647
  "곤살루 게드스": [12, 89, 27, 2, 97, 99, 'searched'], // 2026/2027 LaLiga · 765분 · https://www.fotmob.com/players/536455
  "카를로스 솔레르": [55, 89, 8, 11, 51, 64, 'searched'], // 2026/2027 LaLiga · 1034분 · https://www.fotmob.com/players/708890
  "Yangel Herrera": [48, 6, 95, 87, 42, 39, 'searched'], // 2026/2027 LaLiga · 512분 · https://www.fotmob.com/players/730901
  "루카 수치치": [69, 27, 75, 49, 85, 61, 'searched'], // 2026/2027 LaLiga · 1138분 · https://www.fotmob.com/players/959597
  "Ander Barrenetxea": [73, 69, 60, 91, 19, 24, 'searched'], // 2026/2027 LaLiga · 626분 · https://www.fotmob.com/players/1002618
  "Orri Óskarsson": [18, 17, 61, 37, 94, 72, 'searched'], // 2026/2027 LaLiga · 718분 · https://www.fotmob.com/players/1097229
  "미켈 오야르사발": [89, 71, 29, 35, 69, 44, 'searched'], // 2026/2027 LaLiga · 997분 · https://www.fotmob.com/players/678234
  "Job Ochieng": [23, 39, 93, 83, 88, 71, 'searched'], // 2026/2027 LaLiga · 403분 · https://www.fotmob.com/players/1724551
  "구보 다케후사": [54, 81, 22, 41, 19, 18, 'searched'], // 2026/2027 LaLiga · 466분 · https://www.fotmob.com/players/848289
  "Pablo Marín": [6, 7, 14, 62, 8, 1, 'searched'], // 2026/2027 LaLiga · 125분 · https://www.fotmob.com/players/1293912
  "아르센 자하랸": [95, 92, 9, 51, 71, 96, 'searched'], // 2026/2027 LaLiga · 111분 · https://www.fotmob.com/players/1175610
  "Nicolás Valentini": [14, 59, 86, 96, 0, 96, 'searched'], // 2026/2027 LaLiga · 567분 · https://www.fotmob.com/players/1249665
  "Youssef Enríquez": [34, 83, 25, 77, 0, 50, 'searched'], // 2026/2027 LaLiga · 417분 · https://www.fotmob.com/players/1403692
  "Hugo Novoa": [1, 74, 47, 44, 65, 58, 'searched'], // 2026/2027 LaLiga · 101분 · https://www.fotmob.com/players/1175969
  "Nahuel Tenaglia": [10, 47, 14, 66, 59, 69, 'searched'], // 2026/2027 LaLiga · 1305분 · https://www.fotmob.com/players/860314
  "Ville Koski": [9, 2, 31, 47, 49, 8, 'searched'], // 2026/2027 LaLiga · 1269분 · https://www.fotmob.com/players/1056461
  "조나단 카스트로 오토": [70, 7, 24, 45, 34, 6, 'searched'], // 2026/2027 LaLiga · 1027분 · https://www.fotmob.com/players/360918
  "Carlos Protesoni": [6, 84, 6, 59, 0, 95, 'searched'], // 2026/2027 LaLiga · 240분 · https://www.fotmob.com/players/799914
  "데니스 수아레스": [56, 95, 7, 8, 58, 24, 'searched'], // 2026/2027 LaLiga · 716분 · https://www.fotmob.com/players/282281
  "안데르 게바라": [68, 33, 92, 93, 0, 10, 'searched'], // 2026/2027 LaLiga · 342분 · https://www.fotmob.com/players/873827
  "Ángel Pérez": [14, 83, 2, 23, 68, 75, 'searched'], // 2026/2027 LaLiga · 1012분 · https://www.fotmob.com/players/1563022
  "Antonio Blanco": [52, 29, 49, 83, 40, 58, 'searched'], // 2026/2027 LaLiga · 1109분 · https://www.fotmob.com/players/845998
  "카를레스 알레냐": [36, 95, 20, 19, 37, 88, 'searched'], // 2026/2027 LaLiga · 222분 · https://www.fotmob.com/players/637756
  "Mikel Rodríguez": [20, 86, 63, 78, 39, 91, 'searched'], // 2026/2027 LaLiga · 149분 · https://www.fotmob.com/players/1426189
  "파블로 이바녜스": [29, 26, 57, 64, 22, 82, 'searched'], // 2026/2027 LaLiga · 1182분 · https://www.fotmob.com/players/1238154
  "Abderrahman Rebbach": [6, 49, 29, 42, 73, 92, 'searched'], // 2026/2027 LaLiga · 1077분 · https://www.fotmob.com/players/1200941
  "Selu Diallo": [12, 8, 89, 50, 0, 51, 'searched'], // 2026/2027 LaLiga · 26분 · https://www.fotmob.com/players/1431307
  "Mariano Díaz": [24, 82, 39, 16, 87, 55, 'searched'], // 2026/2027 LaLiga · 636분 · https://www.fotmob.com/players/518525
  "Toni Martínez": [51, 57, 98, 69, 59, 77, 'searched'], // 2026/2027 LaLiga · 874분 · https://www.fotmob.com/players/640123
  "Lucas Boyé": [85, 58, 51, 99, 86, 67, 'searched'], // 2026/2027 LaLiga · 997분 · https://www.fotmob.com/players/561164
  "Aitor Mañas": [62, 52, 40, 100, 28, 3, 'searched'], // 2026/2027 LaLiga · 168분 · https://www.fotmob.com/players/1553663
  "Álvaro Mantilla": [15, 2, 84, 89, 75, 35, 'searched'], // 2026/2027 LaLiga · 811분 · https://www.fotmob.com/players/1199649
  "Manu": [1, 63, 73, 87, 52, 86, 'searched'], // 2026/2027 LaLiga · 397분 · https://www.fotmob.com/players/863169
  "Pablo Ramón": [72, 68, 56, 84, 0, 23, 'searched'], // 2026/2027 LaLiga · 937분 · https://www.fotmob.com/players/982734
  "파쿤도 곤살레스": [18, 25, 74, 86, 0, 41, 'searched'], // 2026/2027 LaLiga · 247분 · https://www.fotmob.com/players/1212179
  "호르헤 살리나스": [49, 43, 90, 95, 33, 69, 'searched'], // 2026/2027 LaLiga · 1077분 · https://www.fotmob.com/players/1670161
  "Pedro Felipe": [17, 52, 59, 65, 0, 35, 'searched'], // 2026/2027 LaLiga · 386분 · https://www.fotmob.com/players/1644302
  "자뉴엘 벨로시앙": [18, 62, 9, 51, 48, 34, 'searched'], // 2026/2027 LaLiga · 845분 · https://www.fotmob.com/players/1329406
  "Aarón Martín": [21, 92, 25, 51, 0, 7, 'searched'], // 2026/2027 LaLiga · 246분 · https://www.fotmob.com/players/684981
  "Íñigo Sainz-Maza": [54, 23, 10, 67, 0, 2, 'searched'], // 2026/2027 LaLiga · 122분 · https://www.fotmob.com/players/1168852
  "André Almeida": [97, 74, 19, 91, 9, 1, 'searched'], // 2026/2027 LaLiga · 294분 · https://www.fotmob.com/players/777028
  "Maguette Gueye": [29, 13, 90, 64, 66, 62, 'searched'], // 2026/2027 LaLiga · 153분 · https://www.fotmob.com/players/1363232
  "Matteo Prati": [42, 20, 45, 84, 33, 62, 'searched'], // 2026/2027 LaLiga · 835분 · https://www.fotmob.com/players/1396089
  "세르히오 카날레스": [92, 74, 39, 3, 40, 88, 'searched'], // 2026/2027 LaLiga · 1033분 · https://www.fotmob.com/players/150649
  "Iván Martín": [65, 39, 42, 30, 23, 5, 'searched'], // 2026/2027 LaLiga · 969분 · https://www.fotmob.com/players/967871
  "Giorgi Guliashvili": [4, 22, 11, 17, 34, 50, 'searched'], // 2026/2027 LaLiga · 89분 · https://www.fotmob.com/players/1065640
  "Juan Carlos Arana": [5, 24, 20, 33, 99, 98, 'searched'], // 2026/2027 LaLiga · 62분 · https://www.fotmob.com/players/1225417
  "Iñigo Vicente": [99, 100, 15, 62, 27, 10, 'searched'], // 2026/2027 LaLiga · 1146분 · https://www.fotmob.com/players/889229
  "Andrés Martín": [32, 55, 2, 10, 99, 95, 'searched'], // 2026/2027 LaLiga · 380분 · https://www.fotmob.com/players/899195
  "아시에르 비얄리브레": [7, 70, 70, 16, 91, 25, 'searched'], // 2026/2027 LaLiga · 267분 · https://www.fotmob.com/players/670031
  "Pablo García": [22, 17, 36, 7, 90, 99, 'searched'], // 2026/2027 LaLiga · 445분 · https://www.fotmob.com/players/1662379
  "Iker Luque": [44, 36, 34, 90, 53, 80, 'searched'], // 2026/2027 LaLiga · 507분 · https://www.fotmob.com/players/1586390
  "Yassir Zabiri": [7, 8, 9, 64, 98, 88, 'searched'], // 2026/2027 LaLiga · 977분 · https://www.fotmob.com/players/1640985
  "다니엘 비비안": [24, 16, 3, 88, 51, 41, 'searched'], // 2026/2027 LaLiga · 270분 · https://www.fotmob.com/players/940743
  "Aitor Paredes": [36, 66, 26, 36, 94, 39, 'searched'], // 2026/2027 LaLiga · 603분 · https://www.fotmob.com/players/1191407
  "Yeray Álvarez": [69, 88, 46, 28, 0, 48, 'searched'], // 2026/2027 LaLiga · 522분 · https://www.fotmob.com/players/639450
  "Jesús Areso": [40, 86, 89, 46, 0, 19, 'searched'], // 2026/2027 LaLiga · 396분 · https://www.fotmob.com/players/1037537
  "에므리크 라포르트": [88, 65, 45, 5, 0, 64, 'searched'], // 2026/2027 LaLiga · 999분 · https://www.fotmob.com/players/411617
  "Hugo Rincón": [45, 23, 82, 60, 80, 26, 'searched'], // 2026/2027 LaLiga · 706분 · https://www.fotmob.com/players/1427819
  "Yuri Berchiche": [83, 65, 93, 60, 36, 83, 'searched'], // 2026/2027 LaLiga · 928분 · https://www.fotmob.com/players/80295
  "Beñat Prados": [20, 7, 46, 94, 0, 35, 'searched'], // 2026/2027 LaLiga · 110분 · https://www.fotmob.com/players/1229176
  "오이안 산세트": [22, 21, 85, 25, 59, 74, 'searched'], // 2026/2027 LaLiga · 688분 · https://www.fotmob.com/players/950545
  "Iñigo Ruiz de Galarreta": [77, 85, 58, 57, 25, 41, 'searched'], // 2026/2027 LaLiga · 573분 · https://www.fotmob.com/players/282462
  "Mikel Jauregizar": [38, 53, 90, 70, 59, 71, 'searched'], // 2026/2027 LaLiga · 302분 · https://www.fotmob.com/players/1553099
  "Alejandro Rego": [19, 20, 70, 93, 0, 11, 'searched'], // 2026/2027 LaLiga · 82분 · https://www.fotmob.com/players/1425769
  "Beñat Gerenabarrena": [59, 36, 86, 90, 45, 18, 'searched'], // 2026/2027 LaLiga · 763분 · https://www.fotmob.com/players/1425173
  "Peio Canales": [81, 22, 20, 34, 10, 33, 'searched'], // 2026/2027 LaLiga · 733분 · https://www.fotmob.com/players/1585726
  "알렉스 베렝게르": [71, 64, 86, 64, 52, 54, 'searched'], // 2026/2027 LaLiga · 916분 · https://www.fotmob.com/players/574629
  "이냐키 윌리암스": [3, 11, 90, 23, 24, 57, 'searched'], // 2026/2027 LaLiga · 970분 · https://www.fotmob.com/players/604105
  "니코 윌리암스": [77, 75, 56, 42, 73, 88, 'searched'], // 2026/2027 LaLiga · 796분 · https://www.fotmob.com/players/1202110
  "Gorka Guruzeta": [43, 64, 81, 71, 59, 60, 'searched'], // 2026/2027 LaLiga · 183분 · https://www.fotmob.com/players/711231
  "Maroan Sannadi": [60, 7, 79, 89, 7, 15, 'searched'], // 2026/2027 LaLiga · 255분 · https://www.fotmob.com/players/1425206
  "Robert Navarro": [50, 89, 47, 40, 69, 24, 'searched'], // 2026/2027 LaLiga · 710분 · https://www.fotmob.com/players/1011117
  "크빌린치 하르트만": [77, 41, 35, 69, 0, 13, 'searched'], // 2026/2027 LaLiga · 591분 · https://www.fotmob.com/players/1393669
  "Clemens Riedel": [36, 15, 42, 80, 62, 11, 'searched'], // 2026/2027 LaLiga · 723분 · https://www.fotmob.com/players/1279557
  "Leandro Cabrera": [17, 25, 78, 78, 79, 96, 'searched'], // 2026/2027 LaLiga · 990분 · https://www.fotmob.com/players/169586
  "Unai Núñez": [41, 4, 85, 95, 0, 46, 'searched'], // 2026/2027 LaLiga · 455분 · https://www.fotmob.com/players/805352
  "Vanja Drkušić": [12, 0, 85, 96, 54, 10, 'searched'], // 2026/2027 LaLiga · 451분 · https://www.fotmob.com/players/955204
  "Roger Hinojo": [53, 21, 44, 55, 0, 23, 'searched'], // 2026/2027 LaLiga · 843분 · https://www.fotmob.com/players/1727689
  "Omar El Hilali": [31, 6, 64, 91, 0, 0, 'searched'], // 2026/2027 LaLiga · 1245분 · https://www.fotmob.com/players/1208708
  "Urko González": [6, 0, 55, 68, 0, 7, 'searched'], // 2026/2027 LaLiga · 480분 · https://www.fotmob.com/players/1187767
  "Edu Expósito": [50, 97, 43, 40, 47, 80, 'searched'], // 2026/2027 LaLiga · 1077분 · https://www.fotmob.com/players/837089
  "Pol Lozano": [24, 49, 16, 56, 33, 23, 'searched'], // 2026/2027 LaLiga · 660분 · https://www.fotmob.com/players/750031
  "Jofre Carreras": [5, 77, 8, 4, 69, 99, 'searched'], // 2026/2027 LaLiga · 54분 · https://www.fotmob.com/players/1184777
  "Gabriel Moscardo": [39, 84, 62, 17, 74, 94, 'searched'], // 2026/2027 LaLiga · 262분 · https://www.fotmob.com/players/1503655
  "Rafel Bauzà": [26, 56, 89, 75, 49, 84, 'searched'], // 2026/2027 LaLiga · 314분 · https://www.fotmob.com/players/1609364
  "Javi Hernández": [18, 72, 7, 62, 41, 59, 'searched'], // 2026/2027 LaLiga · 1025분 · https://www.fotmob.com/players/1427828
  "Javi Puado": [12, 44, 9, 12, 32, 43, 'searched'], // 2026/2027 LaLiga · 102분 · https://www.fotmob.com/players/846966
  "Roberto Fernández": [7, 2, 67, 73, 42, 21, 'searched'], // 2026/2027 LaLiga · 1310분 · https://www.fotmob.com/players/1252373
  "Pere Milla": [9, 38, 75, 87, 16, 27, 'searched'], // 2026/2027 LaLiga · 282분 · https://www.fotmob.com/players/593129
  "브리안 사라고사": [34, 44, 3, 1, 39, 19, 'searched'], // 2026/2027 LaLiga · 531분 · https://www.fotmob.com/players/1202525
  "Marcos Fernández": [32, 54, 37, 67, 54, 64, 'searched'], // 2026/2027 LaLiga · 271분 · https://www.fotmob.com/players/1407741
  "Álex Calatrava": [99, 97, 10, 90, 32, 70, 'searched'], // 2026/2027 LaLiga · 570분 · https://www.fotmob.com/players/1300457
  "Tyrhys Dolan": [11, 14, 18, 85, 15, 6, 'searched'], // 2026/2027 LaLiga · 738분 · https://www.fotmob.com/players/1181101
  "Jorge Herrando": [8, 7, 23, 46, 0, 6, 'searched'], // 2026/2027 LaLiga · 277분 · https://www.fotmob.com/players/1098365
  "디에고 리코": [73, 27, 57, 75, 0, 48, 'searched'], // 2026/2027 LaLiga · 281분 · https://www.fotmob.com/players/488718
  "Valentin Rosier": [23, 26, 23, 74, 40, 50, 'searched'], // 2026/2027 LaLiga · 541분 · https://www.fotmob.com/players/763970
  "Flavien Boyomo": [9, 39, 5, 29, 0, 51, 'searched'], // 2026/2027 LaLiga · 741분 · https://www.fotmob.com/players/1187734
  "Abel Bretones": [22, 31, 74, 70, 0, 16, 'searched'], // 2026/2027 LaLiga · 979분 · https://www.fotmob.com/players/1323398
  "Alejandro Catena": [31, 46, 44, 73, 67, 29, 'searched'], // 2026/2027 LaLiga · 1080분 · https://www.fotmob.com/players/814663
  "Iñigo Arguibide": [14, 9, 9, 37, 0, 38, 'searched'], // 2026/2027 LaLiga · 666분 · https://www.fotmob.com/players/1614872
  "Asier Osambela": [28, 99, 89, 89, 100, 99, 'searched'], // 2026/2027 LaLiga · 441분 · https://www.fotmob.com/players/1431121
  "Rockson Yeboah": [37, 14, 10, 44, 88, 43, 'searched'], // 2026/2027 LaLiga · 210분 · https://www.fotmob.com/players/1603025
  "Lucas Torró": [24, 20, 100, 77, 32, 77, 'searched'], // 2026/2027 LaLiga · 544분 · https://www.fotmob.com/players/303879
  "Jon Moncayola": [18, 44, 21, 36, 20, 20, 'searched'], // 2026/2027 LaLiga · 1058분 · https://www.fotmob.com/players/921825
  "Iker Muñoz": [42, 25, 89, 68, 0, 43, 'searched'], // 2026/2027 LaLiga · 678분 · https://www.fotmob.com/players/1323863
  "Aimar Oroz": [43, 32, 88, 54, 0, 11, 'searched'], // 2026/2027 LaLiga · 287분 · https://www.fotmob.com/players/1054786
  "Moi Gómez": [82, 69, 54, 39, 0, 28, 'searched'], // 2026/2027 LaLiga · 802분 · https://www.fotmob.com/players/262592
  "Raúl García": [71, 67, 75, 56, 97, 96, 'searched'], // 2026/2027 LaLiga · 494분 · https://www.fotmob.com/players/1094778
  "Enrique Barja": [51, 91, 56, 75, 89, 33, 'searched'], // 2026/2027 LaLiga · 324분 · https://www.fotmob.com/players/574624
  "Rubén García": [46, 78, 87, 94, 12, 9, 'searched'], // 2026/2027 LaLiga · 804분 · https://www.fotmob.com/players/384413
  "안테 부디미르": [5, 3, 92, 86, 82, 74, 'searched'], // 2026/2027 LaLiga · 1102분 · https://www.fotmob.com/players/251269
  "Raúl Moro": [14, 81, 8, 1, 8, 16, 'searched'], // 2026/2027 LaLiga · 464분 · https://www.fotmob.com/players/1169596
  "로맹 델카스티요": [74, 62, 79, 86, 48, 2, 'searched'], // 2026/2027 LaLiga · 35분 · https://www.fotmob.com/players/696263
  "Jonathan Dubasin": [35, 12, 85, 77, 82, 48, 'searched'], // 2026/2027 LaLiga · 557분 · https://www.fotmob.com/players/1242139
  "Adrià Altimira": [37, 72, 50, 51, 37, 81, 'searched'], // 2026/2027 LaLiga · 661분 · https://www.fotmob.com/players/1256478
  "Lucas Noubi": [53, 7, 38, 98, 46, 48, 'searched'], // 2026/2027 LaLiga · 540분 · https://www.fotmob.com/players/1332025
  "Giacomo Quagliata": [8, 48, 20, 26, 33, 77, 'searched'], // 2026/2027 LaLiga · 1110분 · https://www.fotmob.com/players/1077977
  "Miguel Loureiro": [66, 78, 21, 87, 0, 61, 'searched'], // 2026/2027 LaLiga · 650분 · https://www.fotmob.com/players/800891
  "앙헬리뇨": [44, 44, 55, 8, 0, 73, 'searched'], // 2026/2027 LaLiga · 69분 · https://www.fotmob.com/players/603537
  "호세 마리아 히메네스": [70, 32, 67, 75, 0, 50, 'searched'], // 2026/2027 LaLiga · 949분 · https://www.fotmob.com/players/474589
  "Bright Ede": [40, 46, 70, 77, 0, 27, 'searched'], // 2026/2027 LaLiga · 461분 · https://www.fotmob.com/players/1711969
  "Ximo Navarro": [58, 14, 60, 92, 0, 69, 'searched'], // 2026/2027 LaLiga · 698분 · https://www.fotmob.com/players/260659
  "Marc Casadó": [90, 50, 28, 64, 0, 2, 'searched'], // 2026/2027 LaLiga · 298분 · https://www.fotmob.com/players/1384883
  "Diego Villares": [28, 6, 77, 91, 75, 34, 'searched'], // 2026/2027 LaLiga · 383분 · https://www.fotmob.com/players/988178
  "David Mella": [7, 12, 53, 34, 5, 17, 'searched'], // 2026/2027 LaLiga · 465분 · https://www.fotmob.com/players/1368655
  "Riki Rodríguez": [26, 39, 53, 16, 34, 33, 'searched'], // 2026/2027 LaLiga · 418분 · https://www.fotmob.com/players/970566
  "Lorenzo Amatucci": [79, 19, 39, 97, 0, 8, 'searched'], // 2026/2027 LaLiga · 937분 · https://www.fotmob.com/players/1425989
  "Luismi Cruz": [11, 98, 11, 6, 62, 60, 'searched'], // 2026/2027 LaLiga · 750분 · https://www.fotmob.com/players/1204447
  "Mario Soriano": [79, 68, 6, 11, 70, 66, 'searched'], // 2026/2027 LaLiga · 1033분 · https://www.fotmob.com/players/1050828
  "피에르에므리크 오바메양": [21, 39, 16, 21, 56, 49, 'searched'], // 2026/2027 LaLiga · 806분 · https://www.fotmob.com/players/150565
  "Zakaria Eddahchouri": [29, 53, 81, 82, 67, 88, 'searched'], // 2026/2027 LaLiga · 78분 · https://www.fotmob.com/players/1029029
  "Yeremay Hernández": [25, 87, 5, 6, 91, 98, 'searched'], // 2026/2027 LaLiga · 678분 · https://www.fotmob.com/players/1319204
  "Jonathan Asp": [21, 19, 6, 15, 46, 95, 'searched'], // 2026/2027 LaLiga · 282분 · https://www.fotmob.com/players/1621150
  "Adama Traoré": [72, 83, 73, 56, 0, 8, 'searched'], // 2026/2027 LaLiga · 347분 · https://www.fotmob.com/players/493647
  "Bil Nsongo": [53, 11, 68, 56, 40, 48, 'searched'], // 2026/2027 LaLiga · 950분 · https://www.fotmob.com/players/1690831
  "안드레이 라치우": [60, 63, 44, 33, 29, 64, 'searched'], // 2026/2027 LaLiga · 900분 · https://www.fotmob.com/players/970578
  "Mujaid Sadick": [28, 0, 10, 11, 42, 1, 'searched'], // 2026/2027 LaLiga · 610분 · https://www.fotmob.com/players/939427
  "Adrià Pedrosa": [17, 63, 15, 73, 57, 63, 'searched'], // 2026/2027 LaLiga · 832분 · https://www.fotmob.com/players/927646
  "Iván Balliu": [11, 5, 67, 27, 0, 5, 'searched'], // 2026/2027 LaLiga · 369분 · https://www.fotmob.com/players/264885
  "Pelayo Fernández": [8, 90, 62, 40, 90, 52, 'searched'], // 2026/2027 LaLiga · 67분 · https://www.fotmob.com/players/1411818
  "Florian Lejeune": [61, 61, 70, 89, 71, 100, 'searched'], // 2026/2027 LaLiga · 1195분 · https://www.fotmob.com/players/184521
  "Jozhua Vertrouwd": [9, 0, 61, 51, 0, 16, 'searched'], // 2026/2027 LaLiga · 191분 · https://www.fotmob.com/players/1255090
  "Pedro Díaz": [60, 37, 50, 66, 3, 73, 'searched'], // 2026/2027 LaLiga · 663분 · https://www.fotmob.com/players/715069
  "파테 시스": [27, 90, 31, 62, 64, 73, 'searched'], // 2026/2027 LaLiga · 1105분 · https://www.fotmob.com/players/872396
  "Isi Palazón": [55, 60, 70, 71, 22, 49, 'searched'], // 2026/2027 LaLiga · 353분 · https://www.fotmob.com/players/638010
  "Unai López": [83, 92, 42, 74, 48, 61, 'searched'], // 2026/2027 LaLiga · 1079분 · https://www.fotmob.com/players/571615
  "Óscar Valentín": [30, 42, 70, 98, 24, 3, 'searched'], // 2026/2027 LaLiga · 471분 · https://www.fotmob.com/players/956622
  "Gnangoro Bouare": [63, 41, 86, 67, 0, 15, 'searched'], // 2026/2027 LaLiga · 336분 · https://www.fotmob.com/players/1889232
  "Alemão (라요 바예카노)": [34, 29, 66, 88, 80, 46, 'searched'], // 2026/2027 LaLiga · 208분 · https://www.fotmob.com/players/924300
  "세르히오 카메요": [91, 92, 11, 32, 79, 75, 'searched'], // 2026/2027 LaLiga · 934분 · https://www.fotmob.com/players/980422
  "Randy Nteka": [71, 31, 92, 100, 56, 34, 'searched'], // 2026/2027 LaLiga · 242분 · https://www.fotmob.com/players/915264
  "Giorgi Tsitaishvili": [27, 45, 9, 33, 6, 11, 'searched'], // 2026/2027 LaLiga · 492분 · https://www.fotmob.com/players/939061
  "Álvaro García": [6, 62, 65, 68, 37, 36, 'searched'], // 2026/2027 LaLiga · 855분 · https://www.fotmob.com/players/474658
  "Jorge de Frutos": [1, 21, 60, 37, 67, 52, 'searched'], // 2026/2027 LaLiga · 868분 · https://www.fotmob.com/players/797901
  "Fran Pérez": [11, 2, 4, 38, 8, 10, 'searched'], // 2026/2027 LaLiga · 152분 · https://www.fotmob.com/players/1284430
  "Rayane Belaid": [29, 91, 32, 86, 30, 54, 'searched'], // 2026/2027 LaLiga · 23분 · https://www.fotmob.com/players/1553404
  "칼 스타펠트": [64, 9, 31, 79, 78, 34, 'searched'], // 2026/2027 LaLiga · 218분 · https://www.fotmob.com/players/497662
  "Marcos Alonso": [98, 69, 11, 26, 34, 70, 'searched'], // 2026/2027 LaLiga · 874분 · https://www.fotmob.com/players/196169
  "압둘라이 파이": [57, 40, 20, 81, 0, 30, 'searched'], // 2026/2027 LaLiga · 45분 · https://www.fotmob.com/players/1555492
  "Álvaro Núñez": [59, 99, 0, 0, 0, 80, 'searched'], // 2026/2027 LaLiga · 444분 · https://www.fotmob.com/players/1132355
  "Yoel Lago": [54, 26, 6, 81, 50, 5, 'searched'], // 2026/2027 LaLiga · 1035분 · https://www.fotmob.com/players/1578176
  "Javi Rodríguez": [72, 69, 2, 8, 76, 51, 'searched'], // 2026/2027 LaLiga · 636분 · https://www.fotmob.com/players/1435439
  "세바스티안 카세레스": [55, 0, 60, 22, 0, 8, 'searched'], // 2026/2027 LaLiga · 498분 · https://www.fotmob.com/players/1020026
  "하비 갈란": [86, 85, 26, 86, 0, 36, 'searched'], // 2026/2027 LaLiga · 664분 · https://www.fotmob.com/players/695062
  "Sergio Carreira": [68, 28, 10, 18, 18, 13, 'searched'], // 2026/2027 LaLiga · 796분 · https://www.fotmob.com/players/1106742
  "Ilaix Moriba": [24, 5, 15, 59, 50, 9, 'searched'], // 2026/2027 LaLiga · 1077분 · https://www.fotmob.com/players/1109046
  "Miguel Román": [64, 61, 44, 26, 31, 15, 'searched'], // 2026/2027 LaLiga · 579분 · https://www.fotmob.com/players/1359911
  "Aleix Febas": [64, 36, 4, 31, 20, 21, 'searched'], // 2026/2027 LaLiga · 489분 · https://www.fotmob.com/players/671686
  "Javi Rueda": [42, 63, 60, 62, 63, 28, 'searched'], // 2026/2027 LaLiga · 795분 · https://www.fotmob.com/players/1310440
  "Jones El-Abdellaoui": [1, 30, 25, 3, 86, 93, 'searched'], // 2026/2027 LaLiga · 160분 · https://www.fotmob.com/players/1379196
  "보르하 이글레시아스": [44, 1, 17, 45, 62, 16, 'searched'], // 2026/2027 LaLiga · 86분 · https://www.fotmob.com/players/609505
  "Ferrán Jutglà": [70, 28, 34, 52, 52, 22, 'searched'], // 2026/2027 LaLiga · 754분 · https://www.fotmob.com/players/1102732
  "Iago Aspas": [83, 86, 5, 10, 71, 71, 'searched'], // 2026/2027 LaLiga · 400분 · https://www.fotmob.com/players/174472
  "Pablo Durán": [52, 32, 14, 82, 5, 39, 'searched'], // 2026/2027 LaLiga · 611분 · https://www.fotmob.com/players/1322858
  "Hugo González": [32, 98, 34, 1, 33, 96, 'searched'], // 2026/2027 LaLiga · 350분 · https://www.fotmob.com/players/1226783
  "Williot Swedberg": [4, 36, 36, 84, 89, 34, 'searched'], // 2026/2027 LaLiga · 598분 · https://www.fotmob.com/players/1272740
  "Hugo Álvarez": [73, 48, 16, 19, 24, 1, 'searched'], // 2026/2027 LaLiga · 744분 · https://www.fotmob.com/players/1308414
  "Couhaib Driouech": [79, 81, 33, 37, 93, 98, 'searched'], // 2026/2027 LaLiga · 266분 · https://www.fotmob.com/players/1184693
  "José Copete": [49, 86, 64, 36, 74, 67, 'searched'], // 2026/2027 LaLiga · 163분 · https://www.fotmob.com/players/896402
  "Mouctar Diakhaby": [57, 0, 38, 51, 0, 11, 'searched'], // 2026/2027 LaLiga · 351분 · https://www.fotmob.com/players/561198
  "César Tárrega": [14, 9, 62, 91, 0, 59, 'searched'], // 2026/2027 LaLiga · 870분 · https://www.fotmob.com/players/1311985
  "Justin De Haas": [71, 50, 17, 36, 96, 58, 'searched'], // 2026/2027 LaLiga · 503분 · https://www.fotmob.com/players/969711
  "호세 루이스 가야": [11, 37, 27, 63, 42, 49, 'searched'], // 2026/2027 LaLiga · 884분 · https://www.fotmob.com/players/391058
  "Jesús Vázquez": [33, 57, 23, 52, 0, 27, 'searched'], // 2026/2027 LaLiga · 362분 · https://www.fotmob.com/players/1220187
  "아르나우 마르티네스": [61, 58, 67, 67, 67, 64, 'searched'], // 2026/2027 LaLiga · 563분 · https://www.fotmob.com/players/1194892
  "파블로 마페오": [11, 23, 59, 72, 0, 12, 'searched'], // 2026/2027 LaLiga · 797분 · https://www.fotmob.com/players/673356
  "Iker Córdoba": [22, 68, 52, 89, 0, 23, 'searched'], // 2026/2027 LaLiga · 102분 · https://www.fotmob.com/players/1637860
  "Guido Rodríguez": [58, 5, 83, 98, 77, 23, 'searched'], // 2026/2027 LaLiga · 887분 · https://www.fotmob.com/players/586768
  "Javier Guerra": [97, 88, 7, 87, 2, 1, 'searched'], // 2026/2027 LaLiga · 1153분 · https://www.fotmob.com/players/1284429
  "Harvey Elliott": [97, 73, 25, 8, 65, 79, 'searched'], // 2026/2027 LaLiga · 152분 · https://www.fotmob.com/players/963964
  "Luis Rioja": [7, 78, 6, 9, 76, 60, 'searched'], // 2026/2027 LaLiga · 513분 · https://www.fotmob.com/players/638070
  "Aliou Dieng": [44, 2, 55, 52, 30, 5, 'searched'], // 2026/2027 LaLiga · 239분 · https://www.fotmob.com/players/723148
  "Pepelu": [62, 11, 56, 93, 58, 30, 'searched'], // 2026/2027 LaLiga · 1198분 · https://www.fotmob.com/players/673689
  "Dani Raba": [60, 75, 30, 39, 100, 94, 'searched'], // 2026/2027 LaLiga · 325분 · https://www.fotmob.com/players/784246
  "Filip Ugrinic": [52, 58, 42, 35, 25, 52, 'searched'], // 2026/2027 LaLiga · 644분 · https://www.fotmob.com/players/800615
  "사토 류노스케": [86, 76, 4, 43, 36, 29, 'searched'], // 2026/2027 LaLiga · 297분 · https://www.fotmob.com/players/1611149
  "Umar Sadiq": [57, 13, 73, 83, 58, 28, 'searched'], // 2026/2027 LaLiga · 415분 · https://www.fotmob.com/players/590494
  "아르나우트 단주마": [1, 74, 22, 0, 0, 89, 'searched'], // 2026/2027 LaLiga · 961분 · https://www.fotmob.com/players/704151
  "Hugo Duro": [20, 18, 63, 53, 32, 3, 'searched'], // 2026/2027 LaLiga · 444분 · https://www.fotmob.com/players/929838
  "Djené": [0, 29, 13, 27, 0, 1, 'searched'], // 2026/2027 LaLiga · 984분 · https://www.fotmob.com/players/421365
  "Davinchi": [37, 10, 57, 95, 0, 65, 'searched'], // 2026/2027 LaLiga · 186분 · https://www.fotmob.com/players/1676086
  "Saba Sazonov": [39, 20, 6, 85, 0, 21, 'searched'], // 2026/2027 LaLiga · 156분 · https://www.fotmob.com/players/1179368
  "압델 압카르": [0, 12, 13, 83, 74, 3, 'searched'], // 2026/2027 LaLiga · 202분 · https://www.fotmob.com/players/956921
  "Nemanja Gudelj": [1, 62, 22, 35, 64, 98, 'searched'], // 2026/2027 LaLiga · 914분 · https://www.fotmob.com/players/178753
  "다니 카르바할": [9, 35, 1, 16, 0, 24, 'searched'], // 2026/2027 LaLiga · 350분 · https://www.fotmob.com/players/282674
  "Sebastián Boselli": [3, 5, 84, 99, 0, 94, 'searched'], // 2026/2027 LaLiga · 425분 · https://www.fotmob.com/players/1414777
  "Kiko": [9, 38, 43, 10, 45, 17, 'searched'], // 2026/2027 LaLiga · 377분 · https://www.fotmob.com/players/175311
  "Andrés García": [14, 67, 6, 28, 64, 68, 'searched'], // 2026/2027 LaLiga · 973분 · https://www.fotmob.com/players/1430406
  "요한 모히카": [46, 65, 32, 18, 31, 30, 'searched'], // 2026/2027 LaLiga · 991분 · https://www.fotmob.com/players/474673
  "Zaid Abner Romero": [4, 37, 36, 66, 49, 57, 'searched'], // 2026/2027 LaLiga · 734분 · https://www.fotmob.com/players/1118199
  "Jean Ives Valou": [39, 57, 25, 60, 0, 63, 'searched'], // 2026/2027 LaLiga · 287분 · https://www.fotmob.com/players/1792368
  "Mario Martín": [4, 4, 98, 82, 0, 58, 'searched'], // 2026/2027 LaLiga · 692분 · https://www.fotmob.com/players/1321605
  "Ramón Terrats": [7, 79, 63, 17, 53, 88, 'searched'], // 2026/2027 LaLiga · 987분 · https://www.fotmob.com/players/1202587
  "Francho Serrano": [41, 12, 49, 30, 0, 1, 'searched'], // 2026/2027 LaLiga · 672분 · https://www.fotmob.com/players/1183650
  "오렐 망갈라": [10, 4, 11, 64, 64, 21, 'searched'], // 2026/2027 LaLiga · 860분 · https://www.fotmob.com/players/765693
  "보르하 마요랄": [63, 39, 25, 23, 7, 15, 'searched'], // 2026/2027 LaLiga · 50분 · https://www.fotmob.com/players/635772
  "Martín Satriano": [82, 49, 62, 84, 8, 21, 'searched'], // 2026/2027 LaLiga · 1064분 · https://www.fotmob.com/players/1197039
  "Enes Ünal": [55, 35, 88, 85, 11, 17, 'searched'], // 2026/2027 LaLiga · 969분 · https://www.fotmob.com/players/464486
  "Iván Azón": [42, 40, 89, 18, 12, 76, 'searched'], // 2026/2027 LaLiga · 512분 · https://www.fotmob.com/players/1203946
  "아이사 만디": [70, 52, 20, 9, 34, 16, 'searched'], // 2026/2027 LaLiga · 1053분 · https://www.fotmob.com/players/210683
  "Ifeanyi Ndukwe": [67, 0, 23, 45, 86, 5, 'searched'], // 2026/2027 LaLiga · 541분 · https://www.fotmob.com/players/1780239
  "Adrián De La Fuente": [74, 97, 6, 50, 99, 100, 'searched'], // 2026/2027 LaLiga · 945분 · https://www.fotmob.com/players/952528
  "Axel Tape": [16, 0, 0, 0, 0, 96, 'searched'], // 2026/2027 LaLiga · 28분 · https://www.fotmob.com/players/1695701
  "예레미 톨리안": [9, 31, 18, 31, 0, 13, 'searched'], // 2026/2027 LaLiga · 633분 · https://www.fotmob.com/players/443966
  "Manuel Sánchez": [22, 8, 33, 76, 0, 14, 'searched'], // 2026/2027 LaLiga · 937분 · https://www.fotmob.com/players/1052330
  "Nacho Pérez": [24, 12, 43, 86, 76, 15, 'searched'], // 2026/2027 LaLiga · 785분 · https://www.fotmob.com/players/1800611
  "Hugo Sotelo": [78, 68, 14, 48, 0, 2, 'searched'], // 2026/2027 LaLiga · 144분 · https://www.fotmob.com/players/1254218
  "Dani Requena": [31, 35, 94, 93, 65, 75, 'searched'], // 2026/2027 LaLiga · 733분 · https://www.fotmob.com/players/1481503
  "Jon Olasagasti": [29, 94, 64, 32, 48, 75, 'searched'], // 2026/2027 LaLiga · 1155분 · https://www.fotmob.com/players/1131957
  "Enzo Bardeli": [55, 59, 27, 24, 25, 17, 'searched'], // 2026/2027 LaLiga · 489분 · https://www.fotmob.com/players/1332540
  "Oriol Rey": [23, 28, 75, 46, 0, 12, 'searched'], // 2026/2027 LaLiga · 820분 · https://www.fotmob.com/players/914401
  "Roger Brugué": [5, 2, 87, 58, 91, 88, 'searched'], // 2026/2027 LaLiga · 1026분 · https://www.fotmob.com/players/1286471
  "Iván Romero": [86, 51, 30, 64, 15, 30, 'searched'], // 2026/2027 LaLiga · 981분 · https://www.fotmob.com/players/1209441
  "페타르 라트코브": [37, 14, 89, 35, 7, 35, 'searched'], // 2026/2027 LaLiga · 285분 · https://www.fotmob.com/players/1302821
  "Yanis Musuayi": [44, 0, 89, 72, 67, 6, 'searched'], // 2026/2027 LaLiga · 125분 · https://www.fotmob.com/players/1836083
  "Víctor García": [26, 30, 77, 78, 17, 20, 'searched'], // 2026/2027 LaLiga · 471분 · https://www.fotmob.com/players/977618
  "Etta Eyong": [59, 42, 79, 94, 28, 67, 'searched'], // 2026/2027 LaLiga · 253분 · https://www.fotmob.com/players/1392779
  "Thiago Fernández": [32, 29, 25, 28, 0, 32, 'searched'], // 2026/2027 LaLiga · 885분 · https://www.fotmob.com/players/1460063
  "Paco Cortés": [3, 50, 7, 4, 0, 97, 'searched'], // 2026/2027 LaLiga · 80분 · https://www.fotmob.com/players/1649293
  "Buba Sangaré": [27, 2, 36, 89, 81, 2, 'searched'], // 2026/2027 LaLiga · 961분 · https://www.fotmob.com/players/1583872
  "Roy Revivo": [35, 56, 41, 22, 82, 77, 'searched'], // 2026/2027 LaLiga · 869분 · https://www.fotmob.com/players/1337914
  "Federico Redondo": [79, 76, 0, 55, 78, 53, 'searched'], // 2026/2027 LaLiga · 832분 · https://www.fotmob.com/players/1277343
  "Pedro Bigas": [75, 98, 59, 37, 65, 61, 'searched'], // 2026/2027 LaLiga · 211분 · https://www.fotmob.com/players/291635
  "Josan": [77, 100, 1, 14, 0, 24, 'searched'], // 2026/2027 LaLiga · 39분 · https://www.fotmob.com/players/623982
  "Víctor Chust": [93, 70, 6, 32, 42, 31, 'searched'], // 2026/2027 LaLiga · 1260분 · https://www.fotmob.com/players/1192393
  "Matia Barzić": [44, 51, 30, 60, 51, 52, 'searched'], // 2026/2027 LaLiga · 22분 · https://www.fotmob.com/players/1670276
  "Marc Aguado": [26, 7, 17, 66, 53, 1, 'searched'], // 2026/2027 LaLiga · 375분 · https://www.fotmob.com/players/1392232
  "Facundo Buonanotte": [87, 63, 84, 95, 20, 84, 'searched'], // 2026/2027 LaLiga · 354분 · https://www.fotmob.com/players/1336566
  "Germán Valera": [27, 75, 26, 22, 76, 30, 'searched'], // 2026/2027 LaLiga · 1159분 · https://www.fotmob.com/players/1102708
  "Gonzalo Villar": [61, 37, 71, 39, 35, 14, 'searched'], // 2026/2027 LaLiga · 1011분 · https://www.fotmob.com/players/881773
  "Martim Neto": [30, 84, 8, 6, 86, 53, 'searched'], // 2026/2027 LaLiga · 399분 · https://www.fotmob.com/players/1226189
  "Thomas Lemar": [90, 16, 0, 84, 46, 5, 'searched'], // 2026/2027 LaLiga · 457분 · https://www.fotmob.com/players/468931
  "Grady Diangana": [93, 95, 14, 60, 5, 11, 'searched'], // 2026/2027 LaLiga · 86분 · https://www.fotmob.com/players/654091
  "Tete Morente": [31, 62, 62, 60, 61, 76, 'searched'], // 2026/2027 LaLiga · 552분 · https://www.fotmob.com/players/801213
  "Lucas Cepeda": [77, 26, 10, 38, 14, 86, 'searched'], // 2026/2027 LaLiga · 677분 · https://www.fotmob.com/players/1280756
  "Ali Houary": [40, 29, 9, 46, 48, 91, 'searched'], // 2026/2027 LaLiga · 249분 · https://www.fotmob.com/players/1670281
  "Javi Morcillo": [28, 1, 47, 81, 0, 4, 'searched'], // 2026/2027 LaLiga · 925분 · https://www.fotmob.com/players/1732412
  "Ezequiel Ponce": [35, 15, 43, 42, 19, 34, 'searched'], // 2026/2027 LaLiga · 126분 · https://www.fotmob.com/players/493216
  "Fer Niño": [78, 6, 77, 90, 24, 11, 'searched'], // 2026/2027 LaLiga · 961분 · https://www.fotmob.com/players/1127224
  "Abiel Osorio": [34, 15, 57, 69, 2, 10, 'searched'], // 2026/2027 LaLiga · 393분 · https://www.fotmob.com/players/1343195
  "Carlos Puga": [73, 53, 27, 97, 0, 7, 'searched'], // 2026/2027 LaLiga · 715분 · https://www.fotmob.com/players/1668274
  "Einar Galilea": [79, 0, 20, 57, 53, 10, 'searched'], // 2026/2027 LaLiga · 720분 · https://www.fotmob.com/players/516803
  "Álex Pastor": [93, 99, 25, 47, 0, 80, 'searched'], // 2026/2027 LaLiga · 135분 · https://www.fotmob.com/players/1256463
  "José Salinas": [31, 30, 87, 63, 0, 21, 'searched'], // 2026/2027 LaLiga · 581분 · https://www.fotmob.com/players/1187478
  "Ángel Recio": [47, 22, 8, 7, 0, 60, 'searched'], // 2026/2027 LaLiga · 1080분 · https://www.fotmob.com/players/1260010
  "Diego Murillo": [82, 52, 46, 65, 75, 29, 'searched'], // 2026/2027 LaLiga · 180분 · https://www.fotmob.com/players/1408529
  "Fernando Calero": [34, 27, 32, 47, 0, 59, 'searched'], // 2026/2027 LaLiga · 333분 · https://www.fotmob.com/players/839232
  "Juan Berrocal": [83, 36, 35, 31, 0, 62, 'searched'], // 2026/2027 LaLiga · 105분 · https://www.fotmob.com/players/873838
  "Adam Aznou": [28, 1, 46, 17, 0, 22, 'searched'], // 2026/2027 LaLiga · 295분 · https://www.fotmob.com/players/1573563
  "옌스 카쥐스트": [38, 27, 62, 17, 93, 62, 'searched'], // 2026/2027 LaLiga · 89분 · https://www.fotmob.com/players/801120
  "Ramón Enríquez": [98, 43, 17, 7, 0, 1, 'searched'], // 2026/2027 LaLiga · 432분 · https://www.fotmob.com/players/1082957
  "Carlos Dotor": [41, 85, 18, 32, 67, 67, 'searched'], // 2026/2027 LaLiga · 898분 · https://www.fotmob.com/players/1209421
  "David Larrubia": [35, 84, 6, 27, 95, 92, 'searched'], // 2026/2027 LaLiga · 1121분 · https://www.fotmob.com/players/1108863
  "Joaquín Muñoz": [3, 80, 1, 3, 86, 97, 'searched'], // 2026/2027 LaLiga · 617분 · https://www.fotmob.com/players/951739
  "Rafa Rodríguez": [61, 62, 89, 74, 0, 91, 'searched'], // 2026/2027 LaLiga · 353분 · https://www.fotmob.com/players/1434474
  "Pablo Martínez": [16, 94, 20, 18, 55, 70, 'searched'], // 2026/2027 LaLiga · 608분 · https://www.fotmob.com/players/923298
  "Dani Lorenzo": [68, 73, 51, 29, 71, 49, 'searched'], // 2026/2027 LaLiga · 864분 · https://www.fotmob.com/players/1317624
  "Izan Merino": [34, 27, 7, 4, 0, 15, 'searched'], // 2026/2027 LaLiga · 548분 · https://www.fotmob.com/players/1669619
  "추페": [30, 53, 50, 63, 89, 91, 'searched'], // 2026/2027 LaLiga · 935분 · https://www.fotmob.com/players/1669622
  "Eneko Jauregi": [18, 28, 61, 53, 6, 61, 'searched'], // 2026/2027 LaLiga · 59분 · https://www.fotmob.com/players/722830
  "Juan Cruz": [20, 55, 42, 58, 14, 25, 'searched'], // 2026/2027 LaLiga · 263분 · https://www.fotmob.com/players/940608
  "Adrián Niño": [3, 44, 33, 25, 93, 95, 'searched'], // 2026/2027 LaLiga · 640분 · https://www.fotmob.com/players/1403695
  '베다트 무리키': [30, 40, 95, 30, 75, 70, 'styled'], // ST · 근사: 공중볼 최상위
  '얀헬 에레라': [75, 60, 25, 70, 30, 40, 'styled'], // CM · 근사
  '빅토르 치간코우': [70, 80, 10, 25, 60, 65, 'styled'], // RW · 근사
  "아슈라프 하키미": [99, 97, 12, 3, 90, 98, 'searched'], // 26-27 리그1 749분, FB 대비: 터치 930·기회창출 18·공중볼 2·수비기여 21·xG 2.70·3골·슈팅 21 · https://www.fotmob.com/players/770881
  "마르키뉴스": [88, 45, 39, 1, 88, 33, 'searched'], // 26-27 리그1 632분, CB 대비: 터치 621·기회창출 2·공중볼 12·수비기여 25·xG 1.77·3골·슈팅 4 · https://www.fotmob.com/players/267365
  "일리야 자바르니": [96, 4, 29, 3, 76, 13, 'searched'], // 26-27 리그1 630분, CB 대비: 터치 646·기회창출 1·공중볼 14·수비기여 44·xG 0.70·2골·슈팅 4 · https://www.fotmob.com/players/1140003
  "뤼카 에르난데스": [99, 9, 65, 30, 46, 21, 'searched'], // 26-27 리그1 672분, FotMob 비교군 FB(게임 포지션 CB와 다름): 터치 726·기회창출 2·공중볼 3·수비기여 38·xG 0.06·슈팅 1 · https://www.fotmob.com/players/504606
  "누누 멘데스": [97, 89, 40, 15, 73, 95, 'searched'], // 26-27 리그1 348분(표본 적음), FB 대비: 터치 363·기회창출 10·공중볼 3·수비기여 12·xG 0.37·슈팅 6 · https://www.fotmob.com/players/1158945
  "윌리안 파초": [76, 11, 33, 19, 0, 4, 'searched'], // 26-27 리그1 758분, CB 대비: 터치 665·공중볼 13·수비기여 48·xG 0.05·슈팅 1 · https://www.fotmob.com/players/1137670
  "파비안 루이스": [96, 81, 2, 14, 78, 85, 'searched'], // 26-27 리그1 592분, MF 대비: 터치 602·기회창출 16·수비기여 24·xG 0.58·슈팅 12 · https://www.fotmob.com/players/605654
  "비티냐": [99, 75, 6, 13, 64, 78, 'searched'], // 26-27 리그1 829분, MF 대비: 터치 1221·기회창출 18·수비기여 31·xG 0.73·1골·슈팅 19 · https://www.fotmob.com/players/1061249
  '세니 마율루': [65, 60, 20, 50, 55, 55, 'styled'], // CM · 근사: 출전 적음
  "워렌 자이르에메리": [89, 63, 38, 13, 30, 27, 'searched'], // 26-27 리그1 1018분, MF 대비: 터치 994·기회창출 14·공중볼 8·수비기여 33·xG 1.80·0골·슈팅 11 · https://www.fotmob.com/players/1367615
  "주앙 네베스": [87, 49, 79, 54, 49, 75, 'searched'], // 26-27 리그1 708분, MF 대비: 터치 762·기회창출 6·공중볼 11·수비기여 44·xG 1.80·슈팅 16 · https://www.fotmob.com/players/1342757
  "흐비차 크바라츠헬리아": [88, 66, 41, 24, 99, 96, 'searched'], // 26-27 리그1 377분(표본 적음), AM/W 대비: 터치 321·기회창출 12·수비기여 8·xG 1.59·1골·슈팅 14 · https://www.fotmob.com/players/900433
  "페란 토레스": [49, 38, 26, 3, 78, 81, 'searched'], // 26-27 리그1(PSG) 799분, FW 대비: 터치 314·기회창출 9·공중볼 6·수비기여 8·xG 5.02·6골·슈팅 26 · https://www.fotmob.com/players/881771
  "우스만 뎀벨레": [100, 100, 1, 1, 93, 97, 'searched'], // 26-27 리그1 401분(FotMob 특성 FW 대비), 2골·xG 3.52·슈팅 33 · https://www.fotmob.com/players/692984
  '마그네스 아클리우슈': [75, 82, 5, 30, 55, 65, 'styled'], // RW · 근거: 모나코 드리블
  "데지레 두에": [97, 93, 19, 85, 94, 97, 'searched'], // 26-27 리그1 570분, AM/W 대비: 터치 539·기회창출 15·공중볼 1·수비기여 19·xG 2.73·2골·슈팅 28 · https://www.fotmob.com/players/1339208
  '알렉스 산드루': [60, 55, 50, 55, 25, 30, 'styled'], // LB · 근사: 노장
  '올리비에 지루': [40, 55, 85, 15, 60, 55, 'styled'], // ST · 근사: 노장, 공중볼·연계
  '우에다 아야세': [30, 35, 70, 20, 95, 75, 'styled'], // ST · 근거: 25-26 에레디비시 득점 선두권
  '아마두 하이다라': [70, 45, 30, 75, 35, 40, 'styled'], // CDM · 근거: 볼 회수
  '레오나르도 발레르디': [85, 35, 70, 65, 50, 35, 'styled'], // CB · 근거: 마르세유 빌드업
  '나이프 아게르드': [70, 20, 85, 65, 40, 30, 'styled'], // CB · 근사: 왼발·공중볼
  '파쿤도 메디나': [75, 45, 55, 60, 25, 30, 'styled'], // CB · 근사: 왼발
  '피에르에밀 호이비에르': [80, 60, 35, 80, 35, 45, 'styled'], // CDM · 근거: 마르세유 리더
  '제프리 콘도그비아': [70, 45, 45, 70, 25, 35, 'styled'], // CDM · 근사
  '맷 오라일리': [80, 85, 45, 50, 75, 70, 'styled'], // CM · 근거: 24-25 브라이턴 득점 가담
  '앤절 고메스': [85, 75, 10, 55, 25, 35, 'styled'], // CAM · 근사: 패스 터치
  '메이슨 그린우드': [65, 75, 10, 10, 95, 98, 'recalled'], // RW · 근거: 24-25 리그1 21골, 슈팅 최다권
  '피에르에메릭 오바메양': [30, 45, 40, 15, 85, 80, 'styled'], // ST · 근거: 노장, 침투
  '이고르 파이상': [65, 75, 15, 30, 65, 70, 'styled'], // LW · 근사: 25-26 마르세유 드리블
  '아민 구이리': [55, 70, 20, 25, 80, 75, 'styled'], // ST · 근사
  '반데르송': [70, 65, 20, 70, 25, 25, 'styled'], // RB · 근거: 모나코 오버래핑
  '틸로 케러': [70, 20, 70, 70, 30, 25, 'styled'], // CB · 근사: 모나코 주장
  '모하메드 살리수': [65, 15, 75, 75, 20, 15, 'styled'], // CB · 근사
  '카이우 엔히키': [75, 80, 20, 60, 40, 40, 'styled'], // LB · 근사: 크로스
  '드니 자카리아': [60, 35, 70, 75, 40, 40, 'styled'], // CDM · 근거: 공중볼·몸싸움
  '라민 카마라': [70, 55, 30, 75, 40, 45, 'styled'], // CM · 근사
  '폴 포그바': [70, 70, 40, 35, 40, 55, 'styled'], // CM · 근거: 25-26 복귀, 출전 적음(근사 성격)
  '알렉산드르 골로빈': [85, 90, 10, 40, 50, 55, 'styled'], // CAM · 근거: 모나코 키패스
  '미나미노 다쿠미': [60, 65, 20, 50, 75, 65, 'styled'], // CAM · 근거: 모나코 득점 가담
  '폴라린 발로건': [30, 35, 50, 30, 75, 70, 'styled'], // ST · 근사: 침투
  '안수 파티': [40, 50, 15, 15, 75, 70, 'styled'], // LW · 근사: 25-26 모나코 임대, 득점
  '무사 니아카테': [65, 20, 70, 70, 30, 25, 'styled'], // CB · 근사
  '코랑탱 톨리소': [70, 65, 55, 60, 65, 60, 'styled'], // CM · 근거: 리옹 주장, 득점 가담
  '말릭 포파나': [65, 70, 10, 30, 55, 60, 'styled'], // LW · 근사
  "Marc-Oliver Kempf": [87, 76, 80, 18, 84, 78, 'searched'], // 2026/2027 Serie A · 677분 · https://www.fotmob.com/players/355356
  "Álex Valle": [57, 53, 21, 29, 40, 40, 'searched'], // 2026/2027 Serie A · 576분 · https://www.fotmob.com/players/1384881
  "Jacobo Ramón": [94, 76, 82, 24, 92, 97, 'searched'], // 2026/2027 Serie A · 1111분 · https://www.fotmob.com/players/1413963
  "Kaiki": [35, 71, 83, 92, 31, 88, 'searched'], // 2026/2027 Serie A · 611분 · https://www.fotmob.com/players/1459564
  "Yan Couto": [90, 87, 3, 15, 47, 50, 'searched'], // 2026/2027 Serie A · 998분 · https://www.fotmob.com/players/1109171
  "Ivan Smolčić": [76, 15, 77, 70, 0, 29, 'searched'], // 2026/2027 Serie A · 228분 · https://www.fotmob.com/players/1353289
  "Willy Kambwala": [45, 0, 1, 14, 0, 4, 'searched'], // 2026/2027 Serie A · 52분 · https://www.fotmob.com/players/1344550
  "트레보 찰로바": [85, 20, 57, 22, 0, 30, 'searched'], // 2026/2027 Serie A · 534분 · https://www.fotmob.com/players/793907
  "Máximo Perrone": [95, 59, 14, 26, 52, 19, 'searched'], // 2026/2027 Serie A · 715분 · https://www.fotmob.com/players/1336582
  "Luis Milla": [69, 94, 72, 51, 39, 23, 'searched'], // 2026/2027 Serie A · 760분 · https://www.fotmob.com/players/638090
  "Lucas Da Cunha": [90, 78, 16, 16, 90, 80, 'searched'], // 2026/2027 Serie A · 946분 · https://www.fotmob.com/players/1076647
  "Maxence Caqueret": [86, 45, 29, 80, 10, 4, 'searched'], // 2026/2027 Serie A · 429분 · https://www.fotmob.com/players/846000
  "니코 파스": [95, 38, 72, 92, 95, 100, 'searched'], // 2026/2027 Serie A · 947분 · https://www.fotmob.com/players/1347574
  "Adrian Lahdo": [46, 82, 89, 43, 84, 13, 'searched'], // 2026/2027 Serie A · 18분 · https://www.fotmob.com/players/1615459
  "사무엘레 리치": [85, 78, 17, 55, 0, 50, 'searched'], // 2026/2027 Serie A · 376분 · https://www.fotmob.com/players/941656
  "Mattia Liberali": [45, 19, 48, 64, 64, 49, 'searched'], // 2026/2027 Serie A · 218분 · https://www.fotmob.com/players/1593861
  "아나스타시오스 두비카스": [2, 16, 31, 10, 82, 43, 'searched'], // 2026/2027 Serie A · 1031분 · https://www.fotmob.com/players/873270
  "아산 디아오": [52, 31, 77, 53, 65, 61, 'searched'], // 2026/2027 Serie A · 427분 · https://www.fotmob.com/players/1434889
  "Jesús Rodríguez": [34, 35, 45, 54, 13, 75, 'searched'], // 2026/2027 Serie A · 175분 · https://www.fotmob.com/players/1624039
  "마르틴 바투리나": [85, 95, 21, 12, 86, 32, 'searched'], // 2026/2027 Serie A · 665분 · https://www.fotmob.com/players/1215064
  "제이든 아다이": [16, 5, 49, 55, 83, 49, 'searched'], // 2026/2027 Serie A · 67분 · https://www.fotmob.com/players/1347241
  "모이스 킨": [11, 3, 33, 27, 72, 99, 'searched'], // 2026/2027 Serie A · 160분 · https://www.fotmob.com/players/747926
  "존 스톤스": [67, 66, 80, 28, 80, 72, 'searched'], // 2026/2027 Serie A · 130분 · https://www.fotmob.com/players/263653
  "마누엘 아칸지": [93, 85, 28, 13, 47, 75, 'searched'], // 2026/2027 Serie A · 934분 · https://www.fotmob.com/players/521318
  "뱅자맹 파바르": [59, 81, 58, 16, 79, 42, 'searched'], // 2026/2027 Serie A · 300분 · https://www.fotmob.com/players/611223
  "Carlos Augusto": [78, 97, 80, 24, 96, 97, 'searched'], // 2026/2027 Serie A · 774분 · https://www.fotmob.com/players/940829
  "Yann Aurel Bisseck": [69, 80, 28, 6, 91, 89, 'searched'], // 2026/2027 Serie A · 766분 · https://www.fotmob.com/players/889535
  "알레산드로 바스토니": [99, 99, 21, 17, 85, 56, 'searched'], // 26-27 세리에A 910분, CB 대비: 터치 989·기회창출 7·공중볼 11·수비기여 58·xG 0.76·1골·슈팅 4 · https://www.fotmob.com/players/805451
  "제드 스펜스": [71, 27, 41, 36, 0, 59, 'searched'], // 2026/2027 Serie A · 291분 · https://www.fotmob.com/players/894803
  "Aleksandar Stanković": [60, 43, 67, 63, 89, 92, 'searched'], // 2026/2027 Serie A · 102분 · https://www.fotmob.com/players/1410437
  "피오트르 지엘린스키": [76, 65, 9, 4, 88, 80, 'searched'], // 2026/2027 Serie A · 655분 · https://www.fotmob.com/players/362212
  "페타르 수치치": [80, 77, 29, 31, 91, 57, 'searched'], // 2026/2027 Serie A · 665분 · https://www.fotmob.com/players/1382000
  "Luis Henrique": [45, 53, 5, 3, 25, 34, 'searched'], // 2026/2027 Serie A · 216분 · https://www.fotmob.com/players/1114635
  "앙디 디우프": [60, 90, 28, 8, 91, 63, 'searched'], // 2026/2027 Serie A · 784분 · https://www.fotmob.com/players/1254297
  "하칸 찰하노을루": [97, 96, 49, 67, 98, 98, 'searched'], // 26-27 세리에A 518분, MF 대비: 터치 570·기회창출 20·공중볼 3·수비기여 25·xG 1.17·3골·슈팅 10 · https://www.fotmob.com/players/304733
  "Curtis Jones": [95, 46, 19, 22, 64, 51, 'searched'], // 2026/2027 Serie A · 268분 · https://www.fotmob.com/players/933768
  "Henrikh Mkhitaryan": [85, 77, 29, 52, 80, 92, 'searched'], // 2026/2027 Serie A · 354분 · https://www.fotmob.com/players/73167
  "니콜로 바렐라": [83, 95, 33, 14, 46, 71, 'searched'], // 26-27 세리에A 964분, MF 대비: 터치 859·기회창출 19·공중볼 2·수비기여 25·xG 1.21·1골·슈팅 22 · https://www.fotmob.com/players/541820
  "페데리코 디마르코": [84, 100, 3, 16, 85, 95, 'searched'], // 26-27 세리에A 804분, FotMob 비교군 MF(게임 포지션 LB와 다름): 터치 771·기회창출 26·공중볼 2·수비기여 28·xG 1.61·슈팅 21 · https://www.fotmob.com/players/605224
  "마르퀴스 튀람": [65, 68, 65, 75, 66, 86, 'searched'], // 26-27 세리에A 896분, FW 대비: 터치 373·기회창출 15·공중볼 23·수비기여 20·xG 5.90·8골·슈팅 44 · https://www.fotmob.com/players/621562
  "라우타로 마르티네스": [89, 91, 21, 83, 97, 96, 'searched'], // 26-27 세리에A 424분(표본 적음), FW 대비: 터치 250·기회창출 10·수비기여 12·xG 5.25·5골·슈팅 27 · https://www.fotmob.com/players/690230
  "앙제요안 보니": [80, 57, 27, 65, 8, 14, 'searched'], // 2026/2027 Serie A · 246분 · https://www.fotmob.com/players/1199383
  "Francesco Pio Esposito": [48, 70, 58, 38, 71, 63, 'searched'], // 2026/2027 Serie A · 687분 · https://www.fotmob.com/players/1367618
  "Konstantinos Koulierakis": [54, 88, 71, 41, 98, 84, 'searched'], // 2026/2027 Serie A · 319분 · https://www.fotmob.com/players/1337884
  "Evan N'Dicka": [36, 36, 60, 32, 89, 52, 'searched'], // 2026/2027 Serie A · 866분 · https://www.fotmob.com/players/787242
  "나우엘 몰리나": [74, 71, 4, 24, 73, 71, 'searched'], // 2026/2027 Serie A · 720분 · https://www.fotmob.com/players/726345
  "Mario Hermoso": [78, 89, 41, 16, 100, 95, 'searched'], // 2026/2027 Serie A · 886분 · https://www.fotmob.com/players/671203
  "Gianluca Mancini": [24, 95, 66, 23, 83, 47, 'searched'], // 2026/2027 Serie A · 824분 · https://www.fotmob.com/players/588687
  "Leonardo Balerdi": [80, 10, 49, 56, 83, 84, 'searched'], // 2026/2027 Serie A · 652분 · https://www.fotmob.com/players/958464
  "다니엘레 길라르디": [31, 80, 55, 70, 54, 42, 'searched'], // 2026/2027 Serie A · 273분 · https://www.fotmob.com/players/1386006
  "데빈 렌스": [21, 29, 30, 32, 50, 19, 'searched'], // 2026/2027 Serie A · 211분 · https://www.fotmob.com/players/1180321
  "브리안 크리스탄테": [84, 16, 99, 79, 55, 60, 'searched'], // 2026/2027 Serie A · 1054분 · https://www.fotmob.com/players/299799
  "Lorenzo Pellegrini": [82, 87, 92, 67, 53, 48, 'searched'], // 2026/2027 Serie A · 72분 · https://www.fotmob.com/players/540307
  "마르턴 더 론": [80, 24, 85, 74, 34, 2, 'searched'], // 2026/2027 Serie A · 562분 · https://www.fotmob.com/players/198559
  "마누 코네": [74, 63, 70, 38, 71, 53, 'searched'], // 2026/2027 Serie A · 657분 · https://www.fotmob.com/players/1016132
  "Matías Soulé": [93, 82, 37, 3, 54, 62, 'searched'], // 2026/2027 Serie A · 894분 · https://www.fotmob.com/players/1280082
  "파울로 디발라": [93, 100, 14, 6, 40, 83, 'searched'], // 2026/2027 Serie A · 680분 · https://www.fotmob.com/players/325916
  "Wesley": [69, 87, 45, 67, 72, 52, 'searched'], // 2026/2027 Serie A · 854분 · https://www.fotmob.com/players/1320176
  "Niccolò Pisilli": [73, 47, 62, 35, 94, 77, 'searched'], // 2026/2027 Serie A · 462분 · https://www.fotmob.com/players/1451196
  "Emanuele Lulli": [26, 74, 31, 8, 96, 57, 'searched'], // 2026/2027 Serie A · 699분 · https://www.fotmob.com/players/1800491
  "Rodrigo Mora": [31, 99, 30, 2, 96, 99, 'searched'], // 2026/2027 Serie A · 616분 · https://www.fotmob.com/players/1525065
  "Santiago Castro": [27, 68, 60, 41, 15, 52, 'searched'], // 2026/2027 Serie A · 417분 · https://www.fotmob.com/players/1282008
  "도니얼 말런": [31, 69, 8, 1, 95, 92, 'searched'], // 2026/2027 Serie A · 832분 · https://www.fotmob.com/players/660301
  "알레산드로 부온조르노": [88, 11, 84, 37, 0, 22, 'searched'], // FotMob 특성 25-26 세리에A 2519분, CB 대비: 터치 2175·기회창출 3·공중볼 75·수비기여 198·xG 1.43·0골·슈팅 8 · https://www.fotmob.com/players/823018
  "브누아 바디아실": [95, 4, 43, 32, 0, 16, 'searched'], // 2026/2027 Serie A · 242분 · https://www.fotmob.com/players/955376
  "아미르 라흐마니": [96, 60, 86, 32, 82, 88, 'searched'], // 26-27 세리에A 990분, CB 대비: 터치 928·기회창출 3·공중볼 44·수비기여 108·xG 0.79·슈팅 12 · https://www.fotmob.com/players/544693
  "라파 마린": [39, 66, 31, 83, 44, 24, 'searched'], // 2026/2027 Serie A · 949분 · https://www.fotmob.com/players/1313884
  "마티아스 올리베라": [92, 55, 86, 64, 0, 53, 'searched'], // 2026/2027 Serie A · 608분 · https://www.fotmob.com/players/729093
  "조반니 디로렌초": [78, 35, 74, 6, 63, 63, 'searched'], // 26-27 세리에A 845분, FB 대비: 터치 653·기회창출 8·공중볼 14·수비기여 43·xG 0.31·슈팅 6 · https://www.fotmob.com/players/414906
  "샘 뵈케마": [89, 72, 22, 3, 59, 19, 'searched'], // 2026/2027 Serie A · 382분 · https://www.fotmob.com/players/873573
  "Luca Marianucci": [28, 99, 69, 71, 0, 1, 'searched'], // 2026/2027 Serie A · 120분 · https://www.fotmob.com/players/1529148
  "Costantino Favasuli": [1, 51, 21, 61, 39, 72, 'searched'], // 2026/2027 Serie A · 98분 · https://www.fotmob.com/players/1403328
  "빌리 길모어": [94, 61, 28, 11, 32, 47, 'searched'], // 2026/2027 Serie A · 631분 · https://www.fotmob.com/players/942549
  "다비드 네리스": [58, 70, 16, 8, 77, 26, 'searched'], // 2026/2027 Serie A · 159분 · https://www.fotmob.com/players/793066
  "스콧 맥토미니": [43, 48, 88, 15, 98, 100, 'searched'], // 26-27 세리에A 805분, MF 대비: 터치 496·기회창출 14·공중볼 13·수비기여 36·xG 2.83·3골·슈팅 31 · https://www.fotmob.com/players/843099
  "케빈 더브라위너": [92, 97, 29, 23, 74, 63, 'searched'], // 26-27 세리에A 700분, AM/W 대비: 터치 604·기회창출 28·수비기여 19·xG 4.18·4골·슈팅 15 · https://www.fotmob.com/players/169200
  "Matteo Politano": [21, 94, 7, 0, 94, 96, 'searched'], // 2026/2027 Serie A · 723분 · https://www.fotmob.com/players/415539
  "Giovane Nascimento": [30, 55, 86, 34, 9, 47, 'searched'], // 2026/2027 Serie A · 135분 · https://www.fotmob.com/players/1355574
  "Antonio Vergara": [52, 29, 55, 100, 53, 16, 'searched'], // 2026/2027 Serie A · 284분 · https://www.fotmob.com/players/1320863
  "Alisson Santos": [71, 42, 35, 29, 74, 97, 'searched'], // 2026/2027 Serie A · 216분 · https://www.fotmob.com/players/1355552
  "Leonardo Spinazzola": [68, 80, 2, 1, 68, 55, 'searched'], // 2026/2027 Serie A · 625분 · https://www.fotmob.com/players/215242
  "스타니슬라프 로보트카": [75, 23, 29, 5, 36, 4, 'searched'], // 26-27 세리에A 627분, MF 대비: 터치 448·기회창출 5·공중볼 3·수비기여 27·xG 0.54·1골·슈팅 5 · https://www.fotmob.com/players/308517
  "앙드레프랑크 잠보 앙귀사": [41, 25, 81, 25, 52, 54, 'searched'], // 26-27 세리에A 658분, MF 대비: 터치 376·기회창출 5·공중볼 10·수비기여 33·xG 1.57·1골·슈팅 9 · https://www.fotmob.com/players/612863
  "라스무스 호일룬": [16, 51, 47, 4, 47, 36, 'searched'], // 2026/2027 Serie A · 870분 · https://www.fotmob.com/players/1199272
  "Lorenzo Lucca": [45, 61, 91, 98, 1, 63, 'searched'], // 2026/2027 Serie A · 292분 · https://www.fotmob.com/players/1212630
  "노아 랑": [68, 72, 62, 12, 20, 44, 'searched'], // 2026/2027 Serie A · 726분 · https://www.fotmob.com/players/837341
  "글레이송 브레메르": [45, 64, 79, 34, 99, 89, 'searched'], // 26-27 세리에A 1170분, CB 대비: 터치 933·기회창출 6·공중볼 40·수비기여 111·xG 1.59·3골·슈팅 12 · https://www.fotmob.com/players/857269
  '피카요 토모리': [65, 15, 60, 70, 35, 30, 'styled'], // CB · 근거: 스피드 커버
  "피에르 칼룰루": [75, 57, 52, 22, 45, 9, 'searched'], // 26-27 세리에A 1071분, FotMob 비교군 FB(게임 포지션 CB와 다름): 터치 838·기회창출 10·공중볼 11·수비기여 76·xG 0.23·슈팅 3 · https://www.fotmob.com/players/1131217
  "루카 모드리치": [95, 83, 13, 26, 51, 10, 'searched'], // 26-27 세리에A 836분, MF 대비: 터치 898·기회창출 11·공중볼 3·수비기여 38·xG 0.02·슈팅 1 · https://www.fotmob.com/players/31097
  "아드리앵 라비오": [64, 60, 84, 45, 93, 83, 'searched'], // 26-27 세리에A 846분, MF 대비: 터치 639·기회창출 13·공중볼 6·수비기여 41·xG 1.68·6골·슈팅 14 · https://www.fotmob.com/players/352879
  '마누엘 로카텔리': [88, 55, 30, 70, 25, 40, 'styled'], // CDM · 근거: 패스 터치 많음
  "퇸 코프메이너르스": [71, 42, 76, 54, 84, 69, 'searched'], // 26-27 세리에A 600분, MF 대비: 터치 457·기회창출 8·공중볼 6·수비기여 34·xG 0.72·2골·슈팅 11 · https://www.fotmob.com/players/866516
  "크리스천 풀리식": [97, 92, 9, 15, 48, 44, 'searched'], // 26-27 세리에A 720분, FW 대비: 터치 503·기회창출 15·공중볼 5·수비기여 15·xG 2.93·5골·슈팅 14 · https://www.fotmob.com/players/688295
  '케난 일디즈': [78, 85, 8, 20, 80, 88, 'styled'], // LW · 근거: 25-26 유벤투스 득점·도움 주도
  '두산 블라호비치': [25, 25, 75, 10, 80, 92, 'styled'], // ST · 근거: 슈팅 많음, 고립된 9번
  "제노 데바스트": [99, 84, 7, 7, 78, 81, 'searched'], // 2026/2027 Liga Portugal · 399분 · https://www.fotmob.com/players/1232172
  "Georgios Vagiannidis": [79, 66, 62, 55, 0, 24, 'searched'], // 2026/2027 Liga Portugal · 238분 · https://www.fotmob.com/players/1119687
  "Maxi Araújo": [55, 87, 35, 36, 98, 95, 'searched'], // 2026/2027 Liga Portugal · 1008분 · https://www.fotmob.com/players/1031656
  "Iván Fresneda": [91, 39, 57, 62, 0, 45, 'searched'], // 2026/2027 Liga Portugal · 1004분 · https://www.fotmob.com/players/1325998
  "곤살루 이나시우": [99, 76, 27, 9, 82, 36, 'searched'], // 2026/2027 Liga Portugal · 1080분 · https://www.fotmob.com/players/1165710
  "Ibrahima Ba": [82, 22, 34, 29, 65, 66, 'searched'], // 2026/2027 Liga Portugal · 271분 · https://www.fotmob.com/players/1609327
  "Eduardo Quaresma": [98, 35, 20, 39, 40, 19, 'searched'], // 2026/2027 Liga Portugal · 543분 · https://www.fotmob.com/players/1156380
  "Silas Andersen": [95, 68, 46, 77, 78, 63, 'searched'], // 2026/2027 Liga Portugal · 491분 · https://www.fotmob.com/players/1425101
  "Sergi Altimira": [98, 5, 70, 92, 23, 29, 'searched'], // 2026/2027 Liga Portugal · 1162분 · https://www.fotmob.com/players/1310480
  "João Simões": [40, 22, 41, 30, 45, 44, 'searched'], // 2026/2027 Liga Portugal · 98분 · https://www.fotmob.com/players/1663855
  "네스토리 이란쿤다": [14, 89, 83, 16, 92, 98, 'searched'], // 2026/2027 Liga Portugal · 448분 · https://www.fotmob.com/players/1327214
  "Pedro Lima": [8, 85, 40, 58, 98, 98, 'searched'], // 2026/2027 Liga Portugal · 116분 · https://www.fotmob.com/players/1459257
  "Issa Doumbia": [36, 63, 63, 12, 88, 80, 'searched'], // 2026/2027 Liga Portugal · 916분 · https://www.fotmob.com/players/1339345
  "Fotis Ioannidis": [74, 86, 39, 50, 52, 32, 'searched'], // 2026/2027 Liga Portugal · 324분 · https://www.fotmob.com/players/899701
  "제니 카타무": [86, 38, 6, 11, 67, 67, 'searched'], // 2026/2027 Liga Portugal · 756분 · https://www.fotmob.com/players/1088753
  "로드리고 살라사르": [97, 72, 84, 12, 98, 72, 'searched'], // 2026/2027 Liga Portugal · 629분 · https://www.fotmob.com/players/1070776
  "Jesse Derry": [91, 90, 56, 73, 48, 100, 'searched'], // 2026/2027 Liga Portugal · 32분 · https://www.fotmob.com/players/1526704
  "Luís Guilherme": [90, 83, 13, 5, 52, 37, 'searched'], // 2026/2027 Liga Portugal · 463분 · https://www.fotmob.com/players/1458757
  "Flávio Gonçalves": [83, 86, 73, 65, 92, 52, 'searched'], // 2026/2027 Liga Portugal · 618분 · https://www.fotmob.com/players/1691190
  "루이스 수아레스": [59, 53, 28, 24, 97, 92, 'searched'], // 2026/2027 Liga Portugal · 918분 · https://www.fotmob.com/players/792303
  "Jakub Kiwior": [95, 79, 55, 26, 49, 77, 'searched'], // 2026/2027 Liga Portugal · 1080분 · https://www.fotmob.com/players/1021834
  "얀 베드나레크": [94, 44, 95, 56, 91, 53, 'searched'], // 2026/2027 Liga Portugal · 993분 · https://www.fotmob.com/players/490868
  "Zaidu Sanusi": [35, 41, 71, 6, 0, 20, 'searched'], // 2026/2027 Liga Portugal · 588분 · https://www.fotmob.com/players/1079056
  "네우엔 페레스": [99, 33, 47, 16, 99, 65, 'searched'], // 2026/2027 Liga Portugal · 159분 · https://www.fotmob.com/players/902383
  "Alberto Costa": [51, 78, 74, 80, 35, 75, 'searched'], // 2026/2027 Liga Portugal · 888분 · https://www.fotmob.com/players/1387439
  "Martim Fernandes": [39, 21, 35, 49, 80, 33, 'searched'], // 2026/2027 Liga Portugal · 298분 · https://www.fotmob.com/players/1404949
  "Francisco Moura": [53, 54, 73, 25, 88, 32, 'searched'], // 2026/2027 Liga Portugal · 265분 · https://www.fotmob.com/players/919374
  "Victor Froholdt": [7, 39, 52, 23, 87, 69, 'searched'], // 2026/2027 Liga Portugal · 989분 · https://www.fotmob.com/players/1436856
  "Gabriel Veiga": [66, 91, 4, 31, 97, 98, 'searched'], // 2026/2027 Liga Portugal · 789분 · https://www.fotmob.com/players/1116734
  "Pablo Rosario": [58, 20, 76, 67, 35, 36, 'searched'], // 2026/2027 Liga Portugal · 927분 · https://www.fotmob.com/players/664226
  "In-Beom Hwang": [91, 87, 62, 41, 70, 71, 'searched'], // 2026/2027 Liga Portugal · 339분 · https://www.fotmob.com/players/623698
  "Alan Varela": [74, 32, 41, 53, 54, 64, 'searched'], // 2026/2027 Liga Portugal · 212분 · https://www.fotmob.com/players/1186684
  "Souza": [11, 91, 50, 34, 0, 87, 'searched'], // 2026/2027 Liga Portugal · 45분 · https://www.fotmob.com/players/1636513
  "Gabriel Mec": [34, 28, 36, 57, 35, 59, 'searched'], // 2026/2027 Liga Portugal · 12분 · https://www.fotmob.com/players/1665982
  "세코 포파나": [66, 65, 40, 7, 90, 91, 'searched'], // 2026/2027 Liga Portugal · 27분 · https://www.fotmob.com/players/602211
  "William Gomes": [49, 27, 28, 89, 91, 87, 'searched'], // 2026/2027 Liga Portugal · 588분 · https://www.fotmob.com/players/1580427
  "Samuel Aghehowa": [60, 67, 35, 2, 98, 75, 'searched'], // 2026/2027 Liga Portugal · 260분 · https://www.fotmob.com/players/1414859
  "Pepê": [60, 67, 32, 41, 6, 9, 'searched'], // 2026/2027 Liga Portugal · 1014분 · https://www.fotmob.com/players/850356
  "Borja Sainz": [18, 29, 28, 50, 87, 82, 'searched'], // 2026/2027 Liga Portugal · 425분 · https://www.fotmob.com/players/1083204
  "André Silva": [77, 31, 27, 24, 60, 60, 'searched'], // 2026/2027 Liga Portugal · 681분 · https://www.fotmob.com/players/388523
  "산티아고 히메네스": [31, 35, 30, 30, 14, 69, 'searched'], // 2026/2027 Liga Portugal · 73분 · https://www.fotmob.com/players/954092
  "Oskar Pietuszewski": [46, 53, 30, 64, 55, 85, 'searched'], // 2026/2027 Liga Portugal · 39분 · https://www.fotmob.com/players/1647807
  '토마스 아라우주': [80, 25, 60, 55, 30, 25, 'styled'], // CB · 근사: 벤피카 빌드업
  '알렉산데르 바': [65, 60, 30, 60, 25, 30, 'styled'], // RB · 근사
  '프레드리크 아우르네스': [65, 70, 25, 60, 50, 50, 'styled'], // CM · 근거: 벤피카 다재다능
  '플로렌티누 루이스': [70, 30, 35, 92, 10, 15, 'styled'], // CDM · 근사: 태클·인터셉트 특화
  '히샤르 히오스': [70, 55, 30, 80, 30, 35, 'styled'], // CM · 근사: 볼 회수
  '레안드루 바헤이루': [65, 55, 30, 75, 50, 50, 'styled'], // CM · 근사
  '히카르두 오르타': [75, 85, 10, 30, 75, 75, 'styled'], // CAM · 근거: 브라가 주장, 득점·도움
  '반겔리스 파블리디스': [45, 75, 50, 25, 90, 80, 'recalled'], // ST · 근거: 24-25 포르투갈 리그 19골
  '조르지 프레스티아니': [65, 70, 5, 25, 50, 60, 'styled'], // RW · 근사
  '파우 빅토르': [40, 45, 50, 25, 75, 75, 'styled'], // ST · 근사
  '발데마르 안톤': [65, 15, 85, 75, 35, 30, 'styled'], // CB · 근거: 공중볼·수비 행동 많음
  '니코 슐로터베크': [82, 60, 70, 75, 60, 55, 'styled'], // CB · 근거: 운반·전진패스, 공격적 수비
  '라미 벤세바이니': [60, 60, 60, 55, 60, 50, 'styled'], // LB · 근사: 페널티·공중볼
  '엠레 잔': [70, 45, 65, 70, 55, 55, 'styled'], // CDM · 근사: 페널티 키커·몸싸움
  '조브 벨링엄': [65, 55, 40, 65, 40, 45, 'styled'], // CM · 근사
  '펠릭스 은메차': [70, 70, 30, 55, 55, 60, 'styled'], // CM · 근거: 드리블 운반
  '막시밀리안 바이어': [55, 70, 20, 40, 60, 60, 'styled'], // ST · 근사: 연계형
  '마르셀 자비처': [75, 70, 30, 70, 55, 72, 'styled'], // CM · 근거: 중거리 슈팅, 활동량
  '다니엘 스벤손': [70, 65, 25, 60, 40, 40, 'styled'], // LB · 근사
  '율리안 뤼에르손': [70, 55, 45, 65, 35, 35, 'styled'], // RB · 근사: 다재다능
  "세루 기라시": [63, 67, 87, 19, 83, 73, 'searched'], // 26-27 분데스 763분, FW 대비: 터치 329·기회창출 12·공중볼 23·수비기여 7·xG 4.38·3골·슈팅 26 · https://www.fotmob.com/players/448540
  "다요 우파메카노": [95, 82, 41, 40, 92, 78, 'searched'], // 26-27 분데스 835분, CB 대비: 터치 863·기회창출 6·공중볼 24·수비기여 81·xG 2.68·3골·슈팅 13 · https://www.fotmob.com/players/658554
  "김민재": [99, 56, 44, 25, 61, 12, 'searched'], // 26-27 분데스 586분, CB 대비: 터치 560·기회창출 3·공중볼 8·수비기여 51·슈팅 0 · https://www.fotmob.com/players/828159
  "요나탄 타": [94, 47, 29, 15, 66, 18, 'searched'], // 26-27 분데스 726분, CB 대비: 터치 716·기회창출 2·공중볼 13·수비기여 60·xG 0.26·슈팅 2 · https://www.fotmob.com/players/469700
  "알폰소 데이비스": [94, 99, 46, 15, 96, 59, 'searched'], // 26-27 분데스 492분, FB 대비: 터치 482·기회창출 17·공중볼 7·수비기여 21·xG 0.53·슈팅 4 · https://www.fotmob.com/players/751202
  '사샤 보이': [60, 50, 20, 65, 20, 20, 'styled'], // RB · 근사
  "콘라트 라이머": [86, 81, 7, 28, 77, 71, 'searched'], // 26-27 분데스 610분, FB 대비: 터치 603·기회창출 13·공중볼 3·수비기여 27·xG 1.51·1골·슈팅 10 · https://www.fotmob.com/players/526827
  '요시프 스타니시치': [75, 50, 50, 70, 30, 25, 'styled'], // RB · 근거: 다재다능
  "조슈아 키미히": [100, 94, 15, 8, 38, 55, 'searched'], // 26-27 분데스 785분, MF 대비: 터치 1057·기회창출 16·공중볼 3·수비기여 31·xG 0.53·1골·슈팅 11 · https://www.fotmob.com/players/460632
  '세르주 그나브리': [55, 72, 15, 30, 72, 75, 'styled'], // RW · 근거: 출전 기복, 득점력
  '자말 무시알라': [85, 80, 10, 30, 82, 76, 'recalled'], // CAM · 근거: 좁은 공간 드리블, 24-25 분데스 12골
  '이스마엘 사이바리': [75, 70, 25, 55, 80, 75, 'styled'], // CAM · 근거: PSV 득점형
  "알렉산다르 파블로비치": [99, 79, 45, 25, 81, 48, 'searched'], // 26-27 분데스 904분, MF 대비: 터치 1212·기회창출 21·공중볼 6·수비기여 33·xG 1.44·2골·슈팅 10 · https://www.fotmob.com/players/1473580
  "해리 케인": [72, 87, 45, 16, 100, 99, 'searched'], // 26-27 분데스 735분, FW 대비: 터치 333·기회창출 22·공중볼 8·xG 7.03·4골·슈팅 43 · https://www.fotmob.com/players/194165
  "루이스 디아스": [89, 86, 57, 18, 96, 88, 'searched'], // 26-27 분데스 521분, AM/W 대비: 터치 460·기회창출 13·공중볼 6·수비기여 6·xG 3.71·4골·슈팅 20 · https://www.fotmob.com/players/860914
  "마이클 올리세": [100, 99, 20, 20, 99, 98, 'searched'], // 26-27 분데스 881분, AM/W 대비: 터치 931·기회창출 42·공중볼 1·수비기여 24·xG 6.08·7골·슈팅 45 · https://www.fotmob.com/players/1029063
  '크리스 퓌리히': [70, 85, 10, 35, 60, 70, 'styled'], // LW · 근사
  '에르메딘 데미로비치': [45, 55, 55, 30, 75, 70, 'styled'], // ST · 근사
  '빌리 오르반': [65, 25, 85, 70, 65, 50, 'styled'], // CB · 근거: 세트피스 헤더 득점
  '리들레 바쿠': [70, 70, 20, 55, 45, 45, 'styled'], // RB · 근사
  '다비드 라움': [70, 92, 15, 45, 20, 30, 'styled'], // LB · 근거: 크로스 도움 최상위권
  '카스텔로 뤼케바': [80, 30, 65, 65, 20, 20, 'styled'], // CB · 근거: 왼발 빌드업
  '니콜라스 자이발트': [80, 55, 20, 70, 35, 40, 'styled'], // CDM · 근사
  '크리스토프 바움가르트너': [65, 60, 50, 50, 75, 65, 'styled'], // CAM · 근거: 박스 침투 득점
  '로코 라이츠': [75, 60, 20, 70, 25, 35, 'styled'], // CM · 근사
  '안토니오 누사': [70, 75, 10, 30, 50, 60, 'styled'], // LW · 근사: 드리블
  '요한 바카요코': [65, 75, 10, 35, 60, 65, 'styled'], // RW · 근사
  "에드몽 탑소바": [96, 69, 64, 38, 86, 85, 'searched'], // 26-27 분데스 978분, CB 대비: 터치 876·기회창출 3·공중볼 27·수비기여 85·xG 0.19·슈팅 3 · https://www.fotmob.com/players/789914
  '자렐 콴사': [75, 25, 70, 60, 25, 20, 'styled'], // CB · 근거: 25-26 레버쿠젠 이적
  '루아크 바데': [70, 15, 75, 70, 20, 20, 'styled'], // CB · 근사
  '루카스 바스케스': [60, 70, 20, 50, 35, 35, 'styled'], // RB · 근사: 노장
  '로베르트 안드리히': [80, 50, 50, 70, 45, 50, 'styled'], // CDM · 근거: 중거리 슈팅
  '알레이스 가르시아': [85, 50, 40, 75, 35, 30, 'styled'], // CDM · 근거: 25-26 레버쿠젠
  '말리크 틸만': [70, 65, 35, 45, 60, 70, 'styled'], // CAM · 근거: 중거리 슈팅
  "파트리크 쉬크": [24, 27, 70, 33, 92, 81, 'searched'], // 26-27 분데스 859분, FW 대비: 터치 310·기회창출 10·공중볼 23·수비기여 20·xG 7.64·10골·슈팅 44 · https://www.fotmob.com/players/540097
  '요나스 호프만': [70, 85, 10, 40, 55, 55, 'styled'], // RW · 근거: 패스형 윙어
  '마르탱 테리에': [55, 60, 20, 35, 70, 65, 'styled'], // LW · 근사
  '로빈 코흐': [75, 25, 80, 70, 40, 35, 'styled'], // CB · 근거: 프랑크푸르트 주장
  '아르튀르 테아트': [70, 20, 70, 70, 20, 20, 'styled'], // CB · 근사: 왼발
  '나타니엘 브라운': [65, 70, 25, 55, 35, 35, 'styled'], // LB · 근사
  '라스무스 크리스텐센': [65, 50, 40, 65, 30, 30, 'styled'], // RB · 근사
  '엘리에스 스키리': [75, 40, 30, 85, 25, 30, 'styled'], // CDM · 근사: 볼 회수
  '위고 라르손': [75, 65, 35, 65, 55, 55, 'styled'], // CM · 근사: 박스 투 박스
  '파레스 샤이비': [70, 75, 10, 35, 50, 55, 'styled'], // CAM · 근사: 드리블
  '잔 우준': [60, 65, 35, 35, 75, 80, 'styled'], // CAM · 근사: 25-26 슈팅 많음
  '마리오 괴체': [80, 80, 10, 35, 35, 45, 'styled'], // CAM · 근사: 노장
  '요나탄 부르카르트': [30, 35, 85, 25, 92, 85, 'styled'], // ST · 근거: 25-26 프랑크푸르트 득점
  '도안 리쓰': [70, 80, 10, 50, 65, 75, 'styled'], // RW · 근사: 왼발 슈팅·활동량
  '필리프 린하르트': [60, 15, 80, 70, 40, 30, 'styled'], // CB · 근사
  '막시밀리안 에게슈타인': [80, 60, 20, 65, 25, 35, 'styled'], // CM · 근사
  '빈첸초 그리포': [75, 92, 5, 20, 75, 75, 'styled'], // LW · 근거: 세트피스·페널티 키커
  '사노 가이슈': [65, 45, 30, 85, 30, 35, 'styled'], // CDM · 근사: 볼 회수
  '나딤 아미리': [70, 75, 15, 45, 65, 70, 'styled'], // CAM · 근사: 마인츠 득점
  '옌스 스타게': [60, 60, 55, 55, 70, 60, 'styled'], // CM · 근사: 박스 침투 득점
  '로마노 슈미트': [70, 70, 15, 40, 55, 55, 'styled'], // CAM · 근사
  '빅터 보니페이스': [35, 50, 60, 20, 70, 75, 'styled'], // ST · 근사: 피지컬, 부상
  '이타쿠라 고': [75, 30, 70, 65, 30, 25, 'styled'], // CB · 근사
  '팀 클라인디엔스트': [30, 35, 90, 25, 80, 70, 'styled'], // ST · 근사: 공중볼
  '막시밀리안 아르놀트': [85, 85, 15, 55, 40, 65, 'styled'], // CM · 근사: 왼발 세트피스
  '크리스티안 에릭센': [85, 92, 10, 30, 45, 70, 'styled'], // CAM · 근사: 키패스·중거리
  '모하메드 아무라': [45, 65, 30, 30, 70, 75, 'styled'], // ST · 근사: 침투·드리블
  '요나스 빈': [55, 70, 65, 30, 70, 65, 'styled'], // ST · 근사
  '디오구 레이트': [65, 15, 75, 75, 20, 20, 'styled'], // CB · 근사
  '오잔 카박': [65, 20, 80, 70, 35, 30, 'styled'], // CB · 근사
  '안드레이 크라마리치': [65, 75, 30, 20, 80, 80, 'styled'], // ST · 근거: 호펜하임 득점원
  "Han-Beom Lee": [88, 47, 84, 29, 75, 30, 'searched'], // 2026/2027 Belgian Pro League · 637분 · https://www.fotmob.com/players/1232253
  "Hugo Siquet": [95, 99, 63, 18, 65, 77, 'searched'], // 2026/2027 Belgian Pro League · 167분 · https://www.fotmob.com/players/1202888
  "브랜든 메켈레": [92, 51, 68, 43, 89, 84, 'searched'], // 2026/2027 Belgian Pro League · 1170분 · https://www.fotmob.com/players/445873
  "조르네 스필리어스": [99, 63, 1, 45, 0, 15, 'searched'], // 2026/2027 Belgian Pro League · 583분 · https://www.fotmob.com/players/1233418
  "Kyriani Sabbe": [100, 76, 7, 18, 78, 76, 'searched'], // 2026/2027 Belgian Pro League · 933분 · https://www.fotmob.com/players/1227590
  "호아킨 세이스": [79, 67, 41, 37, 48, 26, 'searched'], // 2026/2027 Belgian Pro League · 1159분 · https://www.fotmob.com/players/1489449
  "Freddie Potts": [81, 25, 69, 62, 26, 14, 'searched'], // 2026/2027 Belgian Pro League · 1068분 · https://www.fotmob.com/players/1206287
  "Hugo Vetlesen": [63, 68, 35, 75, 82, 76, 'searched'], // 2026/2027 Belgian Pro League · 932분 · https://www.fotmob.com/players/837064
  "Cheveyo Tsawa": [55, 77, 49, 80, 0, 49, 'searched'], // 2026/2027 Belgian Pro League · 175분 · https://www.fotmob.com/players/1612843
  "한스 파나컨": [96, 88, 74, 9, 85, 65, 'searched'], // 2026/2027 Belgian Pro League · 1073분 · https://www.fotmob.com/players/203666
  "Milan Robberechts": [92, 63, 33, 99, 44, 87, 'searched'], // 2026/2027 First Division B · 613분 · https://www.fotmob.com/players/1355523
  "Nicolò Tresoldi": [58, 57, 52, 21, 98, 95, 'searched'], // 2026/2027 Belgian Pro League · 1025분 · https://www.fotmob.com/players/1334552
  "Carlos Forbs": [68, 89, 6, 37, 67, 47, 'searched'], // 2026/2027 Belgian Pro League · 994분 · https://www.fotmob.com/players/1186529
  "Jan Virgili": [30, 12, 38, 19, 49, 47, 'searched'], // 2026/2027 Belgian Pro League · 483분 · https://www.fotmob.com/players/1690093
  "Romeo Vermant": [84, 24, 74, 88, 92, 97, 'searched'], // 2026/2027 Belgian Pro League · 327분 · https://www.fotmob.com/players/1178453
  "Mamadou Diakhon": [76, 85, 5, 2, 22, 90, 'searched'], // 2026/2027 Belgian Pro League · 439분 · https://www.fotmob.com/players/1484998
  "Félix Lemaréchal": [98, 88, 19, 93, 46, 55, 'searched'], // 2026/2027 Belgian Pro League · 443분 · https://www.fotmob.com/players/1284071
  "Villads Nielsen": [100, 75, 11, 52, 0, 32, 'searched'], // 2026 Eliteserien · 460분 · https://www.fotmob.com/players/1436937
  "Odin Lurås Bjørtuft": [100, 20, 47, 14, 33, 81, 'searched'], // 2026 Eliteserien · 2459분 · https://www.fotmob.com/players/917774
  "Haitam Aleesami": [100, 56, 65, 45, 96, 49, 'searched'], // 2026 Eliteserien · 1289분 · https://www.fotmob.com/players/215158
  "Jostein Gundersen": [96, 8, 50, 61, 0, 4, 'searched'], // 2026 Eliteserien · 833분 · https://www.fotmob.com/players/540929
  "프레드리크 안드레 비에르칸": [99, 48, 3, 36, 86, 43, 'searched'], // 2026 Eliteserien · 1514분 · https://www.fotmob.com/players/630228
  "Fredrik Sjøvold": [98, 83, 7, 29, 89, 53, 'searched'], // 2026 Eliteserien · 2404분 · https://www.fotmob.com/players/1281021
  "Isak Dybvik Määttä": [98, 30, 6, 8, 64, 90, 'searched'], // 2026 Eliteserien · 1248분 · https://www.fotmob.com/players/1037037
  "파트리크 베르그": [87, 82, 6, 45, 42, 85, 'searched'], // 2026 Eliteserien · 2240분 · https://www.fotmob.com/players/530635
  "Sondre Auklend": [70, 60, 15, 19, 75, 81, 'searched'], // 2026 Eliteserien · 1808분 · https://www.fotmob.com/players/1160076
  "Ulrik Saltnes": [15, 86, 84, 57, 0, 93, 'searched'], // 2026 Eliteserien · 516분 · https://www.fotmob.com/players/310763
  "Joshua Kitolano": [30, 63, 18, 41, 73, 54, 'searched'], // 2026 Eliteserien · 248분 · https://www.fotmob.com/players/902675
  "Sondre Brunstad Fet": [19, 73, 17, 29, 90, 71, 'searched'], // 2026 Eliteserien · 1836분 · https://www.fotmob.com/players/540975
  "Magnus Bech Riisnæs": [100, 88, 78, 86, 85, 69, 'searched'], // 2026 Eliteserien · 48분 · https://www.fotmob.com/players/1126421
  "Håkon Evjen": [23, 66, 4, 33, 100, 86, 'searched'], // 2026 Eliteserien · 753분 · https://www.fotmob.com/players/632870
  "옌스 페테르 하우게": [100, 85, 4, 26, 85, 56, 'searched'], // 2026 Eliteserien · 1731분 · https://www.fotmob.com/players/741397
  "Ole Blomberg": [67, 77, 63, 25, 84, 14, 'searched'], // 2026 Eliteserien · 2104분 · https://www.fotmob.com/players/1086551
  "Ola Brynhildsen": [88, 36, 11, 39, 36, 76, 'searched'], // 2026 Eliteserien · 1075분 · https://www.fotmob.com/players/837066
  "Andreas Helmersen": [31, 47, 77, 93, 99, 97, 'searched'], // 2026 Eliteserien · 1127분 · https://www.fotmob.com/players/615292
  "Joel Mvuka": [98, 59, 0, 69, 43, 9, 'searched'], // 2026 Eliteserien · 160분 · https://www.fotmob.com/players/1049665
  "Miguel Freckleton": [95, 94, 69, 66, 65, 52, 'searched'], // 2026/2027 Bundesliga · 336분 · https://www.fotmob.com/players/1420822
  "Xavier Mbuyamba": [57, 75, 55, 38, 98, 98, 'searched'], // 2026/2027 Bundesliga · 1195분 · https://www.fotmob.com/players/979963
  "안드레스 안드라데": [81, 99, 36, 16, 56, 97, 'searched'], // 2026/2027 Bundesliga · 945분 · https://www.fotmob.com/players/688449
  "Manoël Verhaeghe": [5, 8, 17, 19, 56, 10, 'searched'], // 2026/2027 Bundesliga · 70분 · https://www.fotmob.com/players/1863042
  "Daniel Elfadli": [17, 7, 14, 52, 0, 24, 'searched'], // 2026/2027 Bundesliga · 255분 · https://www.fotmob.com/players/1383070
  "Yvan Dibango": [75, 56, 12, 30, 0, 47, 'searched'], // 2026/2027 Bundesliga · 555분 · https://www.fotmob.com/players/1254266
  "Alemão": [74, 72, 56, 84, 38, 96, 'searched'], // 2026/2027 Bundesliga · 1169분 · https://www.fotmob.com/players/1437941
  "George Bello": [16, 77, 30, 3, 0, 81, 'searched'], // 2026/2027 Bundesliga · 625분 · https://www.fotmob.com/players/953995
  "Melayro Bogarde": [68, 80, 65, 76, 46, 25, 'searched'], // 2026/2027 Bundesliga · 850분 · https://www.fotmob.com/players/1108604
  "Kryštof Daněk": [49, 82, 50, 37, 57, 29, 'searched'], // 2026/2027 Bundesliga · 471분 · https://www.fotmob.com/players/1118147
  "Robert Ljubičić": [48, 84, 34, 23, 98, 84, 'searched'], // 2026/2027 Bundesliga · 900분 · https://www.fotmob.com/players/939430
  "알레산드로 쇠프": [88, 71, 36, 13, 94, 63, 'searched'], // 2026/2027 Bundesliga · 357분 · https://www.fotmob.com/players/461357
  "Kasper Jørgensen": [11, 74, 7, 3, 97, 100, 'searched'], // 2026/2027 Bundesliga · 804분 · https://www.fotmob.com/players/1029360
  "Florian Flecker": [35, 86, 1, 38, 100, 99, 'searched'], // 2026/2027 Bundesliga · 479분 · https://www.fotmob.com/players/619687
  "Sascha Horvath": [65, 100, 2, 5, 42, 52, 'searched'], // 2026/2027 Bundesliga · 1074분 · https://www.fotmob.com/players/426726
  "Samuel Adeniran": [47, 40, 71, 59, 91, 97, 'searched'], // 2026/2027 Bundesliga · 516분 · https://www.fotmob.com/players/1188855
  "Moses Usor": [98, 99, 8, 61, 78, 95, 'searched'], // 2026/2027 Bundesliga · 714분 · https://www.fotmob.com/players/1366348
  "사샤 칼라이지치": [95, 98, 84, 96, 69, 89, 'searched'], // 2026/2027 Bundesliga · 499분 · https://www.fotmob.com/players/858198
  "Christoph Lang": [95, 83, 6, 69, 92, 68, 'searched'], // 2026/2027 Bundesliga · 735분 · https://www.fotmob.com/players/1232205
  "Herman Haugen": [37, 60, 89, 22, 96, 82, 'searched'], // 2026 Eliteserien · 674분 · https://www.fotmob.com/players/1019527
  "Viljar Vevatne": [1, 25, 4, 1, 100, 52, 'searched'], // 2026 Eliteserien · 106분 · https://www.fotmob.com/players/444253
  "Henrik Heggheim": [40, 41, 94, 99, 100, 81, 'searched'], // 2026 Eliteserien · 2076분 · https://www.fotmob.com/players/1163230
  "Gianni Stensness": [76, 72, 67, 47, 99, 96, 'searched'], // 2026 Eliteserien · 2340분 · https://www.fotmob.com/players/1029026
  "Sondre Bjørshol": [94, 14, 100, 100, 94, 93, 'searched'], // 2026 Eliteserien · 396분 · https://www.fotmob.com/players/538580
  "Anders Bærtelsen": [96, 63, 85, 73, 0, 97, 'searched'], // 2026 Eliteserien · 513분 · https://www.fotmob.com/players/935392
  "Vetle Auklend": [93, 84, 73, 70, 0, 40, 'searched'], // 2026 Eliteserien · 954분 · https://www.fotmob.com/players/1585827
  "헨리크 팔케네르": [81, 48, 93, 89, 90, 64, 'searched'], // 2026 Eliteserien · 1769분 · https://www.fotmob.com/players/1110550
  "Jesper Daland": [29, 18, 54, 17, 0, 62, 'searched'], // 2026 Eliteserien · 314분 · https://www.fotmob.com/players/633094
  "Kristoffer Haugen": [75, 83, 62, 44, 95, 69, 'searched'], // 2026 Eliteserien · 1594분 · https://www.fotmob.com/players/313128
  "Kristoffer Askildsen": [53, 38, 60, 59, 82, 81, 'searched'], // 2026 Eliteserien · 1989분 · https://www.fotmob.com/players/964535
  "조 벨": [69, 27, 48, 84, 0, 24, 'searched'], // 2026 Eliteserien · 1428분 · https://www.fotmob.com/players/848345
  "Henrik Rørvik Bjørdal": [57, 95, 89, 39, 77, 88, 'searched'], // 2026 Eliteserien · 2115분 · https://www.fotmob.com/players/440313
  "Amin Ćosić": [49, 97, 10, 10, 93, 99, 'searched'], // 2026 Eliteserien · 203분 · https://www.fotmob.com/players/1751162
  "Simen Kvia-Egeskog": [6, 55, 27, 8, 99, 72, 'searched'], // 2026 Eliteserien · 1821분 · https://www.fotmob.com/players/1267374
  "Tobias Moi": [47, 48, 70, 37, 38, 56, 'searched'], // 2026 Eliteserien · 1251분 · https://www.fotmob.com/players/1636182
  "Jakob Segadal Hansen": [24, 4, 79, 69, 0, 0, 'searched'], // 2026 Eliteserien · 218분 · https://www.fotmob.com/players/1376699
  "Zlatko Tripić": [99, 100, 31, 16, 86, 39, 'searched'], // 2026 Eliteserien · 2206분 · https://www.fotmob.com/players/279191
  "Romano Postema": [11, 53, 16, 7, 96, 91, 'searched'], // 2026 Eliteserien · 96분 · https://www.fotmob.com/players/1069826
  "Peter Christiansen": [16, 44, 16, 58, 94, 78, 'searched'], // 2026 Eliteserien · 2400분 · https://www.fotmob.com/players/955759
  "Erik Botheim": [38, 55, 40, 15, 84, 54, 'searched'], // 2026 Eliteserien · 848분 · https://www.fotmob.com/players/741561
  "Niklas Fuglestad": [58, 66, 55, 55, 92, 93, 'searched'], // 2026 Eliteserien · 795분 · https://www.fotmob.com/players/1636186
  "Harold Moukoudi": [44, 5, 54, 9, 93, 85, 'searched'], // 2026/2027 Super League · 990분 · https://www.fotmob.com/players/637737
  "Stavros Pilios": [51, 74, 26, 22, 53, 56, 'searched'], // 2026/2027 Super League · 980분 · https://www.fotmob.com/players/1015750
  "Lazaros Rota": [76, 55, 33, 55, 0, 47, 'searched'], // 2026/2027 Super League · 762분 · https://www.fotmob.com/players/949866
  "Martin Georgiev": [65, 17, 33, 94, 96, 4, 'searched'], // 2026/2027 Super League · 48분 · https://www.fotmob.com/players/1295674
  "Charalambos Lykogiannis": [82, 96, 92, 41, 0, 55, 'searched'], // 2026/2027 Super League · 10분 · https://www.fotmob.com/players/395914
  "Filipe Relvas": [86, 29, 58, 19, 52, 56, 'searched'], // 2026/2027 Super League · 990분 · https://www.fotmob.com/players/1285815
  "Kaan Kairinen": [85, 37, 40, 52, 0, 8, 'searched'], // 2026/2027 Super League · 248분 · https://www.fotmob.com/players/547454
  "Mijat Gaćinović": [35, 81, 38, 84, 74, 97, 'searched'], // 2026/2027 Super League · 347분 · https://www.fotmob.com/players/448859
  "아부바카리 코이타": [16, 69, 7, 22, 97, 100, 'searched'], // 2026/2027 Super League · 666분 · https://www.fotmob.com/players/725695
  "Lovro Majer": [93, 82, 53, 89, 33, 30, 'searched'], // 2026/2027 Super League · 699분 · https://www.fotmob.com/players/762721
  "Kervin Arriaga": [86, 26, 98, 87, 63, 55, 'searched'], // 2026/2027 Super League · 140분 · https://www.fotmob.com/players/839750
  "러즈반 마린": [92, 96, 20, 23, 79, 79, 'searched'], // 2026/2027 Super League · 784분 · https://www.fotmob.com/players/574844
  "Petros Mantalos": [95, 100, 36, 49, 71, 86, 'searched'], // 2026/2027 Super League · 326분 · https://www.fotmob.com/players/184639
  "Milán Vitális": [68, 57, 16, 63, 77, 62, 'searched'], // 2026/2027 Super League · 589분 · https://www.fotmob.com/players/1197823
  "Dereck Kutesa": [20, 72, 22, 91, 33, 27, 'searched'], // 2026/2027 Super League · 133분 · https://www.fotmob.com/players/617396
  "Luka Jović": [24, 37, 62, 8, 83, 70, 'searched'], // 2026/2027 Super League · 863분 · https://www.fotmob.com/players/463291
  "올렉산드르 주브코우": [74, 89, 24, 24, 48, 81, 'searched'], // 2026/2027 Super League · 199분 · https://www.fotmob.com/players/655636
  "버르거 버르너바시": [44, 62, 97, 69, 89, 58, 'searched'], // 2026/2027 Super League · 672분 · https://www.fotmob.com/players/796504
  "João Mário": [97, 64, 41, 63, 73, 15, 'searched'], // 2026/2027 Super League · 54분 · https://www.fotmob.com/players/300916
  "Zine": [93, 68, 43, 86, 63, 97, 'searched'], // 2026/2027 Super League · 345분 · https://www.fotmob.com/players/1106943
  "Stepán Chaloupek": [23, 81, 55, 81, 100, 98, 'searched'], // 2026/2027 1. Liga · 619분 · https://www.fotmob.com/players/1288146
  "Tomás Holeš": [60, 95, 40, 20, 65, 76, 'searched'], // 2026/2027 1. Liga · 1145분 · https://www.fotmob.com/players/306168
  "다비트 지마": [12, 57, 60, 33, 74, 69, 'searched'], // 2026/2027 1. Liga · 1081분 · https://www.fotmob.com/players/1085401
  "Ange N'Guessan": [31, 77, 40, 59, 79, 73, 'searched'], // 2026/2027 1. Liga · 658분 · https://www.fotmob.com/players/1421040
  "Tomás Vlček": [24, 57, 38, 46, 0, 13, 'searched'], // 2026/2027 1. Liga · 766분 · https://www.fotmob.com/players/979540
  "Mikulás Konečný": [43, 49, 70, 52, 0, 68, 'searched'], // 2026/2027 1. Liga · 592분 · https://www.fotmob.com/players/1405567
  "Oskar Kubiak": [23, 54, 76, 46, 90, 97, 'searched'], // 2026/2027 1. Liga · 445분 · https://www.fotmob.com/players/1782189
  "Samuel Isife": [76, 92, 84, 76, 62, 87, 'searched'], // 2026/2027 1. Liga · 629분 · https://www.fotmob.com/players/1744791
  "Mubarak Suleiman": [92, 74, 92, 94, 90, 98, 'searched'], // 2026/2027 1. Liga · 887분 · https://www.fotmob.com/players/1840847
  "David Moses": [31, 52, 18, 79, 38, 35, 'searched'], // 2026/2027 1. Liga · 455분 · https://www.fotmob.com/players/1509423
  "Lukás Provod": [93, 67, 92, 59, 46, 90, 'searched'], // 2026/2027 1. Liga · 660분 · https://www.fotmob.com/players/791682
  "Toumani Diakité": [7, 20, 77, 46, 70, 76, 'searched'], // 2026/2027 1. Liga · 117분 · https://www.fotmob.com/players/1781770
  "미할 사딜레크": [53, 96, 46, 30, 49, 62, 'searched'], // 2026/2027 1. Liga · 1335분 · https://www.fotmob.com/players/806551
  "Ivan Schranz": [8, 44, 98, 52, 73, 72, 'searched'], // 2026/2027 1. Liga · 166분 · https://www.fotmob.com/players/308841
  "Wiktor Nowak": [8, 69, 77, 46, 91, 91, 'searched'], // 2026/2027 1. Liga · 1112분 · https://www.fotmob.com/players/1395322
  "Pavel Kačor": [49, 88, 19, 19, 94, 91, 'searched'], // 2026/2027 1. Liga · 415분 · https://www.fotmob.com/players/1585595
  "다비트 유라세크": [29, 94, 13, 3, 91, 89, 'searched'], // 2026/2027 1. Liga · 547분 · https://www.fotmob.com/players/1247323
  "Jakub Kolísek": [1, 14, 0, 1, 79, 1, 'searched'], // 2026/2027 1. Liga · 46분 · https://www.fotmob.com/players/1647596
  "Danijel Šturm": [41, 81, 21, 20, 84, 65, 'searched'], // 2026/2027 1. Liga · 748분 · https://www.fotmob.com/players/1270718
  "모이미르 히틸": [42, 94, 65, 12, 89, 65, 'searched'], // 2026/2027 1. Liga · 786분 · https://www.fotmob.com/players/988769
  "Adonija Ouanda": [8, 34, 70, 69, 86, 79, 'searched'], // 2026/2027 1. Liga · 181분 · https://www.fotmob.com/players/1893761
  "Emmanuel Ayaosi": [52, 92, 67, 51, 68, 60, 'searched'], // 2026/2027 1. Liga · 1063분 · https://www.fotmob.com/players/1327747
  "Tomás Chorý": [70, 83, 91, 79, 94, 94, 'searched'], // 2026/2027 1. Liga · 485분 · https://www.fotmob.com/players/523217
  "Samuel Kozlovský": [86, 50, 85, 61, 61, 29, 'searched'], // 2026/2027 1. Liga · 664분 · https://www.fotmob.com/players/949877
  "케빈 비머": [98, 97, 5, 8, 0, 26, 'searched'], // 2026/2027 1. Liga · 778분 · https://www.fotmob.com/players/264221
  "Kenan Bajrič": [66, 90, 10, 7, 78, 39, 'searched'], // 2026/2027 1. Liga · 995분 · https://www.fotmob.com/players/315814
  "Svetozar Marković": [31, 17, 18, 5, 81, 9, 'searched'], // 2026/2027 1. Liga · 940분 · https://www.fotmob.com/players/922722
  "세사르 블랙맨": [35, 54, 44, 12, 71, 35, 'searched'], // 2026/2027 1. Liga · 686분 · https://www.fotmob.com/players/888966
  "Sahmkou Camara": [77, 85, 44, 73, 0, 2, 'searched'], // 2026/2027 1. Liga · 161분 · https://www.fotmob.com/players/1513367
  "Sandro Cruz": [60, 51, 61, 52, 0, 34, 'searched'], // 2026/2027 1. Liga · 770분 · https://www.fotmob.com/players/1045565
  "Peter Pokorný": [54, 10, 59, 91, 22, 33, 'searched'], // 2026/2027 1. Liga · 993분 · https://www.fotmob.com/players/951951
  "Rahim Ibrahim": [15, 48, 67, 43, 94, 75, 'searched'], // 2026/2027 1. Liga · 693분 · https://www.fotmob.com/players/1239580
  "Artur Gajdoš": [78, 76, 10, 44, 21, 23, 'searched'], // 2026/2027 1. Liga · 825분 · https://www.fotmob.com/players/1201843
  "Jurij Medveděv": [65, 41, 56, 46, 60, 38, 'searched'], // 2026/2027 1. Liga · 125분 · https://www.fotmob.com/players/629539
  "Alen Mustafić": [56, 27, 75, 75, 44, 21, 'searched'], // 2026/2027 1. Liga · 541분 · https://www.fotmob.com/players/949092
  "크리스티안 마르티네스": [51, 64, 25, 11, 65, 14, 'searched'], // 2026/2027 1. Liga · 404분 · https://www.fotmob.com/players/727101
  "Danylo Ignatenko": [96, 51, 91, 94, 0, 60, 'searched'], // 2026/2027 1. Liga · 453분 · https://www.fotmob.com/players/630472
  "마쓰오카 다이키": [33, 39, 67, 39, 88, 91, 'searched'], // 2026/2027 1. Liga · 889분 · https://www.fotmob.com/players/1023982
  "Mykola Kukharevych": [3, 14, 14, 6, 64, 4, 'searched'], // 2026/2027 1. Liga · 80분 · https://www.fotmob.com/players/1178468
  "Nino Marcelli": [53, 86, 14, 30, 14, 84, 'searched'], // 2026/2027 1. Liga · 528분 · https://www.fotmob.com/players/1449716
  "Tigran Barseghyan": [72, 89, 76, 22, 88, 96, 'searched'], // 2026/2027 1. Liga · 897분 · https://www.fotmob.com/players/552700
  "Roman Čerepkai": [99, 100, 53, 39, 77, 81, 'searched'], // 2026/2027 1. Liga · 243분 · https://www.fotmob.com/players/1338948
  "Alasana Yirajang": [14, 42, 12, 2, 78, 42, 'searched'], // 2026/2027 1. Liga · 247분 · https://www.fotmob.com/players/1614857
  "Suleiman Camara": [17, 22, 34, 32, 51, 56, 'searched'], // 2026/2027 1. Liga · 541분 · https://www.fotmob.com/players/1206542
  "Alexej Maroš": [27, 42, 59, 14, 47, 77, 'searched'], // 2026/2027 1. Liga · 532분 · https://www.fotmob.com/players/1557209
  "Adam Griger": [4, 17, 47, 25, 15, 16, 'searched'], // 2026/2027 1. Liga · 497분 · https://www.fotmob.com/players/1174724
  "안드라시 슈포라르": [48, 70, 38, 8, 93, 88, 'searched'], // 2026/2027 1. Liga · 736분 · https://www.fotmob.com/players/338136
  '다빈손 산체스': [60, 10, 85, 75, 45, 35, 'styled'], // CB · 근거: 공중볼
  '에렌 엘말르': [65, 55, 30, 60, 25, 25, 'styled'], // LB · 근사
  '일카이 귄도안': [85, 80, 15, 45, 65, 60, 'styled'], // CM · 근거: 박스 침투 타이밍
  '마리오 르미나': [70, 40, 50, 75, 20, 25, 'styled'], // CM · 근사
  "르로이 사네": [91, 64, 10, 30, 27, 19, 'searched'], // 26-27 쉬페르리그 510분, AM/W 대비: 터치 346·기회창출 13·공중볼 1·수비기여 12·xG 1.70·0골·슈팅 12 · https://www.fotmob.com/players/530859
  "하파엘 레앙": [99, 87, 24, 6, 30, 80, 'searched'], // 26-27 쉬페르리그(갈라타사라이) 447분, FW 대비: 터치 302·기회창출 9·공중볼 2·수비기여 7·xG 3.50·2골·슈팅 23 · https://www.fotmob.com/players/848844
  "빅터 오시멘": [22, 59, 66, 35, 97, 100, 'searched'], // 26-27 쉬페르리그 555분, FW 대비: 터치 191·기회창출 9·공중볼 27·수비기여 6·xG 7.33·9골·슈팅 57 · https://www.fotmob.com/players/687681
  '넬송 세메두': [70, 55, 25, 60, 15, 20, 'styled'], // RB · 근사: 스피드
  '밀란 슈크리니아르': [65, 15, 80, 70, 40, 35, 'styled'], // CB · 근거: 페네르바체 주전
  '마르코 아센시오': [70, 80, 15, 20, 75, 85, 'styled'], // CAM · 근거: 왼발 슈팅, 25-26 튀르키예
  '로멜루 루카쿠': [50, 70, 75, 15, 75, 70, 'recalled'], // ST · 근거: 24-25 세리에A 14골 10도움, 25-26 부상
  "모하메드 살라": [79, 97, 11, 3, 97, 88, 'searched'], // 26-27 쉬페르리그(트라브존스포르) 1093분, AM/W 대비: 터치 727·기회창출 47·공중볼 2·수비기여 14·xG 6.48·9골·슈팅 35 · https://www.fotmob.com/players/292462
  '오르쿤 쾨크취': [85, 85, 35, 60, 75, 80, 'styled'], // CM · 근거: 벤피카·베식타시 득점형 미드필더
  '윌프레드 은디디': [65, 40, 55, 92, 25, 30, 'styled'], // CDM · 근거: 인터셉트 많음
  '하파 시우바': [65, 70, 10, 25, 80, 75, 'styled'], // CAM · 근거: 베식타시 득점
  '폴 오누아추': [20, 25, 98, 10, 85, 75, 'styled'], // ST · 근사: 201cm 헤더
  "뤼츠하럴 헤이르트라위다": [52, 81, 2, 5, 40, 63, 'searched'], // 2026/2027 Eredivisie · 794분 · https://www.fotmob.com/players/881640
  "Yarek Gąsiorowski": [87, 25, 38, 31, 54, 20, 'searched'], // 2026/2027 Eredivisie · 213분 · https://www.fotmob.com/players/1506480
  "아르만도 오비스포": [74, 64, 74, 22, 62, 83, 'searched'], // 2026/2027 Eredivisie · 1132분 · https://www.fotmob.com/players/794244
  "Ryan Flamingo": [99, 49, 82, 71, 94, 89, 'searched'], // 2026/2027 Eredivisie · 526분 · https://www.fotmob.com/players/1386551
  "서지뇨 데스트": [89, 60, 11, 4, 81, 80, 'searched'], // 2026/2027 Eredivisie · 1090분 · https://www.fotmob.com/players/892816
  "Mauro Júnior": [100, 69, 34, 43, 75, 80, 'searched'], // 2026/2027 Eredivisie · 1030분 · https://www.fotmob.com/players/873556
  "Filip Kostić": [62, 88, 53, 41, 96, 88, 'searched'], // 2026/2027 Eredivisie · 498분 · https://www.fotmob.com/players/281012
  "Kilian Sildillia": [97, 82, 96, 86, 98, 89, 'searched'], // 2026/2027 Eredivisie · 80분 · https://www.fotmob.com/players/1124533
  "파울 바너": [52, 66, 21, 24, 76, 76, 'searched'], // 2026/2027 Eredivisie · 483분 · https://www.fotmob.com/players/1327149
  "휘스 틸": [18, 56, 70, 22, 89, 48, 'searched'], // 2026/2027 Eredivisie · 1031분 · https://www.fotmob.com/players/774947
  "Sven Mijnans": [89, 83, 55, 59, 98, 93, 'searched'], // 2026/2027 Eredivisie · 759분 · https://www.fotmob.com/players/1035643
  "Kodai Sano": [86, 79, 65, 59, 67, 70, 'searched'], // 2026/2027 Eredivisie · 1093분 · https://www.fotmob.com/players/1337282
  "이반 페리시치": [94, 84, 94, 88, 82, 47, 'searched'], // 2026/2027 Eredivisie · 726분 · https://www.fotmob.com/players/163670
  "Ruben van Bommel": [85, 85, 96, 81, 90, 89, 'searched'], // 2026/2027 Eredivisie · 892분 · https://www.fotmob.com/players/1359970
  "리카르도 페피": [30, 67, 22, 7, 95, 90, 'searched'], // 2026/2027 Eredivisie · 587분 · https://www.fotmob.com/players/1036401
  "알라산 플레아": [86, 94, 14, 2, 54, 34, 'searched'], // 2026/2027 Eredivisie · 22분 · https://www.fotmob.com/players/294859
  "에스미르 바이라크타레비치": [79, 79, 22, 28, 51, 70, 'searched'], // 2026/2027 Eredivisie · 495분 · https://www.fotmob.com/players/1346860
  "데니스 만": [56, 48, 78, 31, 89, 72, 'searched'], // 2026/2027 Eredivisie · 109분 · https://www.fotmob.com/players/805767
  "Sam Lammers": [83, 96, 69, 22, 32, 83, 'searched'], // 2026/2027 Eredivisie · 31분 · https://www.fotmob.com/players/665164
  "Amir Bouhamdi": [85, 72, 83, 91, 76, 84, 'searched'], // 2026/2027 Eredivisie · 198분 · https://www.fotmob.com/players/1834912
  "와타나베 쓰요시": [80, 90, 70, 23, 65, 79, 'searched'], // 2026/2027 Eredivisie · 880분 · https://www.fotmob.com/players/1023887
  "제리 신트쥐스터": [76, 30, 47, 39, 0, 23, 'searched'], // 2026/2027 Eredivisie · 664분 · https://www.fotmob.com/players/611831
  "Javi López": [82, 32, 18, 57, 47, 60, 'searched'], // 2026/2027 Eredivisie · 597분 · https://www.fotmob.com/players/1159181
  "Mats Deijl": [38, 36, 60, 24, 53, 24, 'searched'], // 2026/2027 Eredivisie · 25분 · https://www.fotmob.com/players/630494
  "Thijs Kraaijeveld": [74, 87, 39, 11, 0, 39, 'searched'], // 2026/2027 Eredivisie · 386분 · https://www.fotmob.com/players/1553376
  "Givairo Read": [83, 57, 0, 34, 76, 91, 'searched'], // 2026/2027 Eredivisie · 1201분 · https://www.fotmob.com/players/1351133
  "Mika Mármol": [98, 96, 7, 42, 50, 33, 'searched'], // 2026/2027 Eredivisie · 1231분 · https://www.fotmob.com/players/1225450
  "Gjivai Zechiël": [61, 90, 7, 8, 93, 87, 'searched'], // 2026/2027 Eredivisie · 1141분 · https://www.fotmob.com/players/1523822
  "Luciano Valente": [85, 91, 4, 5, 90, 80, 'searched'], // 2026/2027 Eredivisie · 1129분 · https://www.fotmob.com/players/1256180
  "Sem Steijn": [6, 99, 1, 1, 100, 100, 'searched'], // 2026/2027 Eredivisie · 259분 · https://www.fotmob.com/players/947898
  "Oussama Targhalline": [93, 64, 46, 73, 21, 14, 'searched'], // 2026/2027 Eredivisie · 796분 · https://www.fotmob.com/players/1228273
  "Charles Vanhoutte": [85, 44, 82, 65, 22, 22, 'searched'], // 2026/2027 Eredivisie · 1023분 · https://www.fotmob.com/players/952057
  "Gonçalo Borges": [29, 89, 19, 49, 87, 84, 'searched'], // 2026/2027 Eredivisie · 52분 · https://www.fotmob.com/players/1080520
  "리스 넬슨": [91, 80, 0, 28, 32, 67, 'searched'], // 2026/2027 Eredivisie · 81분 · https://www.fotmob.com/players/748382
  "Nacho Ferri": [54, 34, 86, 72, 51, 59, 'searched'], // 2026/2027 Eredivisie · 828분 · https://www.fotmob.com/players/1382019
  "Tobias van den Elshout": [41, 11, 41, 90, 60, 88, 'searched'], // 2026/2027 Eredivisie · 138분 · https://www.fotmob.com/players/1692856
  "아니스 하지 무사": [89, 93, 9, 3, 91, 84, 'searched'], // 2026/2027 Eredivisie · 1066분 · https://www.fotmob.com/players/1576876
  "Gaoussou Diarra": [63, 29, 90, 92, 99, 100, 'searched'], // 2026/2027 Eredivisie · 427분 · https://www.fotmob.com/players/1675966
  '요시프 슈탈로': [78, 30, 72, 58, 30, 20, 'styled'], // CB · 근사
  '스티븐 베르하위스': [75, 85, 15, 30, 70, 75, 'styled'], // CAM · 근사: 아약스 세트피스
  '케니스 테일러': [75, 65, 30, 60, 55, 55, 'styled'], // CM · 근사: 왼발 운반
  '다비 클라선': [60, 60, 30, 40, 65, 55, 'styled'], // CM · 근사: 박스 침투
  '스벤 미나스': [70, 75, 15, 35, 70, 70, 'styled'], // CAM · 근사: 득점 가담
  '브라이언 브로베이': [30, 35, 70, 30, 70, 70, 'styled'], // ST · 근거: 몸싸움
  '바우트 베르호르스트': [30, 40, 90, 25, 70, 65, 'styled'], // ST · 근사: 공중볼
  "앙투안 그리즈만": [99, 98, 16, 60, 80, 57, 'searched'], // 2026 MLS(올랜도 시티) 1690분, FW 대비: 터치 1179·기회창출 44·공중볼 13·수비기여 51·xG 8.80·14골·슈팅 56 · https://www.fotmob.com/players/184138
  '로드리고 데 폴': [85, 80, 15, 70, 30, 55, 'styled'], // CM · 근거: MLS 이적, 활동량·전진패스
  '토마스 뮐러': [60, 92, 45, 40, 70, 55, 'styled'], // CAM · 근거: 25 MLS 이적, 공간 침투
  '하니 무크타르': [80, 95, 10, 25, 80, 75, 'styled'], // CAM · 근거: MLS 도움·득점 최상위권
  '리키 푸치': [85, 80, 5, 40, 45, 55, 'styled'], // CM · 근사: 패스·드리블
  '에밀 포르스베리': [75, 80, 10, 25, 65, 70, 'styled'], // CAM · 근사
  "리오넬 메시": [90, 90, 12, 2, 100, 100, 'searched'], // 2026 MLS 2844분, AM/W 대비: 터치 2002·기회창출 78·xG 21.52·26골·슈팅 187 · https://www.fotmob.com/players/30981
  "손흥민": [91, 99, 2, 2, 35, 87, 'searched'], // 2026 MLS(LAFC) 2801분, FW 대비: 터치 1471·기회창출 71·공중볼 3·수비기여 32·xG 11.27·9골·슈팅 116 · https://www.fotmob.com/players/212867
  '드니 부앙가': [55, 75, 15, 15, 95, 92, 'styled'], // LW · 근거: MLS 득점 최상위
  '샘 서리지': [25, 35, 55, 20, 90, 80, 'styled'], // ST · 근거: MLS 득점 최상위권
  '에반데르': [80, 88, 15, 35, 75, 85, 'styled'], // CAM · 근거: MLS 득점·도움 상위
  '마르코 로이스': [70, 85, 10, 20, 55, 65, 'styled'], // CAM · 근사: MLS 키패스
  '디에고 로시': [50, 70, 25, 25, 75, 75, 'styled'], // ST · 근사: MLS 득점
  '가브리엘 파이상': [60, 70, 10, 25, 70, 70, 'styled'], // RW · 근사
  '마르틴 오헤다': [70, 90, 10, 25, 75, 80, 'styled'], // LW · 근사: MLS 도움 상위
  "티자니 레인더르스": [58, 89, 13, 7, 99, 98, 'searched'], // 26-27 사우디(알카디시아) 1013분, MF 대비: 터치 758·기회창출 26·공중볼 3·수비기여 28·xG 4.64·8골·슈팅 34 · https://www.fotmob.com/players/868344
  '테오 에르난데스': [80, 80, 40, 50, 75, 78, 'styled'], // LB · 근거: 공격형 풀백 득점 많음
  '칼리두 쿨리발리': [70, 25, 85, 70, 40, 35, 'styled'], // CB · 근거: 사우디, 공중볼 강함
  '이니고 마르티네스': [80, 55, 75, 55, 45, 40, 'styled'], // CB · 근거: 롱패스, 사우디
  '메리흐 데미랄': [55, 15, 85, 75, 55, 45, 'styled'], // CB · 근거: 공중볼·세트피스
  '호제르 이바녜스': [65, 20, 75, 75, 35, 30, 'styled'], // CB · 근사: 적극 수비
  '후벵 네베스': [92, 88, 20, 55, 65, 75, 'styled'], // CDM · 근거: 사우디 롱패스·중거리 슈팅·페널티
  '세르게이 밀린코비치사비치': [70, 75, 95, 50, 72, 70, 'styled'], // CM · 근거: 공중볼 최상위 미드필더
  '마르셀로 브로조비치': [90, 65, 15, 75, 30, 40, 'styled'], // CDM · 근거: 활동량·패스
  "프랑크 케시에": [21, 43, 41, 21, 89, 68, 'searched'], // 26-27 세리에A(아탈란타) 431분, MF 대비: 터치 356·기회창출 3·공중볼 3·수비기여 36·xG 2.72·2골·슈팅 11 · https://www.fotmob.com/players/579747
  '파비뉴': [75, 40, 60, 80, 25, 25, 'styled'], // CDM · 근거: 사우디
  '크리스티아누 호날두': [30, 40, 70, 3, 97, 100, 'styled'], // ST · 근거: 사우디 득점왕, 슈팅 최다권
  '카림 벤제마': [75, 80, 45, 15, 90, 85, 'recalled'], // ST · 근거: 24-25 사우디 21골, 연계 플레이
  '킹슬레 코망': [60, 85, 10, 25, 65, 65, 'styled'], // LW · 근거: 25-26 알나스르, 크로스
  '리야드 마레즈': [75, 90, 5, 10, 75, 80, 'styled'], // RW · 근거: 사우디, 왼발 기회 창출
  '이반 토니': [35, 45, 88, 15, 95, 90, 'styled'], // ST · 근거: 24-25 사우디 득점왕, 페널티
  '마테오 레테기': [25, 35, 70, 25, 95, 88, 'recalled'], // ST · 근거: 24-25 세리에A 득점왕 25골
  '주앙 펠릭스': [80, 80, 15, 15, 85, 82, 'styled'], // ST · 근거: 25-26 사우디 득점 증가
  '다르윈 누녜스': [35, 55, 60, 30, 70, 92, 'styled'], // ST · 근거: 슈팅 많고 결정력 기복
  '사디오 마네': [50, 70, 35, 40, 70, 70, 'styled'], // LW · 근거: 사우디 득점
  '살렘 알다우사리': [70, 88, 10, 30, 80, 80, 'styled'], // LW · 근거: 24-25 사우디 득점·도움 상위
  '이동경': [70, 80, 10, 35, 75, 80, 'styled'], // CAM · 근사: 왼발 슈팅
  '전진우': [55, 60, 20, 35, 85, 75, 'styled'], // LW · 근사: 25 K리그 득점 상위
  '제시 린가드': [75, 80, 10, 40, 65, 70, 'styled'], // CAM · 근사: K리그 득점·도움
  '세징야': [80, 88, 10, 25, 80, 85, 'styled'], // CAM · 근사: 대구 득점·도움 핵심
  '카메론 카터비커스': [80, 25, 80, 55, 45, 35, 'styled'], // CB · 근사: 셀틱 점유
  '키어런 티어니': [60, 60, 40, 60, 35, 35, 'styled'], // LB · 근사
  '제임스 태버니어': [75, 92, 20, 45, 90, 80, 'styled'], // RB · 근거: 풀백 득점 최상위, 페널티 키커
  '캘럼 맥그리거': [92, 60, 15, 65, 30, 40, 'styled'], // CM · 근사: 셀틱 주장, 패스 터치
  '하타테 레오': [75, 70, 15, 50, 45, 55, 'styled'], // CM · 근사: 셀틱 득점 가담
  '모하메드 디오망데': [70, 55, 25, 60, 45, 50, 'styled'], // CM · 근사
  '니콜라 라스킨': [70, 55, 30, 70, 25, 35, 'styled'], // CM · 근사
  '다닐루': [75, 35, 60, 60, 35, 30, 'styled'], // CB · 근사: 노장, 다재다능
  '레오 오르티스': [80, 35, 60, 70, 20, 20, 'styled'], // CB · 근사: 플라멩구 빌드업
  '구스타보 고메스': [65, 15, 90, 70, 70, 55, 'styled'], // CB · 근거: 파우메이라스 주장, 헤더 득점
  '레오 페레이라': [70, 20, 70, 65, 30, 25, 'styled'], // CB · 근사
  '기예르미 아라나': [70, 70, 20, 55, 35, 35, 'styled'], // LB · 근사
  '조르지안 데아라스카에타': [85, 95, 15, 30, 80, 75, 'styled'], // CAM · 근거: 25 브라질리그 득점·도움 상위
  '조르지뉴': [88, 60, 10, 55, 30, 25, 'styled'], // CDM · 근거: 플라멩구, 페널티
  '하파엘 베이가': [80, 85, 10, 25, 70, 70, 'styled'], // CAM · 근거: 파우메이라스 페널티·키패스
  '사울 니게스': [60, 55, 45, 60, 40, 45, 'styled'], // CM · 근사
  '오스카르': [80, 85, 5, 25, 35, 45, 'styled'], // CAM · 근사: 노장
  '에리크 풀가르': [70, 40, 35, 80, 15, 20, 'styled'], // CDM · 근사
  '페드루': [20, 30, 65, 10, 92, 80, 'styled'], // ST · 근거: 플라멩구 박스 안 득점
  '멤피스 데파이': [70, 85, 15, 15, 80, 85, 'styled'], // ST · 근거: 코린치앙스 득점·도움
  '비토르 호키': [40, 55, 70, 30, 85, 80, 'styled'], // ST · 근사: 파우메이라스 득점
  '루카스 모우라': [65, 75, 15, 30, 60, 60, 'styled'], // RW · 근사
  '브루누 엔히키': [55, 55, 50, 50, 70, 65, 'styled'], // LW · 근사
  '카이우 조르지': [40, 50, 50, 20, 85, 75, 'styled'], // ST · 근사: 크루제이루 득점
  '곤살로 몬티엘': [60, 55, 35, 65, 40, 35, 'styled'], // RB · 근사
  '마르코스 아쿠냐': [70, 75, 30, 75, 25, 35, 'styled'], // LB · 근사: 노장, 크로스·태클
  '루카스 마르티네스 콰르타': [70, 25, 80, 70, 50, 40, 'styled'], // CB · 근사: 적극 수비·공중볼
  '파울로 디아스': [62, 20, 74, 78, 30, 22, 'styled'], // CB · 근사
  '레안드로 파레데스': [85, 75, 20, 75, 35, 50, 'styled'], // CM · 근거: 보카 복귀, 패스·페널티
  '나초 페르난데스': [85, 85, 10, 45, 40, 50, 'styled'], // CAM · 근사: 패스
  '막시밀리아노 메사': [70, 75, 10, 40, 45, 55, 'styled'], // CAM · 근사
  '앙헬 디 마리아': [80, 95, 5, 20, 70, 80, 'styled'], // RW · 근사: 노장, 키패스·프리킥
  '미겔 메렌티엘': [45, 60, 30, 35, 70, 70, 'styled'], // ST · 근사
  '세바스티안 드리우시': [40, 50, 45, 25, 75, 70, 'styled'], // ST · 근사
  '막시 살라스': [45, 55, 30, 40, 70, 70, 'styled'], // ST · 근사
};
