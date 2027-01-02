# 청룡전기 / 사신전기 — 작업 안내

> **클로드 인수인계 시작점:** [CLAUDE_HANDOFF.md](CLAUDE_HANDOFF.md)를 먼저 읽는다. **맨 위 「0. 최신 인계 · 2026-11-14」가 가장 최근 상태다**(기준 main `60cb7b2`, 공개 주소 https://spirit-war.vercel.app). 그 아래 2026-11-05·10-31 인계와 이 파일의 오래된 항목은 뒤에 쓴 항목이 우선한다.
>
> 아래 구현 이력 중 오래된 설명은 최신 변경으로 대체됐다. 현재는 **사신전기 연대기(청명·서진 번갈아),12초 AP·GAME_SPEED 1.1·MARCH_SPEED 2.0,장수 일러스트 4방향(?pixel=1이면 옛 도트),15지역 HD 전장,보병320·기병360 장수 반경,한글 UI,진영색만 식별**이다. 머리 위 진영 배지·아군/적군 접두어·원/마름모 구분·기억 희생은 복원하지 않는다.


왕인 전쟁과 네 나라의 동맹을 그리는 동양 판타지 SRPG. 빌드 도구·의존성 없는 **정적 HTML 단일 파일** 게임이다.
기능 목록은 `README.md` 참고.


## 대화·연출 원칙 (원장 지정, 2026-12-04)
- 대사 작업은 프로젝트 스킬 **`.claude/skills/spirit-war-dialogue`**(예시집·신분별 말투·한국어 AI 티 걷어내기·점검 도구 `tools/dialogue-audit.py`·반영 절차)를 먼저 쓴다.
- 대사·장면·서술·연출을 쓰거나 고치기 전에 **`notes/2026-12-04_대화·연출원칙.md`**를 먼저 읽고 끝의 체크리스트로 확인한다. 이 저장소뿐 아니라 원장이 만드는 모든 콘텐츠에 공통으로 적용한다(되받아치기 리듬 금지, 지도자다운 말, 생활·식사 묘사 금지, 1대1 장면, 분기 연결, 장소·배경 일치, 중요 장면만 강한 연출 등).

## md 파일 저장 원칙 (원장 지정 기본원칙, 2026-11-21 개정)
- **Claude Code에서 이 저장소로 작업할 때:** 새로 만드는 md 파일(인계 메모, 작업 정리, 기획안, 프롬프트, 요청서 등)은 이 저장소의 `notes/` 폴더에 넣고 커밋·푸시해 GitHub에 보관한다. `HANDOFF.md`·CLAUDE.md·README.md 등 원래 있던 문서는 지금 자리 그대로 둔다.
- 파일명에 날짜와 내용을 넣는다: `notes/YYYY-MM-DD_내용.md` (예: `notes/2026-11-21_결과지개선계획.md`). 같은 날 같은 내용이 또 생기면 `_2`를 붙인다.
- 읽을 때도 여기가 먼저다: 이어서 작업하거나 이전 정리·인계·기획 내용이 필요하면 `HANDOFF.md`와 `notes/`의 최신 날짜 파일부터 읽는다. 사용자가 「지난번 정리한 것」「그 md」라고 하면 이곳을 뜻한다.
- `notes/`는 배포에서 빠지게 해 두었다. 배포 설정을 새로 만들면 `notes/`를 제외 목록에 넣는다.
- 저장소와 상관없는 md(채팅에서 만든 것, 저장소 밖 작업)는 구글 드라이브 `G:\다른 컴퓨터\내 노트북\개발작업\AI 이용 만들기\Md 파일 저장소\`에 날짜_내용.md로 둔다.

## 파일
- `index.html` — 게임 전체(HTML·CSS·JS). 한 줄이 수천 자인 압축형 코드로 약 790KB(2026-11-14).
- 그림: 루트 `hero/shield/bow/horse/spear.webp`(병종), `portraits/`(군주·장수 초상), `characters/`(장수 전투 그림), `terrain/`(지면·환경 오브젝트).
- `README.md`(플레이어용 기능 목록, 기능을 바꾸면 함께 고친다), `STORY.md`(세계관·인물·기승전결), `사신기.md`(청명16판·현무10판의 전체 대사·군주 시점·선택·결말), `CHARACTERS.md`(20명 인물 사전·극중 역할·말투·정리 필요 목록, 나무위키식), `HANDOFF.md`(인수인계 기록, 맨 위가 최신). `ART_REQUESTS.md`(ChatGPT에 맡기는 그림 요청서·상태).

## 게임 구조 — 창세기전식 이야기 중심 SRPG
천하도(장 진행 지도) → 출진 준비(편성·장비·상점) → RPG식 대화 → 15초 AP 동시 전투(부대별 순차 계획 → 실행 → 자동 정지) → 대화·선택 → 보상 → 막이 끝나면 전선 회의. 줄 번호는 자주 바뀌므로 아래 심볼 이름으로 `grep -o` 해서 찾는다.

| 영역 | 주요 심볼 |
|---|---|
| 장 진행 | `SAGA`(청명16/현무10장: `pre`/`post` 대화, `choices`, `join`/`joinAfter`, `item`, `capital`, `fallen`, `final`), `SAGA_ACTS`, `ACT_INTRO`, `newSaga`, `openChapter`(편성·장비·상점 탭), `startChapter`, `launchChapter`, `sagaBattleDone`, `sagaAfterChapter`, `sagaRitual` |
| 장수 | `HERO_TYPES`, `heroType`·`heroName`·`squadName`, `sagaHero`(lv·xp·eq), `joinHero`, `applySagaLevels`, `HERO_SKILLS`·`useHeroSkill`·`bfv`(버프), `ITEMS`·`sagaGear`·`equipItem`·`buyItem` |
| 흑화·인연 | 군주: `R.saga.fallen`·`fallenFor`·`fallenLines`. 장수: `R.saga.fallenHeroes`/`goneHeroes`·`placeFallenHeroes`·`fallenHeroDown`. 인연: `BONDS`·`bondsOpen`·`playBond`, 결말 문장 `endingEchoes` |
| 대화 | `vnPlay(lines,{title,choices,onChoice,onClose,right})`, 화자 ID: `o_*`, `ruler:<f>`, `fallen:<f>`(흑화 군주), `fallenh:<id>`(흑화 장수), `null`(서술) |
| 천하도 | `PROV0`, `buildRealmRaster`·`buildRoads`(역로·다리), `drawRealm`, `drawRealmFolk`(미니 캐릭터), `drawSagaMarks`(장 표지), `sagaPanel`, `rTop`, `realmCamera` |
| 전투 | `launchRealmBattle(item)`(saga 항목은 `launchChapter` 경유), `groups`·`loadout`, `reset`·`spawn`·`update`·`navStep`·`formation`, `attackDamage`·`hit(u,d,tag)`, `HELP`·`openHelp` |
| 사기·예고·배치 | `morale`·`shaken`·`routSquad`·`moraleTick`·`drawSquadFlags`(order `'rout'`), `tele`·`teleTick`·`resolveTele`·`drawTele`·`teleScale`, `startDeploy`·`deploying`·`deployZoneY`, AP 계획/실행 `startDeploy`·`resumeCombat`·`apEndRound` |
| 이야기 갈래 | `ROUTE`·`ROUTE_CFG`·`ROUTE_DATA`·`setRoute(r)`. 청명(`*_Q`)·현무(`*_X`) 데이터를 `SAGA`·`SAGA_ACTS`·`ACT_INTRO`·`BONDS`·`SEASON_MEMORIES`·`LETTERS`·`STORY_ENDINGS`에 바꿔 끼운다. 장 옵션 `survive`(버티기 초), `cede`(넘어가는 세력), `depart`(떠나는 장수), `boss`, 선택 결과의 `end`(즉시 결말) |
| 이야기 데이터 | `COMPANIONS`, `FACTION_CHARACTERS`, `RULERS`·`RULER_LORE`, `WORLD_RULES`, `SEASON_MEMORIES`, `LETTERS`, `STORY_ENDINGS`, `storyState` |

## 핵심 상태
- `state`: `'realm'`(천하도) → `'planning'`(AP 계획) ↔ `'playing'`(15초 동시 실행) / `'paused'` → `'ending'` → `'over'`
- 전장: `units`(`side` 0=아군 1=적, `commander`=장수 ID, `fallenHero`=흑화 장수), `groups`(청명 + 최대 5개 부대), `shots`, `fx`. `stats[type]=[체력,공격력,속도,사거리,간격]`, 피해 배율 `DMG`.
- 천하: 전역 `R`(`provs`, `story`, `saga`, `over`). `localStorage`의 `spiritwar-seal-qing-v2`(청명)·`spiritwar-seal-xuan-v2`(현무), 각각 `-manual`(수동)에 저장. `R.saga.route`가 갈래.

## 작업 원칙
- **단일 파일을 유지한다.** 파일 분리, 프레임워크, 번들러, npm 의존성을 넣지 않는다.
- 기존 압축 스타일(짧은 이름, 한 줄에 여러 문장)을 따른다. 고친 부분만 바꾸고 전체 재포맷은 하지 않는다.
- 줄이 매우 길다. 편집 전에 `grep -o`로 고칠 부분을 찾고, 문맥이 유일하게 맞는 짧은 문자열로 교체한다.
- **세로 모바일 화면에서도 확인한다**(터치 드래그·핀치, 800px 이하 레이아웃).
- **메뉴와 창은 스크롤 없이 한 화면에 들어가게 한다**(320~1440px, 세로·가로). 설명은 `HELP` 도움말로 뺀다.
- 천하 저장 구조(`R`)를 바꾸면 이전 저장본과의 호환성을 고려한다. `loadRealm`에서 기본값을 채우거나 `SAVE_KEY` 버전을 올린다.
- 게임 내 문구는 한국어로 쓴다.
- 기능을 추가하거나 바꾸면 `README.md`에도 반영한다.
- **자동 병합(사용자 지시 2026-11-13):** 작업을 마치면 따로 묻지 않고 작업 브랜치에 커밋·푸시한 뒤 `main`에 fast-forward 병합하고 `main`도 푸시한다. 검사가 실패하면 병합하지 않고 알린다.
- **자동 공개 배포(사용자 지시 2026-12-03):** main에 병합한 뒤에는 따로 묻지 않고 공개 주소(https://spirit-war.vercel.app)에 배포한다. Vercel create_deployment(팀 team_gXAWgl10HndGUr4rw91Xii3P, 프로젝트 prj_MV1qCFLQ4e9ie5ER7CZro5XzxKsM, gitSource github wanderage83-dot/spirit-war ref main, target production) 후 READY를 확인한다.

## 확인 방법
빌드가 없다. `python3 -m http.server`로 띄워 브라우저에서 연다(Playwright·Chromium 사용 가능). 수정 후 최소한 콘솔 오류가 없는지 확인한다.

- 모든 전투는 `apOn()`이 참이다. 연습전 여부는 `battleCfg.campaign`/`beodeulTrial()`로 구별한다. 재시작은 `restartBattle`을 사용한다. `apMax(u)`로 부대 장수도 부대 AP 속도를 따른다.
- `BATTLE_LAYOUTS`의 `canyon`은 혼령곡·모래관. `CANYON_SECTIONS`로 길·절벽 그림과 충돌·행군로를 함께 만들며, `attackSight`는 협곡 절벽 뒤 일반 공격을 차단한다.

- 공통 턴 길이는 `AP_TURN=12`(2026-11-01, 이전 15). `attackRange`가 고지 궁병+20%를 계획/실전 모두 적용한다. `apStart` 예약 AP 차감과 `apStrike`의 자동 공격 차감을 중복하지 않는다. 빈 시간에는 잔여 AP로 제자리 자동 공격하며 주둔 중에는 공격하지 않는다.
- `supplySites`/`updateSupplySites`가 보급소 1개·부대 1개의 독점 배정, 안전/점령/군량 조건, 주둔 치료·손실 병사 복귀를 담당한다. 전사 장수·전멸 부대는 복귀 대상이 아니다. 전체 아군의 위치 무관 자동 치료는 제거했다.

## 왕인 전쟁 정본 · 2026-10-27
- 세계 규칙은2개: 죽은 왕의 마지막 명령 고정 / 왕인 파괴로 망자군 정지. 기억 제물/왕관 저주/군주 흑화 수집은 이전 설정이다. `사신기.md`가 현재 전체 대본이다.
- 본편16장·현무10장. 본편의 `pov`/`povTitle`8장면은 `startChapter`가 먼저 재생하고 `VN.o.leftActor`로 실제 군주의 초상·화자를 표시한다. 별도 백호/주작 플레이 캠페인은 아니다.
- 귀왕의 정체는 c9/x6에서 드러나는 유일한 반전. 그 전에 인물첩·POV·운학/묵철 대사로 미리 공개하지 않는다. 통일파는 공개 세력이다.
- c13의 연화/비연 선택은 `playChapterChoice`와 `R.saga.pendingChoice`로 저장/재개한다. 결말까지 `R.saga.choices.c13`을 유지한다. 혼인과 동맹은 분리한다.
- `sagaRitual`이라는 기존 함수명은 남았지만 실제 동작은 기억 희생 없는 막 전환/전선 회의다. 이전 저장 키는 삭제하지 않고 새 키로 분리한다. 옛 진행을 새 장 순서에 이식하지 않는다.
- 각 진영 군주+3명, 총20명. 국가 소속과 동맹 파견 편성은 별개. `ASSET_MANIFEST.json`/`ASSETS.md`가 초상/전장40개 경로를 정리한다. `rulerSprite`/`characterPortrait`/`characterSprite`와 일치해야 한다.
- `FACTION_ROSTERS`는 청룡·현무·백호·주작·귀왕/통일파 모두 포함한다. COMPANIONS 출신도 faction을 가지므로 그림 경로는 명시적인 portrait/sprite 필드를 쓴다.
- 회담의 `sceneCast` 필수 인물은 출진 편성 밖이어도 대화한다. 실제 전투 임시 보고는 기존대로 출진 장수만 한다. 인물첩은 진영 탭별4명씩 표시한다.

## 본진·시설 강화 · 2026-10-28
- `BASE_TECH`4병종×2갈래, `initFort`가 아군 본진에 성벽5구간과 미건설 시설4개를 만든다. 별도 타입 대신 `type:'keep'`+`structure:'wall'/'facility'`; `baseMain()`은 structure 없는 진짜 본진. 일반 `find(type==='keep')`는 본진이 먼저 삽입되므로 유지되지만 새 코드는 baseMain 권장.
- `buildBlock`에 살아 있는 성벽·시설 발자국 반영. 파괴/건설 때 재생성하고 기존 경로 무효화. `gap`은 구조물의 직사각형 가장자리 거리를 계산한다. 성벽 렌더링은 지면 좌표, 건물은 upright으로 그린다.
- `unitTech`는 살아 있는 완공 시설을 조회. 능력 원본을 누적 변경하지 않고 attackRange/attackDamage/hit/실제 이동/계획 이동 비용/발사 간격에 배율 적용한다. 부대 장수도 자기 병종 효과를 받음, 독립 hero 제외. 시설 파괴 즉시 해제되므로 재건 중복 강화/회복 악용 없음.
- `updateFort`는 실제 update 시간으로만15초 건설. `baseTab`→`baseSelect`로 한 단계씩 선택; 320세로/844가로에서도 스크롤 없이 들어간다. 금색★·카드/깃발 이름·효과 문구. 본진 HP0은 적장 격파/버티기 성공보다 먼저 패배 판정.
- 전투 시설은 realm 저장 스키마에 추가하지 않는다. 전투 재실행 시 초기화. 기존 군주 전사 패배/독점 주둔 회복 유지. 새 훈련 병사는 joinedRound로 합류 턴의 무료 행동을 막는다. 전멸 부대 재생산 금지, 훈련 중 전멸 시 군량 반환.
- 환경에 설치된 Playwright/Chromium을 이용한 회귀 검사: 정적 서버 실행 뒤 `node tests/fortress-smoke.cjs http://127.0.0.1:8782` 및 `node tests/fortress-combat.cjs http://127.0.0.1:8782`. 빌드/런타임 npm 의존성은 추가하지 않는다.

## 전 지역 도트 배경·전술 전장 · 2026-10-28
- `pixelBattlefield()`는 모든15지역에 참. `background`→`pixelRegionBackground`:600px 캔버스에서 `terrainAt`(물/절벽/습지/결빙), `battleRoads`, `HILLS`를 사용해 그린 뒤 bg에 nearest 확대. 사진풍 groundArt는 전장 배경에서 사용하지 않는다. 천하도는 기존 형식 유지.
- `PIXEL_THEMES`5진영 팔레트. `pixelScenery` 키에 theme 포함, 현무 설송/귀왕 고사목은 실루엣도 별도. `pixelHouse`의 기와/성벽/외곽 흙 색도 지역별. `drawPixelProp`은 뒤의 병사를 가리면 alpha.3, save/restore로 캐릭터 보간·불투명도 보존.
- `BATTLE_LAYOUTS`8패턴(2026-11-01 개정, 아래 숲·골짜기 항목 참고):forest(주작/남화/귀왕/망자),valley(현무/빙설/염산/서량),farmland(버들골),pass(흑수),marsh(동해),plain(백호),canyon(모래/혼령),bridges(청룡만). 초반3장 서로 다른 패턴. bridges는 중앙 다리1개+서쪽 여울, 우천 시 W/E 진군로 모두 중앙으로 돌아감.
- `LAYOUT_TACTICS`가 전술 안내와 고지 배열을 소유. `prepareBattlefield`가 HILLS를 갱신하고 날씨도 캐시 키에 포함한다. `battlefieldTactic(id)`를 편성 화면과 전투 도움말6번에서 사용. 계획 중 고지 표시.
- pass 중앙은 logical x1120..1280, 서쪽290..530. `attackSight`는 pass와canyon 절벽을 모두 차단. CANYON_SECTIONS의1460/1020 굴곡은 직선 통행/사격이 실제 막히는 폭이며 그림/충돌/진군로 모두 공유.
- `walkable`은 blockGrid뿐 아니라 실제 좌표의 water/cliff 여부도 확인해 경계 타일 틈 통과를 방지. 소품은 물/절벽 위 배치를 피한다. 적이 모든 전장에서 본진·보급소까지 실제 경로를 찾을 수 있어야 한다.
- `node tests/pixel-map.cjs http://127.0.0.1:8782`:15지역×4날씨의 길/보급소/고지/배치/경계 및 경로 구간, 초반3유형, 실제 엄폐/우회/절벽 시야/외다리, 진영별 그림 분리, 모바일3규격의 전장 안내 검사. 과거 버들골 아트 변경 전 해시는 사용자 요청으로 지형 자체가 바뀌어 의미 기반 검사로 교체.
- `node tests/terrain-ui.cjs http://127.0.0.1:8782`:동일 지역 맑음↔비 배경 캐시 복원,5진영 가림 alpha/보간 복원,초반3장과 동료12명 합류한 마지막 장의 편성 창3규격 무스크롤 확인. `.chapter-prep`에만 작은 편성 카드 스타일을 적용하고 다른 메뉴는 영향받지 않게 한다.

## 군주 호위대·병력 절반 · 2026-10-28
- `TROOP_SCALE=.5`, `scaledTroops(raw,type)`가 표식 개수 올림. 원본 loadout/SQUAD_BASE/recipes는 이전 기준이며 실제 생성 때만 줄인다. `spawnAt(...,actual=false)`가 기본 축소, 이미 축소한 훈련 큐/적 증원은 actual=true로 이중 축소 금지. bossRings는 makeUnit 직결이라 별도 scaledTroops 적용. hero/boss 본체는 축소하지 않는다.
- 아군 hero spawnAt은 방패 호위(raw24×레벨/병력 배율)를 생성하고 `attachRoyalGuard`로 ally-0에 연결. 적 bossRings의 첫 shield 고리는 enemy-lord에 연결. royalGuard/guardLord/guardOffset은 전투 임시 상태이며 realm 저장에 넣지 않는다. 일반 soldier와 구분되는 추가 부대나 hero 복제 아님.
- `apMax`가 아군/적군 royalGuard 모두8. 적 이동 AP도 apMax 사용. 군주도 부대 중앙/집결 처리 대상, enemy guard의 post는 군주 현재 위치를 따른다. 혼성 formation에 boss도 포함. 사기 붕괴 시 군주/호위가 함께 후퇴하며 전사 군주 조건은 그대로.
- `recipes`의 마지막6번째 항목g0=호위대. 앞의5개 인덱스는 기존 장수 편성과 호환 유지. recruitType(0)=shield, recruitSize는 이미 축소된 실수량. 큐/표시/인구 검사 전부 같은 실수량. 실제 전투 캠페인의 신병도 applySagaUnitLevel로 해당 장수 레벨/장비를 받아 초기 병사와 일치. 미편성 빈 부대는 생산 목록에서 숨긴다.
- POP_LIMIT75(기존150), 적 증원 기준48(기존96). isSoldier/troopCount/leaderCount로 표식10병사와 고유 장수 분리, 군주 카드의 장수13명 오류 방지. 혼성 HP 막대는 sumHP/sumMax. 호위도 주둔 부활 가능하지만 hero/boss/commander는 제외 유지.
- `node tests/royal-guards.cjs http://127.0.0.1:8782`:군주+12호위, 양측8AP/같은 명령으로 실제15초 이동, 주둔 복귀/호위2명분 훈련 표식/중복 축소·군주 복제 금지, 적 증원,26장 인원/호위/통행,군주 사망 패배, 적 호위 추종,3모바일규격 생산 창.

- 이동 템포: `MARCH_SPEED=1.6`, makeUnit의 speed에 한 번만 적용한다. 계획 apAdd와 실제 이동이 동일한 u.speed를 쓰므로 다른 위치에서 또 곱하지 않는다. 15초/AP/공격 간격/지형 배율은 유지. 기존 저장 전투 재시작 시 적용.

## 일러스트 서막 · 2026-10-30
- worldIntro→openPrologue: PROLOGUE3장, story/*.webp. 수동 이전/다음/건너뛰기, 키보드 화살표/Enter/Escape/Tab. rBusy는 재생 중만 잠그고 기존 상태로 복원. 완료/건너뛰기에서 story.intro 저장; 중단하면 이어하기에서 재생. 메뉴 재감상은 저장/장 진행을 바꾸지 않음. 기존 저장 키/스키마 유지. 귀왕 정체 스포일러 금지.
- node tests/prologue.cjs <정적서버URL>:4화면 규격3장 이미지/자막/무스크롤, 장면별 건너뛰기, 저장/재개/재감상 보존, 키보드, 양갈래 첫 장 확인.

## 양군 식별·계획 완료 확인 · 2026-10-30
- TEAM_COLORS가 아군청록/적군빨강을 소유. soldier 발밑/머리 표식은 원/마름모, drawSquadFootprints는 아군실선/적군점선, drawSquadFlags는 ●아군/◆적군 및 같은 색. 병종 색 대신 진영색으로 구분하되 병종 아이콘/이름·선택 금색 유지. 미니맵도 원/마름모. 기존 seen 필터 보존.
- apNext 마지막 명령/넘김 완료→apReadyOpen. ap.advance의 목적지 피드백 지연이 끝난 후 열린다. #apready에서 부대별 명령/AP 요약, 계속 계획/15초 실행. 닫아도 계획 보존, 다시 실행/Enter/E도 확인창. resumeCombat(true)는 확인창의 실행 버튼에서만 호출. apReady.owner/round로 낡은 확인 방지; reset/apReset/showRealm/choose에서 닫음. canCommand/apAdd는 확인 중 차단. 키보드 초점 순환/Escape/반복Enter 방지.
- tests/team-planning.cjs:실제 명령지연 후 자동확인,계획 보존/취소/넘김/수동 재확인/키보드,15초 후 다음계획,6부대3모바일창,실제렌더 라벨/색/형태/숨은적,재시작닫힘. 기존 royal-guards/fortress-smoke의 엔진 실행은 새 확인버튼을 눌러 진행한다.

## 부대 결속·측후방 강화 · 2026-10-30
- squadFrames(live)가 대장/군주+일반병 전부를 묶고 일반병 중심의 medoid/bodyX/Y, 대장에서90 이내의 공통 기준점, 인원수 기반160~300 radius, 공통 최저 유효속도(기본/시설/버프), stragglers를 계산. 적 목표도 같은 squad의 본대 중심을 사용. acquire의 사거리 밖 추격만 공동 목표/영역으로 제한하며 사거리 안 공격은 유지.
- update의 기존 대장 전용 cohesion을 전 부대원으로 확대. 대장은 본대 중심, 병사는 대장 곁의 기준점으로 복귀. move/retreat 목적지 진형은 유지하고 추격만 radius 안으로 제한. 앞선 병사의 pace 감속/대기와 뒤처진 병사의 복귀1.2배; AP/합류턴 차단은 그 뒤 그대로 적용. 대기 cue 표시. rout는 기존 도주 우선. 신병은 합류 턴 기다림 대상으로 잡지 않음. AP 소진한 대장을 두고 부대만 멀리 떠나지 않도록 기준점 제한.
- FLANK_SIDE=1.5/FLANK_BACK=2. attackAspect는 목표 dir 기준현재각도,keep/gate는front. attackDamage가 실제 피해에 적용하고 기존 shaken의 tag별 사기 증폭 유지. 기병은 기존 후방×6 총량을 유지하도록 충돌계수를 rear3(×후방2)/기타3.2로 정리,측면총4.8. 표시는 누적총량. 건물은 방향 보너스 없음. apTargetUI 각도 안내는 이동 후 바뀔 수 있는 현재값.
- tests/cohesion-flanks.cjs:실제15초 양갈래 추격에서 부대분열 회귀,3지형 실제이동/충돌,잔여AP0 복귀금지,양측 근접/화살/기병 방향피해·건물예외,실제 타격/사기/cue,3모바일 공격확인창. 기존 royal-guards/fortress-combat/team-planning 회귀도 실행.

## 임시 관리자 메뉴 · 2026-10-30
- index.html 끝의 ADMIN_TOOLS_BEGIN~ADMIN_TOOLS_END 블록 하나. enabled:true. init이 CSS/자체 dialog와 천하도 메뉴 항목·전투 header 항목을 동적으로 추가. 블록 전체 제거 또는 enabled:false로 비활성화; 외부 호출/저장 helper 변경 없음.
- open은 실행을 paused로 바꾸고 닫으면 이전 state/resumeState로 복귀. 계획중 목적지타이머/확인창은 닫고 계속 시 남은부대/완료확인으로 복귀. 키보드 focus/Escape/Tab 처리. VN/서막 중에는 열지 않음.
- jump는 현재 ROUTE의 선택판 직전 기본 fixture를 newRealm로 구성:이전장 cleared/act/season/소유권/joins/XP/gold/items/depart/choice,목표 join. 첫 점프 전에 SAVE_KEY+'-admin-backup'에 진행 백업(저장 실패하면 점프 중단). 여러번점프해도 원본백업 유지. manual 키 미변경. restore는 resumeRealmSave(backup,ROUTE) 후 백업 삭제. 전투복구는 기존 pendingBattle 시작부터. 다음판은 마지막에서 disabled. 인연 선택은 c13 이후에 반영.
- node tests/admin-menu.cjs <정적서버URL>:실제 UI 선택/다음/닫기/복구,26장 fixture와 launchChapter,자동백업/수동저장 보존,인연,전투 pause/restore,두갈래×3모바일 무스크롤,마지막/잘못된id,전체블록제거 부팅 검사.

## 캐릭터 피격 연출 · 2026-10-30
- hit→hitFeedback는 양의 최종피해/캐릭터에만 hitLife=.22/강도1~1.25. 화면안 보이는 피격만 requestHitStop:기본25ms/후방·돌격·도술·큰피해·전사55ms. 기존 강타 impactBurst도 같은 gate,최대65ms/재사용140ms,연장·누적 금지. resolveTele/resolveSpell의 무조건 stop 제거,도술은 hit에 spell tag 전달. 회복/구조물/0피해는 신규피격효과 없음.
- hitPose는 순수 렌더 x확대/y압축→작은반동→원복,처음80ms 흰 실루엣 overlay(brightness0 invert1). soldier와 drawFlyers에만 적용. 위치/충돌/사거리 불변, save/restore로 alpha/filter/scale 보존. 기존 반복각도떨림·상시밝기필터 대신 단일섬광. 죽는타격도 fly에 강도 전달.
- advancePhase는 실제dt로 tickHitFeedback→hitStop차감→남는dt만 시뮬레이션. AP/전투시간 함께 정지,남은프레임시간 버리지 않음. 계획전환 settleBattleVisuals가 stop/gate/캐릭터 hitLife를 초기화. 주둔부활도 hitLife0. rReduced에서는 stop0/변형15%/섬광20%. 전투임시상태라 저장스키마 변경 없음.
- node tests/hit-feedback.cjs <정적서버URL>:실제피해→정지/AP/부분dt,캔버스mask/변형/복원,매프레임연타제한,화면밖/미발견/0피해/구조물,화살의실제명중/도술/회복/전사,턴정리/동작줄이기. royal-guards/cohesion-flanks/team-planning 회귀도 실행.

## 이등신 대화 무대·대사 개정 · 2026-10-31
- VN_SCENES3종(palace/camp/frontier),story/dialogue-*.webp. SAGA_Q/X 각 c.scene.pre/post/pov를 startChapter/sagaBattleDone/playChapterChoice가 vnPlay(scene)로 넘김. 기본camp라 막 전환/인연도 무대 적용. 배경3장은 첫대화 때 preload.
- vnSprite는 o_hero의 현재갈래/명시적ruler/일반장수/이전fallen ID 모두 전장 스프라이트로 매핑. vnActor가 새파트너 src시에만 등장애니메이션,동일화자는 재등장하지 않음. leftActor군주시점 보존. CSS object-fit contain/마스크없음/발밑그림자/활성화자밝기/오른쪽거울방향. 인물 높이/발 위치 통일(아래2026-10-31 크기 수정 참고). reduced-motion은등장·화자변환정지. 인물첩/전투보고 초상은 변경없음.
- VN의 다음span은 실제button으로 변경;기존클릭/이전/스킵/선택보호·타자효과·콜백은 유지. 전235줄/선택을320·390세로/844가로에서 무스크롤검사. 전체대사개정은 사건/조건/합류/보상/갈래ID불변. c9/x6정체공개,청명3막제목은 검은갑주의목소리로 사전누설차단. ACT_INTRO도 시점/시간순서에 맞게 수정. 사신기.md는 전장별대사/무대/선택/인연/막서술 동기화.
- node tests/dialogue-stage.cjs <URL>:3그림/전체SD경로,26장/8POV/80·90초/선택ID/반전비누설/대본동기화,235줄×3화면,실제POV→pre무대/인물,이전/다음/건너뛰기/선택. 전체강제승리이야기흐름·두관계결말·선택재개는 /tmp/test-story-dialogue.cjs로도확인(난도실플레이와구분). 관리자메뉴 회귀도 실행.

## 대화 크기 통일·장수 배치 누락 수정 · 2026-10-31
- 대화 .vn-p는 width:auto/max-width:none,공통height와발위치,무대25%/75%중심. 종횡비 보존하며 넓은무기 때문에 body가줄지 않음. 모바일/가로 media 뒤에 uniform규칙 배치(이전규칙이덮어쓰지않도록). 화자강조는밝기/3px상승만,scale제거. 등장translate도-50%중심유지. heuristic wide클래스/로드처리 제거.
- assignFactionCommander는 실제적장 campaign.actor 예약/동료 제외를검색조건에서처리. ensureBattleCommanders는 reset과실제launchRealmBattle배치완료후실행:편성된아군 장수1명 보장,적장중복제거,미배정적장각1명. 같은병종 모두이미지휘관있으면기존무명병일부를별도squad로분리해배정(최소2표식있을때). 총 units수유지/장수복제없음/군주호위제외. 레벨적용은최종배정뒤. 사망/전멸/증원 중에는재배정하지않아장수부활없음.
- 전장 기본 크기는 아래 BATTLE_FIGURE 통일 기준을 사용. gold고리/높은진영배지,drawSquadFlags는비선택아군도실제장수이름. 실제HP/AP/충돌크기변경없음.
- tests/cast-deployment.cjs:20인물의실제object-fit표시높이+실루엣높이차6%이내/중심/화자교체불변을3모바일규격검사.26장양군고유배정/15장수실제이미지렌더/호연·사율별도부대/총인원미증가/이름·크기검사. dialogue-stage/royal-guards/cohesion-flanks/hit-feedback 회귀.

## 전장 크기 통일·상성 설계서 · 2026-10-31
- BATTLE_FIGURE={leader:2.4,soldier:1.3},isBattleLeader/battleFigureScale. 군주/적장/일반장수의 고유그림 모두 같은91.2기본높이,병사는병종·진영상관없이49.4기본높이. soldier/drawFlyers 공통. 진영발판/배지/체력막대는줄어든몸높이에정리. 데이터좌표/충돌/사거리/AP/피해/상성수치 변경 없음. 피격압축/공격/전사반동의일시적변형은유지.
- MATCHUPS.md의설계는아래상성반영항목으로적용완료. 기존창→기병/방패/측후방/시설유지. 방향판정의기존 .35/.3/.2차이,돌격이중중첩방지,예측UI/기존투사체판정시점/군주중립/예비대/지형/검증을명시. 설계숫자를이미적용했다고보고하지않는다.
- tests/battle-size.cjs 실제drawImage변환높이를37장수변형/8병사변형에서검사,전사공통크기확인. Canvas float오차1e-4허용. cast-deployment/hit-feedback회귀. /tmp/battle-rank-size.png 시각확인.

## 상성 시스템 적용 · 2026-10-31
- matchupInfo(u,t,pos=u)는무부작용공통판정:기병→궁병1.4/궁병→창병1.35/창→기병1.7(준비정면2.7),방패화살.55/진형.8/측면1.5후방2. 방향은attackAspect공통 .35/-.35 경계. braced는이동/기절아님까지확인. 군주/적장/구조물기본상성중립. 돌격은max(counter,collision),정면3.2측면4.8후방6총량;정면창진저지는.3분기(진형.8도적용).시설버프는별도기존배율.
- attackDamage는공통결과를사용하고기존돌격소모/반격/기절을처리. performAttack에서공통결과를한번확정해shots.match/source에보존.명중시숲/비/현재방어적용,사망대상도착은버림. recordMatchup은명중때만상성·방어·측후방·지형요약/횟수를ap.matchups에기록,apEndRound가lastMatchups로보존.새턴/전투초기화.상성counter태그는기존기본사기계수를사용(추가사기배율없음).
- matchupPreview는혼성쌍개별/발견한적만판정.유리/보통/주의이유표시.실제선택대상과이동/가속/방향변화로결과달라질수있음.HELP7상성추가,기존전투HELP3유지. apReport(page,g) 결과3부대/상세3이유씩.HELP로paused된planning에서도페이지/상세탐색허용;닫으면planning복귀.
- tests/matchups.cjs:96일반/18돌격,창진준비·이동·기절·측후방,방패경계/중립/무부작용예측,실제숲+비화살피해/발사스냅샷/명중기록,혼성/피격기록,시설파괴재건,3모바일예측/결과/도움말+실제버튼. 기존cohesion-flanks/royal-guards/fortress-combat/team-planning/hit-feedback회귀.

## 천하도 전체 시작·대화 초상 복원 · 2026-10-31
- rCamera.overview=true,resetRealmCamera를showRealm에서호출. 선택rsel이있어도overview상태는realmFocus all. 지도실제click이overview해제/지역closeup,빈곳은전체. zoomRealm0은전체/null은선택자동/양수는수동,manual설정전focus키동기화. 전체상태는fit배율즉시반영해진입/리사이즈때안잘림;지역줌은기존보간.진군경로focus는기존우선.저장스키마불변.
- .vn-face-l/r의초상+이름을기존이등신위에복원. vnFace가갈래o_hero/군주/장수/legacyfallen을talkPortrait로연결하고화자밝기·on프레임동기화.숨은인물초상도숨김. .vn-stage변수face-size/body-height로초상자리예약,동일높이원칙유지하며모바일가로몸크기함께축소.
- tests/map-portraits.cjs:3규격실제touch 전체→지역→전체/수동/자동/전투복귀,20초상·갈래/화자/위치/숨김. dialogue-stage는235대사·선택×3규격에서초상범위까지검사. cast-deployment도회귀. /tmp/portraits-over-cast-{320,844}.png시각검사.

## 큰 얼굴 우선·숲/들판 배경 · 2026-10-31
- 초상PC160/모바일112/가로104px. SD상한PC32dvh/250,모바일28dvh/34vw/200,가로140. body-height는남는공간에맞춰min/max,얼굴/대사우선.비화자초상brightness.82로밝게.235대사선택×3화면에서초상범위/SD최소24px/무스크롤확인(이전48pxSD기준은사용자요청으로완화).
- VN_SCENES에forest/field추가(총5). c1/c3/c6/c9/c13/x4/x5의해당pre/post에배정. story/dialogue-{forest,field}.webp. 사신기.md장면표시동기화.인물20명그림/선택/스토리규칙불변.
- terrain/ground-{forest,field}.webp신규. loadBattleGroundArt→battleGroundArt,load시tilecache초기화/현재bg재생성. paintBattleGround는128px캐시타일에진영색입히고실제bamboo/plain에만그림.32논리픽셀cell모서리도동일지형일때만적용해경계누출방지.기존길/강/절벽/고지/시설은후속레이어.좌표/충돌/버프/경로불변.
- tests/forest-field.cjs:4규격큰초상/2새장면,5진영textureon/off의숲·들판변화/물·절벽색불변/충돌·경로불변. pixel-map15지역×4날씨/terrain-ui/캐릭터배치/전체대화/지도초상 회귀. ASSETS.md에4이미지등록.

## 人情·상황을 쉽게 설명하는 서사 · 2026-10-31
- SAGA_Q16/SAGA_X10의 pre/post,8POV,ACT_INTRO_Q/X6,BONDS3,PROLOGUE3,STORY_ENDINGS3 개정. 장 시작에 장소/위기/상대/싸울 이유,뒤에는 결과와 다음 행동. 추상 비유 대신 치료·식사·편지·두려움·사과로 관계를 쌓는다.
- c2돌봄/c8친밀감과질투/c13선택/결말의거리로 연화·비연 감정 누적. c9/x6의 유일한 반전 유지,그 이전 정체 언급 없음. 연구/공사/구출 등은 기존처럼 이야기 설정이며 별도 전투 기믹 추가 아님.
- partyLines가 새 화자를 누락하지 않도록 c11/c12/c16/x7의 sceneCast만 보충. 전투·합류·보상·장 순서·선택 키/효과·저장 구조 불변. 사신기.md 전체 대본/서막/막전환/인연/결말 동기화.
- dialogue-stage322대사·선택×3모바일규격,prologue4규격 검증. 양갈래 전체 진행과두인연결말/중단선택재개/보상중복금지/15초AP,추가인연·막전환·결말화면/필수화자도 확인.

## 턴 종료 요약 띠 · 2026-10-31
- turnResultStart/Hit/Summary→ap.lastSummary→turnFlashShow. roundStats는 확인된 resumeCombat에서만 새로 만들고 apEndRound가 결과를 만든 뒤 비운다. pause/resume에서는 유지. hit의 생존/방어/버티기 보정 후 실제 HP감소를 집계하고 표식10명/장수를 분리한다. 건물 피해는 병력피해 합계에서 제외하고 본진은 전후 HP로 경고한다.
- #turnflash는#stage내 비모달 role=status, pointer-events:none. turnRibbon4.2초 좌진입/우퇴장,동작줄이기는turnFade. 별도 wall-clock hide timer, 새실행/reset/apReset/end/showRealm에서 정리. turn-end의중복toast는비움. 다음명령/카메라/시간/AP는 막지 않는다.
- tests/turn-ribbon.cjs와team-planning/matchups로 실제15초/입력/회복/경고/모바일/상성 회귀. 저장스키마 불변,그림 추가 없음.

## 전투 중 위기·큰 피해 알림 · 2026-10-31
- battleImpactHit는hit의실제HP감소(생존보정후),battleImpactTick은update에서.3실전초마다장수/아군부대상태를감시한다. 장수25%단타/40%단타/체력30%위기,부대는죽은병사포함총체력비35%위기. 장수50%/부대55%회복시재무장. 병사피해를장수피해로보고하지않음.
- battleImpacts의cool/armed는턴사이유지,reset/apReset/showRealm/end에서초기화. 기본전역2.8초/사건10초,우선순위상승은.65초후교체. 표시된적만알림,버티기전보스는무적하한으로인한위기표시제외.
- #battleimpact2초임팩트/초상/짧은gleam+combatCue,입력통과. 기존hitstop변경/추가없음. turnFlashShow가숨김,reduced-motion은fade+gleam없음. tests/battle-impact.cjs 및hit-feedback/turn-ribbon검증. 저장/전투수치불변.

## 픽셀 전투 효과(pixelfx) · 2026-10-31
- `PFX`(시트 메타: w/h/n/c/px/py/fps), `loadPfx`, `pfx(k,x,y,s,flip)`, `pfxHit(u,t,tag,big)`, `drawPfx`. fx의 `kind:'px'`는 기존 fx 루프 맨 앞에서 `drawPfx`로 따로 그리며(upright, 보간 끔) 수명은 기존 fx 수명 감소를 따른다. 일반 명중·전사는 동시 60개를 넘으면 생략.
- 연결 지점: performAttack 근접(hit/crit/blunt), 화살 명중(hit, 방패 막기 parry), attackDamage 창진 저지(parry), hit 전사(poof, 귀왕 진영 적은 poofgui)·성벽/시설 붕괴(slam), resolveSpell(bolt/heal), resolveTele 돌진(slam), 화살비는 예고 0.55초 전 volley. `impactBurst`는 불꽃 수 0이면 링을 그리지 않고 피격 정지·흔들림만 담당한다.
- 시트 재생성: pixelfx 저장소에서 `node tools/render.mjs <id> --sheet [--opts]` 뒤 빈 여백을 잘라 WebP 무손실로 묶는다. 긴 효과(poof·bolt·heal·slam·volley)는 2프레임마다 1장(15fps). bolt는 충전 21프레임을 건너뛰고 번개부터 재생한다. 런타임 의존성 없음, 라이선스는 `fx/LICENSE-pixelfx.txt`.

## 대형 고정·한글/진영색 UI · 2026-10-31
- (2026-11-02 개정: 아래 「병사 간격 축소」) UNIT_SPACING 보병100/112·기병118/128,unitSeparation 같은부대90/108·장수116,다른부대124~140,양군접전52(기병56/방패76공격유지). 충돌격자는144로유지.
- formation이장수의중앙목적지를기준으로가까운자리에각병사를배정하고squadSlot={leader,x,y}저장. squadFrames는살아있는지휘관,없으면기존대형기준병사→중앙병사를안정되게선택. squadSlotPoint는좁은길/다른부대를피해장수반경안통행가능자리로조정.
- SQUAD_LEASH foot320/horse360. squadStepAllowed는실제이동/지형축fallback/분리에모두적용. 이미밖이면거리감소만허용,도주제외. 앞선장수는부하대기,집결도기존AP/기절/합류턴제약후실행. 부대임시slot은저장하지않음.
- UNIT_ROLE은군주/방패병/궁병/기병/창병,전체UI한자문구를한글로치환. 머리위진영배지/부대이름표의아군적군접두어삭제. 지면원/영역실선/미니맵원으로모양통일,진영색청록/빨강과선택금색유지.
- formation-spacing,cohesion-flanks,team-planning,royal-guards,matchups,pixel-map,terrain-ui 검사. cohesion은실제5열간격으로구성하고후열까지적좌표에모으는검사를전열접전+평균진군+거리320/간격으로갱신.

## 선왕의 마지막 원정 설정 · 2026-10-31
- STORY.md 「선왕의 마지막 원정」이 정본: 선왕이 통일 원정 때 왕인에 먼저 맹세(청룡 관습)→사후 귀왕, 혼령곡에서 묵철에게 「청명을 데리고 돌아가라」, 빈 관·「병으로 붕어」 기록, 진군을 멈춘 청룡을 탈영으로 보아 청룡 마을부터 공격, 무진은 산 사람, 백륜은 원정 설계 참모.
- 대사 14줄 추가(c1·c4·c6 복선, c9·c10·c15 해설). 9판 전에는 「아버지」를 쓰지 않는다(dialogue-stage 검사). c6 sceneCast에 운학 추가. 운학·무진·백륜 bio/role 갱신. 대사 총 336줄.

## 장별 승리 조건 1단계 · 2026-10-31
- 장 데이터 `goal:{t,...}`: rout(n)·hold(at,turns,name)·holdAll·reach(dir,name)·destroy(name,at[]|gates,n,hp,alt)·mask(floor)·boss(turns)·final. `goalInit(c)`(launchChapter 끝), `goalTick(dt,boss)`(update 승패 판정 직전, 'win'/'time'), `goalBossWins()`(적장 격파로 끝나는 목표만 참), `goalText`, `drawGoal`, `#goalchip`(apUI가 갱신). `GOAL_SPOTS` center/west/east/gate는 nearestCell로 보정. 파괴 목표는 `type:'gate'`+`objective/label`(gdir 없음, 증원 판정에서 제외). 면갑은 `u.maskFloor`가 hit에서 체력 하한. 붕괴 집계는 routSquad. 거점 목표는 `goalGuard`가 가까운 적 수비 부대를 지점으로 옮긴다.
- 17장 적용(c2·c3·c5·c7·c9~c16·x2·x4·x6·x7·x10). 브리핑·사신기 「실제 승리 조건」·관련 대사를 목표에 맞춤. 저장 구조 불변. 호송(c6·c8·x9)은 2단계.

## 호송 수레 2단계 · 2026-10-31
- `type:'cart'`(stats.cart, g=-1, side0). 부대·사기·집계·충돌·근접 반동·allyUnits·isSoldier 목록에서 제외(['keep','gate','cart']). `cartStep`: 아군 320 안·적 130 밖일 때만 이동, 막히면 축 미끄러짐, 1.5초 정체 시 다음 통행 칸으로 이동, 도착하면 hp=0·arrived. `drawCart`(characters/props/cart-*.webp, 오른쪽 기준 좌우 반전, 체력·상태 표시). goal `escort{cart,name,from[],to,need}`: c6·c8·x9. 수레 상실은 loseReason 'cart'. 회복진은 수레도 치료한다.

## 통제 구역·기회 공격·우회 길찾기 · 2026-10-31
- `ZOC`(shield/horse 90, hero 120, spear/boss 130), `zocCheck(u,live,ox,oy)`를 update 이동 직후 호출. 지나치거나 멀어지는 이동만 대상(그 적을 focus/pending 중이거나 attack·engage·wave·hold로 다가가는 이동 제외). `u.zocT` 0.5초 동안 이동 속도 ×0.5(기존 dist<30 「교전 이탈」 감속을 대체), `v.oppCd` 2.5초마다 v.damage×공격 버프×상성(counter)×0.6의 기회 공격(hit tag 'side'). AP를 쓰지 않는다. 양 진영 공통.
- `squadStepAllowed`: 경로(u.path)를 따라가는 중이고 그 상대와의 직선이 본진 성벽·시설에 막혀 있을 때만(`wallBetween`, fortBlocked 표본) 반경 한도를 f.radius×1.8로 완화. 트인 곳의 추격은 기존 320/360 그대로(cohesion-flanks 검사). 성벽 안쪽에서 장수와 부하가 서로를 기다리며 막히던 교착을 해소. 경로 없는 직진은 기존 320/360 유지.

## 적의 수레 우선 공격 · 2026-10-31
- `squadFrames`: 적 부대는 살아 있는 수레를 (거리−400)으로 비교해 우리 부대보다 먼저 공동 목표로 고른다(target.unit=cart). `acquire`: 적의 수레 평가값 −300, hold가 아닌 적은 수레 탐색 반경을 700까지 확장. 처음 수레를 고를 때 「수레 습격」 cue와 전투당 한 번 경고(goalState.cartWarn). hold 수비대의 post 제한(520)은 그대로.

## 본진 UI 직관화 · 2026-10-31
- `#basebtn`(setupBattleHUD가 phasehud에 추가, .ready 깜박임), `#basealert`(계획 중 새로 고를 수 있게 된 신병·시설 알림, 첫 턴(ap.round 1)에는 띄우지 않음, 누르면 해당 탭). `baseReady()`는 고를 수 있는 키 목록('r'+부대, 'f'+병종), `baseSeen`은 이미 본 것(사라지면 다시 알림, resetSupplySites에서 초기화), `openBase(tab)`, `baseAlertUI()`(economyUI에서 호출).
- 지도 탭: commandAt 맨 앞에서 본진(130 안)·시설(70 안)을 누르면 openBase. 시설 목록은 `.facrow` 카드에 두 갈래 버튼을 바로 두는 `#basebuttons.facgrid`(세로 2열·가로 4열). 기존 `baseSelect` 상세 화면은 호환용으로 남김. 신병 버튼은 비활성 이유(.why)를 표시.
- 실현 이펙트: buildFacility 착공(pfx slam+라벨), updateFort 완공(pfx heal+해당 병종 금빛 ring), 신병 합류(pfx heal+ring+라벨), updatePoint 확보(pfx heal+라벨), 주둔 복귀(pfx heal). 보급소 표지 글씨 20/15px와 상태·할 일 문구. 320×568·390×844·844×390에서 본진 창 무스크롤.

## 운학 역할 강화 · 2026-10-31
- 운학 = 「병으로 붕어」를 쓴 사관의 제자. 대사 11줄 추가(c1·c6·c9·c10·c14·c16), c10·c14·c16 sceneCast에 o_un 추가, BONDS_Q에 `un`(「고치지 않는 기록」, after c12, 결말 문장 포함). bio 갱신. STORY.md·CHARACTERS.md·사신기.md 동기화.

## 운학 전투 특성 「사관의 기록」 · 2026-10-31
- `scribe()`(출진한 o_un 지휘관 생존), `warnLead()`에 +10, 적장 돌진·화살비 tele의 t/max에 `scribeT()`(+1초, 운학 cue). 증원 경보 say 접두어 「운학의 기록」. 쓰러지면 즉시 해제.

## 장수별 전투 특성 · 2026-10-31
- `HERO_TRAITS`(id→[이름,설명]) 12명. `heroAlive(id)`(출진 지휘관 생존), `ledBy(u,id)`(그 장수가 이끄는 부대원), `traitDefMul(u)`(hit: 묵철 군주 300 안 .7, 해린 수레 350 안 .6), `traitAtkMul(u,t,m)`(attackDamage 끝: 호연 돌격1.25, 설화 m.shield<1 상쇄, 은랑 gate1.6). 연백 shaken k×.5, 도겸 routSquad 적 rout +3, 사율 updatePoint 확보×2, 단심 군량+3/초(#economy 표시 동일), 비연 훈련×1.5, 홍염 zocCheck R×1.5. 운학은 기존 scribe.
- 편성 카드에 `.trait` 이름+title 툴팁, ≤380px에서 이름 숨김(320 c16 무스크롤). matchupPreview는 특성 배율을 표시하지 않는다. 저장 구조 불변. `tests/hero-traits.cjs`가 켜짐/꺼짐 수치 비교.

## 그림 방향·뒷걸음질 수정 · 2026-10-31
- `ART_LEFT`(현재 gui-ruler·zhu-ruler, 2026-11-07 무진·흑철은 오른쪽 원본으로 정정)·`artFacesLeft(src)`. companionArt 이미지/`:dark` 캔버스에 `faceLeft`, soldier의 `ctx.scale`에 `artFlip(u)` 곱. 대화 `vnActor`가 `.lf`(왼쪽 원본) 토글, `#vn .vn-p.vn-l.lf`/`.vn-r.lf`로 거울 방향 반대. 천하도 `rSpr`가 `left` 저장, `rDrawSpr`가 flip과 XOR. 새 그림이 왼쪽을 보면 ART_LEFT에 추가.
- `u.vface`: update에서 이동 중이면 화면 x 이동량(dx−dy)의 감쇠 합 `u.vsx`(|합|>2.5)로, 멈춰 있으면 want(대상/지정 방향)로 즉시 정한다. soldier의 face는 vface 우선, 없으면 dir. `u.dir`(측후방 판정·turnToward 선회 속도)은 그대로. 전투 임시 상태라 저장 불변. `tests/facing.cjs`(실제 이동 뒷걸음질 프레임 147/3599→10/3599).

## AP 소진 자동 공격·잔병 정리 · 2026-10-31
- `apFree(u)`(ap<2): `apCanStrike`가 무행동/engage(아군)·적군에서 AP 부족이어도 사거리 안 공격 허용, `apStrike`는 AP 차감 없이 반환(아군 턴당 한 번 cue, freeCue는 apEndRound 초기화). 이동·후퇴·주둔 중 공격 금지, 자동 추격 없음은 유지. 공격 2 AP 규칙은 AP가 남아 있을 때만.
- `remnantTick`(update의 moraleTick 뒤, .5초): 적 squad의 처음 병사 수 `remn.start`, 지휘관 없고 n≥4·남은 병사≤max(1,⌊n×.2⌋)이면 hp0·fled·poof·「남은 병사 항복」, goalState.routed 추가. 전멸 squad도 routed. 적장/guardLord/gate 제외. reset에서 remn 초기화.
- goal hold: a>e×2면 prog += dt×.5. `tests/ap-stragglers.cjs`.

## 이동·기병·방패·12초 턴 · 2026-11-01
- 나무: buildBlock 나무 막힘 rr=r×.55+6(줄기), `treeGrid`, `treeNear(cx,cy)`로 나무 둘레 길찾기 칸 제외(cellOK). update 이동이 막히면 `steerAround`(±.5~1.7rad, 고른 쪽 1.2초 유지) 후 축 미끄러짐. squadStepAllowed: 경로 추종 중 d≤radius×1.8 완화 조건에 `!clearLine`(나무·바위 등 직선 막힘) 추가(u.still 조건은 열린 길 반경 초과를 만들어 제외). 장수의 뒤처진 병사 대기는 still<1.5인 병사만.
- 기병: matchupInfo `rush`(run 60~170, 정면1.6/측면2.4/후방3, 창진 정면 .3)·`stand`(run<60, `HORSE_STAND=.6`), tag는 돌격과 같은 'charge'. attackDamage가 rush의 run 소모/짧은 기절. performAttack 근접 명중 시 같은 squad 기병 전체 `backT=.75`, update(squad 처리 뒤)가 `horseCanChase`(아군 engage/charge+행동 AP, 적 ap>0)일 때 squad 중심에서 공동 목표 반대쪽 110으로 물러남. backT 중 공격 금지.
- `apCost(u)`: shield·royalGuard 1, 그 외 2(apCanStrike/apStrike/apFree/apUI). stats.shield 간격 1.8→1.35. `AP_TURN=12`, 시설 건설도 AP_TURN, UI 「15초」→「12초」. `tests/movement-cavalry.cjs`.

## 좌우 떨림 제거·전투 볼거리 · 2026-11-01
- `faceTo(u,f,dt,fast)`: vface는 반대 방향이 .45초(|vsx|>6이면 .12초) 지속될 때만 바뀐다. 정지 중 대상 방향 임계 .3. `u.vmT`(실제 이동 25px/s 이상이면 .3초)로 soldier의 걷기 bounce/회전/늘림을 결정(u.moving 대신). `u.rx/ry`는 update의 분리·walkable 보정 뒤 dt*14 저역통과, 차이 40 이상이면 즉시 맞춤. `RX(u)/RY(u)`를 soldier translate와 objs upright에 사용(planning에서는 실제 좌표). settleBattleVisuals가 rx/vmT 초기화. 판정·충돌·사거리는 u.x/y 그대로.
- impactBurst는 정지 요청이 있을 때만 화면 흔들림(.08초 이상 8, 그 외 4). 작은 타격 3 흔들림 제거.
- `dustTick`(update, 화면 안, 기병 질주 run>60 빈도14) → fx `dust`, 총 110개 상한, `drawGroundFx`가 drawPlans 뒤 지면층에 그리고 질주 기병(run≥90) 질주선. `slashFx`(performAttack 근접 명중) → fx `slash` upright 초승달. 화살 지면 그림자. 모두 Math.random(rand 시드 불변), rReduced에서 생략. `tests/visual-calm.cjs`.

## 숲·골짜기 위주 전장 · 2026-11-01
- 강·다리 반복이 단조롭다는 요청으로 `forest`(숲속 갈림길)·`valley`(깊은 골짜기) 추가. 15곳 중 11곳이 막힌 지형, 강은 청룡 1곳. `LAYOUT_MIRROR`(남화·망자·빙설·서량)가 지형 마스크·숲길 도로(`mirrorPts`)·앞 2개 고지 x를 좌우 반전.
- `layoutWallAt(layout,x,y)`(캐시 좌표): forest는 `FOREST_LANES`(중앙·서·동 숲길+연결로 2개, 폭 105~120+잡음)와 `FOREST_GLADES` 밖이 벽(1), 숲길 가장자리 44·빈터 테두리는 덤불(2→bamboo), 빈터 안쪽은 들판(3→plain), valley는 남북 능선2개(폭105±16, 서쪽 y1480~1610/동쪽 880~1010만 끊김)+중앙 바위, 양쪽 골짜기 대숲. `layoutWall`이 지역별 240×240 마스크를 캐시하고 terrainAt이 벽을 'cliff'로 돌려 충돌·사격(attackSight)·길찾기가 기존 절벽 규칙을 그대로 쓴다. 띠 밖(y<680 또는 >1800)은 기존과 같다.
- 그림: forest 벽은 어두운 수관 바탕+나무 덩어리, genProps가 벽 가장자리에 장식 나무(block:false)를 borderProps로 둔다. valley 능선은 바위 질감+돌무더기, 가장자리 장식 바위. 지형 설명은 숲이면 「울창한 숲 · 통행·사격 차단」. battleRoads는 지역별 roadCache.
- pixel-map이 8패턴, 숲 벽/숲길/사격 차단/경로, 반전, 골짜기 능선/중앙 들판/능선 사격 차단/끊긴 곳을 검사. 26장 적 배치·본진 경로 확인.

## 공격 중 '도망' 수정 · 2026-11-01
- 원인1: separateUnits가 같은 부대 부하와 장수를 같은 몫으로 밀어, 앞으로 가려는 호위병이 멈춰 싸우는 군주를 뒤로 밀고 부하 자리(장수 기준)가 따라 밀려 부대 전체가 미끄러졌다. `sepWeight(u,o)`: u가 멈춰 있고 사거리+20 안의 combatTarget과 싸우며 o가 움직이면 .3(같은 부대 장수면 .05), hold 정지 .35, 그 외 1. 행군 중 밀림은 기존과 같다.
- 원인2: 아군 사기 붕괴가 본진까지 1.3배 속도로 달아나고 상태 문구는 「접근·거리 조절 중」이었다. routSquad가 아군에 `m.fall`(가장 가까운 적 600 안이면 그 반대, 아니면 본진 방향 260)을 정하고 update rout가 그곳으로 간다. 재집결 시 그 턴 engage/charge/attack이 진행 중이면 prevOrder attack·prevFocus를 복원. squadActionStatus 「사기 붕괴 · 잠시 물러남 n초」. 적 붕괴는 기존(post/CITADEL).
- 남은 '멀어짐'은 숲·호수 우회 경로(path)라 정상. `tests/no-flee.cjs`. cohesion-flanks 적 추격 평균 x 기준 2800→2780(변경 전에도 2802로 경계값). movement-cavalry 나무 통과는 옮겨 둔 적장이 걸어와 교전하며 통계를 오염시켜 적장 speed/damage 0으로 고정(옛/새 규칙 모두 6/12).

## 선택 표시·계획 차례 화면 맞춤 · 2026-11-01
- `focusPoint(x,y)`: #phasehud 아래~#battlefooter 위(#apstrip 높이만큼 더 뺌) 보이는 영역 가운데에 둔다(apstrip 위치는 첫 프레임에 불안정해 높이만 쓴다). choose()와 startDeploy, launchRealmBattle/reset의 apOverview 뒤(배율은 overview 유지)에서 호출. `clampCam`은 지도 가장자리 너머 화면의 35%까지 허용(본진 근처 군주 부대 가운데 정렬).
- `selRing(x,y,rx,ry,rgb,q,fill)` 공통 고리, drawSquadFootprints의 선택 부대는 외곽선 pad46·어두운 테두리·금색 6w·흐르는 점선·selFlash 퍼짐(w=1/viewScale, 최소 .25). `targetMark`가 적 목표 부대 고리·병사 고리·도는 조준 괄호, apTargetDraw는 굵은 흐르는 점선+화살촉. fx marker는 col/big을 받아 두 겹 퍼짐+내려오는 화살표(apTargetOpen 빨강, 집결 초록).
- 신병 집결: commandAt rally가 walkable·y≥WH*.3이 아니면 nearestCell로 맞춤. `drawRally` 바닥 고리+upright 큰 깃발 「신병 집결지」, 선택 중 본진→집결 점선과 빠른 맥동. `modeBanner`가 rally/도술 위치 선택 안내 띠(좁은 화면 글꼴 축소·말줄임). `tests/select-focus.cjs`(4규격 차례마다 중앙 오차 0, 숲 지도에서 벽 클릭 스냅).

## 대사 감정·말투 개정 · 2026-11-01
- SAGA_Q/X 369줄 중 361줄(귀왕·흑철 고정 대사 8줄 제외)과 BONDS 22줄을 인물 말투(CHARACTERS.md 9절 「말버릇·감정 표현」)에 맞춰 다시 썼다. 화자·줄 수·장면·선택 키·목표 숫자(서른두 명·80초·90초)·반전 규칙(9판/x6 전 「아버지」 금지)은 그대로. 최장 65자, 3규격 무스크롤(dialogue-stage).
- 바꿀 때는 SAGA_Q/SAGA_X를 JSON으로 읽고 다시 써도 원문과 똑같이 나오는 것을 확인한 뒤 줄 단위로 교체했다. 사신기.md는 같은 문장으로 바꿨다. 짧은 옛 문장이 긴 문장 안에 들어 있으면 부분 치환 사고가 나니, 원고에서 옛 문장의 출현 횟수를 먼저 센다.

## 설정 정합성 수정 · 2026-11-01
- 연표: 선왕 사망 때 청명은 어렸고 섭정 십 년 동안 청룡은 국경 전쟁을 계속해 망자군(정체 모를 귀왕군)이 다른 나라만 쳤다. 올봄 청명이 전쟁을 멈추자 청룡이 탈영 깃발이 되어 c1부터 공격받는다. 서막 1장·c1 pre0/post10·c4 연백 문구 반영.
- 묵철은 c1 군적에서 짐작했지만 믿기 싫어 침묵(c6→c9 「아니길 바랐는데」→c10 「짐작했다」). 규칙1은 WORLD_RULES에서 「전해지지만 시험한 사람 없음」, 연구는 '덧새기기' 시도, c16 서술 「옛말은 사실이었다」. 귀왕 쪽 산 사람은 무진뿐(c14 pov 무진 대사). STORY.md 「선왕의 마지막 원정」·정합성 점검 표가 정본.

## sprite-gen 동작 시트 연결 · 2026-11-01
- `ANIM_READY`(이름 목록, 기본 빈 배열)만 `loadAnim`이 `characters/anim/<이름>/manifest.json`+`sprite_sheet_alpha`를 불러 `registerAnim`(animBox: idle 첫 프레임 알파 bbox의 중심·발·높이). 이름은 원본 전장 그림 파일명(`animName`). sprite-gen manifest는 `frame_layout.rows.<동작>[{x,y,w,h}]`·`animation.rows.<동작>.fps`.
- `drawCompanionArt`/`drawUnitArt`가 시트가 있으면 `drawAnim`으로 먼저 그린다(없으면 기존 그림). 상태는 soldier가 넣는 `animUnit`: attackAnim>0→attack(.68초 1회), vmT>0→walk/run, 그 밖 idle(time×fps 반복, u.phase 엇갈림). 몸 높이·발=기존 상자(38·y+h)라 BATTLE_FIGURE 91.2/49.4 유지. 적 세력색(TINT)·흑화('dark')는 `animSheet`가 캔버스로 캐시. 시트가 있는 유닛은 soldier의 bounce/회전/늘림을 끄고 공격 전진은 35%로 줄인다.
- `tests/sprite-anim.cjs`(가짜 시트로 프레임 선택·높이·발·색·폴백). 요청서·명령·request.json·대상 24개는 `ART_REQUESTS.md` 요청 2.

## 인간 드라마·묵철 전사 · 2026-11-02
- 묵철 c15 전사: c15 `depart:['o_muk']`+`departLabel:'전사'`(결과 화면 표시). c15 post를 무진 재기→묵철 「이번엔 내가 남는다」→무진과 함께 쓰러짐→백륜 돌입으로 다시 씀. c16 묵철 대사는 단심·운학으로, 서술은 빈자리로. c16 sceneCast에서 o_muk 제거·o_bi 추가, c14에 o_bi 추가. BONDS muk end·endingEchoes(c15 클리어 시)·STORY_ENDINGS_Q 두 결말에 묵철의 방패. 현무편 x10에 묵철 부재 2줄.
- 대사 줄 4번째 칸 `{c13:'yeonhwa'|'biyeon'}`이면 `partyLines`가 선택이 같을 때만 남긴다(c14 pre 4줄, c16 post 3줄). 대본에는 「(연화를 고른 경우)」 접두로 적는다.
- 갈등: c7 단심 반대 3줄(장부·빈 성벽), c10 단심 「그때 제가 말렸잖아요」·묵철 대사 교체, c10 post 묵철↔운학 공개 기록 충돌 4줄, c14 post 화해·죽음 예고 3줄, c8 post 홍염 마음 변화 3줄·비연 질투(국 한 그릇) 2줄, c13 pre 비연 속마음 2줄. `tests/story-death.cjs`.

## 병사 간격 축소·근접 참여 · 2026-11-02
- UNIT_SPACING 보병84/92·기병100/108, formation SP 84/100, unitSeparation 같은 부대 80(기병88·장수90), 다른 부대 104(장수·기병 116), 양군 52 유지. 장수 쪽 거리가 대형 간격보다 크게 남으면 장수 주위가 밀치며 멈춰(장수 94일 때 추격 정지 재현) 90으로 맞췄다. 조합별로 협곡 이동·양측 추격·근접 참여를 함께 재서 골랐다.
- update cohesion: `closing`(order attack·이동 중·대상이 장수 반경-40 안)이면 병사를 대형 자리로 되돌리지 않고 대상에게 직접 보낸다. 근접 참여 방패↔방패 6→9/12, 창→방패 11/11, 방패→창 7→9/12. squadStepAllowed 반경은 그대로.
- 검사: cohesion-flanks 최소 간격 80→70, 적 추격은 절대 x 대신 출발 평균 대비 +350, formation-spacing 기병 최소 90→78.

## 실행 중 자동 클로즈업 · 2026-11-02
- `cine`·`cineEvent(x,y,pri,label)`·`cineTick(dt)`(loop에서 wall dt)·`cineUser()`(canvas pointerdown/wheel/방향키). 첫 교전 `cineFirstClash`(performAttack 첫머리, squad 쌍 1회, 숨은 적 제외, pri2), 장수·적장·군주 전사(hit, pri3), 붕괴(routSquad, pri2), 적장 돌진 예고(teleTick, pri3), 성문·목표 파괴(gateDown, pri3). 확대 max(원배율×1.45,.9)·최대 1.5, 1.8초 유지 후 원배율 복귀, 쿨다운 3.2초(pri3 예외), 사용자 입력 3초 우선. playing에서만 발동, planning 등으로 바뀌면 즉시 원배율. rReduced는 보간 없이 바로. reset이 쌍 기록 초기화. `tests/auto-camera.cjs`.

## HD-2D 화면 효과 · 2026-11-04
- `HD`·`drawHD()`: draw()에서 objs 렌더 직후·drawSquadFlags 전에 화면 공간(setTransform 1)에서 처리. 전체 모드는 캔버스를 1/6 크기 `HD.cv`로 복사해 x³ 곱(`HD.bc`)을 screen .3(밝은 곳만 빛 번짐), 위 26%·아래 24%를 6띠로 흐린 복사본 겹치기(틸트시프트). 공통: `HD_GRADE[theme]` soft-light 색 보정, `hdLights()` 가산 광원(본진·확보 보급소·적 성문·적장·아군 군주·slam/bolt/heal/crit pfx), 빛 입자(rReduced 제외), 가장자리 어둠 .55. canvas filter 미사용(사파리 호환).
- `#hd2dbtn`(setupBattleHUD가 header의 퇴각 버튼 앞에 둠, 「효과 켬/끔」), localStorage `spiritwar-hd2d`. loop가 playing 중 평균 프레임 >1/28초가 3초 누적되면 `HD.lite=true`(화면 복사 없음). 천하도·village에서는 그리지 않음. 헤드리스 소프트웨어 렌더 기준 1280: 끔 32·전체 16·가볍게 28fps, 390: 60·44·57fps(GPU 기기는 더 가벼울 것). `tests/hd2d.cjs`.

## 병사 간격 추가 축소 · 2026-11-04
- UNIT_SPACING 보병66/74·기병82/90, formation SP 66/82, unitSeparation 같은 부대64(기병·장수72), 다른 부대86(장수·기병98), 양군52 유지. 근접 참여 방패↔방패9/12·창→방패11/11·방패→창10/12. 장수 쪽 거리는 대형 간격+6~8로 유지(더 크면 장수 주위가 밀려 추격 정지).
- 검사: cohesion-flanks 최소 간격56, 추격 표적을 간격 값과 무관한 고정 x(2950+i×84)에 두고, 협곡 반경 허용 321. formation-spacing 기병 최소64.
- acquire: 최선 목표가 닿지 않음(score≥2e4)·focus 없음일 때 같은 부대원이 사거리 안에서 싸우는 적(장수 반경 안) 중 가장 가까운 적으로 바꾼다(뒷줄 접전+앞쪽 수레/목표 사이 반경 교착 해소). squadFrames 새 대형 자리 상한 radius-32→radius×.7(288은 straggler .92·반경 320과 붙어 off<18 정지로 기어감). battle-goals 수레 검사의 아군 위치 −450→−650(접촉 시 가세가 정상).

## 장수급 도트 그림·뒷모습 준비 · 2026-11-04
- `characters/pixel/<원본파일명>.webp` 20장(군주5+장수15, 총61KB): `tools/pixelize.py`(알파 bbox crop→BOX 축소 논리높이64→median-cut40색→알파 이진화→1px 외곽선→×4 nearest, WebP 무손실). `PIXEL_LEADERS=true`·`pixelSrc(src)`는 loadCompanionArt와 rulerArt 로드에만 적용(대화 vnSprite·인물첩·천하도는 원본). ART_LEFT는 파일명으로 판정되어 그대로 동작.
- drawCompanionArt와 drawUnitArt의 hero/boss는 이전 imageSmoothingEnabled를 저장해 끈 뒤 복원. 그림 높이 h=38 그대로라 BATTLE_FIGURE 91.2 유지.
- 뒷모습(폴백, 아래 4방향 그림이 우선): `BACK_READY=[]`(이름=원본 파일명), `characters/pixel/back/<이름>.webp`를 backArt로 로드. update가 화면 y 이동량(dx+dy) 감쇠합 `u.vsy`로 `backTo`(반대 .45초/빠르면 .12초 유지)해 `u.vback`; 정지 중에는 want 각의 cos+sin. `backOf(src)`가 animUnit.vback일 때 뒷모습을 돌려준다. 흑화(:dark)는 뒷모습 미적용, 군주는 unitArt가 rulerArt 원본일 때만. 동작 시트(drawAnim)가 있으면 시트가 우선.
- 뒷모습 생성은 컨테이너에 그림 생성 계정이 없어 `tools/make-back-views.sh`(sprite-gen gen --direction back_diagonal --facing, 기병 body-plan, → pixelize)를 사용자 컴퓨터에서 실행. `tests/pixel-leaders.cjs`.

## 장수 4방향 그림 · 2026-11-04
- `DIR_READY={이름:'fl,br,bl'}`(이름=원본 전장 그림 파일명), `characters/pixel/dir/<이름>/<fr|fl|br|bl>.webp`를 `dirArt`로 로드(`loadDirArt`, 로드 때 `footAnchor`가 아래 15% 알파 x평균으로 발 위치 계산). `dirOf(src)`가 animUnit의 `vback`·`vface`로 키를 고르고, `drawDir`는 현재 변환 a<0이면 한 번 더 뒤집어 그림 방향 그대로 그린다. 원본이 보는 방향 키는 파일 없이 기존 그림(+기존 뒤집기)을 쓴다. 흑화(:dark)·동작 시트는 기존 우선순위. 옛 `BACK_READY`/backArt는 폴백으로 남김(지금 비어 있음).
- 2026-11-04 20명 전원 등록(57장은 Codex로 생성). 원본 도트 그림도 `footOf`(발 위치 캐시, 로드 전 .5)로 놓아 방향 전환 시 발 이동 ≤3px(이전 최대 28px, 무진). 생성 그림 높이 264로 통일·실루엣 높이 차 1% 이내. cast-deployment는 해당 장수의 방향 그림도 고유 그림으로 인정.
- 생성: Canva MCP(참고 그림 generate-image → 작업 디자인 3칸 → PNG 2108 내보내기) → `tools/canva-sheet.py`(자르기+`tools/unwhite.py` 흰 배경 제거+pixelize). `tests/dir-art.cjs`(모든 등록 그림 로드·청명 4방향 선택·뒤집기 상쇄), pixel-leaders는 dirArt를 비우고 옛 back 폴백을 검사.
- 병사 4방향(2026-11-04 준비): `SOLDIER_DIR_READY={병종:'fl,br,bl'}`, `characters/soldier-dir/<shield|bow|spear|horse>/<키>.webp`(SD 일러스트, 도트 아님, 높이 384). `soldierDirOf(type,side)`가 키를 고르고 적·비청룡 아군은 `tinted(im,TINT필터)` 캔버스 캐시. drawUnitArt는 등록된 병종만 방향 그림(뒤집기 상쇄, 발 기준)·원본도 발 기준, 미등록 병종은 기존 그대로. 넣기: `tools/soldier-dir.py`(흰 배경 제거·자르기·384 맞춤) → `tools/dir-ready.py`가 두 목록 갱신. `tests/soldier-dir.cjs`. 프롬프트는 ART_REQUESTS 요청 4. 2026-11-04 Codex로 12장 등록. 병사는 방패 아래·창끝·말다리 때문에 자동 발 위치가 틀어져(방패 fr .66, 기병 br .32) 눈으로 잰 두 발(기병은 말발굽 넷) 중심 `SOLDIER_FOOT[병종][키]`를 쓴다(원본 fr 포함, tinted 캔버스에 복사). 그림을 바꾸면 이 값도 다시 잰다.

## 이동 방향 = 그림 방향(문워크 제거) · 2026-11-04
- 원인: 그림 방향을 자기 걸음(update의 own step)으로만 정하고 .45초(빠르면 .12초) 늦게 바꿨다. 실제로는 hold 중인 병사가 옆 부대 밀림·대형 복귀로 20~50px/s씩 미끄러지는데 moving=false라 방향이 그대로였고(아군 궁병·장수 부대 100% 불일치), 옆으로 갈 때 앞뒤도 갱신되지 않았다.
- `facingFromMotion(live,dt)`: separateUnits·walkable 보정이 끝난 뒤(rx 저역통과 직전) 모든 유닛의 실제 위치 변화로 화면 속도 EMA(`mvx/mvy`, 속도 크기 EMA `msp`)를 내고, 속도≥`MOVE_FACE`14·일관성(합속도/속도크기)≥`MOVE_CONS`.7이면 성분이 `MOVE_AX`.25 이상인 축의 vface/vback을 즉시 바꾼다. 60px/s 미만에서 같은 축을 되돌리는 것은 `MOVE_LOCK`.35초 잠금(접전 밀치기 깜박임 방지). `knock`은 `kbT`.3초로 제외(맞아서 밀려남). 옛 moving 경로의 vsx/vsy faceTo/backTo는 제거(두 계산이 싸워 깜박임). 멈춘 유닛의 대상 바라보기는 실제 속도<14일 때만. settleBattleVisuals가 lfx/mvx/msp 초기화. 저장·판정·`u.dir`(측후방) 불변.
- 측정(c2·c6·c11·x3, 양군 13.6만 프레임): 좌우 불일치 10.0→0.4%, 앞뒤 4.9→0.2%, 최장 3초→0.5초, 0.3초 되돌림 .035→.074/유닛·분. `tests/walk-facing.cjs`(이전 코드에서 실패 확인).
- 2026-11-04 후속(접전 후퇴처럼 보임·둥둥 뜸): ① update cohesion에서 `engaged`(대상이 사거리+30 안)거나 `closing`에 「대상이 자기 사거리+120 안」을 추가해, 맞붙은 병사를 대형 자리로 끌어 적에게서 걸어 나가게 하던 것을 막음(아군 호위대 attack/own 이탈 173→22). ② 근접 병종(사거리≤120)은 지정 대상이 사거리 밖이면 사거리 안 적을 먼저 친다(target만 임시 교체, focus 유지). ③ `u.engT`(사거리+60 안·자기 걸음 없음·패주 아님)면 facingFromMotion이 밀림 대신 그 적을 본다. 접전 중 등짐 8.7→1.5%(엄격 기준 4.8→2.2%), walk-facing에 접전 검사(<4%) 추가. 패주(rout)·다른 지정 대상으로 걷기·기병 재돌격 물러남은 의도된 이동. ④ 걸음: 위상 `u.stp`를 실제 화면 이동 거리/(몸 배율×17, 기병 26)로 누적, soldier가 |sin| 도약·착지 찌부(y−7%/x+3.5%)·걸음마다 좌우 흔들림·이동 쪽 기울임(mvx/1600, ±.07). 밀릴 때도 vmT를 켜 발을 옮긴다. 진짜 다리 움직임은 걷기 프레임 그림이 필요(ANIM_READY 시트 경로 준비됨).
- 병사 걷기 프레임(2026-11-04 준비, 그림 대기): `SOLDIER_WALK_READY={병종:'fr,fl,br,bl'}`, `characters/soldier-walk/<병종>/<키>-1..4.webp`(네 장 공통 잘라내기 상자·높이 384). `walkFrameOf(type,side)`가 vmT>0일 때 `floor(u.stp*2)%4` 프레임(두 걸음 한 바퀴)·진영색 `tinted`, 네 장 공통 발 위치(`SOLDIER_WALK_FOOT` 우선, 없으면 네 장 footAnchor 평균). `hasWalk(u)`면 soldier의 코드 도약 1.2·흔들림 .01·찌부 없음(기울임 유지). drawUnitArt는 걷기 프레임>방향 그림>원본 순. 넣기 `tools/soldier-walk.py`(4칸 분할·칸별 흰 배경 제거 `UNWHITE_KEEP=1`·공통 상자) → `dir-ready.py`. `tests/soldier-walk.cjs`. 프롬프트는 ART_REQUESTS 요청 5.
- 병사 걷기 프레임 64장 등록(Codex, 64a8cc8).
- 장수 걷기 프레임(2026-11-04, 그림 서비스 없이 코드로 생성): `tools/pixel-walk.py`가 장수 도트 그림(정면 원본+방향 3장)을 논리 64px로 되돌려 아래 24% 띠를 발 중심에서 좌우로 나눠 엉덩이 축 진자 흔들기(발끝 STRIDE 4px, 뒷발 LIFT 2px, 모든 픽셀을 원본에서 끌어와 구멍 없음) → `characters/pixel/walk/<이름>/<키>-1..4.webp` 320장(1.4MB). 2·4번은 원본과 같다(위아래는 코드 도약 3). `PIXEL_WALK_READY`(dir-ready가 갱신), `leaderWalk`·`leaderWalkOf(src)`·`leaderSrc(u)`·`artName`. drawCompanionArt/drawUnitArt(군주·적장 rulerArt)에서 걷기>방향>원본, 흑화 제외, 네 장 발 위치는 2번 프레임 footAnchor 공통. `tests/leader-walk.cjs`. 손으로 그린 프레임이 생기면 같은 경로에 덮어쓰면 된다.

## 희끄무레함·광원·걷는 박자 · 2026-11-05
- 원인: soldier의 `dim`(다른 부대 globalAlpha .62)이 계획 뿐 아니라 실행 중에도 켜져 있었다(실행 중에도 selected가 마지막 명령 부대로 남음). `dim=state==='planning'&&…`로 한정. HD는 상시 광원(본진·보급소·성문·적장·군주)·빛 입자·화면 전체 번짐(screen .3)을 제거하고 `hdImpact()`(hitStop 또는 slam/bolt/crit pfx 남은 수명)일 때만 번짐(.3×세기)과 pfx 광원. 틸트시프트는 위 12%·아래 10%·최대 .55로 축소. 색 보정·가장자리 어둠은 유지. `tests/no-wash.cjs`(이전 코드에서 실패).
- 걷는 박자: 걸음 길이를 병사13·장수19·기병20(장수 기병26)으로 줄여 보통 속도에서 프레임 7~8회/초(이전 병사 4.6). 걷기 프레임이 있는 병사 코드 도약 1.2→2.5, 장수 3→3.5. 장수 도트 걷기 STRIDE 4→5·LIFT 2→3으로 320장 재생성.
- 2026-11-05 후속(「발이 안 보이고 통통 튀기만」): 휴대폰 기본 배율에서 병사 키가 약 30px라 다리 프레임 차이(5~6px 발)가 안 보이고 도약만 보였다. 도약을 병사 1·기병 2.5로 거의 없애고, 걸음마다 좌우 기우뚱(회전 sin(phase)×.11, 기병 .05)과 착지 살짝 찌부(y−5%)로 걸음을 표현. `footfall(u)`가 stp 정수가 바뀔 때(디딜 때) 발밑 좌우 번갈아 작은 먼지(병사 .42·장수 .6·기병 .75, 수명 .32, 전체 110개 상한). 보병의 시간 기준 dustTick 먼지는 끔(기병 질주 먼지는 유지). soldier-walk 검사의 도약 비교를 「도약 ≤1.6」으로 바꿈.
## 무진 방향·좌우 떨림 · 2026-11-05
- 무진·흑철·주작 군주의 `characters/pixel/dir/<이름>/fr.webp`가 원본(왼쪽을 봄)과 거의 같아 좌우 전환이 안 보였다. 원본 좌우 반전으로 교체하고 `tools/pixel-walk.py`로 fr 걷기 프레임 재생성. 귀왕(gui-ruler) fr은 정상.
- facingFromMotion 접전(engT) 방향: 좌우·앞뒤 성분이 .35 이상일 때만, 반대로 되돌림은 `ENG_LOCK`.55초 뒤(대상이 바로 위아래일 때 초당 3번 뒤집히던 문제). 이동 방향 되돌림 잠금 `MOVE_LOCK`.35→.55, 빠른 이동(60px/s 이상)도 .4초. 걸음 기우뚱 병사 .11→걷기 프레임 있으면 .035/없으면 .07, 기병 .03. 0.5초 안 좌우 되돌림 c2 203→9, c6 42→8, x3 22→8. walk-facing 통과(접전 등짐 3.9% < 4).

## 길찾기: 아군 부대 우회·추격 · 2026-11-05
- 측정: 실제 교전에서 아군이 적에게 가려는데 거의 못 움직인 프레임 19.6%(c7 55%)의 97%가 separateUnits에 되밀림, 그 94%가 같은 부대 병사. 길찾기(findPath, 40px 격자 BFS)가 지형만 보고 유닛을 몰랐다.
- `crowdGrid(side)`(.4초마다): 같은 편 부대 중 장수가 hold/garrison·.5초 이상 정지·접전(engT)인 부대의 병사 둘레 58px 칸에 부대 번호(`crowdId`), 겹치면 −1. `crowdBlocked(g,me,x0,y0,x1,y1)` 직선 판정. `navStep`은 직선 지름길·경로 줄이기에서 이 칸을 막힘으로 보고, `findPath(...,cg,me)`가 자기 부대·목표 칸만 허용(경로 없으면 기존 findPath). `squadSlotPoint`는 다른 부대 칸이나 그 칸을 지나는 자리를 고르지 않는다(부하가 B 안쪽 자리로 1200px 돌아가며 장수가 기다리던 교착).
- `sepWeight`: 다른 부대끼리, 공격·이동·wave로 걷는 쪽과 한가한(멈춤·공격 대기 아님) 쪽이면 한가한 쪽 1·걷는 쪽 .15. 같은 부대에서 공격(attack) 명령으로 걷는(싸우는 중 아님) 장수는 .15(자기 병사가 비켜 줌, 부하에 둘러싸여 되밀리던 교착). move 명령에는 적용하지 않음(나무 통과 검사 8/12 실패). 부하의 대형 자리 복귀 문턱은 장수가 걸을 때 18→4.
- 결과: 막힘 19.6→6.9%(7판), c3·c7·x2 약 31→9%. 추격은 기존대로 focus 부대를 남은 AP로 쫓는다(같은 속도 방패병끼리 거리 거의 유지). 전투 계산 약 9% 증가. `tests/crowd-pathing.cjs`. no-flee/movement-cavalry/cohesion-flanks/zoc-pathing/formation-spacing/royal-guards/battle-goals/fortress-combat/walk-facing 통과.

## 행군 막힘: 자리 겹침 · 2026-11-05
- 측정(7판, 적에게 가려는데 거의 못 움직인 아군 프레임): 13.5%(c6 44%). 대부분 같은 부대 병사끼리 되밀림. 원인1: `squadFrames`가 위치×1.2를 반경 .7로 자르며 만든 자리가 서로 64 미만으로 겹쳐 두 병사가 한 자리를 두고 영원히 밀침. 원인2: `formation`의 자리 상한(반경−32=288)과 `squadSlotPoint` 고리 탐색(반경−12)이 straggler 선(반경×.92=294) 근처·바깥이라 자리에 선 병사가 계속 뒤처진 병사로 잡혀 장수가 기다림(pace 0).
- `spreadSlots(us,L,cap)`: 같은 부대 자리 쌍을 unitSeparation+6 이상으로 12회 이완, 장수 자리(0,0) 고정, cap 안. squadFrames 재계산(cap 반경×.7)과 formation(cap 반경×.85, 자리만 벌리고 이동 목적지 tx/ty는 그대로)에서 호출. formation 상한과 squadSlotPoint clear 반경을 반경×.85로.
- 방향: 자리가 넓어지자 c2에서 공격하러 다가가던 장수가 자기 병사에게 밀려 뒤로 미끄러지며 등을 보이는 장면이 늘었다(walk-facing 접전 등짐 6.8%). `facingFromMotion`이 engT가 없어도 attack/wave/engage로 사거리+60 안의 combatTarget에게 가려는데 실제 이동이 그 반대면(밀림) 대상을 본다(기병 backT·rout 제외). 3.7%.
- 결과 13.5→7.8%(c6 44→4%). 남은 막힘은 대부분 대상 250 안에서 앞줄 뒤에 줄 선 뒷줄(측면 감싸기 미구현). `tests/march-queue.cjs`. crowd-pathing/formation-spacing/cohesion-flanks/no-flee/movement-cavalry/zoc-pathing/royal-guards/battle-goals/fortress-combat/walk-facing/team-planning/matchups/ap-stragglers 회귀.

## 신병 합류 행군 · 2026-11-05
- 문제: 앞에 나간 부대에 본진 신병이 붙으면 다음 턴부터 신병이 「뒤처진 병사」(pace 0, 「대형 유지 · 뒤처진 병사 대기」)이고, 장수의 squadStepAllowed가 모든 부대원과의 거리를 묶어 장수가 신병에게서 멀어지는 이동도 막혔다(장수 이동 1px). 신병 자신도 성벽 우회 경로가 장수에게서 멀어지는 첫 걸음이라 반경 규칙에 막혀 본진에 갇혔다.
- `u.joining`(updateEconomy의 신병 생성 때 true, squadFrames에서 장수 반경×.85 안에 오면 false): stragglers·장수 반경 제한에서 제외, 신병 자신의 squadStepAllowed는 항상 허용, 부대 행동(move/engage 등)이 없어도 이동(합류 턴 joinedRound 정지는 그대로). 전투 임시 상태라 저장 불변. `tests/recruit-join.cjs`(이전 코드 실패 확인).

## 측면 감싸기 · 2026-11-05
- `wrapPoint(u,t,live,f)`(update의 cohesion·backT 사이): 장수가 아닌 근접(사거리≤120) 병사가 attack/wave로 대상에게 직진 중이고 대상이 사거리+260 안일 때, `wrapBlocked`(같은 편 중 멈춰 있거나 engT이거나 대상 사거리+40 안에 몰린 유닛이 직선 폭 unitSeparation−2 안에 있음)면 ① 사거리+180 안·장수 반경 안의 다른 적 중 직선이 트인 가장 가까운 적, ② 대상 둘레 앞쪽 ±100°(20° 간격, 반경 사거리×.75와 +60)의 빈 자리 중 직선이 트인 곳, ③ 아군이 적은 쪽으로 80 옆걸음. 선택은 `u.wrap`에 .5초 유지. 양 진영 공통. 전투 임시 상태.
- 측정: 7판 아군 「적 170 안·사거리 밖·제자리」 10.6→8.4%, 막힘 7.8→5.3%. 트인 들판 1부대 대 1부대 3턴 평균 참여(적 생존 중) c3/c5/c11 이전 6.7/7.1/6.8 → 6.0/7.7/7.3, 감싼 각도 173~186°→180~204°. 들판에서는 기존 분리 동작도 몇 턴이면 감싸므로 차이가 작다. 시도했다 버린 것: 적 부대를 둘러싼 호에 미리 고르게 세우기(감싼 각도 220~300°지만 참여 6.4로 낮음, 뒤로 돌아가느라 이동 AP 소진).
- `tests/flank-wrap.cjs`(c5·c11 들판 시나리오, 참여율 .6·각도 170 이상, 이전 코드도 통과하는 회귀 방지용). 18개 회귀 통과, walk-facing 접전 등짐 2.6%.

## 관문선·초반 4부대 · 2026-11-05
- 장 데이터 `pass:1`(공격전 c3·c5·c7·c9·c11·c12·c14·c15·c16·x6·x8·x10). launchChapter가 goalInit 전에 `passInit(c)`. `PASS_Y=2700` 선을 따라 `battleRoutes()` C/W/E가 그 선을 지나는 x에 관문(type 'gate'+`fence:'door'`, w220·h64, 정문 .7·샛문 .4 × stats.gate[0]×max(1,enemyF)), 선 위 walkable 칸(±40) 전부를 목책(`fence:'wall'`, ≤400 폭, 1.6배)으로 막는다. pass·canyon은 동쪽 길이 선을 안 지나 관문 2개.
- `fortBlocked`가 살아 있는 fence도 막힘으로 본다(양쪽 모두 막음), `gap`은 fence를 직사각형으로 잰다. 무너지면 `gateDown`→`passBreach`(그 길 tag 수비대의 반격 event, at+3초), `fortDown`이 buildBlock·경로 초기화. `drawFence`는 지면 좌표(성벽과 같은 방식) 나무 목책·관문, 관문 이름·내구 막대. commandAt은 fence 직사각형 안 탭을 적으로 인식.
- 수비대: tag center/west/east의 hold 병력을 각 관문 뒤로(창 PASS_Y−150, 활 −230, 그 외 −260 이후). 정해진 남하 event(tag 있는 것)는 지운다. 남서 배후 기습·귀문 증원은 그대로. `passText()`가 목표 띠에 「관문 n/m 돌파」. reset이 passState를 지운다. 전투 임시 상태라 저장 불변.
- 시험(c3·c5·c7·c11·c12): 정문을 전 부대로 2~7턴·손실 9~29명·반격 18~24명, 샛문을 1부대로 4~6턴. c11 서쪽 샛문은 1부대로 못 뚫음.
- c1·c2·x1·x2 `slots` 2→3(시작 동료 3명이 모두 출진, 아군 4부대). walk-facing 접전 등짐이 4.75%로 올라 `facingFromMotion`의 밀림 기준을 사거리+120으로, 감싸기(wrap) 이동 중에는 사거리+140 안 대상을 보게 함(2.9%).
- `PASS_LINES=false`면 관문선을 만들지 않는다(들판 이동 규칙 검사 crowd-pathing·march-queue·flank-wrap 전용). cohesion-flanks의 AP0 검사는 4번째 부대와 겹치지 않는 빈 자리를 고른다. `tests/gate-pass.cjs`(12장 봉쇄/돌파/수비대 위치/반격/목표 띠, 수비·호송 장 관문 없음, 초반 4부대).

## 적 증원 다양화·본진 수비·보급소 쟁탈·빠른 클로즈업 · 2026-11-05
- 증원(beodeul 연습전 외): 옛 RAIDS 4방향 순환 대신 `WAVES`(horse·siege·elite·rear·archer·supply)에서 `planWave(at)`가 가중치로 고른다(보급소를 쥐면 supply 3, 성벽이 서 있으면 siege 2.2). 방향은 그 gdir 귀문이 살아 있는 것만(`waveGateLive`), 없으면 null로 끊김. reset이 resetSupplySites 뒤 `nextWave=planWave(84)`, updateEvents가 at−30에 `waveEvent`를 events에 넣고 다음을 `at+max(34,60−waveN×4)(+20 군량소)`에 계획. 병력은 +⌊waveN/2⌋씩. supply는 남쪽 모서리에서 쥔 보급소로 가 `raidPost`에 hold. 기존 room 상한(96×적 배율) 그대로라 적이 많으면 작게 온다.
- launch: elite는 체력×1.3·공격×1.2, siege 플래그, 관문선이 안 뚫린 길(n→C·w→W·e→E)의 증원은 그 관문 뒤(PASS_Y−420)에 hold로 합류. drawSquadFlags 적 이름표 접두 「공성/정예/습격」.
- `raidText()`→#raidchip(goalchip 아래 66px, 없으면 42px). 「적 증원 n턴 뒤」, `waveKnown()`(beacon≥1 또는 scribe)일 때만 방향·종류. 1턴 이하면 .soon 강조, #stage.raid-on이면 #toast margin-top 24.
- 공성: attackDamage 끝에 siege×아군 keep 구조물 3배, acquire 평가 −400. 망루: initFort가 (1890,3990)·(2910,3990)에 `structure:'tower'`(64×64, hp0, 사거리400·피해22·간격1.5), `buildTower(i)` 군량 `TOWER_COST`120·AP_TURN 건설, update의 keep 공격 분기가 완공 망루도 쏨, drawFortPart 망루 그림, 탭하면 본진 창. `repairFort`/`fortRepairNeed`: 100+무너진 성벽당 60, 발자국 +6 안에 유닛이 없으면 40%로 재건 후 buildBlock. 본진 창 시설 탭에서 「본진으로 보기」 버튼을 빼고 망루 칸을 넣었다(320×568 무스크롤, 정보 줄 「시설 12초 뒤 완공」).
- 보급소: `sideIncome()` 서·동 확보 각 +4/초(updateEconomy·economyUI). 피탈 시 cine.
- 클로즈업: 확대 max(원배율×1.7,1.05)·최대1.6, 유지 2.2초, 쿨다운 2.6초, 다가갈 때 보간 7/초(돌아올 때 3.2). 새 사건: 증원 등장/반격(launch), 관문 합류, 아군 구조물 붕괴(fortDown), 본진 50·25%(hit), 보급소 피탈(updatePoint). `tests/waves-defense.cjs`.

## 현무편 부대 늘림 · 2026-11-06
- 현무편은 동료가 끝까지 3명(아군 4부대)이라 출진 칸 4~5가 비었다. 대사에 이미 나오는 동맹 장수를 장 뒤 합류로: x3 `joinAfter:['o_muk']`(청룡 원군), x5 `['o_hong','o_ha']`(주작), x8 `['o_eun']`(백호). x4·x5 slots 3→4. 결과 동료 3→4(x4)→6(x6)→7(x9), 아군 4→5→6부대(청명편과 같은 흐름). 대사·장 순서·목표 불변, 국가 소속과 동맹 파견 편성은 별개 원칙대로.
- `loadRealm`: route xuan 저장이면 SAGA_X의 cleared 장 joinAfter 중 roster에 없는 인물을 joinHero로 채운다(옛 저장 호환, 저장 키 불변).

## 강화·신병 연출 · 2026-11-06
- `powerFx(list,col,big)`: 대상마다 fx `pillar`(지면 빛 타원+upright 세로 그라데이션 기둥, lighter 합성, 1.6초, 장수 280/병사 220/건물 300 높이)와 `mote` 3개(오르는 별빛, 동작 줄이기면 생략), 한 번에 최대 40명. `powerBanner(title,sub,col)`: #stage 안 #powerup(가운데 28%, 큰 명조 글씨+진영 빛, 2.2초 powerPop, 동작 줄이기면 페이드, pointer-events 없음).
- 연결: updateFort 시설 완공(금 #ffd34d, 그 병종 전원+시설, 「★ ○○ 강화 완료」·병사 수·효과, cine pri2), 망루 완공(주황 #ffa94d), updateEconomy 신병 합류(청록 #5ff0d8, 「⚑ 신병 합류」), repairFort(주황, 살아 있는 성벽). settleBattleVisuals가 pillar·mote를 남겨 턴 끝 완공(12초 시점)에도 보인다. 판정·수치 불변.
- 2026-11-06 후속(「업데이트되면 카메라도 그쪽」): `cineFocus(x,y,label)`=cineEvent pri3(쿨다운 무시)+`cine.plan`(1.8초). cineTick이 planning에서 plan 지점으로 setCamera 보간(6/초, 확대 없음), 사용자 입력 1.5초 안·다른 state면 해제. 시설 완공·망루 완공·신병 합류·성곽 보수가 사용. 턴 끝(12초) 완공은 실행 중 확대가 바로 끝나고 choose가 카메라를 옮겨도 plan이 그 뒤 다시 비춘다. cineReset이 plan 삭제. waves-defense에 턴 끝 망루 완공 후 화면 중심 80 안 검사.

## 방패병 이동 속도 · 2026-11-06
- 사용자 요청 「방패병이 궁병보다 빠르게」: `stats.shield` 속도 44→50(궁병 45, 창병 52, 기병 100). MARCH_SPEED·지형·시설 배율은 그대로 곱해진다. 군주 부대는 호위가 방패병이라 부대 최저 속도도 함께 오른다.

## 창병 사거리 · 2026-11-06
- 사용자 요청 「창병은 공격범위가 길게」: `stats.spear` 사거리 228→300(방패병 76, 궁병 420). 장창병 시설 +30%면 390. attackRange≤120 근접 판정에는 원래부터 해당하지 않는다.

## 백호 강현 비극적 적대자 · 2026-11-06
- 사용자 요청 「사신국 군주 하나를 악역으로, 백호」+「죽음」. 강현은 옳다고 믿고 끝까지 간 적대자(순수 악당 아님). 흔들리는 장수는 호연.
- 대사: c5 pov 「한 번만 더」, c6 post 「멈출게. 왕인을 찾기 전까지는」(복선). c12 pov/pre/post 전면 개정(설계도를 백륜에게 넘김, 호연 첫 거부, 강현이 장치를 싣고 떠남). c14 pre 강현 2줄→사율·호연, c15 post 백륜과 강현 돌입+2줄, c16 pre 장치 폭발·강현 사망 9줄, c16 post 은랑 1줄. 현무편 x8 pre 2줄, x10 post 설화 1줄. sceneCast: c14 +o_sa,o_ho, c15 +o_ho, c16 +o_ho,o_eun.
- ACT_INTRO_Q 4막, RULER_LORE bai quote/relic, STORY_ENDINGS_Q 두 결말에 백호 한 문장. 반전 규칙(9판 전 「아버지」 금지)·장 순서·목표·합류·전투 데이터·저장 구조 불변. 강현은 전투 유닛이 아니다. 사신기.md·STORY.md·CHARACTERS.md 동기화.

## 천하도 휴대폰 잘림 · 2026-11-06
- 원인: 전체 보기 배율·중앙을 #rmap 전체로 계산해 가로 휴대폰(844×390)에서 #rpanel(장 안내)이 남쪽(주작성·남화·모래관)을 덮었다. `realmView(r)`: #rzoom 아래~#rpanel 위 영역과 #rpanel 오른쪽 영역 중 지도가 더 크게 들어가는 쪽을 고른다. realmCamera의 base·지역 확대 배율·중앙 정렬·이동 한계가 이 영역 기준. 입력(realmAt)은 rView 그대로. tests/map-portraits가 전체 지도가 이 영역 안·안내 상자와 겹치지 않음을 3규격에서 검사.

## 도술 뒤 자동 공격·전투 UI 편의 · 2026-11-06
- 원인: apCanStrike가 진행 중 행동이 dragon/heal/skill이면 그 시간(3 AP·2 AP) 내내 부대 공격을 막았다(apStrike가 apCommitted). `AP_CAST`·`apReserve(g)`(아직 시작 안 한 예약 행동 비용 합): 시전 구간에는 u.ap−예약 ≥ apCost이거나 apFree이면 제자리 자동 공격, apStrike는 무행동과 같이 AP 차감·apStrikeAt. engage 전용 apActionLeft는 engage일 때만 깎는다. `tests/spell-strike.cjs`(시전 구간 명중 6→14, 기술 0→6, 뒤 예약 이동 AP 보존, 가로 명령 판 ≤120px).
- UI(전투 화면 최대 유지): style 끝 「전투 UI 편의」 블록. body.battle-wide #toast 두 줄 줄바꿈, .battle-voice pointer-events:none·4.5초, #restart 붉은색, 가로(max-height:500px) commands-open에서 #orders 7열 한 줄·도술 26px·#compass 한 줄 5칸을 skills 오른쪽에(판 154→104px). 군주 카드 「군주·호위대」→「군주」.

## 넓은 전장(세 판 중 한 판) · 2026-11-06
- 사용자 요청 「같은 지역이면 같은 맵」(이미 지역별 지형·소품 시드가 같아 변경 없음, 날씨만 다름)·「세 판 중 한 판은 맵 두 배」. 장 데이터 `big:1`(c3·c6·c9·c12·c15·x3·x6·x9), `BIG_WS=1.4`(한 변 6720, 넓이 1.96배).
- `setWorldScale(ws)`(launchRealmBattle 첫머리, saga 장의 big으로 결정, 그 밖은 1): `WS`·`MAP_SCALE=2*WS`·`WW/WH`·`GW/GH/FW/FH`·`ISO_W/ISO_H`를 바꾸고 격자 배열(blockGrid·treeGrid·cellOK·prevBuf·qBuf)을 다시 만든다. 처음 호출 때 `WS_BASE`에 KEEP·CITADEL·GRANARY·SPIRIT·BEACON·REAR_SUPPLY·GOAL_SPOTS·RAIDS 원본을 저장하고 매번 원본×ws로 다시 계산(누적 없음). PASS_Y=2700×ws, GOAL_SPOTS.home은 KEEP 기준.
- 지형: terrainAt은 MAP_SCALE로 나눠 2400 논리 좌표를 보므로 자동으로 늘어난다. 배경(`background`)과 소품 생성(`genProps`)은 `withBaseMap`(MAP_SCALE=2·WW=4800·HILLS 원본)으로 원래 지도 기준으로 만든 뒤 bg는 drawImage로 늘리고 소품 위치만 ×WS(크기 그대로). HILLS는 ×WS. `battleRoutes()`는 `battleRoutesBase()`(원래 좌표, canyonRoute는 ×2 고정)를 ×WS. battleRoads/nearRoad는 원래 좌표(배경·소품 생성에서만 사용).
- 본진 기준(크기 고정): initFort 성벽·시설·망루, 본진 보급소(KEEP.y−380), 신병 집결지, 아군 부대 시작 위치(groups x·y를 KEEP 기준 오프셋으로), 본진 구역 표시. ×WS: 서·동 보급소, waveEvent 경로·보급소 습격 출발지, 연습전 후방 기습, 다리 지도 테두리. setZoom 하한 .25/WS.
- 병사 크기·속도·사거리·간격·통제 구역·장수 반경 불변. 저장 구조 불변(지도 배율은 전투 임시 상태). `tests/big-map.cjs`(8개 큰 판+일반 판: 배율, 배치 걸을 수 있음, 성벽 본진 기준 오프셋, 아군·적 거리, 관문 PASS_Y, 관문 뺀 적 진군로→본진 경로, 보급소, 실제 3턴, 일반 판으로 돌아오면 원래 값).
- 호송 수레(cartStep): 큰 협곡에서 직선 북쪽에 얇은 절벽 조각이 있어 c6 수레가 멈췄다. 막히면 축 미끄러짐 뒤 ±.5~1.5rad 옆걸음을 시도하고, 1.5초 정체 복구는 경로점 중 30~160 거리의 첫 점으로 옮긴다(바로 옆 점으로 옮겨 제자리에 머물던 문제). battle-goals 호송 검사 시간은 120초×WS².

## HD 도트 지형 시험 연결(요청 6) · 2026-11-07
- `terrain/hd/` 5파일(qing-ground·qing-road·qing-prop-bamboo-clump·qing-house·ally-wall, 크기·여백은 terrain/hd/README.md). `HD_ART_REGIONS=['beodeul']`·`hdOn()`(지역+theme qing)·`hdImg(k)`·`loadHdArt()`(부팅, 로드되면 HD 지역이면 background 재생성)·`hdTile(k)`(바닥 1024→256 nearest, 길은 x40~984 잘라 236×256, `-m`은 원본 크기 좌우 반전).
- pixelRegionBackground: HD면 캔버스 2400(한 점=월드 2, 기존 600)·바닥 패턴 채움·덤불/들판 칸 진영색 옅게(.32/.16)·15000 잡점/paintBattleGround/길 잡점 생략·길 안쪽 선을 길 패턴·성 안 마당 길 패턴·고지 안쪽/테두리 반투명. 나머지(물·절벽·논·다리)는 기존 그대로 위에 그린다. 성능 prepare 약 95→100~134ms.
- drawPixelProp: tree 종류는 대숲 시트 칸(p.v%4), 높이 r×5.4, 발 x=HD_BAMBOO_FOOT. pixelHouse: 폭 w×1.5, 발밑 y=744/768을 y+h×.13에. drawHdWall: 그림 바닥선 기울기 .34를 정등각 .707에 맞춰 전단(transform a=s, b=ty/span±.34s, d=s), 조각 수 round(|화면 x 길이|/280), 세로벽 원본·가로벽 반전. 바위·논·탑·관문은 기존 그림.
- 판정·충돌·경로·저장 불변. `tests/hd-terrain.cjs`(3규격: 버들골 HD·타일 크기·바닥 세밀도·그림별 drawImage 수·HD를 빼도 blockGrid/경로 동일·청룡성은 HD 아님). forest-field는 HD 지역을 빼고 청룡성으로 숲·들판 질감을 검사.
- 2026-11-07 2차(①~③): ally-wall 교체(기울기 .602, HD_WALL={u0:310,u1:716,mid:[512,393],slope:.602,piece:170,s:.42}), qing-road 전체 타일(자르기 없음), `ally-wall-corner` 추가: `hdWallCorners()`(살아 있는 세로 외벽 양 끝 4곳, x+y 최소 = 북서가 full)·`drawHdCorner(c)`(full은 전체 512×768, 그 밖은 x136~376 기둥만, 기준점 (256,690), 배율 .42), draw의 objs에 구조물 다음 y+1로 넣는다. hd-terrain: 그림 6장·길 256·벽 조각 8/9·모서리 4(전체 1).
- 2026-11-07 3차(④~⑦, 17장): HD_ART_FILES 23장. 바닥: bamboo 칸=qing-bush, plain 칸=qing-field, water 안쪽=qing-water(물가 테두리는 기존 돌, HD에서 흰 물보라 점 생략), marsh/ford=qing-marsh, 성 안 마당=qing-stone(`HP` 패턴 묶음). 소품 `hdPropArt(p)`: rock→boulder(r×3.4), block 나무 v%3===2→대숲(r×5.4) 그 외 willow(r×6), 테두리 장식(block:false) v%4===0→reeds(r×4.2); 칸별 발 x는 `HD_PROP_FOOT`(manifest bottom_envelope_center). 건물 `HD_HOUSE[kind]`(house/pixelHouse 7번째 인자): keep→ally-keep(폭 w×1.9, 발 992/1024), depot(군량·후방 보급)→supply-depot(1.6), fac-<병종>→ally-facility-*(1.7), 그 밖(적 거점)→qing-house. 망루: ally-tower 폭 110·발 992, 건설 중 .55. 관문선: `drawHdStrip(u,C)` 일반화(가로 fence는 `-m` 반전), `HD_PALISADE`(끝 x344~680·mid(512,375)·slope .679·piece 110), `HD_GATE`(184~840·mid(512,572)·slope .70·배율 .4 고정, 한 장). 버들골(c1)은 관문선이 없어 검사에서 passInit({pass:1})로 세운다. hd-terrain이 구조물 그리기 함수를 직접 불러 시설4·망루2·보급소·관문=문 수·목책 조각을 센다.
- 2026-11-07 4차(⑧~⑬, 6장, qing-third-manifest.json): HD_ART_FILES 29장. HP.paddy(논 구획 3곳, 테두리 그림자 유지)·HP.hill(고지 안쪽, 테두리는 반투명 유지)·HP.bank(물가: 북쪽 테두리 칸+물 아닌 곳에서 위 20·아래 28 안의 물 칸). drawCitadel: `<battleCfg.faction>-outpost`(지금 gui만) 폭 400·발 992/1024, 이름표만 남김. drawGate(gdir 귀문): gui-ghost-gate 폭 160·발 992, 은은한 깜박임 .85~1, 체력·이름 그림 위 18%. drawBeacon: beacon 폭 120·발 744, 점화 불꽃은 그림 위 12% 지점. 청룡성(bridges) 강가는 다리 레이아웃의 돌 둑 띠가 그 위에 그려져 물가 그림이 거의 안 보인다(그 띠도 HD로 바꿀 때 정리). hd-terrain: 그림 29장·적 거점·귀문·봉화대 그리기 확인.

## 귀왕 외 공통 HD 전장 · 2026-11-07 (최신 사용자 결정)
- 사용자 「귀왕 진영 빼고 나머진 통일」: 진영별 신규 그림 제작은 보류. HD_ART_REGIONS는 REGION_MAPS 중 theme!=='gui'인 12지역, hdOn은 그 목록만 확인. pixelColors/mapTheme의 전장 색도 청룡 공통(이름·경로 지명은 지역 그대로). 귀왕성·혼령곡·망자벌은 기존 잿빛 그림 유지. 적이 귀왕일 때 전용 거점·귀문 PNG는 공통 HD 지역에서 계속 쓴다. 지역별 전술 배치·날씨·충돌·길찾기·천하도·인물 불변.
- pixelRegionBackground의 bridges 돌 둑 띠는 HP.bank로 그려 qing-bank가 가려지던 문제 해결. 기존 다리/여울/홍수/결빙 판정은 그대로. tests/hd-common.cjs(12지역 공통·3귀왕 예외·15지역 그림 유무 충돌/경로 보존·물가 실제 그리기·3화면), hd-terrain의 청룡성 기대값은 HD true.

## 귀왕 망자군 병사 그림 · 2026-11-07
- `characters/soldier-gui/<병종>/fr.webp`(ART_REQUESTS 요청 7, 원본 PNG는 `raw/`). `GUI_SOLDIER_READY={병종:'fr'}`·`GUI_SOLDIER_FOOT`(눈으로 잰 발 중심)·`guiSoldier`·`guiSoldierOf(type,side)`: side 1이고 `tintFaction==='gui'`일 때만, drawUnitArt의 걷기/방향 분기보다 먼저 진영색 없이 그린다. 해당 방향 그림이 있으면 뒤집기를 상쇄(own), 없으면 fr을 기존 변환대로(왼쪽이면 뒤집힘). `hasWalk`는 망자군에 false(코드 걸음). 아군·다른 진영 적·장수·흑화는 불변. 방향·걷기 그림이 오면 READY 키와 발 위치를 더한다. `tests/gui-soldier.cjs`.

## 무진·흑철 옆걸음 방향 등록 정정 · 2026-11-07
- 사용자 제보로 20명 정지/걷기 자료와 일반 4병종 4방향을 비교했다. mujin·heukcheol 원본은 앞-오른쪽인데 ART_LEFT에 들어 있었고, 원본을 fl에/그 반대 그림을 fr에 등록한 것이 원인이었다. DIR_READY 두 항목을 fl,br,bl로 바꾸고 기존 dir/<이름>/fr.webp는 픽셀 변경 없이 fl.webp로 이동했다. 앞-오른쪽은 기존 characters/pixel/<이름>.webp를 쓴다. 두 인물의 walk fr/fl 각 4프레임도 파일 내용을 서로 재배정했다. 재그리기·추가 좌우 반전·발 위치 이동은 하지 않았다.
- ART_LEFT는 gui-ruler|zhu-ruler만 남긴다. 원본을 쓰는 대화/천하도/흑화 장수에도 올바른 방향 메타데이터가 적용된다. tools/pixel-walk.py·make-dir-views.sh·make-back-views.sh의 왼쪽 원본 목록도 함께 정정해 재생성 시 되돌아가지 않게 했다.
- tests/leader-facing.cjs 추가: 무진/흑철의 네 실제 이동 벡터→그리는 정지/걷기 파일과 양의 변환, 원본과 fr 중립 프레임의 픽셀 일치, fl 정지/중립 프레임 일치. 이전 테스트는 vface/vback 플래그나 파일명만 검사해 잘못된 그림 방향 분류를 놓쳤다. tests/facing.cjs는 왼쪽 원본 예시를 ruler:gui로 바꾸고 흑철은 오른쪽으로 기대한다. 기존 걷기/4방향/실제 이동 검사도 수행한다.

- 작업 중 Claude의 47119ba가 올라와 받아 합쳤다. 그 기본 망자군 연결·fr WebP 4장은 보존했고, fr 한 장을 뒷방향에도 쓰는 현상을 해결하려고 2단계 fl/br/bl 12장을 생성·연결했다. GUI_SOLDIER_READY 각 병종 fr,fl,br,bl; GUI_SOLDIER_FOOT 방향별 값은 characters/soldier-gui/README.md에 있다. 걷기 시트는 미제작, hasWalk false/코드 걸음 유지. guiSoldierOf의 own 분기로 방향별 그림의 반전 상쇄. tests/gui-soldier.cjs를 16로드/네 방향 전용 파일/모두 양의 변환 기준으로 갱신했다. 옆걸음 수정과 새 그림을 함께 커밋하며 47119ba 위에 쌓는다.

## 사신전기 연대기(청명·서진 번갈아) · 2026-11-07
- 사용자 요청 「창세기전처럼 번갈아, 시작 시 고르기 없음, 맞붙는 곳은 편 선택」(사용자가 「무진」이라 쓴 것은 현무편 주인공 서진으로 해석). `CHRONICLE`(25항목, `['c3','x2']`가 충돌)·`CLASH`·`CHRON`(기본 true)·`CHRON_KEY='spiritwar-chronicle-v1'`. 순서는 각 장의 f 난도(시간순)를 따른다: c1 x1 c2 [c3|x2] c4 x3 c5 c6 x4 c7 x5 c8 c9 x6 c10 x7 c11 c12 x8 c13 x9 c14 c15 x10 c16.
- 상태: 활성 갈래의 R에 다른 갈래 R을 `R.twin`으로 품고 둘 다 `chron:true`. 저장 하나에 둘 다 들어간다. `newChronicle(r)`(twin의 서막 intro=true), `chronSwap()`(저장→R 교환→setRoute→편성 복원→showRealm), `chronNext()`(첫 미완료 항목), `chronStep()`(sagaAfterChapter 래퍼: 다음이 다른 갈래면 교환+「시점 전환」 카드→`sagaAfterChapter0`(옛 본문, 막 전환 포함), 충돌이면 `chronClash`), `chronPick(id)`, `chronProxy(id)`(이긴 충돌 장의 상대 장을 twin에서 완료·경험치·금 지급, 지역 소유는 바꾸지 않음). sagaBattleDone의 `final`은 연대기가 남아 있으면 무시(x10). resumeRealmSave가 불러온 뒤 충돌·갈래 전환을 이어 준다.
- setRoute의 SAVE_KEY는 CHRON이면 연대기 키. 옛 이야기별 키는 지우지 않고 메뉴 「예전 저장」으로 그 갈래만 이어하기(CHRON=false). 관리자 메뉴 점프는 기존처럼 단일 갈래 fixture(twin 없음)다. `tests/chronicle.cjs`(25단계 순서·두 편 선택·대리 완료·현무 최종장 비종료·저장/재개·3화면).

## 1장 적장 격파 즉시 승리 · 2026-11-07
- 사용자 제보 「청명 1스테이지 적 지휘관을 잡아도 판이 안 끝난다」: 버들골(beodeulTrial)에서 후방 보급소가 끊긴 채(rearSupplyCut) 적장을 쓰러뜨리면 「후방 보급소를 되찾아야 승리합니다」 문구만 띄우고 계속했다. 이 조건을 빼고 적장 격파(goalBossWins)면 바로 end(true). 후방 보급소 차단의 수입·증원 정지는 그대로. `supplyVictoryWarn` 변수는 남지만 쓰이지 않는다.

## 판의 틀·전투 중 사건 · 2026-11-07
- 사용자 「매번 같은 패턴」→ 제안 A(판의 틀)·B(전투 중 사건) 선택. 장 데이터 `form`: siege(c4·x3·x5)·field(c7·x8)·raid(c11·x7, slots 3). `ev:[[턴,종류,방향]]`: rear·flank·elite·aid 16장(c2·c5·c6·c8·c9·c10·c12·c13·c14·c15·c16·x2·x4·x6·x9·x10).
- launchChapter 끝 `formInit(c)`(goalInit 뒤). field/raid는 passInit에 빈 객체(관문선 없음). `FORM_INFO`·`SCRIPT_EV`·`formState{alarm,aid,woke}`. siege: 망루 hp=max, 1턴 w·e 기병·2턴 n 공성·3턴 s 배후 events(script:'포위'), updateEvents 다음 증원 간격 34초 고정. field: `formMove`로 아군 중심 WH×.6·적(boss 제외) WH×.4(세로 .45배 압축), boss는 그 앞 −420, 적 일반병 tag 'field'→ AP_TURN+1에 tag 행진 event(route 가운데→본진). raid: 적 전원 `u.sleep`, 태그 행진 event 삭제·nextWave=null, updateEvents는 경보 전 증원 계획 안 함(경보 뒤 time+60). acquire는 sleep이면 null, zocCheck는 sleep 적 무시, hit이 `formWake(squad,true)`, attackDamage 끝 ×2.5(t.sleep). `formTick`(update의 goalTick 앞, .25초): 아군 380 안·sleepWake 도래·경보 후 2턴이면 깨움, 첫 깨어남이 경보(배너·cineFocus·1100 안 2초 뒤 깨움). `drawNight`(drawHD 뒤 multiply+가장자리 어둠).
- ev: 파도 종류는 `waveEvent({k,dir,at:턴×AP_TURN−1})`+`script/sub`로 events에 넣고, launch가 script면 powerBanner+cineFocus. 기존 경보(warnLead)가 한 턴 전 알린다. script 사건은 적 병력 상한(room)을 최소 14 허용. aid는 `aidArrive()`: 살아 있는 g≥1 부대 중 남은 비율 낮은 2개에 recruitType 8(기병 6)명(spawnAt actual, applySagaUnitLevel, joining·joinedRound), 아군 체력 +20%·아군 부대 사기 +20, 배너.
- `restartBattle`은 saga 장이면 `launchChapter`로 다시 차린다(이전에는 launchRealmBattle만 불러 목표·관문선·틀이 빠졌다). openChapter 브리핑 줄에 틀 이름·「⚠ 전투 중 사건」. 저장 구조 불변(전투 임시 상태). `tests/battle-forms.cjs`.

## 시작 승리 조건 알림·전장 선명도 · 2026-11-07
- `goalHeadline(c)`(goal 종류별 짧은 문구, goal 없으면 버티기/적장 격파)·`goalBanner(c)`: formInit 끝에서 250ms 뒤 powerBanner에 `.goalb`(어두운 판·줄바꿈 keep-all·세로 34%, 가로 휴대폰 52%·작은 글씨). 2.3초 뒤 사라지고 판의 틀 설명 배너는 2.7초에 이어서. powerBanner는 `goalb`를 지운다.
- 선명도: `measure`의 dpr을 min(3, devicePixelRatio, √(4.2e6/CSS면적))로(이전 상한 2라 3배 휴대폰에서 1.5배 늘어나 흐렸다). drawHD의 틸트시프트 띠 제거, 색 보정 알파×.45, 가장자리 어둠 .55→.26. 계획 중 비선택 아군 dim .62→.85.

## 클로즈업 슬로우모션·본진 피습 경보 · 2026-11-07
- cineEvent: 유지 `CINE_HOLD`3.2초(이전 2.2), 쿨다운 4.2초(pri<3), 모든 사건 사이 최소 1.8초(`cine.last`, 겹치면 무시). 받아들인 사건마다 `slowmo`(pri3 .85초, 그 외 .55초, rReduced 제외)를 켜고 loop가 advancePhase에 dt×.35(마지막 .25초에 1로 복귀)를 넘긴다. 테스트의 advancePhase 직접 호출은 영향 없음. cineReset/cineUser가 slowmo를 끈다.
- 새 클로즈업: battleImpactEmit priority≥3(아군 장수·부대 위기·전멸), launch의 첫 진격/증원은 pri3·라벨 「적 진격」(관문선 없을 때)·script 이름. `B0.first`(reset이 초기화).
- `baseAlarm{t,warn,cine,at}`: hit이 아군 keep(본진·성벽·시설·망루)에 맞으면 기록. `baseAlarmTick`(update, formTick 뒤): 3초 안 피격이면 `#basewarn`(붉은 깜박 띠, 누르면 `baseAlarmGo` 본진으로) 표시, 실행 중 8초마다 say·combatCue·단심 음성, 20초마다 cineEvent. reset/showRealm이 숨김. `tests/cine-alarm.cjs`, auto-camera는 3.2초 유지·최소 간격에 맞춤.

## 계략·원형 명령 메뉴 · 2026-11-08
- `STRATS`(fire 군량150·3AP·숲 / water 90·남은 AP 전부(≥3)·숲·물가·다음 턴 / lure 40·2AP·적 부대)·`HERO_STRATS`(장수별, `heroStrats(id)`: o_hero는 청명 lure·서진 water+lure)·`groupLeaderId(g)`. 자원은 군량 `gold`. AP_NAMES·apAdd 비용에 추가, apUndo가 `a.food` 환불, apStart가 `stratStart`. commandAt은 `STRATS[mode]`면 `stratTarget`(lure는 1000 안 적, fire/water는 1600 안·`stratWhere`(forestNear: 나무 forestProps/borderProps 수×.07+bamboo·forest cliff 비율, 물 비율)).
- 화공: `fires[]`{r210,life15,wind(rand),tick .5,spread 2.2}; .5초마다 반경 안 양군(구조물 제외) max×7%(장수 2.5%) hit 'fire'; 바람 ±.55rad 190 앞에 자식 불(숲이면, 아니면 35%), gen<4·총 14개 상한, 물에 막힘. 수공: `floods[]`{at=다음 턴 시작+1초}: 반경 340 양군 max×24%(장수 10%)·기절 .9·흐름 방향 150 밀림·불 끔·6초 감속. 유인: 성공 확률 .6(+.05 군주, +.1 계략 1개 장수) → 적 squad order attack·focus 우리 장수·post 해제·`lureUntil`(1턴, 출발 900 넘으면 복귀)·`vul`(2턴); 실패 → 우리 부대 vul 2턴·적에게 돌진. hit이 `u.vul>time`이면 ×1.4. `stratTick`(update, formTick 뒤), `drawStratGround`(drawGroundFx 뒤)·`drawStratFlames`(objs 뒤 upright 불꽃·연기). reset이 fires/floods 초기화.
- 원형 메뉴 `#ring`(stage 안, `openRing(g,sub)`·`ringItems`·`ringTick`(loop가 매 프레임 부대 화면 위치 따라감, planning·선택·apReady/advance 아니면 닫음)·`closeRing`). choose(i)가 계획 중이면 다음 틱에 연다(apNext 자동 넘김 포함). commandAt 첫머리에서 닫는다(땅 누르기 그대로 동작). `toggleBattleTray`는 계획 중 부대 선택이면 고리를 토글(전군일 때만 옛 판). 항목: 공격·이동·진형·돌격(기병)·필살기(HERO_SKILLS 있을 때, 재사용 대기 표시)·계략(가진 것)·도술(g0만)·방향(하위)·주둔·후퇴·넘기기. 쓸 수 없는 것은 숨기고, 가진 것 중 군량·AP 부족은 흐리게+이유. 옛 판의 청룡강림·회복진은 selected>0이면 숨김. `tests/strats-ring.cjs`.

## PC 클릭 번쩍임 수정 · 2026-11-08
- 원인: ui()가 0.2초마다 `#apstrip`(넘김·취소·비우기·결과)·`#trainbuttons`·`#basebuttons`의 innerHTML을 같은 내용이라도 다시 써서, PC에서 누름~뗌 사이에 버튼이 바뀌어 번쩍이고 클릭이 사라졌다. `guardHTML(el)`이 그 요소의 innerHTML 쓰기를 내용이 같으면 건너뛴다. 실행 중 남은 초(`.apsec`)와 시간표 표시선(`.apnow`)은 다시 그리지 않고 글자·위치만 바꾼다. `tests/slow-click.cjs`(0.45초 눌렀다 떼기, 이전 코드에서 실패 확인).

## 대화 이름표 진영 표시 · 2026-11-08
- `vnFaction(id)`: o_hero는 갈래 진영, ruler:f는 f, fallen:/fallenh:는 gui, 그 밖은 characterInfo의 faction(group 있으면 그 이름, 예: 통일파). 라벨은 FACTIONS 이름에서 「국」을 빼고 「진영」(귀왕은 「귀왕군」), 색은 FACTIONS ink. vnShow가 `.vn-name` 앞에 `small.vn-fac`를 붙인다. 전장 머리 위 진영 배지는 예전 결정대로 넣지 않는다.

## 고르기 취소·턴 끝 본진 창 · 2026-11-08
- `#ringback`(`ringBackTick` 매 프레임, `ringBack`): 계획 중 선택 부대가 PICK_MODES(apengage·apcharge·dragon·heal·fire·water·lure)이거나 고리 「이동」(`ring.pick`)을 고른 상태면 「✕ 취소 · 메뉴로」(모드 끄고 openRing), 명령 직후 ap.advance 동안은 「↶ 방금 명령 취소 · 메뉴로」(apCancelAdvance+apUndo → choose가 고리를 다시 연다). 고리가 열려 있으면 숨김. commandAt이 ring.pick을 끈다.
- `baseTurnMenu()`(apNext의 「모두 지정 완료」 분기, apReadyOpen 앞): `BASE_TURN_MENU`·본진 생존·이번 턴 처음(`ap.baseRound`)이면 openBase(0)+`#baserun`(「▶ 다 했다 · 작전 실행으로」) 표시. 실행 확인(apReady)은 그대로 열리되 `#apready.behind`로 숨겨 두고, 본진 창이 떠 있는 동안 canCommand는 `ap.baseOpen`이면 허용(충원·건설). `baseTurnDone()`(#baserun·#closeprod)이 behind를 풀어 실행 확인을 보인다. apReadyClose가 본진 창·플래그를 정리. 320×568·390×844·844×390 무스크롤. team-planning은 실제 UI 흐름이라 #baserun을 누르고, 실행 확인 창 크기 검사에서는 BASE_TURN_MENU=false. `tests/ring-back-base.cjs`.

## 남은 AP로 같은 부대 이어서 지정 · 2026-11-08
- apConfirm의 1초 타이머 끝에서 `AP_RING_CONTINUE`이고 그 부대 남은 AP>0이면 apNext 대신 selected=g·openRing(g). ringItems의 add에 필요 AP(`need`)를 받아 남은 AP보다 큰 행동은 숨김(공격·이동·진형·방향·주둔·후퇴 1, 필살기 2, 돌격·도술 3, 계략 화공·수공 3·유인 2). 군량·기력·재사용 대기는 흐리게+이유 유지. 마지막 항목은 계획이 있으면 「다음 부대」(apSkip). team-planning은 마지막 부대에서 apSkip 후 실행 확인을 기대, ring-back-base에 검사 추가.

## 취소 버튼 위치·왼쪽 안내 쌓기·군량 표시 · 2026-11-08
- #ringback이 bottom:12px라 #battlefooter(카드 줄)·#apstrip 아래에 가려 이동 고르기 중 보이지 않았다. ringBackTick이 보일 때 두 요소 중 가장 높은 top 위 10px로 bottom을 맞추고 z-index 12.
- `hudStack()`(loop, ringBackTick 뒤): #goalchip·#raidchip·#basewarn·#basealert 중 보이는 것을 42px부터 4px 간격으로 왼쪽에 쌓고(최대 폭은 군량 표시 왼쪽까지), #toast top을 그 아래(최소 78px)로 둔다. raidchip의 옛 top 지정은 제거. #basewarn은 가운데→왼쪽, 문구 「⚠ 본진 피습 n% · 눌러서 보기」(cine-alarm 검사 갱신).
- `#foodhud`(`foodTick`, 오른쪽 위 42px): 🌾 군량·`foodRate()`(economyUI와 공용)/초. 늘면 .9초마다(25 이상이면 즉시) 바뀐 자리 숫자 `.fd.roll` 굴림+`.ffloat` 「+N」 떠오름, 줄면 즉시 바꿈. 동작 줄이기면 페이드. 판정·저장 불변. `tests/hud-food.cjs`(4규격 겹침 없음·취소 버튼 최상단·+N).

## 천하도 담채 풍경화 지도
- 사용자 요청: 천하도를 더 멋지고 서정적으로, 귀왕 영토는 음산하게. terrain/realm/atlas.webp(1499×1049, 불투명, 약 724KiB)를 기존 rBase 바탕 지리를 참고해 생성했다. 전투 필드/캐릭터 그림을 바꾸지 않는다.
- realmArt/loadRealmArt: 비동기 이미지 로딩 후 rBase가 있으면 buildRealmRaster 재생성. 실패하면 console 경고와 기존 코드 바탕 유지. buildRealmRaster의 종이/물결/삼각 산맥/옛 지역 소품 단계만 realmArt가 있을 때 새 그림으로 대체하고, 강·성벽·문자/낙관/방위는 그대로 위에 그린다. rIdx/rAdj/buildRoads/클릭 데이터는 같은 코드 그대로다.
- buildOwnerLayer: 새 그림일 때 소유 색 alpha 20(기존72), 국가 경계135(기존220), 지역 경계65(기존120). drawRealmFolk의 화면 높이는 새 그림일 때 clamp(22*s+16,20,52), 기존은 유지. 풍경을 가리지 않으면서 확대하면 부대가 커진다. 지도 카메라/장 표지/진군 경로/저장 형식은 불변.
- tests/realm-art.cjs 추가: 새 그림/기본 그림의 idx·adj·도로 동일, 복구 후 같은 그림, 귀왕 영역이 다른 4진영보다 어두움, 소유권 갱신, 3화면×15클릭, 이미지 요청 차단 시 기본 지도 동작. tests/map-portraits.cjs도 통과. 상세는 terrain/realm/README.md.

## 대화 첫머리 소설 서술 · 2026-11-08
- vnShow: 앞에서부터 이어지는 화자 없는(null) 줄(lead개, 뒤에 대사가 있을 때만)은 `#vn.novel`로 `.vn-novel`(어두운 덮개, 명조 문단, 앞 문단은 흐리게·현재 문단 타자, ▼ 표시) 위에 쓰고 .vn-box·.vn-stage는 숨긴다. 첫 대사에서 클래스가 빠지며 .55초 걷힘. 타자 대상은 `VN.tx`(vnNext 즉시 완성도 그 요소). `.vn-nv-skip`「대화로 ›」은 첫 대사로 이동(대화 전체 건너뛰기 아님). vnStop이 novel 해제. 대사·장면·저장 불변. `tests/vn-novel.cjs`, dialogue-stage/prologue/map-portraits/story-death/admin-menu 회귀.

## 클로즈업 짧게·원래 화면 복귀 · 2026-11-08
- 사용자 「안 누르면 12초 실행 중 잠깐 클로즈업 후 바로 원래 화면으로」: `CINE_HOLD` 3.2→1.3초. cineEvent가 처음 확대할 때 화면 가운데 월드 좌표 `cine.c0`를 저장하고, 복귀 때 `cineHome(k)`로 배율과 함께 카메라 위치도 그 화면으로 되돌린다(`CINE_BACK`7/초, 이전에는 배율만 3.2×.8로 천천히 돌아오고 위치는 사건 지점에 남았다). 계획 단계로 넘어가면 즉시 복귀(단 cine.plan이 있으면 위치는 그대로 두어 완공 지점을 계속 비춘다). cineUser·cineReset이 c0를 지운다. 슬로우모션·최소 간격 1.8초·쿨다운은 그대로. auto-camera(복귀 3.2초 안·위치 오차<6), cine-alarm(유지 .5~1.3초, 바로 뒤 겹침 무시).

## 누르기 손맛·실행 시작 군주 시점 · 2026-11-09
- 사용자 「조작감이 흐물흐물」: 휴대폰 기본 배율(.42)에서 판정 반지름이 우리 8px·적 12px(지도 24/34)라 빗나가면 지금 부대 이동 명령이나 160 안 적 짐작 공격 창이 됐고, 선택·명령 때 카메라가 즉시 95~187px 순간이동했고, 누르는 순간 반응이 없었다.
- `tapPick(x,y)`: 화면 픽셀 판정 `tapPx`(pointerdown의 pointerType: touch 24·pen 18·mouse 12, 프로그램 호출 14). 발~머리(병사 49.4·장수 91.2·관문 120 × 화면 배율) 선분까지의 거리가 가장 작은 우리/적 중 가까운 쪽. 예전 지도 거리 판정도 인정. 목책은 직사각형. commandAt의 160 근처 적 짐작은 제거(`near=enemy`). 고리 「이동」 고르기(`wasPick`) 중에는 우리 부대를 옛 24 거리로만 잡아 이동 지점이 부대 선택으로 바뀌지 않게 한다. `scrPt`·`inView`.
- `#tapring`: `tapDown`(pointerdown, 판정 결과 색 ally 금·enemy 빨강·ground 흰)·`tapMark(k)`(commandAt 결과, 조여드는 .38초)·`tapCancel`(끌기·핀치). 고른 부대는 soldier에서 selFlash .6→.42 동안 크기 1→1.13→1(동작 줄이기 제외).
- `glideCam`·`camGlideTick`(loop, clampCam 앞, .22초 감속): choose의 focusPoint(…,true), apConfirm은 지점이 `inView`면 카메라 고정·아니면 미끄럼. pointerdown이 미끄럼을 끊는다. 다른 focusPoint 호출(배치·전체 보기)은 즉시.
- `lordView()`: resumeCombat(true)에서 실행 시작 때 군주(ally hero)로 focusPoint 미끄럼. 클로즈업 복귀 기준(cine.c0)도 군주 화면이 된다.
- `tests/tap-feel.cjs`(휴대폰 터치·PC 마우스: 12~18px 빗나간 누르기 우리 5/5·적 5/5, 땅은 이동, 미끄럼, 화면 안 지점 고정, 실행 시작 군주). select-focus는 미끄럼이 끝난 뒤(320ms) 가운데 오차를 잰다. 저장·전투 판정 불변.

## 군량 표시 다듬기 · 2026-11-08
- 사용자 「군량 글자 없애고, 자리 숫자가 굴러 올라가게, 매초 말고 턴마다, 조금 작게, 다른 데 안 겹치게」. #foodhud는 🌾+숫자(13px)만, title/aria-label 「군량」. `foodTick`: 줄어들면 즉시, 늘어난 것은 state==='planning'일 때만(턴 끝에 한 번) 반영. `foodDigits(el,nv,ov)`: 자리 k마다 floor(nv/10^k)−floor(ov/10^k)칸(최대 20) 숫자 띠를 `fdSpin` 1.1초로 위로 굴림, `.fnum` dataset.v에 값. 「+N」은 아래에서 떠올라 그 자리에서 사라짐(숫자를 가리지 않음). 동작 줄이기면 굴림 없음.
- 겹침: 전체 폭 #warning(적 진격 안내)도 hudStack 왼쪽 쌓기에 넣어 right:auto·최대 폭 제한. #turnflash top을 hudStack이 왼쪽 쌓기 아래·군량 아래+6으로. `tests/hud-food.cjs`(글자 없음·13px·실행 중 불변·턴 끝 일괄·일의 자리 굴림·진격 안내 포함 4규격 무겹침).

## 진영 꼬리표 축소·이름표와 이등신 겹침 · 2026-11-08
- 사용자 「진영 꼬리표 작게, UI끼리 겹치지 않게」: .vn-fac 9px·여백 축소. `#vn .vn-box.vn-box{margin-top:16px}`로 이등신 발이 위로 올라가 이름표(상자 위로 14px 튀어나옴)와 겹치지 않음(320·390·844·1280에서 이등신 아래 < 이름표 위). 같은 요청의 소설식 첫 서술은 다른 창에서 먼저 병합된 main 구현(vn-nv-body, 「대화로 ›」)을 그대로 쓴다. 계획 중 완공 비추기 보간 6→9/초(부하 시 waves-defense towerCam 안정).

## 장수 옷 진영색 · 2026-11-08 (되돌리기 가능)
- 사용자 「장수들도 진영색으로, 롤백하자고 하면 원래대로」. `tools/faction-outfit.py`가 16명(청룡·현무·백호·주작 각 군주+3)의 `characters/pixel/<이름>`·`pixel/dir/<이름>/*`·`pixel/walk/<이름>/*`·대화 이등신 원본을 읽어 `fc/<같은 경로>`에 사본 336장(4.2MB)을 만든다. 원본 파일은 그대로. 규칙: 그림 위쪽 머리(36%, 말 탄 호연·사율 40%·비연 36% 등 HEAD)는 그대로, 아래 몸에서 피부·진한 갈색(말·가죽·나무·금)을 뺀 천을 청룡 색조212·주작356(채도 .38+)·현무 어둡게(V×.5)·백호 하얗게(채도×.18), 머리 경계 5% 부드럽게. 말 탄 인물은 아래 40% 말 몸통의 따뜻한 색 제외. 초상(배경 있는 불투명 그림)·귀왕군·통일파 제외. 호연·사율은 옷이 대부분 갈색 가죽이라 변화가 작다.
- 게임: `FACTION_OUTFIT=true`·`FC_NAMES`·`fcSrc(p)`가 loadCompanionArt·rulerArt(loadUnitArt)·loadDirArt·loadLeaderWalk·vnActor의 img.src만 fc/로 바꾼다(dataset.sprite·artName·발 위치 계산은 원래 이름 기준 그대로). **되돌리기: `let FACTION_OUTFIT=true`를 false로**(fc/ 폴더는 남아도 무해, 완전히 지우려면 fc/·tools/faction-outfit.py·tests/faction-outfit.cjs 삭제). `tests/faction-outfit.cjs`(켜짐/꺼짐 경로·귀왕·통일파·초상 그대로·404 없음·사본 수).

## 지키기 목표 턴 판정·승리 확인·군량 숫자 · 2026-11-08
- 사용자 「부두 4턴 지키기가 끝나지 않는다, 전체 확인」. 26장 모두 목표를 채우면 ending→결과 화면→천하 지도→장 완료가 되는 것은 확인(c13 holdAll은 중앙 보급소가 `capture` 변수라 그것까지 채워야 함). 문제는 hold 진행이 「적이 없을 때 1배·아군>적×2일 때 .5배·적만 있으면 감소」라서 지점에 서 있어도 적이 오가면 1~2턴이 늘거나 줄어 표시 「n/4턴」과 체감이 달랐다(c12·x4 실제 진행 12턴에도 미달).
- goalTick hold: 턴(`Math.floor(time/AP_TURN)`)마다 `s.ok`(아군>적 시간)·`s.bad`(적>아군 시간), `HOLD_TURN`=.6 × 턴을 먼저 채운 쪽으로 그 턴 1회 판정(`s.cnt`) → `s.n` ±1(say 알림), `s.n>=turns`면 그 순간 win. `s.prog`는 그리기·문구용((n+진행)×턴). showResult 승리 제목은 goal이 있으면 「목표 달성 · goalText」(남은 턴 문구 제거). `tests/all-goals.cjs`(26장 강제 달성→종료·결과·완료, hold 5장 실제 서 있기→정해진 턴에 종료), ap-stragglers hold 검사를 새 상태로 맞춤.
- 군량 숫자: 굴림이 끝난 자리 띠가 화면 배율에 따라 위 칸 조각을 남겼다. foodDigits가 1.25초 뒤 굴림을 정적 숫자로 다시 그리고, 칸 높이를 정수 16px, 굴림 중 위아래 가장자리 마스크.

## 절벽·협곡·능선·숲 HD 연결(요청 8) · 2026-11-08
- HD_ART_FILES에 qing-cliff-top·qing-gorge·qing-ridge·qing-canopy·qing-cliff-face. pixelRegionBackground(HD일 때만): pass·canyon `cliff` 안쪽=HP.cliffTop(북 끝 밝게·옆 그늘), 앞쪽 띠(아래 44 안에 통행 칸)=HP.ridge+깊이 그늘, `pass` 지형=HP.gorge(빗금 대신), valley `cliff`=HP.ridge(+북 밝게·남 그늘, 돌무더기 루프 생략), forest `cliff`=HP.canopy(+가장자리 그늘, 수관 덩어리 루프 생략). 헬퍼 `pat`·`tint`.
- 절벽 면: `HD_CLIFF`{u0 334,u1 694,k0 .6422,c0 696.2(측정 아랫선),g 32,h .6}, `cliffEdges()`(canyon·pass·valley에서 cliff 칸 중 +y/+x 이웃이 통행 칸이면 가장자리 점, battleRegion·layout·WS 키로 캐시 `cliffEdgeCache`), `drawCliffSlice(e)`: 칸 하나 길이의 화면 벡터에 그림 조각(폭 sw=화면 폭/h)을 아랫선 기울기 보정해 붙임(남쪽 면은 '-m' 반전), 조각 x는 가장자리 좌표로 순환. draw의 objs에 project y+1로 넣어 유닛과 깊이 정렬. 귀왕 지역은 hdImg가 없어 그리지 않는다. `tests/hd-cliff.cjs`.

## 제자리 공격 = 남은 AP 전부로 계속 공격 · 2026-11-08
- 사용자 「AP가 남아 있을 때 공격하면 몇 번이고 다시 공격을 누르게 됨, 일단 공격하면 계속 공격」. 원인: `attack`(제자리 공격)이 2 AP 고정이라 남은 AP로 원형 메뉴가 다시 뜨고, 그 행동은 첫 타격에 `apCommitted`가 되어 한 번만 쳤다. apAdd에서 attack 비용을 engage·garrison·water처럼 남은 AP 전부로, apStart는 attack도 u.ap를 미리 빼지 않고 `apActionLeft`=비용, apCanStrike/apStrike는 attack을 engage와 같이 공격마다 apCost만큼 apActionLeft·u.ap 차감(이동은 없음, 신호 문구 없음). 목표 창 문구 「남은 n AP · 계속 공격」. c2 측정: 궁병 실행 11→28회, 창병 11→46회, 공격 뒤 남은 AP 0(메뉴 재표시 없음).

## 대화 장면 늘리기·「폐하」 호칭 · 2026-11-08
- 사용자 「대화가 너무 짧다, 장면을 늘리고 다양한 대화·상호작용, 성격·말투 일관, 신하는 자기 군주를 폐하로」. SAGA_Q/X 26장 pre·post를 장면당 14~20줄(+456줄), pov 8장면 +2~4줄. **기존 줄은 그대로 순서도 유지하고 사이에 끼워 넣었다**(반전·목표 숫자·선택 조건 줄 보존). 새 줄 55자 이하, c9/x6 전 「아버지」·새 암시 없음, 귀왕·흑철 새 대사 없음, 묵철 c16·강현 사망 뒤 새 대사 없음. 새로 말하는 합류 동료는 그 장 `sceneCast`에 추가(partyLines가 출진 안 한 합류 동료 대사를 빼므로). 현무편에서 묵철은 x2·x3에서만 말한다(청명편 c6·c8·c11과 겹치지 않게).
- 호칭: 기존 대사·인연(BONDS)·인물 소개의 신하→자기 군주 「군주님·여왕님·스승님(설화→서진)」·이름 부르기(묵철·운학→청명)를 「폐하」로. 다른 나라 군주 호칭은 그대로. battleVoice는 대사 첫머리 「청명,」을 같은 나라 장수면 「폐하,」, 청명편 다른 나라 장수면 「청명 님,」, 현무편 다른 나라 장수면 「군주님,」으로. CHARACTERS.md 9절 호칭표 갱신. 사신기.md는 장별 대사 블록을 데이터에서 다시 만들었다(934→1413줄).
- 만든 방법: 장별 JSON을 3묶음(c1~8, c9~16, x1~10)으로 나눠 작성, 검사 스크립트(기존 줄 부분열 보존·길이·화자·호칭·반전·생사 규칙)로 확인한 뒤 index.html의 각 배열을 JSON 문자열 그대로 교체.

## 남성 말투·합류 이유·현무편 묵철 · 2026-11-08
- 사용자 「남자 캐릭터 대사가 여자 같다, 남성스럽게」. 남성 화자(o_hero 양 갈래·ruler:qing/xuan·묵철·운학·연백·도겸·호연·은랑·홍염·무진·백륜, 흑철·귀왕 제외)의 해요체 「~요」 어미를 없앴다(「~지요」 합쇼체만 허용). 청명은 신하·비연에게 해라, 묵철에게 하오, 다른 나라 군주에게 합쇼, 다른 나라 장수에게 하오. 운학은 폐하·묵철에게 합쇼, 은랑은 군주에게 합쇼·동료에게 반말. SAGA 53장면(남성 줄 약 230줄)·BONDS 13줄·전투 음성 4줄. 여성·서술·보호 문구(서른두 명·80초·90초·「이번엔 내가 남는다」 등) 불변. CHARACTERS.md 9절 「남성 인물 말투」.
- 「진영을 옮기면 이유가 있어야」: 합류 장면에 그 나라 군주의 파견 명령과 본인 이유를 2~3줄씩 추가(c2 비연, c4 설화·연백, c5 호연·사율, c6 은랑, c8 홍염·해린, x5 홍염·해린, x8 은랑).
- 현무편 x3 `joinAfter:['o_muk']` 삭제(사용자 결정: 청명편에서 같은 시기 묵철이 청명 곁에 있음). x4·x5 slots 4→3. loadRealm이 xuan 저장(연대기 twin 포함)의 roster·party에서 o_muk을 뺀다. x4 이후 묵철 대사 없음.


## 에셋 보관·재사용 도감
- asset-library/index.html: 최근 지형/천하도/망자군 67파일과 전체 게임 그림 957파일(최초 정리 기준)을 검색·확대·다운로드하는 독립 도감. 파일 경로를 옮기거나 게임 코드를 바꾸지 않는다. catalog.js를 읽으므로 로컬 HTML에서도 fetch가 필요 없다. 프레임·방향·알파·크기·SHA·HD 소품 4칸 분할·사용 문서 링크를 보관한다.
- 그림을 추가한 뒤 python3 tools/asset-library.py build로 catalog.json/catalog.js를 재생성한다. Pillow 사용, 기존 생성/변환 도구와 같은 환경. 새 종류를 만들면 도구 분류/라벨도 보완한다. 이미지와 index.html은 수정하지 않는 명령이다.
- python3 tools/asset-library.py pack --output /workspace/exports/spirit-war-art-library.zip; --collection recent이면 최근 묶음만. 저장소 밖에 ZIP을 만들고 Git에 중복 저장하지 않는다. ZIP에는 원래 폴더 경로·도감·목록·제작 요청서·기준점 문서·효과 라이선스·재생성 도구를 함께 넣는다. 업로드된 게임용 PNG/WebP를 보관하며 생성 서비스의 임시 고해상도 초안까지 포함한다는 뜻은 아니다.
- tests/asset-library.cjs: 최근/전체 검색·인물명·방향·시트 정보·반복 보기·JSON 다운로드·4화면 검사. ZIP은 CRC/모든 이미지 SHA를 검사했고 압축 내용만 공급한 브라우저로 도감/이미지 경로 완결을 확인했다. 현재 클라우드 Chrome은 file:// 이동을 관리자 정책으로 차단하므로 그 프로토콜 자체의 실행 검증은 하지 못했고, 네트워크 의존성을 없앤 로컬 구성으로 제공한다.
## 대화 이등신 마주 보기·귀왕 그림 요청 · 2026-11-10
- 사용자 「백륜이 바라보는 방향이 이상, 대화에서 서로 바라보게」: 오른쪽 자리는 기본 거울(원본이 오른쪽을 본다는 가정)이라 원본이 왼쪽을 보는 이등신은 바깥을 봤다. 19장 대화 이등신을 오른쪽 자리 모습으로 늘어놓고 확인해 백륜·도겸이 해당. 전장 도트 그림 방향(ART_LEFT)과 섞지 않으려고 대화 전용 `VN_FACE_LEFT=/(baekryun|dogyeom)\.webp/`를 vnActor의 `.lf` 판정에 더했다. 새 이등신이 왼쪽을 보면 여기에 추가. `tests/vn-facing.cjs`(양 갈래 32화자가 오른쪽 자리에서 가운데를 봄, 왼쪽 주인공은 원본).
- ART_REQUESTS 요청 9: 귀왕 영토 3전장(숲 2·협곡 1)이 실제 쓰는 지형에 맞춘 `gui-*` 16장(바닥 10·절벽 면·소품 시트 4·폐가) 프롬프트. qing-* 파일과 하나씩 짝이라 받으면 theme gui에서 키만 바꿔 연결한다. 물·습지·논은 귀왕 전장에 없어 제외.

## 요청 9 귀왕 전장 그림 전달 · 2026-11-10 (Codex)
- terrain/hd/gui-* 새16장: 바닥10·절벽면1·소품4시트·폐가1. 파일명은 ART_REQUESTS 요청9 표 그대로. 게임 선택/로더/판정은 수정하지 않았다. 청룡 원본·기존 gui-outpost/ghost-gate도 그대로다. theme gui 연결은 다음 작업.
- gui-request9-manifest.json: 각도·칸별 bbox·밑끝·해시·프롬프트·검수. 바닥1024불투명, 소품2048×512(각512칸, 밑끝496), 집1024투명(밑끝992), 절벽1024×512투명. 모두4×4·40색 이하, 알파0/255. 작은 부적/바위/나무는 게임 배율을 별도로 잡는다.
- 절벽은 약32.78도(base y=-.6439171x+676.2742), 위쪽 y=-.7050983x+526.1326, bbox320,40,704,468, 회귀x333~690. 목표-.70710678 보정·끝 겹침/클리핑 필요. 두 차례 생성에도 정확한35.26도가 아니므로 무보정 접합 완료로 취급하지 않는다. 청룡 drawCliffSlice 수치를 그대로 복사하지 말 것.
- PNG16장 규격/알파/색/격자/해시, 소품4시트 칸/발 위치, Chromium16장 decode, 에셋 도감 모바일·PC 검사 통과. 바닥2×2 미리보기 확인; 게임 연결/휴대폰 실기와 실제 투영 배율 반복은 대기. 그림을 연결했다는 의미가 아니다.
- 도감 catalog 갱신: 전체973/최근83(HD50). tools/asset-library.py의 새 소품 한글 이름·절벽 주의와 ZIP manifest 동봉, 도감 테스트의 고정67개 기대값만 최신 확장 가능하게 바꿨다. 게임 코드는 이번 그림 제작 커밋에서 그대로다. 기존 도감 보존을 위해 최신 main을 작업 브랜치에 가져온 merge99226e7 이후에 제작했다. main으로 병합하지 않는다.

## 귀왕 전장 HD 연결(요청 9) · 2026-11-10
- HD_ART_REGIONS 15지역 전부. `hdGui()`(지역 theme gui)·`GUI_HD`(qing→gui 키 16개)·`hdKey(k)`. hdImg·hdTile(캐시 키도 gui 이름)·hdPropArt(`GUI_PROP_FOOT`)·pixelHouse(gui-house 발 992)·drawCliffSlice(`HD_CLIFF_GUI`{u0 333,u1 690,k0 .6439,c0 676.27,h .53})가 사용. pixelColors·mapTheme는 귀왕 지역이면 청룡 공통 대신 귀왕 팔레트. 귀왕 거점·귀문·망자군 병사는 기존 그대로. hd-common(15지역 HD, 귀왕은 gui-prop·귀왕 팔레트)·hd-cliff(혼령곡 gui 타일·절벽 면) 기대값 갱신.

## 이어 찍은 이동 경유·원형 메뉴 계속 공격 · 2026-11-10
- 원인: 이동은 AP 시간 칸으로 나뉘어 둘째 이동이 첫 칸 끝에 시작되므로, 지형·대형 유지로 늦어 A에 못 닿으면 출발 위치에서 B로 지름길을 갔다(측정: A에 가장 가까이 간 거리 228). apStart의 move/retreat가 바로 앞의 이어진 move/retreat 중 `reached`가 아닌 것을 `ap.wp`(부대별 경유지 목록)에 넣고 첫 경유지로 formation, `apWpTick`(apTick 첫머리, 매 프레임)이 중심이 `WP_REACH`110 안이면 reached·다음 경유지로 formation. 시간 칸이 끝나면 기존대로 apHold. apEndRound가 ap.wp를 비운다. AP 비용 계산(apPoint 기준)은 그대로. 경로가 길어지므로 시간이 모자라면 B 앞에서 멈출 수 있다(의도).
- `ap.intent`: attack·engage·charge의 대상을 기억(`ap.intentKind` attack/engage), retreat·garrison에서만 지운다(이전에는 engage 외 모든 행동이 지움). 라운드 넘김 시 쓰러진 대상의 같은 squad 병사로 바꾸는 기존 처리 유지. `apContinue`: 지난 행동이 제자리 공격이고 apTargetInfo 사거리 안이면 attack, 아니면 engage. ringItems 맨 앞 `cont` 「⟳ 계속 공격」(hint=대상 이름, `intentLabel`, 보이지 않는 적이면 숨김, 2 AP 필요). `tests/ring-move-continue.cjs`(이전 코드 실패 확인).

## 도술 → 필살기 · 2026-11-10
- 사용자 「도술을 필살기로, 캐릭터마다 개성 있는 필살기 하나, 군주는 두 개」. 화면 문구 「도술」 전부 「필살기」(AP_NAMES skill·dragon·heal 「필살기」, 원형 메뉴 spell 항목 ✦ 필살기, HELP, 단축키 안내).
- 군주: `LORD_ULTS`{qing:{dragon 청룡강림, heal 청류 회복진}, xuan:{dragon 현무진동, heal 현무 귀갑진}}·`lordUlt(k)`. 내부 종류 dragon/heal·기력 45/35·지점 지정·3 AP는 그대로. resolveSpell이 서진이면 피해 ×.7+기절 2.5(적장·관문 제외)·pfx slam, 회복 25%+bf def .6 8초. ROUTE_CFG xuan spell 「현무진동」(오타 정정). #dragon/#heal 버튼 이름·예약 표시도 lordUlt.
- 장수: HERO_SKILLS에 `ult`·`desc`, o_dog 「흑수 반간계」 추가(12명). `ultEffect(id,sk,us)`(useHeroSkill의 버프 적용 뒤): volley(가까운 적 부대 170 화살비 85·적장110)·spearwall(230 밀어냄 90·기병 기절2.5/그 외 .8)·taunt(380 적 focus=묵철)·charge(기존)·gale(260 피해70·밀어냄)·snipe(760 안 가장 가까운 적장/장수 300·적장 420)·rally(360 안 다른 아군 15% 회복)·siege(520 안 관문·목책 최대 체력 30%, 없으면 200 범위 120)·survey(아군 궁병 전체 `rngUntil` 8초 → attackRange ×1.25)·wall(기존 기절+밀어냄 110)·cover(수레 30%·다른 아군 15%)·scheme(420 안 적 부대 사기 −45, 0 이하면 routSquad). 운학 버프는 rate만(atk 대신 화살비), 설화 atk 1.5, 은랑 1.5, 호연 atk 1.4, 사율 이름 「측량 사격도」. `ultFoes(c,r)`. 발동 시 powerBanner(✦ 이름, 장수 필살기·설명). `tests/ultimates.cjs`(12명 효과·군주 두 갈래·고리·도술 문구 없음). 저장 구조 불변.

## 시야·잠행·매복·기습(1~3단계) · 2026-11-10
- 약한 안개: `computeVision`(110ms 실시간 간격)이 모든 유닛의 `hid`(상대에게 숨음)·`hidT`(마지막으로 숨어 있던 time)를 계산, 적은 `seen=!hid`. `concealR(v)`: 구조물·적장(boss)·패주·`revT`(공격·피격 뒤 2초) 0, 매복 `HIDE_AMBUSH`120, 잠행 덤불 140/트인 곳 260, 그 밖은 `FOG_ON&&coverAt`이면 `HIDE_COVER`220. 상대 유닛 o의 정면 기준 cos<−.35(등 뒤)면 거리 ×`SIGHT_REAR`.45. `coverAt`(80px 칸, bamboo 또는 forestNear(110).forest≥.45, `coverCache`)·`coverNear`(5점 중 2). `FOG_ON=false`면 숲 은폐만 끈다(잠행·매복은 유지).
- acquire: 적은 hid 아군을 고르지 않고 hid focus를 지움, 아군은 직접 지정(focus)한 숨은 적만 친다. squadFrames도 전원 hid인 부대를 목표로 고르지 않는다. 적 부대가 전원 숨으면 `ghosts`(중심·time, `GHOST_LIFE`24초)·`drawGhosts`(점선 고리+「?」). `visionReset`은 reset에서.
- AP: `sneak`(이동과 같은 경로/경유지·apPoint, 비용 ceil(거리/(속도×`SNEAK_SPD`.6×칸))+1, 2 AP 이상, 기병·g0 불가, `u.sneakMv` 동안 이동 속도 ×.6), `ambush`(남은 AP 전부, apPoint `coverNear` 필수, 기병 불가, engage처럼 ap 미리 차감 없음·apActionLeft로 타격). apStart가 move·retreat·garrison·skill·필살기·계략에서 stealth/ambush를 끈다(hold·face·attack·engage·charge는 유지). apCanStrike: ambush 중 금지, stealth면 attack/engage/charge/ambush 행동일 때만. 원형 메뉴 `sneak`(ring.pick='sneak'→commandAt이 apAdd('sneak'))·`ambush`(덤불 아니면 흐림 「숲·덤불에서만」).
- `ambushTick`(update, stratTick 뒤): 매복 부대 250(`AMBUSH_R`) 안에 보이는 적이 오면 ambush 해제·`u.sprung=ap.round`·order attack·focus, 배너 「🍃 매복 발동」·cineEvent. 이동 게이트는 sprung 턴의 attack을 허용. `revealSquad`: performAttack(공격자)·hit(d>0 피격자)에서 부대 전체 stealth/ambush 해제.
- `surpriseMul(u,t,m)`(attackDamage 끝): time−hidT<3(`SURPRISE_WIN`)이면 ×min(1.5, 6/m.total)(최소1), 같은 적 부대 8초 재사용(`surprised`), 같은 공격 부대 .6초 동시 타격은 배율만. 첫 타격에 기절 .8·사기 −30·impact 「기습!/후방 기습!」·cine pri3·아군이면 powerBanner. matchupPreview가 숨은 부대에 「숨어 있음 · 기습」. `facingArc`(targetMark, 계획 중)가 적 지휘관 dir 기준 정면/측면/후방 부채꼴. HELP 상성 2줄. 저장 구조 불변. `tests/stealth-ambush.cjs`. 4단계(적 매복·정찰 맞대응)는 미구현.

## 적 매복·정찰(4단계)·인물 첫 등장 소개 · 2026-11-10
- 장 데이터 `amb:n`(c6·c8·c10·c12·c14·c15·c16 / x4·x6·x8·x9·x10). launchChapter 끝 `enemyAmbushInit(c)`(formInit 뒤): battleRoutes 길을 160 간격으로 훑어 지도 가운데 높이 쪽부터, 아군 1100(수레 520)·본진 1500 밖·서로 900 떨어진 곳 근처 140~340 안의 덤불 칸(coverAt+coverNear)에 적 보병 부대(적장·기병·호위·잠든 부대 제외, tag 없는 부대 우선)를 옮겨 stealth·ambush·post. 옮긴 부대 tag의 행진 event는 지운다. `ghostVis`를 false로 두어 처음 흔적이 생기지 않는다. 발동은 기존 ambushTick(적이면 「⚠ 적의 매복!」 배너).
- 정찰: computeVision에서 사율 부대(`SCOUT_SA`1.4, 매복은 최소 HIDE_COVER 220)·기병(`SCOUT_HORSE`1.25)이 발견 거리를 늘린다. `scoutTick`(computeVision 끝): 매복이 남아 있으면 운학 출진 시 `ambushHints('운학의 기록',1)`(본진에 가장 가까운 1곳), 봉화대 확보(beacon≥1) 시 전부. 흔적은 ghosts에 `hint:true`·`life`(4턴)·60~150 어긋난 자리, drawGhosts가 노란 「매복?」. `scout`는 visionReset에서 초기화. 브리핑 「⚠ 매복 가능」, HELP 상성 한 줄. `tests/enemy-ambush.cjs`.
- 인물 첫 등장: vnShow가 novel이 아닌 화자 줄에서 `vnIntroCheck(id)`. 키 `vnMetKey`(o_hero→'ruler:'+갈래 진영, fallen 제외), `R.saga.met`(없으면 생성, 연대기 R.twin.saga.met과 공유)에 없으면 `vnIntroShow`: #vn 안 `.vn-intro`(pointer-events none, 위쪽 띠·진영색 `--vi`·이등신 vnSprite(fcSrc, 오른쪽 자리 거울 규칙)·talkPortrait 초상·vnFaction 꼬리표·이름·역할·소개 bio(군주는 RULER_LORE.body) 38ms 한 글자씩 → 1.7초 뒤 .4초 페이드). 동작 줄이기는 즉시 전체 글. vnStop이 `vnIntroHide`. `VN_INTRO=false`로 끈다. 저장은 R.saga에 배열 하나 추가(옛 저장은 처음부터 다시 소개). `tests/vn-intro.cjs`(4화면 대화창과 겹치지 않음).
- 2026-11-10 후속(휴대폰 큰 글씨에서 소개가 띠 밖으로 넘침): `.vn-intro`를 전체 덮개(inset 0, 어두운 배경, 띠 높이 화면 84%)로, 카드는 머리(초상·이름·역할 + 오른쪽 이등신)와 아래 소개 상자 `.vi-bio`(넘치면 숨은 스크롤, 타자마다 scrollTop=끝·smooth, 동작 줄이기는 전체 글 뒤 30ms마다 1px 내림). 이제 덮개가 입력을 받는다: 화면·Enter의 첫 누르기는 `vnIntroOn()`이면 vnNext가 소개만 닫고 대사는 넘기지 않는다. 가로(높이 ≤500)는 이등신을 카드 오른쪽 28% 칸에. vn-intro 검사: 첫 누르기 닫기·띠 ≥60%·카드 화면 안·넘침 자동 스크롤. dialogue-stage·vn-novel·vn-facing·prologue·map-portraits·story-death·admin-menu·cast-deployment·forest-field·chronicle·all-goals 통과.
- 2026-11-10 후속2(「첫 대사 뒤에 날아와서 소개」): vnIntroCheck는 `VN.pend`{id,k,inf,i}만 두고(met 기록 안 함) `vnIntroWait`(150ms 확인, 대사 타자가 끝난 뒤 `VN_INTRO_WAIT`2400ms 그대로면 시작). vnNext 순서: 소개 열림→`vnIntroClose(true)`(닫고 다음 줄, 마지막 줄이면 선택지·닫기 규칙대로) / 타자 중→완성 / pend가 이 줄→`vnIntroStart`(met·twin 기록 후 vnIntroShow(...,true)) / 그 밖 다음 줄. 자동 숨김도 vnIntroClose(true). vnIntroShow fly: 무대 .vn-l/.vn-r(그 인물 쪽)의 사각형에서 `.vi-fly` 복제 그림(position fixed)을 .vi-sd 자리로 620ms(중간 밝게·커지며, 거울 방향은 CSS scale 속성까지 읽어 m0→m1), 그동안 무대 그림 visibility hidden·`.fly`로 .vi-sd 숨김, 도착 뒤 타자 시작. vnIntroHide가 복제 제거·무대 그림 복원·대기 타이머 해제. 동작 줄이기면 날기 없이 즉시. vn-intro 검사 새 흐름(첫 대사 먼저·누르기/기다림·날기·닫으면 다음 줄·다시 안 나옴·c1 대화 전체 기록 일치).

## 인물 대사·소개 개정 · 2026-11-10 (Codex)
- 병합된 최신 main c3f689b(인물 소개가 무대에서 날아오는 최신 수정 포함)를 기반으로 codex/vivid-dialogue에서 작업. 대사 외 함수/레이아웃/전투·저장 데이터는 변경하지 않았다.
- SAGA_Q16장·SAGA_X10장의 pre/post/pov 대사758줄, c13 선택 뒤9줄, BONDS_Q3편/BONDS_X1편을 개정. 죽은 군주·흑철의 고정 명령은 그대로. 도겸의 반복 「솔직히 말씀드리지요」, 전원의 약속/기록 선언과 감정 해설을 줄이고 인물별 현장 판단·요구·말다툼·머뭇거림으로 썼다. 농담은 초반/휴식 장면에 두고 사별 장면에서 걷어냈다.
- COMPANIONS5·FACTION_CHARACTERS10·RULER_LORE5의 소개/인용 개정. 첫 등장/인물첩은 기존 공유 데이터를 그대로 읽는다. 소개는 앞으로의 결말을 요약하지 않고 관찰 가능한 행동과 현재 갈등을 보여 준다. ASSET_MANIFEST20명도 bio/quote 동기화. 성별·소속·초상·병종·스킬·기존 인물 관계는 그대로.
- 사신기.md는 게임의 모든 대화/조건별 선택/인연과 동기화. CHARACTERS.md 개요/인용/대사 수(두 분기 모두 계산)·청명 말투와11절 집필 기준 갱신. 과거 검토 메모/행적 인용은 당시 표현으로 남겨 두었다.
- 원본 비교: chapter별 대화 수·화자·조건 메타데이터·앞머리 서술·고정 망자 명령 유지. 나머지 chapter 필드 전부 동일(목표·생사·합류·req·보상·slots·amb·survive·배경). index.html은 위7개 텍스트 선언을 제외하면 main과 동일함을 확인. c9/x6 이전 정체 비공개, c15 묵철/무진 퇴장·c16 강현 죽음·연화/비연 선택 조건 그대로.
- 검증: story-death(생사/편성/조건별 대사), dialogue-stage(대본 일치·반전·914줄/선택 320/390/844 화면), vn-intro(첫 대사→소개·자동/누르기·타이핑·자동 스크롤·4화면·갈래/연대기), vn-novel(소설식 서술3화면) 통과. 말투를 다시 손볼 때 CHARACTERS11절과 실제 앞뒤 대사를 함께 읽을 것. 「말버릇 한 단어」를 전 줄에 반복해 캐릭터성을 대신하지 않는다.

## 조연 관계·피난·신뢰 손상 서사 · 2026-11-10 (Codex)
- codex/vivid-dialogue의 대사 개정 위에서 후속 작업. SAGA_Q/X에 대화96줄 추가, 기존 표현3줄 수정. 운학–단심(호감→부상 명부 무단 전달→배포 동의→함께 부고), 호연–사율(호감→공동 항명→강현 사별 뒤 동행), 홍염–해린(이전 피난에서 죽은 오라비→구출 순서 충돌→청명 오해 제지), 묵철–연백(국숫집 초대→사별 편지)을 장별로 연결했다.
- c10 성 밖 주민 피난·동쪽 골목 화재·관사 개방은 고정 대화 서사. 새 피난 미션/손실 계산/호감도 시스템은 아님. 백륜의 협박, 강현의 공방 개방, 서진의 중단 약속 위반을 기존 원인과 연결한다. 추가 정체 반전이나 주요 인물 사망은 없음.
- STORY_RELATIONSHIPS.md: 관계별 동기·진행·결말, 군주 고난의 원인/결과, 집필 기준과 게임 반영 범위. 사신기.md 전체 대사 동기화. CHARACTERS.md 대사 수/관계 기준 갱신. 새 화자가 편성 때문에 사라지지 않도록 해당 sceneCast에 포함.
- 검증: index.html은 SAGA_Q/X 두 선언 외 HEAD와 동일. 전투/합류/생사/선택/보상 메타데이터 동일, 새 대화 화자 sceneCast 검사. story-death 통과. dialogue-stage는 전체1010줄/선택 및 모바일 세로·가로 검사.

## 소개를 서사 중심으로 수정·식사 대사 축소 · 2026-11-10
- 사용자 지적 반영: 20명 소개를 과거 사건·현재 목적·관계 갈등 중심으로 재작성. 생활 버릇과 식사 묘사로 인물성을 대신하지 않는다. 게임 소개 데이터/ASSET_MANIFEST/CHARACTERS 동기화.
- SAGA_Q/X 53줄 수정. 식사 권유 반복을 유족 면담·부상병 방문·교대로 교체. 호연–사율은 강변 동행, 묵철–연백은 갑옷 벗고 재회하는 약속으로 변경. x1의 왼손 식사도 삭제. 작전에 직접 영향을 주는 군량·배급은 유지. 사신기와 관계 설계서 동기화.
- 텍스트 외 코드 동일, 화자·대사 수·조건 메타데이터·생사·전투 목표 동일 확인.

## 대사·소개 균형 조정 · 2026-11-11 (Claude)
- 사용자 「너무 지엽적, 밥 얘기 그만, 소개 줄여」: SAGA_Q/X에서 줄거리와 무관한 생활 잔가지 155줄 삭제(붕대·신발·바느질·인원/수레 세기·계단·빨래·경첩·호칭 실랑이 등), 이어지는 8줄은 다듬음(1001→846줄). 사건·갈등·관계의 핵심 줄, 선택 조건 줄(c13), 보호 문구(서른두 명·80초·90초·이번엔 내가 남는다), 반전 규칙은 그대로. 화자·장 순서·목표·합류·저장 불변.
- 인물 소개 20명(COMPANIONS/FACTION_CHARACTERS bio, RULER_LORE body)을 두 문장(정체+갈등)으로 줄임. ASSET_MANIFEST·CHARACTERS·사신기·STORY_RELATIONSHIPS 동기화. 집필 기준 0번: 생활 묘사는 장면당 하나, 식사 장면은 쓰지 않는다.

## 인물 소개 날아온 뒤 크기 유지 · 2026-11-11
- 원인: 복제 그림을 상자 높이 비율(tr.height/sr.height)로만 키웠는데 무대 .vn-p와 소개 .vi-sd는 상자 비율·object-position(가운데/오른쪽 아래)·최대 폭이 달라 object-fit:contain으로 실제 그려지는 그림 크기가 달랐다(320에서 도착 순간 약 39px 변함). `vnImgRect(im)`(natural 크기·object-position·거울 반영 실제 그림 영역)로 출발·도착을 재고 복제는 그 영역 크기에 objectFit fill로, `vnIntroFly`가 그 영역끼리 이동·확대. 소개 그림이 아직 안 불러졌으면 load 뒤 날린다. vn-intro에 4화면×5인물 도착 직전 복제 = 도착 뒤 그림(오차<4px, 실제 0) 검사, 이전 코드 실패 확인.

## 적 매복·기습 큰 경보 · 2026-11-11
- 사용자 「적도 기습·매복 하나? 알 수가 없다, 크게 띄워」: 적 매복(amb 12장)·적 기습(숨어 있던 적의 첫 타격, surpriseMul)은 이미 있었지만 매복은 일반 powerBanner, 기습은 say 한 줄뿐이었다(적은 잠행 이동은 하지 않는다). `alertBanner(title,sub)`: #powerup에 `.alert`(화면 가로 붉은 띠·글씨 30~58px·3.4초 alertPop)+#stage의 `#dangerflash`(가장자리 붉은 번쩍임 1.6초), `alertAt`(reset이 −99). powerBanner는 경보가 떠 있는 2.6초 동안 무시(이어진 기습 경보도 같은 간격으로 생략). ambushTick 적 쪽·surpriseMul 적 쪽(당한 부대 이름)에서 호출. goalBanner sub에 c.amb면 「⚠ 숲에 적 매복 주의」. 동작 줄이기는 페이드만. `tests/danger-alert.cjs`(3화면 큰 글씨·화면 안·덮지 않음·우리 기습은 기존 금빛).

## 인물 소개 오래 머물기·천천히 들고 나기 · 2026-11-11
- 사용자 「소개가 좀 오래 머물게, 들어갈 때도 나갈 때도」: `VN_INTRO_PAUSE`320ms 뒤 `VN_INTRO_FLY`1100ms(이전 0·620)로 날아옴(fill both), 다 쓴 뒤 `VN_INTRO_HOLD`4800ms 머묾(이전 1700), `vnIntroLeave()`가 소개 그림을 무대 자리로 되돌려 날리며(vnImgRect 기준, 오차 ≤1px) .vn-intro.out 1초 페이드 후 vnIntroClose(true)(`VN_INTRO_OUT`1000, 이전 .42초 즉시). `vnIntroTap()`(vnNext가 소개 중 호출): 날아오는 중이면 an.finish+skip(글 전체 즉시), 쓰는 중이면 글 완성+머묾 재시작, 다 보이면 leave, 나가는 중이면 무시. vnIntroHide가 leaving/typing/skip/an 정리. vn-intro 검사 갱신(느린 날기·쓰는 중 누르기=완성·머묾·되돌아 날기·자동 머묾).

## 줄거리 개편: 쫓겨난 왕·현무의 추적·주작의 비밀 지원 · 2026-11-11
- 사용자 「청명의 초반 배신과 쫓겨나 피해 다님, 현무는 추적하며 신념에 의문, 몰래 돕는 주작. 일단 대사와 스토리만」. 정본은 STORY.md 「쫓겨난 왕 · 몰래 내민 손」. 배신자는 운학의 스승 사관장 노헌(초상 없음, 서술·대사로만)+통일파 백륜. 전투 장소·목표·합류·적 진영·선택·생사·반전 위치(c9/x6) 불변, 데이터 필드는 title·brief·pre/post/pov·sceneCast만 바꿨다.
- 다시 쓴 장: c2(「쫓겨난 왕」, 연화 시점 포함)·c3(「추격대가 막은 국경」, 서진 시점)·c7(「몰래 내민 손」, 연화 시점)·x2(「쫓으라는 명령」) 전체. 부분: c1 끝(군적을 스승에게 보냄→금군), c4(서진이 「놓쳤다」·설화·연백을 추격대 명목으로 동행), c5(상금·쫓겨난 왕), c8(「깃발 없는 원군」, 국경 순찰 명목 동행), c9(백륜 첫 대면), c10(「돌아온 왕」, 내쫓은 성을 구함·노헌 자백), x1 끝(칙서 도착), x3(놓아줌·통일파 지원 끊김), x4(강현의 비웃음), x5(「숨겨 준 여왕」·눈감아 줌), x6(쫓던 왕), x9. 운학–단심 갈등은 c7에서 「현무에 넘긴 병사 명단이 청룡 조정에 가면 가족이 위험」으로 바꿨다(c10 명부 사본 후속 그대로).
- ACT_INTRO_Q 2·3막, ACT_INTRO_X 2막, SAGA_ACTS_Q 1·2막(쫓겨난 왕·몰래 내민 손)·X 1막(쫓으라는 명령) 제목, PROLOGUE 3장 자막. 사신기.md는 장별 대사 블록을 데이터에서 다시 만들고 서막·막 서술·전개 구조 동기화. sceneCast에는 각 장의 o_ 화자를 모두 포함. 검사: dialogue-stage·story-death·vn-intro·vn-novel·chronicle·all-goals·admin-menu·prologue·battle-forms.

## 줄거리에 맞춘 전투 규칙: 쫓기는 몸·항복 받기 · 2026-11-11
- 사용자 「다음작업」(줄거리 개편 후속으로 전투도 맞추기). 장 데이터 `exile`(c2~c6=1, c7~c9=2)·`mercy`(c3·x2). formInit이 `exileLv=c.exile||0`·`battleCfg.mercy`를 정하고 reset이 exileLv=0.
- `EXILE`[{inc1,cost1},{inc .6,cost 1.5,'쫓기는 몸'},{inc .8,cost 1.25,'쫓기는 몸 · 주작의 몰래 보급'}]. foodRate(표시·HUD)와 updateEconomy(실제 수입)에 inc를 곱하고, `rcost(r)`가 충원 비용(기존 r.cost 7곳: 버튼 비활성·표시·자동 판단·train). queue에는 낸 값(cost:rcost(r))을 저장해 취소·전멸 반환이 낸 만큼. 레시피 원본은 바꾸지 않는다(재시작 누적 없음).
- mercy: shaken 첫머리에서 적 일반병이 hp0이면 `fled`(항복, 35% 확률로 「항복」 라벨), 적 사기 감소 k×1.6. 승리 조건(rout 3)은 그대로라 더 빨리 무너진다.
- 브리핑 줄 「⚠ 쫓기는 몸…」「🕊 항복 받기」, goalBanner 아래 줄에 효과 문구. 저장 구조 불변. `tests/exile-mercy.cjs`.

## 인물 소개는 평생 한 번 · 2026-11-11
- 사용자 「한 번이라도 나온 인물 소개는 두 번 다시 나오지 않게」. 기존 R.saga.met(이야기별 저장)에 더해 브라우저 전체 기록 localStorage `spiritwar-met-ever-v1`(`metEver`·`metEverAdd`, try/catch). vnIntroCheck가 셋 중 하나라도 있으면 건너뛰고, vnIntroStart가 기록한다. 새 게임·다른 갈래·다른 저장에서도 다시 안 나온다. 검사에서 소개를 다시 보려면 그 키를 지운다(vn-intro는 R.saga.met을 비울 때 함께 지움, 새 게임·다른 갈래 검사 추가).
- hero-traits는 c2(쫓기는 몸)에서 재므로 launchChapter 뒤 exileLv=0으로 특성만 비교한다.

## 거점 단순화·봉화 올리기·레벨업·상점·천하도 새 단장 · 2026-11-11
- 거점 문구 통일(「이름 · 효과」/「세우면 확보(효과)」): 군량소 군량 +8/초, 영맥 기력 2배, 봉화대. 중앙 보급소의 겹친 이름표는 그리지 않는다(군량소 이름표 하나). #tactics 상태 단추 문구도 같다.
- 봉화: `BEACON_CD=4`턴·`beaconAt`(reset −999)·`beaconLeft()`·`beaconFire()`(planning/playing, beacon≥1): 적 전원 `revT=time+AP_TURN`(숨은 적 드러남)·`aidArrive(.5,'beacon')`(원군 절반·체력 +10%·사기 +20·주황 배너). `beaconUI()`가 `#beaconbtn`을 #stage에 만들고 hudStack 왼쪽 쌓기 맨 아래에 둔다. commandAt 첫머리: 봉화대 90 안 탭이면 올림. 조기 경보·증원 미리 보기·매복 흔적은 그대로. `aidArrive(k=1,src)`.
- 레벨: `sagaHero`가 `st{atk,hp,cd}`·`pt`를 채운다(옛 저장은 pt=레벨−1). `gainXp(h,n)`(LV_MAX 20, 레벨마다 pt+1)·`GROW`·`GROW_MAX`8·`growSpend/growReset/growPoints/growStat`·`heroPower`·`openGrowth(id,back)`(back 'close'|'prep:<장>')·`openRoster`. applySagaUnitLevel이 ×(1+.04·수비)·×(1+.03·무력)·`battleCfg.vigor`, skillCd ×(1−.05·지략)(saga 전투만), 군주 지략은 시작 기력 +5. joinHero는 pt=레벨−1.
- 전공: `merit{kills,dead,n0}`(reset·launchChapter), hit 전사 분기 `meritDown(u)`(쓰러진 적은 700 안 가장 가까운 아군 부대 장수의 공, 적장·장수 5), end(true)에서 `meritReport()`→`battleReport{id,rank,kills,mvp}`. `RANKS` S ≤20%·A ≤50% 손실. sagaBattleDone: 출진 c.xp+min(킬×2, c.xp×.5)+수훈 15%(×장비 xp), 대기 30%, 금 보너스. 결과 창 `xpRows(gains)`(div role=button, 창의 첫 button은 #saga-next 유지)·`xpAnimate()`.
- 상점: `SHOP_CATS`·`shopCat`·`shopBody(cid)`(출진 준비 탭 2와 `openShop()` 공용)·`buyItem/sellItem/shopRefresh`·`shopLocked`(ITEMS.act). 새 장비 glaive·scalemail·sealshard(act 2), 보급 ration(food)·manastone(mana0)·herbs(vigor), `SUPPLY_MAX`3. `useSupplies(c)`(launchChapter 끝): 종류마다 1개 소모, `R.saga.supUsed{id,list}`로 재시작·이어하기 때 다시 쓰지 않음, sagaBattleDone 승리 때 삭제.
- 천하도: `</style>` 앞 「천하도 새 단장」 블록(#realm.saga 한정). #rend는 숨김(위쪽 `#rcoin` 금 단추=상점), #rmapwrap::before가 atlas 그림을 흐리게 깔고 drawRealm은 clearRect+지도 그림자, drawSagaMarks 장 표지는 어두운 알약+금테. sagaPanel `.saga-peek.dock`(dk-main·dk-steps·dk-party·dk-side). realmView 계산은 그대로.
- `tests/growth-shop-beacon.cjs`. 저장: R.saga.heroes[id].st/pt, R.saga.supUsed 추가(기본값 채움, 키 불변).

## 원형 메뉴 누르기 씹힘 · 2026-11-11
- 사용자 「여전히 종종 메뉴가 번쩍이며 안 눌림」. 재현: 부대를 고른 직후 0~0.16초에 원형 메뉴 항목을 누르면 휴대폰 11/24·PC 15/24 실패. 원인 ① choose의 카메라 미끄럼(.22초) 동안 ringTick이 메뉴를 매 프레임 따라 옮김 ② 항목 등장 `ringPop`이 transform을 덮어써 .22초 동안 항목이 가운데에서 바깥으로 날아감(누를 자리가 움직이고 번쩍임).
- ringTick: camGlide 중에는 도착 카메라(gx,gy) 기준 자리에 바로 고정, 반올림·3px 미만 변화 무시, `ring.hold`(메뉴 위 pointerdown~pointerup) 동안 위치 고정, --R 값 캐시(`ring.R`). openRing이 ring.x/y/R 초기화. ringPop은 `scale:.82`+투명도만(.14초, transform을 건드리지 않음).
- `tests/ring-tap-glide.cjs`(고른 뒤 0~500ms 터치·마우스 24번 전부 성공, 고치기 전 실패 확인).

## 대화 배경 장소 맞춤 · 2026-11-12
- 사용자 「7장 남화 국경 대화가 왕성 배경」: 줄거리 개편 뒤 배경이 옛 설정으로 남은 장면을 대사 내용으로 다시 고름. c7 pre·post palace→forest(남화 숲 국경), c10 pre palace→frontier(포위된 청룡성 밖), c11 pre→frontier·post→camp(현무 연구소 구출), c13 post→camp(그날 밤 염산), x7 pre→frontier·post→camp. 군주 시점(pov)·c10 post(성 안)·c16·x1 post·x9 pre는 왕성 그대로. 사신기.md 무대 표기 동기화.

## 백호 옷 하양 · 2026-11-12
- 사용자 「백호 인물 일부가 노랑·주황, 흰 옷으로」: 이전 규칙은 갈색·주황 천과 말 탄 인물의 따뜻한 색을 남겨 사율(주황 목도리·누런 말)·호연(갈색 가죽)이 그대로였다. `tools/faction-outfit.py`의 `recolor_bai`: 강현·은랑은 머리 위쪽 비율만 남기고 피부·어두운 외곽선 외 전부 하양(채도×.1, 밝기 .42+.7v), 말 탄 호연·사율은 (2026-11-12 후속 「말은 원래 색으로, 사람 옷만」) 말과 옷 색이 겹쳐 색으로 못 가르므로 `RIDER_POLY`(그림별 사람 몸통 윤곽, 픽셀 fr·fl·br·bl·대화 vn, 걷기 프레임은 같은 방향 윤곽)를 손으로 잡아 그 안만 하양, 진한 빨강 망토·주황 목도리는 윤곽 밖(그림 위 60%, 사율은 `SCARF_X`로 말 머리 쪽 제외)도 하양. 말은 원래 색. `--only bai`로 백호 84장만 다시 만듦. 원본·다른 진영 불변, 되돌리기는 기존대로 FACTION_OUTFIT=false.

## 연대기 화면·장 제목 연출·옛 저장 무시 · 2026-11-12
- 사용자 「청명·현무를 돌아가며, 이전 세이브 무시, 청명|현무 두 칸 장 목록에 연출, 장 대화 전 제목 연출, 골라서 따로 진행 없음, 맞붙을 때 편만 고름」. `CHRON_KEY` v1→`spiritwar-chronicle-v2`(옛 저장 전부 무시). 시작 메뉴의 「예전 저장」 줄 삭제, resumeRealmSave는 CHRON 고정, 부팅 때 저장이 없거나 chron이 아니면 newChronicle. HELP[0] 문구 갱신.
- `openTimeline(o)`({mode:'start'|'step'|'clash'|'view', done, next, onGo, K}): 모달에 `.chron-tl`·`.ctl-cols`(qing·xuan 열, `chronRowsOf`, 창 높이로 행 수 K를 정하고 넘치면 K−1로 다시 그림, 「⋯ 앞/뒤 n장」). 순서: 열·행 등장 → .52초 `stamped`(끝낸 장 `.ctl-seal`「完」) → .98초 SVG `.ctl-link` 붓줄(stroke-dashoffset) → 1.7초 `arrived`(다음 장 빛·문구·단추). 동작 줄이기·view는 즉시. 단추: step/start/view `#chron-go`, clash는 `.chron-pick .chron-side`(chronPick). `chronStep`이 장마다 열고(다른 갈래면 chronSwap 먼저), `chronClash(ids)`=clash 화면, worldIntro 끝·이어하기에서 start. `chronLastId`(sagaBattleDone이 기록). 안내판 「📜 연대기」·메뉴 「사신전기 연대기」.
- `chapterCard(c,then)`(#chapcard, z 95): startChapter→chapterCard→`startChapter0`(옛 본문). 초상·「○○의 이야기」·「제n장」·제목(clip 펼침)·붓선·막·지역, 2.7초 자동(동작 줄이기 1.3초)·누르기/Enter/Esc로 넘김. `CHAPTER_CARD=false`면 바로 대화(dialogue-stage 검사). `tests/timeline-card.cjs`, chronicle 검사 키 v2.
- 2026-11-12 후속(「엑셀 문서 같다, 처음부터 모든 장을 드러내지 말고, 창세기전 2 챕터 진행 참고」): openTimeline을 전체 화면 `#chronscreen`(z 90, 흐린 천하도 바탕)의 두루마리로 다시 만듦. `.cs-strip` 안 `.cs-track`에 CHRONICLE 순서로 x=110+i·S(S=폭/5, 64~104), 위 청룡·아래 현무 y의 `.cs-node`(.done/.now/.was/.clash, `.cs-dot`·`.cs-lab`), 지나온 장과 지금 장만 그린다. SVG `.cs-old`(지나온 길)·`.cs-new`(끝낸 장→지금 장 붓줄)·`.cs-fog`(앞의 안개 점선). 연출: .45초 낙관 → .95초 붓줄+두루마리 이동(translateX, 지금 장이 62%) → 1.7초 지금 장 등장+아래 `.cs-card`(초상·「○○ · 이야기 · 막」·제n장·제목 펼침·brief·#chron-go). clash는 카드에 두 편 `.chron-side`. closeModal이 #chronscreen을 숨기고 비우며, openTimeline은 #rmodal을 닫고 비운다(숨은 결과 창 단추가 다시 눌리던 문제). timeline-card(드러난 장 수 1·2·5)·chronicle 검사 갱신.
- 2026-11-12 후속2(「챕터를 세로로, 궤적은 생략」): 두루마리를 세로로. `.cs-track`이 CHRONICLE 순서 i마다 y=top+18+i·S(S=(높이−44)/5.5, 40~64), x는 청명 10%·서진 55% 칸. SVG 붓줄(cs-old·cs-new·cs-fog) 제거, 이동은 translateY(지금 장이 60% 높이). 칸 머리 `.cs-lanes`는 위쪽 고정, 폭 최대 640 가운데. 가로 화면은 왼쪽 두루마리·오른쪽 카드. 카드 등장은 scale(.96)(translateY는 선택 창에서 4px 넘침). 연출 순서(낙관 .45→내려감 .95→지금 장 1.65초)는 그대로. timeline-card는 붓줄 0개·세로 순서를 검사.
- 2026-11-12 후속3(「호연 색이 말과 겹친다」): 호연은 갑옷·말이 같은 갈색이라 RIDER_POLY 몸통을 칠하면 말 목·안장까지 흰 얼룩이 생겼다. `CAPE_ONLY={'hoyeon'}`는 윤곽 없이 위 60%의 빨강 망토만 하양으로, 나머지(갑옷·말)는 원래 색. 사율은 그대로.

## 진영색 행군 먼지 · 2026-11-12
- 사용자 「부대가 이동할 때 뒤에 고유 색 흙먼지, 청룡 파랑·주작 빨강」. `TRAIL_COL`{qing #4fa6ff, zhu #ff5a3c, xuan #3c4a6a, bai #f6f2e6, gui #9a6ad8}·`TRAIL_ON`. `unitFac(u)`: 적은 battleCfg.faction(없으면 tintFaction), 아군은 부대 장수(groupLeaderId)의 characterInfo faction, 군주·없으면 갈래 진영. `trailTick(u,dt,dx,dy,sp)`를 facingFromMotion의 footfall 옆에서 실제 이동(sp≥MOVE_FACE)일 때 호출: 초당 병사 3.2·장수 6·기병 9개(속도/40 배, 최대 1.6), 진행 반대쪽 18(기병 34) 뒤에 fx dust `tr:1`·col. 화면 밖·건물·수레·rReduced 제외, `trailN`(drawGroundFx가 매 프레임 세어 다시 맞춤) 260 상한. drawGroundFx가 tr이면 진영색 덩어리 3개+흰 하이라이트(알파 .62)로 그린다. 판정·저장 불변. `tests/faction-trail.cjs`.
- 2026-11-13 후속(「흙먼지 더 크고 잘 보이게」): 반지름 (13+p·28)×s(이전 11+22), 크기 병사 .72·장수 .95·기병 1.25, 수명 .85/기병 1.1초, 알파 .72에서 줄어듦, 아래에 어두운 그림자(.3)를 깔아 바닥과 대비. 더 키운 시험(18+34, 알파 .85)은 부대가 파란 구름 덩어리처럼 덮여 버렸다.

## 이동 탄력: 출발·물결·정렬 · 2026-11-13
- 사용자 「부대 이동을 감칠맛·찰지게」→ 제안 1(출발·정지 탄력)·2(물결 출발)·6(도착 정렬) 선택. 모두 그림만, 판정·저장 불변. `MOVE_BEAT`(false면 끔)·`BEAT_GO`.2·`BEAT_STOP`.28·`BEAT_SET`.34·`BEAT_LAG`.22.
- `moveBeat(u,dt,sp)`(facingFromMotion에서 sp 계산 직후): 자기 걸음(`u.moving`, .15초 유지 `ownT`)+화면 속도≥MOVE_FACE를 「이동 중」으로, 0.08초 이상 꺼져야 정지로 본다. 정지 .25초 이상 뒤 출발이면 `goT`(웅크림 lag + 튀어 나감 .2초)와 `lag`=장수와 거리/320×.22(+.04, 기병 최대 .14, 장수 0), 이동 .35초 이상 뒤 정지면 `stopT`·`beatSq`. `mvAcc` 기본값 9(턴 시작부터 출발 연출). `beatTimers`(facingFromMotion 첫머리)가 타이머를 줄이고, 부대(side:g)에 이동 중인 병사가 하나도 없고 막 선 병사가 있으면 전원 `setT`(같은 순간)·대상 없으면 vback=false(정면). 출발 시차는 rx 저역통과를 lag 동안 멈춰 그림 위치만 붙잡는다(최대 약 11px, 40 넘으면 기존대로 즉시 맞춤).
- `beatPose(u)`(soldier 안쪽 변환에 x·y·회전·배율 곱, playing/paused에서만): 웅크림 y×.91·뒤로 .07rad, 튀어 나감 y×1.08·앞으로 .12rad·위 4px, 정지 앞쏠림 .13rad·앞 5px, 정렬 y×.9 내려앉았다 원래대로. 장수는 이동량 1.25배. settleBattleVisuals가 타이머 초기화·mvAcc 9. `tests/move-beat.cjs`(출발·정지 수, 먼 병사 시차 > 가까운 병사, 부대별 정렬 동시, 4단계 자세, 그림만 붙잡음, 계획 중 중립, 동작 줄이기 끔).

## 명령 손맛 · 2026-11-13
- 사용자 「3번 명령 손맛도」. `CMD_CUE`(false면 끔)·`CMD_SHOUT`(행동 종류→말풍선 문구)·`CMD_FLAG`(move·retreat·sneak·garrison·ambush·fire·water)·`CMD_HIT`(attack·engage·charge·lure). apConfirm 첫머리 `cmdCue(g,a)`: 부대원 `cmdAt`=지금+장수와 거리/320×140ms(최대 140), 장수 `shout{text,t,hit}`, 지점이 있으면 `ap.cmdFlag{x,y,t,hit}`. 모두 performance.now 기준이라 계획 중(시간 정지)에도 움직인다.
- `cmdPose(u,o)`: soldier가 beatPose 결과에 곱한다(계획 중에도 적용). .38초: 앞 28% 웅크림 y×.89, 뒤 72% y×1.07·위 8px(장수 1.25배). `drawCmdFx()`(drawStratGround 뒤, 지면층): 깃발이 .22초 동안 위에서 떨어져 꽂히고 착지 순간 눌림, 지면 물결 고리+점 6개, 1.1초부터 .5초 페이드(1.6초에 null). 이동 계열 금색 ▲, 공격 계열 붉은 ⚔. `drawCmdBubbles()`(drawSquadFlags 직전, upright): 장수 머리 위 둥근 말풍선(글씨 14/viewScale를 15~38로), 튀어나오며 커졌다 제자리, .95초부터 페이드, 1.3초에 삭제. 동작 줄이기면 움찔·낙하·튀어나옴 없음(말풍선·깃발은 정지 상태로 표시). 판정·AP·저장 불변. `tests/command-cue.cjs`.

## 장수 일러스트 4방향 요청(요청 10) · 2026-11-13
- 사용자 「모든 전장 캐릭터 움직임·상하좌우를 대화 모드 그림 기준으로, 도트 폐기」 → 대화 일러스트는 한 방향 한 장뿐이라 선택지 중 「그림 요청서만 작성」. ART_REQUESTS 요청 10: 20명×3방향(60장, `<이름>-<방향>.png`) + 걷기 4칸 시트 20명×4방향(80장, `<이름>-<방향>-walk.png`). 넣을 경로 `characters/illust/dir/<이름>/<방향>.webp`·`characters/illust/walk/<이름>/<방향>-1..4.webp`. 그림이 오면 흰 배경 제거·높이·발 위치·진영색 사본을 만들고 장수 그림을 일러스트로 교체·PIXEL_LEADERS를 끈다. 그 전까지 게임은 도트 그대로(현무 4명 일러스트 시험은 사용자 요청으로 되돌림, 2075c39).

## 장수 일러스트 4방향 연결(요청 10) · 2026-11-14
- 사용자 지시: 작업 브랜치 `art/request-10-standing-20`, **명시적 요청 전에는 main에 병합하지 않는다**(이 작업은 위 자동 병합 규칙의 예외). 걷기 시트는 만들지 않고 코드로.
- 원본: `art-requests/request-10-standing/exports/<이름>/<이름>-<방향>.png`(보병 256, 기병 호연·사율·비연 384, 명세 exports/manifest.json). 상위 폴더 1254 원본은 보존용. `tools/illust-leaders.py`가 해시 확인 후 인물마다 네 방향 알파 합집합+2px 상자로 잘라 `characters/illust/dir/<이름>/<fr|fl|br|bl>.webp`(무손실, 4.5MB)를 만들고 `ILLUST_META={이름:[발x비율,발선y비율,머리위y비율]}`·`ILLUST_CAV` JS 한 줄을 출력한다(그림을 바꾸면 다시 실행해 index.html의 그 줄을 교체). 귀왕 발선은 명세대로 y=223.
- 게임: `ILLUST_LEADERS`(주소 `?pixel=1`이면 false, 옛 도트·fc 경로 그대로)·`loadIllust`(loadDirArt에서, 켜져 있으면 도트 dir/walk 로드 생략)·`illustOf(src)`(walkKey로 방향)·`drawIllust(il,x,y,w,h,dark)`: 머리~발 = h×`ILLUST_BODY`(1, 즉 91.2), 발 기준점을 x+w/2·y+h에, 변환 a<0이면 되뒤집어 반전 없음, 보간 high. drawCompanionArt(id 있을 때만, 무명 병사 제외)·drawUnitArt 군주/적장이 맨 앞에서 사용. 흑화는 `illustDark` 캔버스. fcSrc(재채색) 미적용.
- 코드 걸음: vmT>0·보병·동작 줄이기 아님이면 머리~발의 아래 24%를 발 x에서 좌우로 나눠 엉덩이 선 기준 전단(발끝 ±`ILLUST_STRIDE`.05×몸높이×sin(stp·π))과 디딤 발 들기(`ILLUST_LIFT`.03) 두 조각+몸통 한 조각. 기병은 1장. hasWalk는 보병 장수 true(soldier 코드 도약 작게), 기병 false.
- 검사 `tests/illust-leaders.cjs`. 옛 도트 경로 검사 8개(battle-size·cast-deployment·dir-art·leader-walk·leader-facing·pixel-leaders·faction-outfit·sprite-anim)는 URL에 `?pixel=1`을 붙여 연다. 대화·인물첩·천하도 그림은 불변.
- 그림 방향 의심(반전 금지라 그대로): mujin·heukcheol·yeonbaek fr이 왼쪽을 보는 듯, bai-ruler·baekryun fr은 fl과 거의 같은 정면.

## 현무 서막·관리자 갈래 이동 · 2026-11-14
- `PROLOGUE_X` 3장(story/xuan-prologue-{1-north-gate,2-seal-research,3-dawn}.webp). `openPrologue(done,list)`: list 없고 done 없으면(메뉴 「서막 다시보기」) PROLOGUE+PROLOGUE_X 6장, done 있으면 PROLOGUE. `prologue.list`로 쪽수·끝 판정. `chronStep`이 현무로 넘어간 뒤 `xuanIntroDue()`(ROUTE xuan·현무 완료 0·`storyState().xintro` 없음)면 PROLOGUE_X 뒤 연대기 화면. worldIntro는 현무로 시작하면 두 서막을 이어 재생. xintro는 story에 새 불린(옛 저장은 없음=아직 안 봄, 현무 완료가 있으면 안 나옴).
- 관리자 메뉴: `#admin-route`(청명/현무)·`fill(r,sel)`(SAGA_Q/X 목록)·`jump(id,route)`·`build(route,index,bond)`(앞선 판 재구성, 옛 jump 본문)·`swap()`(천하도에서 chronSwap, 진행 그대로)·`bondOf()`. CHRON이면 jump가 CHRONICLE에서 그 판 앞 항목들의 다른 갈래 id 수만큼 다른 갈래를 build해 R.twin(chron)으로 붙인다. restore는 백업의 saga.route로 resumeRealmSave. tests/xuan-prologue-admin.cjs, chronicle·timeline-card는 현무 서막을 한 번 거친다.

## 땅에 붙은 건물 → 서 있는 그림 · 2026-11-14
- 사용자 「일부 건물이 여전히 땅에 붙은 그림」. 찾은 것: 보급소(서·동·본진, drawSupplySites가 지면층에 사각형·삼각형), 영맥(작은 마름모), 귀왕 외 적 거점(납작한 판+집), 목표 구조물(c10 유도 깃발·c15 관문·x10 북문이 보라색 「귀」 판에 「귀문 · undefined 증원」 글자).
- hdOn()이면: draw의 objs에 보급소 `drawDepotSite`(supply-depot, 확보 시 초록 깃발)·영맥 `drawSpiritStone`(gui-prop-talisman 2번 칸 비석+확보 시 빛)을 깊이 정렬로 넣고 지면층 도형은 그리지 않음. 보급소 글씨 y−172. drawCitadel은 `<faction>-outpost`가 없으면 ally-keep(폭 330)+진영 깃발 둘. drawGate 첫머리 `drawObjective(u)`(u.objective): 「깃발」이면 talisman 1번 칸(높이 190)+빛, 그 밖은 pass-gate(폭 250), 체력 막대·「목표 · 이름 n%」. HD가 없을 때의 옛 그림도 글자는 고침. 판정·충돌 불변. `tests/structure-art.cjs`.
- 남은 것: c10 가운데 유도 깃발이 군량소 자리와 겹친다(목표 위치 GOAL_SPOTS center = 군량소 근처, 기존 배치).

## 이동 속도 1.5배 · 2026-11-14
- 사용자 「이동속도와 거리를 좀 더 시원하게 1.5로」: `MARCH_SPEED` 1.6→2.4. 계획 apAdd의 AP당 거리도 u.speed를 쓰므로 함께 1.5배. 사거리·턴 길이·간격 불변.
- 후속: 붕괴 후퇴(아군 m.fall)에서 처음 거리 `u.routD0`보다 80 넘게 멀어지는 병사는 멈춤(막힌 길 옆걸음으로 711px 달아나던 것, no-flee 272). facingFromMotion `MOVE_EMA` 8→12, `MOVE_LOCK` .55→.45, 빠른 이동 좌우 `MOVE_LOCK_FAST`.3·앞뒤 `MOVE_LOCK_BACK`.35(이전 앞뒤는 빠르면 잠금 없음, 깜박임 .219→.149, 좌우 불일치 2.09→1.37%). battle-forms 야전은 「양쪽 체력 감소+전사 합 >0」으로(적이 빨리 와 3턴 적 전사 0이 나옴).
- 전체 84개 중 asset-library(이전 속도에서도 실패, 기존 문제)만 실패. vn-intro는 동시 실행 부하로 가끔 실패, 단독 통과.

## 아군 부대 전멸 클로즈업·소식 · 2026-11-14
- 원인: battleImpactTick의 부대 알림은 체력 35% 이하에서 「위기」를 한 번 내고 armed로 막아(55% 넘게 회복해야 풀림) 이어진 전멸은 알리지 않았다. 
- battleImpactTick 끝: `B.live`(살아 있는 아군 squad의 중심·대표 유닛·g)를 매 틱 기록, 기록된 squad에 살아 있는 유닛이 없으면 `squadWiped(sq,info)` 한 번(`B.wiped`, 군주 부대 g0 제외 — 군주 전사는 패배). say 「○○ 부대 전멸」, cine.last 무시하고 `cineEvent(...,4)`(그 자리 클로즈업·슬로우), battleImpactEmit '전멸'(띠, 우선순위 9, 게이트 무시), powerBanner 붉은 「✖ ○○ 부대 전멸」. `WIPE_CUE=false`면 기록만. reset이 battleImpacts를 새로 만들어 초기화. `tests/squad-wipe.cjs`.

## 게임 속도 1.3배 · 2026-11-14
- 사용자 「게임 속도를 1.3배로」: `GAME_SPEED=1.3`(loop 앞 상수). loop가 playing일 때만 advancePhase에 dt×슬로우모션×GAME_SPEED를 넘긴다(12초 턴이 실제 약 9.2초). 계획 중 정지·AP·판정·턴 길이 수치는 그대로이고, 화면 연출(클로즈업 유지·띠·배너·말풍선·먼지 수명)은 실제 시간 그대로. 테스트의 advancePhase 직접 호출은 영향 없음. `tests/game-speed.cjs`(효과 시간 대비 1.2~1.4배, 계획 중 0).

## 속도 다시 조정 · 2026-11-14
- 사용자 「속도는 원래의 1.1배, 이동거리도 늘어난 곳의 절반」: `GAME_SPEED` 1.3→1.1, `MARCH_SPEED` 2.4→2.0(1.6에서 늘린 .8의 절반). 위 두 항목의 수치는 이 값으로 대체. 1.5배 때 넣은 붕괴 후퇴 제한·방향 반응 값은 유지. game-speed 검사 범위 1.02~1.2. 2.0에서 walk-facing 접전 등짐이 4.2%(기준 4)로 올라 접전 방향 잠금 `ENG_LOCK` .55→.4(3.52%). game-speed는 loop가 advancePhase에 넘기는 입력을 재도록 바꿈(부하·피격 정지와 무관, 1.05~1.15). 전체 86개 중 asset-library만 기존 실패.

## 안 쓰는 코드 정리(1단계) · 2026-11-14
- acorn 구문 분석으로 정의 외 참조가 없는 최상위 함수·변수 20개 삭제(약 6.5KB): paintRegionGround·paintRegionPath·paintRegionalDetails·paintHighGround·drawMorale·formLabel·worldRulesShort/WORLD_RULES_SHORT·paySeasonMemory·fallenLines·fallenHeroLines/FALLEN_HERO_LINES·chronRowsOf·CANYON_FACES·HD_BAMBOO_FOOT·PLAN_MAX/RECHARGE/TIME·MEMORY_KINDS·CHRON_CLASH_PLACE. 문자열·HTML·테스트·도구 참조도 확인.
- `endingEchoes`는 게임에서 호출되지 않지만 story-death가 직접 검사해 남겼다(결말 화면 미연결, 사용자 결정 대기).
- 2단계(도트 장수·옛 뒷모습·동작 시트·HD 없는 대체 그림 제거)·3단계(art-requests 저장소 밖으로)는 하지 않음.

## 공개 배포(Vercel) · 2026-11-14
- 사용자 「깃허브 주소가 드러나지 않게 배포」→ Vercel 선택. 팀 bridgej(team_gXAWgl10HndGUr4rw91Xii3P)의 프로젝트 `spirit-war`(prj_MV1qCFLQ4e9ie5ER7CZro5XzxKsM), 주소 **https://spirit-war.vercel.app**. create_deployment에 gitSource(github wanderage83-dot/spirit-war ref main)로 배포, 빌드 없음(정적).
- `.vercelignore`가 art-requests·tests·tools·mockups·asset-library·*.md·ASSET_MANIFEST.json·raw/·*.py·*.sh를 뺀다(README.md·tests 404 확인).
- 배포 보호: 기본 「all_except_custom_domains」라 vercel.app 주소도 Vercel 로그인이 필요했다 → `ssoProtection.deploymentType='prod_deployment_urls_and_all_previews'`로 바꿔 대표 주소(spirit-war.vercel.app 등 프로덕션 도메인)는 공개, 해시 붙은 개별 배포 주소·미리보기는 로그인 필요.
- 새 버전 반영: main에 올린 뒤 같은 create_deployment(gitSource ref main, target production)를 다시 부른다(자동 배포 연결 여부는 확인 안 함). 이 컨테이너 네트워크는 vercel.app을 막아 확인은 web_fetch_vercel_url로 한다.


## 인물 드라마 보강 · 2026-11-14
- 사용자 요청 「청명과 두 여인의 로맨스, 서진과 백호 여왕의 이루어질 수 없는 사랑, 서진 부하의 짝사랑, 청명의 고뇌, 친구의 배신, 백호 내부 갈등, 주작 통일파·주전파 갈등」. SAGA_Q/X에 대사 124줄을 기존 줄 사이에 끼워 넣고(기존 줄·순서 보존), 새 군주 시점 3장면(c6 백호 강현·c8 주작 갈라진 조정·x8 백호 강현, 각 povTitle), 인연 2편(BONDS_Q `bi` 「등불 신호」 after c8, BONDS_X `seol2` 「돌려주지 못한 열쇠」 after x9). 전투·합류·선택·생사·보상·장 순서 불변. 9판/x6 전 「아버지」 없음, 남성 해요체 없음, 새 줄 55자 이하.
- 친구의 배신 = 운학이 어촌에서 노헌에게 보낸 흑수 편지(c2 복선·c3 칙서·c7 거짓말·c10 폭로·c12 화해, x1 도겸). STORY.md 「유일한 반전」 문구를 「정체를 숨긴 적의 첩자 같은 추가 반전은 없다」로 고침(운학은 첩자가 아니라 신뢰를 배반한 친구). 정본은 STORY.md 「인물 드라마 보강」.
- 사신기.md는 같은 위치에 줄을 끼워 넣었다(새 시점 블록·인연 2절). dialogue-stage의 청명편 군주 시점 수 8→10. 대화 1068줄×3화면 무스크롤 통과.

## 관리자 메뉴 장면 보기 · 2026-11-14
- 사용자 「관리자메뉴에 장면별로 보기 기능」. ADMIN_TOOLS에 `sceneList(r,c)`(pov·pre·post·`ch:<선택키>`·그 판 뒤 인연 `bond:<id>`)·`scenes()`(판 select onchange)·`view()`. 판·장면 select를 한 줄 두 칸, 그 아래 「▶ 선택한 장면 보기 · 진행 그대로」. view는 패널만 숨기고(previous 유지·게임 일시정지 그대로) `viewing`으로 관리자 키 가로채기를 끄고 `VN_INTRO=false`로 첫 등장 소개·기록을 막은 채 vnPlay, 닫히면 원래 값·패널 복귀. 다른 갈래 장면의 o_hero는 'ruler:'+그 갈래 진영으로 바꾸고, c13 조건 줄은 admin-bond 선택만. 진행·저장·met 불변.
- 가로(높이 ≤500)에서 연대기(시점 바꾸기 단추)일 때 넘쳐 `.admin-help` 설명 문단을 숨긴다. `tests/admin-scenes.cjs`, admin-menu·xuan-prologue-admin 회귀 통과.

## 튜토리얼 · 2026-11-15
- 사용자 「처음 게임할 때 선택할 수 있게 튜토리얼」. ADMIN_TOOLS 블록 앞 「튜토리얼」 블록: `TUT`·`TUT_KEY`('spiritwar-tutorial-v1', 끝내면 'win'/'done')·`tutDone`·`TUT_STEPS`(9단계, `next` 정보 단계 / `done()` 실제 조작 조건: #ring 열림·ap.plans에 이동류·공격류·state playing·ap.round≥2·#production 열림, `hl` 강조 요소, `skip`)·`startTutorial(fromNew)`·`tutRender/tutNext/tutTick(200ms)/tutPlace/tutQuit/tutEnd`·`tutAsk`.
- startTutorial: 지금 R·갈래를 TUT.prevR에 두고 setRoute('qing')·newRealm(새 연습용 R)·launchChapter(c1)(대화·장 카드 없이 바로 전투). 연습 중 `saveRealm`은 감싸서 아무것도 쓰지 않고(true 반환), `realmBattleDone`은 tutEnd로 가로챈다(결과 화면 「천하 지도로」·퇴각 모두). tutEnd가 원래 R·갈래를 되돌리고 완료 창(fromNew면 「이야기 시작」=startNewRealm('qing',true), 아니면 「시작 화면으로」, 「다시 해 보기」).
- `startNewRealm(r,asked)`: asked 없이 불렸고 튜토리얼 기록도 연대기 자동 저장도 없으면 tutAsk 창부터. 시작 화면 행에 「튜토리얼 · 저장되지 않는 연습 전투」 단추. 검사에서 새 게임을 바로 시작하려면 startNewRealm('qing',true)(chronicle·timeline-card·prologue 갱신).
- `#tutcoach`(#stage 안 z 6, 원형 메뉴 7 아래): `hudStack`을 감싼 tutPlace가 왼쪽 안내·군량 표시 아래에 두고 #toast를 그 아래로 민다. 가로(높이 ≤500)는 오른쪽 46% 폭. 마지막 단계 뒤·본진 창이 열려 있으면 `.mini` 한 줄. `.tut-hl` 강조(동작 줄이기면 깜박임 없음). `tests/tutorial.cjs`(3화면: 묻기·저장 없음·9단계 실제 조작·승리→이야기 시작·중간 끝내기 뒤 원래 저장 그대로·두 번째부터 묻지 않음).

## 타이틀 화면 · 2026-11-15
- 사용자 「타이틀 화면에 새 게임·이어하기·튜토리얼을 따로, 튜토리얼은 첫 시작 때 자연스럽게 선택」+「사신전기를 옛스러운 글씨체로」. 튜토리얼 블록 뒤 「타이틀 화면」 블록: `titleInit`(CSS·#titlescreen, fixed z 250)·`titleScreen()`(배경 story/four-kingdoms.webp 느린 확대, 四神戰記·사신전기·부제, 단추 data-t new/cont/tut·수동 저장 링크 man; 저장이 있으면 이어하기가 맨 위 primary)·`titleHide()`(.out 페이드 후 hidden)·`titleOn()`·`titlePick(t)`. 글꼴은 Google Fonts `Song Myung`을 text= 부분집합(사신전기四神戰記)으로만 불러 h1·small에 쓴다(없으면 Nanum Myeongjo).
- bootRealm이 openSaveMenu(true) 대신 titleScreen(). startNewRealm·resumeRealmSave·startTutorial은 첫머리에서 titleHide()(코드·검사에서 바로 불러도 타이틀이 가리지 않게). 첫 「새 게임」은 기존 tutAsk(튜토리얼부터 / 바로 이야기 시작 / ← 타이틀로). 튜토리얼 끝 창의 버튼은 「타이틀 화면으로」. 게임 중 저장 메뉴(openSaveMenu())에 「타이틀 화면」 단추, 저장 메뉴의 튜토리얼 단추는 타이틀로 옮김.
- 검사: tutorial.cjs가 타이틀(세 단추 순서·비활성·무스크롤·초점, 저장 뒤 이어하기 맨 위)부터 시작. chronicle·timeline-card는 시작 메뉴 확인 전에 openSaveMenu(true), admin-menu·admin-scenes는 showRealm 뒤 titleHide().

## 관리자 메뉴 비밀번호 · 2026-11-15
- 사용자 「관리자메뉴는 비번 1217을 쳐야만 들어가게」. ADMIN_TOOLS.open()이 일시정지·창 정리 뒤 `unlocked`가 아니면 `lock()`(#admin-pw 숫자 입력·들어가기/닫기, 틀리면 「비밀번호가 맞지 않습니다」와 입력 비움), 맞으면 `unlocked=true`·`render()`(옛 open 본문). 비교는 `pwOk(v)`가 간단한 해시(`pwHash`)로 한다(소스에 숫자를 그대로 두지 않을 뿐, 브라우저 코드라 진짜 보안은 아님). 잠금 해제는 메모리에만 있어 새로 고치면 다시 묻는다. Tab 순환에 input 포함.
- 검사: admin-scenes가 실제 잠금(틀림→Escape→1217→재열기 기억)을 검사. admin-menu·xuan-prologue-admin은 `ADMIN_TOOLS.unlocked=true` 뒤 open.

## 배포용 압축 빌드 · 2026-11-15
- 사용자 「코드를 알아보기 어렵게 압축해서 배포」. 원본 index.html·단일 파일 원칙은 그대로, 배포 때만 `node build/dist.mjs`가 dist/를 만든다: index.html의 스크립트를 `npx -y terser@5.36.0`(빌드 때만 받음, 저장소에 npm 의존성 없음)로 compress+mangle(toplevel은 그대로 — onclick 문자열이 전역 이름을 부름)·주석 제거, CSS 공백 축소, 그림 폴더 복사(.vercelignore와 같은 것 제외). 801→746KB(대부분 한국어 대사라 크기는 조금 줄고 지역 변수 이름이 바뀜). Vercel 프로젝트 buildCommand `node build/dist.mjs`·outputDirectory `dist`·installCommand 생략. dist/는 .gitignore.
- 검증: dist를 따로 띄워 tests 87개 실행, vn-intro(동시 실행 부하로 가끔 실패하던 것)만 단독 재실행으로 통과. 타이틀 화면이 지도·전투를 가리던 것: showRealm·launchRealmBattle 첫머리에도 titleHide().
- 로컬 확인: `node build/dist.mjs && (cd dist && python3 -m http.server 8790)`.

## 필살기 컷인·돌격 충돌 강조 · 2026-11-15
- 사용자 「게임 효과를 멋있게」 중 1(필살기 컷인)·3(돌격·충돌 강조) 선택. slashFx 앞 블록: `ultCutin(id,name,sub,col)`·`cutinNext`·`cutinReset`(큐 최대 3, 차례 재생 1150ms, 동작 줄이기 700ms 페이드)·`#cutin`(#stage 안 z 8, .ci-dim·.ci-band 진영 ink 띠·.ci-art vnSprite(fcSrc, 왼쪽 원본은 .lf로 거울)·.ci-name Song Myung). playing이면 `slowmo=1.05`. useHeroSkill·resolveSpell의 powerBanner를 컷인으로 바꿈(ultimates 검사는 #cutin .ci-name을 읽음). reset·showRealm이 cutinReset.
- `chargeImpact(u,t)`(performAttack 근접 명중 tag 'charge'): fx `shock`(drawGroundFx 지면 충격파 두 겹+그늘)·`chunk` 9개(흙덩이, 중력), shake 10. `tagPop(t,tag)`(dmgNumber, back·side만, 같은 squad+tag 1.2초에 한 번 `tagPopAt`): fx `tagpop` 「배후!」/「측면!」 30px 팝, 기존 상성 설명 줄 위(y−132). 돌격은 기존 「돌격 충돌 ×n」 설명이 있어 글자 없음. 피해 숫자 charge 38·back 33·side 26, 치명 팝 1+1. 질주선 5줄·길게, run≥170이면 진영색(TRAIL_COL)·굵게. chunk·tagpop은 fx 루프의 upright 보정 목록에 추가. 동작 줄이기면 shock·chunk·tagpop 없음. 판정·수치·저장 불변. `tests/cutin-charge.cjs`.

## 성장 곡선·장비 3칸·전리품 · 2026-11-16
- 사용자 「레벨업 성장곡선을 캐릭터마다 다르게, 능력치 고르기 없애, 옵션 있는 무기 목록(그림 없이 글자), 캐릭터당 무기·갑옷·악세사리 하나, 필드에서 얻고 상점에서 산다」. 성장 점수(GROW·growSpend·growReset·growPoints·growStat·h.st·h.pt)는 삭제. sagaHero가 옛 저장의 st/pt를 지우고 eq['부적']을 eq['장신구']로 옮긴다(sagaGear도 같은 이전).
- `HERO_GROWTH[id]=[곡선,공격 총량,체력 총량,재사용 감소 총량]`(Lv20 기준), `GROWTH_CURVE` early 1−(1−x)^1.7·even x·late x^1.7(x=(lv−1)/19), `heroGrow(id,k,lv)`·`growGain`·`heroGrowth`(없으면 even 1/1.2/.25). applySagaUnitLevel이 체력 ×(1+heroGrow hp+지휘관 .1)·공격 ×(1+heroGrow atk), skillCd ×(1−heroGrow cd), 군주 시작 기력 +round(heroGrow('o_hero','cd')×60). openGrowth는 곡선 이름·세 능력 막대·「다음 +n%」·장비 3칸 글자(누르는 단추 없음).
- `ITEMS` 무기14·갑옷10·장신구12(+보급3): `r` 등급 1~4(`RARITY`, `.rr1~4` 글자색, 선택지 ★), `act` 그 막부터, `shop:0` 전리품 전용(상점에 사기 단추 없음·팔기는 됨). 옵션 atk·hp·def·rate·rng·spd·gate·mor·cd·mana·xp, 음수 허용. applySagaUnitLevel이 u.speed·u.range·u.rate에 곱하고 `u.gDef`(hit 피해 배율, 최소 .5)·`u.gMor`(shaken 사기 손실)·`u.gGate`(traitAtkMul, gate·keep 피해)를 둔다. `itemName`·`itemDesc`(대가는 −). `GEAR_SLOTS=['무기','갑옷','장신구']`.
- 전리품: `lootRoll(minR)`(그 막까지 풀린 장비, 전설은 2막부터, 가중치 `LOOT_W` 10/6/2.5/.8)·`sagaLoot(rp)`(승리 1개+S면 1개+`rp.loot` 고급 이상, 최대 2). meritDown이 적장·적 장수 처치 때 `merit.loot`++와 「전리품 획득!」 표시, meritReport가 battleReport.loot로 넘긴다. sagaBattleDone 결과 목록 `li.loot`.
- 상점 `shopPer()`(세로 ≤360 4·≤480 6·가로 ≤560 6·그 밖 8)·`shopPage`·`.shoppage` 쪽 넘김, 카드는 `.shead`(이름+등급)·`.sfoot`(보유+단추) 한 줄씩. 4화면 무스크롤. `tests/growth-shop-beacon.cjs` 갱신(곡선 모양·옛 저장 이전·장비 옵션 수치·받는 피해 −·전리품·상점 쪽).

## 공병대·투석기 · 2026-11-16
- 사용자 「아군·적군 일부 클래스를 공병대로. 뚝딱 투석기를 만들어 쏘지만 시간이 걸리고, 부서지면 다시 만들어야 하고, 전투력은 일반 병사보다 약함」. 아군은 은랑(`HERO_TYPES.o_eun='eng'`, 「은랑의 공병대」), 적은 `ENG_FOES`(c5·c9·c12·c14·c16·x6·x8·x10)에서 `engInit(c)`(launchChapter, enemyAmbushInit 뒤)가 hold 중인 창·방패 부대 중 가장 아래(우리 쪽) 하나를 eng로 바꾼다(stats 비율로 체력·공격·속도, 사거리·간격은 eng 값).
- `stats.eng=[95,17,50,76,1.9]`·`stats.cat=[420,70,0,950,5]`, AP_MAX·UNIT_ROLE·UNIT_SPACING·TYPE_SQUAD·SQUAD_BASE·TYPE_RECIPE에 eng(UNIT_ROLE에 cat도). 그림은 `artSrc`·`drawUnitArt`가 eng→spear로 바꿔 그리고 `engBadge`(망치)를 얹는다. ensureBattleCommanders는 eng 장수가 적 창병 부대도 맡을 수 있게.
- 투석기 `type:'cat'`, g=−2(부대·AP 목록 밖), `catSq`(지은 공병 squad). 구조물 제외 목록 37곳(`'cart'`가 든 타입 배열)과 `!=='gate'&&!=='cart'`·`==='gate'||==='cart'` 사슬에 cat을 더했다(부대·사기·집계·충돌·분리·시야 은폐·기습·전공 제외, 적의 공격 표적은 그대로). tapPick은 아군 투석기만 고르지 않는다.
- `engTick(dt)`(update, stratTick 뒤): squad별 `engState{p,cat,side,c,v,busy}`, 부대 중심 속도 EMA `v`<40이고 붕괴·잠듦 아님이면 `p+=dt`, `ENG_BUILD`18초에 부대 뒤 190(아군 +y, 적 −y)에 투석기(체력·공격은 공병 실제 값 비율). 투석기가 쓰러지면 p=0부터 다시. `catStep`(update 첫머리, acquire 전): `CAT_CREW`420 안에 같은 squad 공병이 있어야(`u.crew`), 사거리 `CAT_MIN`220~950, 성문·목책·본진 우선(−600)·투석기(−300), 아군은 seen인 적만. `catShots`·`catTick`: 비행 .9+거리/1400초 뒤 `CAT_R`110 범위 (1−.5r/R)×(구조물 1.6, 장수 .5) hit 'siege'·pfx slam. `drawCatapult`(나무 틀·바퀴·팔 휘두르기, ×1.6), `engObjs`(돌 포물선+그림자, 제작 막대는 objs 맨 뒤 y 1e9로 부대 아래쪽에). `engReset`은 reset에서. 저장 구조 불변. `tests/engineers.cjs`.
- 2026-11-18 후속(사용자 「공병은 서진 쪽 하나, 백호 쪽 둘, 백호는 기술 강국이라 강력」): `HERO_TYPES` o_dog·o_eun·o_sa = 'eng'(도겸 활→공병, 사율 기병→공병). `ENG_FOES` 삭제, `ENG_FOE_N={xuan:1,bai:2}`로 적 진영이 현무(c3)면 1·백호(c5)면 2부대를 engInit이 바꾼다(창·방패·활 hold 부대 중 eng 장수가 이끄는 부대 우선, 다음은 우리 쪽에 가까운 순). 귀왕·주작은 없음. `ENG_BOOST.bai={build:12,hp:1.4,dmg:1.35,rng:1.1}`, `engFac(us)`(적=battleCfg.faction, 아군=부대 장수 faction)·`engBoost`. 투석기 `tech`이면 이름 「백호 투석기」, 제작 막대는 `e.need` 기준. engineers 검사 갱신.
- 2026-11-19 그림 연결(요청 11): 루트 `eng.webp`(fr)·`characters/soldier-dir/eng/{fl,br,bl}.webp`·`SOLDIER_FOOT.eng`, loadUnitArt 목록에 eng, artSrc·drawUnitArt의 eng→spear 대체와 `engBadge` 삭제(그림이 안 불러졌을 때 sprite만 spear 모양). 투석기 `catImg(k)`(함수 속성 캐시, engReset에서 미리 불러옴)·`characters/props/catapult-{ready,fire}.webp`, drawCatapult는 그림이 있으면 폭 270·발 753/768, fireT 뒤 2.2초 fire, `u.face`(catStep이 표적 화면 x로 정함, 기본 아군 1·적 −1)로 좌우 반전. tools/soldier-dir.py 병종 목록에 eng. engineers 검사가 그림 로드도 확인.
- 2026-11-19 공병 걷기: 그림 없이 `tools/soldier-code-walk.py eng`(numpy, tools/pixel-walk.py와 같은 진자 방식을 고해상도에: 실루엣 높이 기준 다리 띠 LEG .26·STRIDE .05·LIFT .03, 1·3번이 서로 반대 다리, 2·4번 원본)가 `characters/soldier-walk/eng/<fr|fl|br|bl>-1..4.webp` 16장을 만들고 dir-ready.py로 `SOLDIER_WALK_READY.eng` 등록. 발 위치는 네 장 footAnchor 평균(SOLDIER_WALK_FOOT 비어 있음). 손으로 그린 걷기 그림이 오면 같은 경로에 덮어쓴다. 다리가 겹치는 3번 프레임 가운데에 경계 픽셀이 늘어난 세로줄이 조금 보인다(전장 크기에선 거의 안 보임).

## 전투 중 위기·구원·전장 대화 · 2026-11-19
- 사용자 「스테이지 중간에 적 증원으로 인한 위기, 아군의 구원, 사방에서 몰려오는 적에게 몇 턴 버티기, 중간중간 인물 대화」. 장 데이터가 아니라 별도 `DRAMA`{c10:{t4,n2,by ruler:xuan},c14:{t3,n2,by ruler:zhu},x9:{t4,n2,by ruler:qing}, name·col·dir·crisis·mid·rescue 대사}(SAGA 배열을 대사 개정 때 JSON 교체해도 영향 없음). `DRAMA_ON=false`면 끔.
- `dramaInit(c)`(formInit 첫머리)·`dramaState{d,id,sg,step}`·`dramaRound()`(apEndRound 끝, 계획 단계): ap.round≥t → step1 네 방향 waveEvent(`DRAMA_KINDS` n elite·w horse·e archer·s rear, at time+1.5, script 포위, `drama:1`)+alertBanner+본진 cineFocus+crisis 대화, ≥t+⌊n/2⌋ → mid 대화, ≥t+n → `dramaRescue`(ultCutin 구원 군주, aidArrive(1.5,'drama')(일반 원군 배너 생략), u.drama 적(적장·호위·구조물 제외) max×45% hit 'charge'·squad 사기 −40, 1.3초 뒤 rescue 대화). launch: e.drama면 room 최소 20, 생성 유닛 `u.drama`, 관문선 수비대 합류(lane)를 건너뛰고 곧장 진격.
- `#dramachip`(`dramaText`/`dramaUI`, hudStack 왼쪽 쌓기·튜토리얼 쌓기 목록에 추가) 「🛡 포위 · ○○ 도착까지 n턴 버텨라」, step 1~2일 때만.
- 전장 대화 `btalk(lines,done)`·`btalkShow/Next/Stop/On`·`BT`: `#btalk`(position fixed 아래, z 60, 전장은 보임), 초상 talkPortrait·이름 vnName·진영색 vnFaction ink, 서술(null)은 기울임. `btalkOk`: 화자 null·o_hero·ruler:·출진한 장수(groups leader)만. 누르기/Enter 다음, Esc·건너뛰기 전부, 끝나면 선택 부대 고리 다시 열기. showRealm·dramaInit이 닫는다. ultCutin은 ruler: id면 그 진영 ink. 사신기.md 「전투 중 위기·구원 대화」. 저장 구조 불변. `tests/battle-drama.cjs`(3장×3화면).

## 목표 표식·부두·장비 칸 장착·중간 서술 · 2026-11-19
- 사용자 지적: 장비 장착 방법을 모름, 성장 곡선 이름(조숙형 등) 표시 말고 설정값만, 3장 승리 후 진행, 승리 조건 지형·건물 표시, 부두가 산 가운데, 대사 2줄, 대화 중간 서술도 첫머리처럼 비주얼노벨 풍.
- 3장: 강제 달성·실제 교전 시뮬레이션 모두 rout 3 → ending → 결과 → 천하 지도 → c4로 정상. 재현 못 함. 목표 띠가 「현무 부대 붕괴 0/3 · 관문 0/2 돌파」로 관문을 승리 조건처럼 보여 혼동 가능 → apUI 목표 띠를 `goalText()+'　｜　🚪 관문 n/m 열림'`로 분리(passText 자체는 그대로, gate-pass 검사 유지).
- `goalMarks()`/`goalObjs(objs)`(draw의 engObjs 뒤): hold 🛡(dock ⚓)·reach ⚑·escort 🏁 지점, destroy 대상 ✖, mask/boss/final/alt boss는 보이는 적장 👑. upright 빛기둥(lighter)+흔들리는 원형 표식, 배율 min(2.4,max(1,.5/viewScale)).
- 부두: c2 goal `dock:1`. goalInit hold에서 `dockSpot(s)`가 지정 지점에서 가장 가까운 water까지 방향을 찾아 spot을 물가 150 앞(nearestCell)으로, `s.dock{a,x,y}`. drawGoal 첫머리 `drawDock`(지면층 잔교·말뚝·배 두 척). 통행·판정 불변.
- 장수 창: `.gr-curve` 문구 삭제(HERO_GROWTH 곡선 값은 그대로 적용). 장비 칸 `.gr-slot` 버튼 → `gearPick(id,sl)`(`gearOwned(sl)` 가방 목록, 장착=equipItem, 「벗기」=equipItem 빈 값, 없으면 상점 안내). .gr-stat 글자 nowrap(휴대폰 큰 글씨에서 세로로 접히던 것).
- vnShow: 화자 없는 줄은 위치와 상관없이 novel 덮개, 본문은 그 서술 묶음(a0~i)만. 「대화로 ›」는 지금 묶음 다음 대사로, 뒤에 대사가 없으면 숨김.
- 대사: c3 연백·청명 「살살」 두 줄, c2 비연 밤배 장면(서술 「다가왔다」·「위로하러 온 것도 아니면서」·「……옆에 앉아도 될까요?」). 사신기.md 동기화. `tests/goal-marks-gear.cjs`, growth-shop-beacon 장비 칸 선택자 갱신.
- 2026-11-20 후속(「승리 조건 건물에 중요 표시 했나」): goalMarks에 빠진 것 보충 — holdAll(c13)은 home 외 보급소 세 곳 🚩/확보 ✔(h 330, 부대 이름표 위), escort는 살아 있는 수레 🛡(small), goal 없는 saga 판(c1·c4·x1·x8)은 survive가 아니면 보이는 적장 👑. rout(c3·x2)는 지정 건물이 없어 표식 없음(목표 띠로 안내). goal-marks-gear 검사 추가.

## 멈추지 않는 화면 흔들림·맵 바깥 검은색 · 2026-11-20
- 사용자 「종종 진동 화면이 계속된다」: 흔들림 `shake`는 update(실행 중)에서만 줄었는데, 계획·일시정지·종료 상태에서 shake를 올리는 일(구원군 타격·성문/목표 파괴·필살기·투석기 등)이 생기면 0으로 내려가지 않아 draw가 계속 흔들었다. draw가 실제 시간(`draw.sn`, 최대 .1초)으로 실행 중이 아니거나 hitStop 중이면 shake를 40/초씩 줄인다(실행 중 감쇠는 기존 update 그대로).
- 사용자 「맵 뒤의 여백은 물이 아닌 한 검은색」: draw 첫 채움을 pixelColors().sky(하늘색)에서 '#000'으로. 맵 가장자리 두께(drawPixelMapSkirt)·청룡성 강이 흘러나가는 단면의 물색은 그대로. `tests/shake-backdrop.cjs`(이전 코드에서 실패 확인).

## 원형 메뉴 다섯 묶음 통폐합 · 2026-11-21
- 사용자 「주둔과 휴식과 다음 부대 등 같은 메뉴가 너무 많다, 통폐합」. 최상단 최대 14개(계속 공격·공격·이동·진형·돌격·잠행·매복·필살기·계략·군주 필살기·방향·주둔·후퇴·넘기기)를 ringItems의 `part(k)` 묶음 다섯으로: atk(cont·attack「새 대상」·charge) / mov(move·sneak·retreat) / wait(hold·garrison·ambush·face→하위 face) / tech(skill·spell-dragon·spell-heal·strat-*) / skip. 묶음 안에 항목이 하나면 그 항목이 묶음 자리에 바로 나온다(attack 하나면 이름 「공격」). 옛 sub 이름 strat·spell은 tech로 연다. 가운데 「◀ 뒤로」: face→wait, 그 밖→최상단.
- 항목 key(move·attack·cont·sneak·ambush·hold·garrison·retreat·skill·spell-*·strat-*·face-*·skip)와 실행 함수는 그대로. `ringKeys(g,off)`가 하위까지 펼친 key 목록(검사용, off면 ':off'). 검사 hud-food·ring-back-base·ring-move-continue·stealth-ambush·strats-ring·ultimates는 openRing(g,'mov'|'atk'|'tech')·ringKeys로, ring-tap-glide는 「이동」 묶음을 눌러 하위가 열리는지와 실제 누른 횟수 ≥20(이전엔 'move'를 못 찾아 0번 누르고 통과하던 것)을 본다. 튜토리얼·도움말 문구 「✦ 기술」.


## 적 시야 부채꼴·배후 충격·기습 강화 · 2026-11-21
- 사용자 「잠행해서 뒤통수치는 전략 유도」 중 1·2·3 선택. `drawSightCones()`(draw의 drawCmdFx 뒤·drawGhosts 앞, `SIGHT_CONES=false`면 끔): planning에서 보이는(seen) 적 부대마다 지휘관 dir 기준 정면 ±acos(−.35) 반지름 HIDE_SNEAK+퍼짐, 나머지 등 뒤 HIDE_SNEAK×SIGHT_REAR+퍼짐 부채꼴, 안쪽 정면 점선 HIDE_SNEAK_COVER+퍼짐(숲 속 잠행). ring.pick==='sneak'이거나 선택 부대가 stealth면 진하게+「👁 발각」·「등 뒤 · 사각」. computeVision 판정을 부대 중심+퍼짐으로 근사한 표시이며 판정은 그대로.
- `rearShock(u,t)`(attackDamage의 back flank 분기): t.squad 병사 중 300 안 `REAR_STUN`1.2초 기절, 사기 −`REAR_MOR`22(0 이하면 routSquad), 부대당 `REAR_CD`4초(`rearHit`, visionReset 초기화). 양 진영 공통, 장수·구조물 제외.
- 기습(surpriseMul): 배율 상한 `SURPRISE_MAX`2(총 배율 8 상한), 기절 1.2, 대상 부대 전원 `u.broke=time+AP_TURN` → braced·matchupInfo guard·shaken의 방패 진형 경감이 꺼짐. 배너·예측·HELP 문구 갱신. `tests/strategy-plus.cjs`, stealth-ambush 기대값 ×2·8 상한.

## 본진 창 새 단장 · 2026-11-22
- 사용자 「본진 메뉴를 그림으로 직관적으로, 가운데 메뉴 화면으로, 엑셀 같다」. #production에 `bw` 클래스, 부팅 때 `document.body`로 옮겨(전투 아래 카드 줄 위에 뜨도록) style 끝 「본진 창 새 단장」 블록이 `#production.bw`로 가운데 고정(위치·폭·높이 !important, 옛 #production 규칙 다수 무시)·z 65·0 0 0 100vmax 그림자로 뒤 어둡게.
- 머리 `.bw-head`(ally-keep 그림·「본진 本陣」·#baseinfo가 `.bw-hp` 성 체력 막대·`.bw-food`·`.bw-tip`)·#closeprod 원형. 탭 단추에 shield.webp·ally-facility-spear 그림. 충원 카드 `.tr-pic`(장수 초상 원형+`.tr-unit` 병종 그림)·b 이름·em 인원·`.tr-cost`(🌾·⏱)/`.why`. 대기열 `.q-it`(얼굴 칩, data-cancel 유지). 시설 카드 `.fc`(`.fc-top`의 `.bw-pic` = terrain/hd/ally-facility-<병종>.png+병종 그림·건설 진행 `.bw-prog`, `.fc-ch` 두 갈래 단추, 완공 `.done` 초록·건설 `.bld` 노랑, `.facstate`), 망루 `.fc-tw`(ally-tower), 성곽 보수 `.fc-rp`(ally-wall-corner). onclick·data-train·data-cancel·#baserun·#rallybtn·baseSelect 상세 화면은 그대로. 가로(≥700·높이≤500)는 시설 4열·충원 3열, ≤360은 그림·글씨 축소. base-ui·fortress-*·ring-back-base·royal-guards·slow-click·tutorial·waves-defense·hud-food·team-planning 3~4화면 무스크롤 통과.

## 배경음악·효과음 · 2026-12-03
- 오디오 31개(origin/audio/sfx-bgm 4dd6018, 합성음)를 `audio/bgm/<이름>.ogg`(title·town·exploration·planning·battle·tension·aftermath)·`audio/sfx/<이름>.ogg`(24개)로 두고, 사파리용 `.m4a`(ffmpeg AAC, 음악 112k·효과음 64k)를 같은 이름으로 만들었다. `SOUND.ext`는 canPlayType ogg vorbis가 없으면 m4a.
- index.html 끝(부팅 줄 뒤) `AUDIO_BEGIN~AUDIO_END` 블록 하나의 `SOUND`. Web Audio: 첫 pointerdown/keydown/touchend에서 AudioContext 생성·resume, 효과음 24개 미리 해독, 음악은 필요할 때 해독(현재·직전 곡만 버퍼 유지). 음악 `loop`·`loopEnd=BGM_DUR`로 끊김 없는 반복, 1.1초 교차 페이드, 곡별 재생 위치 `pos` 기억. 숨김 탭이면 suspend. `SOUND.enabled=false`면 전부 꺼짐.
- 곡 고르기 `pick()`(.25초 tick): titleOn·#prologue→title, #vn→town, ending/over→aftermath, realm이면 `#rmodal.on .chapter-prep`→planning 아니면 exploration, 전투는 `tense`(#basewarn 표시·battleImpacts.priority≥3 경보 후 10초) → tension, playing(또는 그 상태의 paused)→battle, 그 밖 planning.
- 효과음 연결은 기존 함수를 고치지 않고 `wrap`(직접 eval로 전역 함수 바인딩 교체): apAdd(계획 수 증가 시 order-issued+move류 step-gravel·charge hoofbeat, 실패 denied), apUndo cancel, openRing menu-open, resumeCombat→playing turn-start, pfx(hit→impact-light/metal-clash·crit impact-heavy·blunt impact·parry shield-block·slam gate-thud·bolt magic-cast·heal·volley arrow-release, 화면 밖 제외), performAttack(보이는 활·망루 arrow-release, 그 밖 whoosh), hit charge→charge-pass, resolveSpell, gateDown/fortDown, goalBanner(turn-start)·powerBanner(reward/⚠ alert), vnNext/vnPlay page-turn, showResult(승 reward·패 gate-thud), buyItem/equipItem, chronSwap, launchRealmBattle, titleScreen(소리 단추). 단추는 document click 캡처: aria-disabled/.off→denied, 취소류→cancel, primary·실행류→confirm, 그 밖 ui-click(같은 클릭에서 다른 소리가 나면 생략), #ring·#vn 대사 단추는 제외. 마우스 hover는 고리·타이틀·메뉴에서 ui-hover. 질주 기병(run>90, 화면 안) hoofbeat.
- 소리별 간격(gap)·동시 12개 상한·재생 속도 ±4% 흔들림(Math.random, 전투 rand 시드 불변). 설정 `spiritwar-sound`{bgm,sfx,bv,sv}, `#sndpanel`(타이틀 .snd-title·천하 메뉴 .snd-entry·전투 도구 #sndbtn). 저장 스키마·전투 판정 불변. `tests/audio.cjs`(62파일·해독·길이, 화면별 곡, 사건별 효과음, 설정 저장·복원, 3화면 무스크롤, 오디오 요청 차단 시 오류 없음).


## 버들골 3D 시점 시험판 · 2026-12-03

- 버들골에만 기존 `HILLS`를 바탕으로 지형 텍스처를 입힌 삼각형 높이 메시와 지도 가장자리 측면을 표시한다. 2D 장수·병사 그림은 화면을 향하고, 지면 표시와 구조물은 기존 전장 좌표를 사용한다.
- 작전 단계에서 회전 모드 또는 오른쪽 마우스 드래그로 연속 360도 회전, 기본 시점 복구. 드래그 시작 시 화면 중심의 전장 좌표를 회전축으로 삼는다. 전투 실행 중 각도를 유지하고 전투 초기화 시 기본 시점으로 돌아간다.
- `project` / `unproject`는 회전과 고지 높이를 반영한다. 미니맵의 카메라 범위는 평면 좌표를 쓰며 이동·사거리·엄폐 판정은 기존 지형 데이터를 사용한다.
- 버들골 성벽과 모서리 탑은 회전 시 고정 방향 그림 대신 기존 충돌 사각형에 맞춘 높이 있는 메시로 그린다. 전면 벽과 외벽의 접점, 중앙 통로 폭, 벽 파괴 판정을 유지한다.

## 버들골 회전 카메라 연출 · 2026-12-03
- 사용자 선택 ①②③(④ 승리 턴테이블은 보류). 회전은 `hasRelief()`(버들골)에서만, `rReduced`면 전부 생략. 판정·저장 불변.
- ① `openSweep()`(formInit의 goalBanner 타이머에서): 계획 단계·장(`battleCfg.campaign.saga`)마다 한 번(`sweepSeen`)·튜토리얼 제외. 적장(없으면 아무 적) 위치·각도 +.85π·배율 ×.72에서 .55초 머문 뒤 3초 easeInOut으로 원래 각도·배율·화면 가운데(`to`)로. `sweepTick`(loop, cineTick 뒤)·`sweepEnd`(정확히 원래 값, 원형 메뉴 다시 열기). 아무 pointerdown/keydown이 끝내고 캔버스 누름은 명령으로 넘기지 않는다. `CINE_OPEN=!navigator.webdriver`(자동 검사 브라우저에서는 꺼짐, 검사가 직접 켠다).
- ②③ cine에 `a0`(시작 각도)·`yaw`·`aBack`. `cineEvent(x,y,pri,label,th)`: `cineYaw`가 th(위협이 오는 월드 각도)를 받으면 그 방향이 화면 위(-3π/4 회전 좌표)로 오도록 `yawWrap(-.75π-th-a0)`(|d|>.3일 때, 유지 +1초), 아니면 번갈아 ±.28(pri<3)/±.4. hold 중 `turnAbout(a,x,y)`로 사건 지점을 화면에 고정한 채 회전, 복귀 때 화면 가운데 기준으로 a0로, 끝 조건에 각도 포함. cineUser는 `aBack`으로 부드럽게 되돌림, 계획 등으로 바뀌면 즉시 a0. th를 넘기는 곳: 적 증원 launch(본진→증원), 적 매복(ambushTick, 당한 부대→매복), 숨은 적 기습(surpriseMul, 맞은 쪽→공격자). `CINE_YAW=false`면 ②③ 끔. `tests/orbit-cine.cjs`.


## 3D 물길·시점 편의 · 2026-12-03
- 사용자 「3D 시스템을 가지고 할 만한 시스템」→ 수공 물길, 「시점 조작 편의」→ 45° 단추·두 손가락 비틀기·실행 중 회전. `RELIEF_3D`는 기본 참, 주소 `?relief=0`이면 거짓(hasRelief가 거짓 → 평면 HD). hd-terrain은 `?relief=0`으로 연다(3D 성벽 메시 때문에 2D 벽 그림 검사가 맞지 않음).
- 시점: `#battle-orbit`에 ⟲(ccw)·⟳(cw) 단추. `orbitStep(k)`(45° 격자로)·`orbitTo(a,c)`(.32초 감속, `orbitAnim`, loop의 `orbitTick`, 동작 줄이기는 즉시)·`orbitSnap(c)`(가까운 45°가 `ORBIT_SNAP`.14rad 안이면 붙음, 끌기·비틀기를 놓을 때)·`orbitUser()`(cineUser 뒤 cine.a0·aBack·yaw를 지워 클로즈업이 손으로 돌린 각도를 되돌리지 않게, sweep 끝). 키 `,`/`.`(Q·E는 이미 필살기·실행). `canOrbit`은 planning·playing·paused. 핀치에 `ang/a0/rot`: 손가락 각도 변화가 .12rad를 넘으면 회전 시작, 핀치 가운데 월드 점을 `turnAbout`으로 고정. 520px 이하는 「회전」 끌기 단추를 숨기고(비틀기로 대신) 360px 이하는 단추를 좁힌다.
- 물길: `FLOW`(60px 칸, `H` 지형 높이=reliefHeight, `D` 깊이, `F` 네 방향 흐름, `V` 속도, `blk` 절벽, `sink` 물 지형·가장자리), `flowEnsure()`(지역·WS 키로 한 번 만들고 저수지 `dams`를 HILLS 앞 둘 꼭대기에 둠, 각 `zone`=지형만으로 12초 미리 흘린 범위·`zone.deep` 급류 칸), `flowStep`(파이프 모형 `FLOW_K`4·`FLOW_DT`.05, 스밈 .16+.02d, 속도 420 상한), `flowSource(x,y,vol,dur)`, `flowTick(dt)`(update의 formTick 뒤: 둑 붕괴, 적 판단 1초마다, 물 진행, 젖은 칸 불 끔, .2초마다 유닛 효과: D≥1.2면 `wadeT/wadeK` 감속(이동 속도 식에 곱함), 속도≥70·D≥1.8이면 흐름 쪽으로 밀림+피해(병사 .026·장수 .009 × 속도/180, 2.2 상한)+첫 휩쓸림 기절 .6). `flowReset`은 reset에서. 저장 불변.
- 둑: `damNear`·`damBreak(d,side)`(아군 1.2초·적 1.5초 뒤 무너짐, 적이면 alertBanner). AP 행동 `dam`(2 AP, AP_NAMES 「둑 터뜨리기」, apStart가 부대 중심 320 안 둑을 터뜨림), 원형 메뉴 기술 묶음 「💧 둑 터뜨리기」(280 안이면 켜짐, 700 안이면 흐린 안내). 적 AI: 둑 380 안에 적 병사가 있고 우리 병사 5명 이상이 그 둑의 zone 안이면 터뜨림. 수공 계략(water)은 flowOn이면 원형 폭발 대신 그 지점에서 1100 물이 솟는다.
- 그리기: `drawDams`(drawRelief 바로 뒤, 화면 좌표, 둑 흙테+물+맥동, 무너지면 마른 바닥·터진 자리), `drawFlow`(drawStratGround 뒤 지면 변환 그대로, `flowLift`가 높이를 월드 벡터로 바꿔 칸마다 원을 겹쳐 깊이 네 단계 색, 빠른 칸에 흰 물살 선), `drawFlowPreview`(계획 중 고른 부대가 둑 700 안이면 zone 옅게·급류 진하게+「저수지 둑 · 기술에서 터뜨리기」). `tests/water-flow.cjs`.
- 2026-12-03 후속 「전 스테이지에 적용」: `hasRelief()`가 지역과 상관없이 참(전투 중, `RELIEF_3D`). 26장 모두 고지 입체·회전·첫 장면 선회·클로즈업 기울기·저수지 둘(HILLS 중 걸을 수 있는 앞 두 곳). 저수지 미리 흘리기(flowEnsure)는 장 시작 첫 그리기에서 60~200ms 한 번. orbit-cine의 평면 확인은 `RELIEF_3D=false`로 흉내, water-flow가 26장 3D·저수지·급류 범위를 검사.

## 회전해도 깨지지 않는 절벽·관문 · 2026-12-03
- 사용자 「카메라를 돌리면 일부 벽이 깨진다, 전수조사」. 고정 각도로 그린 그림을 회전 상태(`hasRelief()`)에서 찾아 바꿨다. ① 절벽: canyon·pass·valley(`CLIFF_FORESTLESS`)의 `cliff` 칸을 `cliffGrid`(지역·레이아웃·WS 키 캐시, 40px 격자, 5점 표본 비율×`CLIFF_Z`96)·`cliffZ(x,y)`(쌍선형)의 높이 지형으로, `reliefHeight`가 언덕과 절벽 중 큰 값. `drawCliffRelief`(drawRelief 뒤): 비탈 칸은 일곱 단계 음영의 바위색 면, 꼭대기 칸은 가로 줄로 묶어 배경을 높이만큼 들어 올려 그린다. 옛 `drawCliffSlice` 절벽 면 그림은 평면에서만. 숲(forest) 벽은 나무 소품이 서 있어 높이를 주지 않는다. ② 관문선: `drawFence`가 3D에서 관문(몸통+지붕+기둥 둘)·목책(말뚝 기둥 줄)을 `wallPrism`으로 그린다(평면은 기존 `drawHdStrip`). 성벽·모서리탑은 이미 queueReliefWall. 집·나무·인물은 화면을 보는 세운 그림이라 그대로.
- 8장(c1·c2·c3·c4·c6·c7·c10·x8)을 0·90·180°로 찍어 확인. 판정·충돌·경로·저장 불변. `tests/relief-cliff.cjs`(절벽 높이·숲 없음·8각도 오류 없음·3D에서 옛 그림 미사용·평면은 옛 그림), hd-cliff는 평면 그림 검사라 `?relief=0`으로 연다.

## 3파전·2배 대규모 판·극적 장면·잔혹한 이야기 · 2026-12-03
- 사용자 요청 「드라마틱하게, 어떤 판은 3파전, 넓힌 대규모 전투, 중요 장면 카메라를 강하게, 이야기는 자극적으로 인물을 심하게 굴려」. 선택: 이야기상 중립 진영 난입 / 일부 판 2배 / 추가 사망+배신+상실 / 중요 장면만 강하게.
- 3파전: `THIRD`{c6 xuan 현상금 사냥대·c9/x6 bai 정찰대·c12 bai 강현 공방 수비대·x9 zhu 주전파 반란군, t 난입 턴·dir·spawn·come/broke 전장 대화}. `thirdInit`(formInit에서)·`thirdRound`(apEndRound 끝, ap.round≥t면 한 번)·`thirdLaunch`(`thirdFrom(dir)`이 battleRoutes 중 지도 가운데 높이·그 방향 끝 점에서 가장자리 쪽 55%, 걷지 못하면 그 길 점; spawnAt(2,12,…,true), 병력 ×min(1.6,enemyF))·`thirdTick`(update, 전멸 시 궤멸 장면+대화)·`thirdText`(브리핑). 유닛 `side:2`·`third:1`·`fac`, commander 없음, order attack(acquire 반경 1e9로 가장 가까운 우리·적). acquire·squadFrames는 `v.side!==u.side`라 세 편이 서로 적대. 제3세력은 적장·호위·적 구조물(keep·gate·structure)은 고르지 않는다. 색: `TEAM_COLORS.third='#ffc23d'`·`teamCol(u)`(옛 `u.side?TEAM_COLORS.enemy` 8곳 대체), `unitFac`가 u.fac, 이름표 앞 「⚔나라이름」. 그림은 soldier 래퍼가 그리는 동안 u.side=1·tintFaction=u.fac로 바꿔 그 진영색. routSquad·remnantTick은 side 1만 goalState.routed에 넣는다(제3세력 붕괴로 승리 조건이 차지 않게). 저장 불변.
- 대규모: 장 데이터 `huge:1`(c6·c9·c12·c16·x6·x9·x10, 모두 원래 big)→`HUGE_WS=2`(launchRealmBattle의 setWorldScale). launchChapter가 우리 loadout ×1.25, foeF ×1.3. 헤드리스에서 한 턴 계산이 넓은 판의 약 2배라 병력 배율을 낮게 잡았다.
- 극적 장면: `dramaShot(x,y,title,sub,{pri,col,hold,slow,spin,then})`·`shot`·`shotTick`(loop, sweepTick 뒤)·`shotEnd(hard)`·`letterbox`(#letterbox 위아래 띠·큰 명조 글씨, body.shot-on이면 #ring·#ringback 숨김(display none), #turnflash는 visibility로 숨겨 애니메이션 유지). planning·playing·paused·ending에서 동작, 튜토리얼 제외. pri<3은 앞 장면 끝 5.5초 안 무시, 진행 중이면 더 높은 pri만 끼어듦(원래 카메라는 처음 값 유지, 앞 장면 then은 바로 실행). 다가감 .7초→머묾 2.3초(확대 max(z0×2.1,1.15)≤1.8, 입체면 ±.9rad 선회, 8% 밀어 넣기)→복귀 .85초, 실행 중 slowmo 2.4초. 동작 줄이기면 카메라 그대로 띠·글씨만. 캔버스 누르기·Esc·스페이스로 끝. 진행 중 cineEvent·cineTick 무시. 연결: hit 전사(`shotDown`: 적장 pri4·군주 pri4·우리 장수 pri3·적 장수 pri2), squadWiped pri3, ultCutin→`shotUlt`(글씨 없이 pri2), launch의 script/drama 증원 pri2, 제3세력 난입 pri3·궤멸 pri2. end()는 pri4 장면이면 결과까지 3초. reset·showRealm이 shotEnd(true).
- 이야기(사신기.md·STORY.md 「더 잔혹한 상실」): c12 끝 비연 납치→c13 군주 시점·출진 전 고문 흔적, x7 설화 고향 마을 소실, x8 도겸 배신(`depart:['o_dog']`·`departLabel:'배신'`, x9·x10 도겸 줄은 해린·은랑·홍염·서진으로), x10 연백 전사(depart), c16 단심 전사(depart, 죽은 뒤 단심 줄 없음, 운학 줄로). 결말·인연 문장 갱신. sagaBattleDone의 depart가 연대기 R.twin.saga의 roster·party에서도 뺀다(한 편에서 죽은 인물이 다른 편에 출진하지 않게).
- `tests/third-drama.cjs`(대규모 판 목록·WS 2·병력, 난입 장면·띠·고리 숨김·대화·side 2·금색·서로 싸움·적장 제외, 전사 장면 확대·선회·복귀·우선순위, 동작 줄이기, 이야기 사망·배신·떠난 뒤 침묵, 320·844 글씨 화면 안).

## 3D 풍경 장식(Codex)·넓은 판 위치 정정 · 2026-12-04
- Codex 커밋 4개(032436b 회전 관문 지붕·기둥, f6bf498 성벽 돌쌓기·여장·모서리탑 기와지붕·절벽 층리·저수지 석축 `drawDamRim`, 4bf71e7·f3b101c `battleNature`/`natureMesh`/`drawBattleNature`: 바위·고사목·통나무·갈대·들꽃·소나무·돌 등롱·짐수레 입체 장식, `natureCache`). 장식은 그림만이고 충돌·길찾기·엄폐 판정에 들어가지 않는다(hasRelief일 때만 objs에 넣음).
- 정정: `nearRoad`는 원래 지도(4800) 좌표를 받으므로 battleNature가 넓은 판(WS 1.4·2)에서 `nearRoad(x/WS,y/WS,m/WS)`로 길 판정. 귀문·목표 구조물(type gate)과 본진(keep)도 장식 제외 범위에 넣음(w·h 없으면 160). 이전에는 넓은 판에서 장식이 길 위·귀문 옆에 놓였다.

## 청명 대화 전신·도성/궁 안/사막 전장(Codex) · 2026-12-04
- 7dc551b: `characters/dialogue/cheongmyeong.webp` 청명 전용 대화 전신 그림(vnSprite). b6aae90: `BATTLE_SETTINGS`{cheong:'city',gwiwang:'interior',moraegwan:'desert'}·`battleSetting()`. pixelRegionBackground가 그 지역 바닥·길·고지를 `terrain/ground-{city,hall,sand,sandstone}.webp` 패턴으로 바꾸고, 풍경 장식에 townhouse·hall-column·desert-ruin 추가. 판정·충돌·경로 불변.
- forest-field 검사는 ground 그림이 6장이 되어 `size===2` 대신 forest·field 로드를 기다린다.
- d17a296(Codex): 귀왕군 장수 5명 `GUI_STORY_COMMANDERS`(o_iry 이령·o_chg 철곤·o_wic 위창·o_sor 소란·o_dam 담욱, portraits/gui-commanders/), characterInfo가 이 목록도 찾는다. 대화에만 등장(전투 유닛 아님). 사신기.md 동기화.

## 귀왕군 장수 전투·끝내지 못한 명령 · 2026-12-04
- 사용자 「귀왕군 장수 5명 전투, 대사, 드라마틱한 스토리」. `thirdTick` 뒤 블록: `GCMD_ON`·`GCMD_ALIAS`(침묵 판 직책)·`GCMD_TYPE`(이령 bow·철곤 spear·위창 horse·소란 spear·담욱 shield)·`ASH(t,L)`·`GCMD`{c1·x1·c4·x4·c8(mute)·c9·x6·c11·c14·x10·c16: id, see, half, down{t,s,k 'fall'|'free',L}}. 대사 4번째 칸 {need:id}/{not:id}는 그 화자가 btalkOk일 때만/아닐 때만(`gcmdLines`).
- `gcmdInit(c)`(formInit, thirdInit 뒤, 튜토리얼 제외): side 1·3명 이상 squad 중 원하는 병종 비율이 가장 높은 부대(적장·호위·잠듦·구조물·흑화·매복 제외)의 지휘관을 그 id로, `u.gcmd`·체력 ×3·피해 ×1.35. `gcmdTick`(update, thirdTick 뒤, .4초, btalk 중 대기): 보이고 아군 950 안이면 dramaShot pri2+see, 체력 50% 아래 half. `shotDown` 첫머리 `gcmdDown`: pri3 장면+down, free면 900ms 뒤 routSquad. 이름표 `gcmdName`(침묵 판 직책). btalkOk가 GUI_STORY_COMMANDERS 허용, loadCompanionArt가 그들도 불러 전장 그림은 characters/dialogue/gui 원본(pixelSrc 경로 없음).
- 풀려남: 이령 c9·소란 c11·담욱 c16은 전투(free), 위창 c14·철곤 x10은 post 대사(묵철 북 세 번 / 열린 북문). c9·c11·c14·c16·x10 post에 줄 추가. 침묵 판·c9 전 대사에 장수 이름 없음(반전 규칙과 같이). 저장·승리 조건 불변. `tests/gui-commanders.cjs`.

## 구조물 묻힘·겹침 전수조사 · 2026-12-04
- 사용자 제보 두 장면: c5(서량, valley)에서 관문선(논리 y1350)이 골짜기 가운데 바위(논리 (1200,1380) 타원) 한복판을 지나 정문이 바위에 묻혔고, c15(혼령곡)에서 목표 관문(GOAL_SPOTS.gate)이 북쪽 귀문 177 옆에 겹쳤다. valley의 가운데 바위를 지웠다(4지역 공통, 두 능선·끊긴 곳은 그대로).
- `clearSpot(x,y,r,avoid,d)`: 발자국(±r)이 전부 walkable이고 다른 구조물과 d 이상 떨어진 가장 가까운 자리(지도 가운데 쪽 우선). `structSpots()`=살아 있는 gate(목책 제외)+supplySites. `placeGates`(귀문, r90·d300)와 `goalTarget`(목표 구조물, r90·d360)이 사용. 숲 전장 동·서 귀문이 숲 벽에 44% 묻히던 것(c7·c8·c16·x5·x10), c10 가운데 유도 깃발이 군량소와 겹치던 것도 함께 해결.
- `tests/structure-clear.cjs`: 26장의 귀문·목표·관문·적 거점·보급소·봉화대·영맥이 절벽/물에 5% 넘게 묻히거나 서로 300 안에 있으면 실패.

## 모든 전장 1.5배·넓은 골짜기·빈 들판 채우기 · 2026-12-04
- (2026-12-04 되돌림: 사용자 「맵은 예전의 적은 크기로」→ `MAP_GROW=1`. 넓힌 통로·fillScenery(WS>1.05, 이제 넓은 판·대규모 판에만)·장식 간격 식은 유지.) 사용자 「맵이 단조롭다, 모든 맵 1.5배, 계곡 넓게」. `let MAP_GROW=1.5`를 launchRealmBattle의 setWorldScale 배율에 곱한다(일반 1.5·big 2.1·huge 3). 옛 좌표 고정 검사는 `MAP_GROW=1`로 원래 크기에서 잰다(cohesion-flanks 협곡 이동).
- 통로: canyon 가운데 길 반폭 205·서쪽 145, pass 지형 x1060~1340·255~565, valley 능선 끊긴 곳 서 y1430~1660·동 830~1060, forest 숲길 폭 +`FOREST_WIDEN`35. 판정·사격·길찾기는 이 지형을 그대로 쓴다.
- `fillScenery()`(prepareBattlefield의 소품 ×WS 뒤, WS>1.05일 때): 막는 나무·바위마다 둘레 (70~190)×WS에 min(6,round(WS²)−1)개 장식(block:false, fill:1, 총 1800 상한, 길·본진·거점 520 안·물/절벽 제외, sceneryRandom 시드). battleNature 간격 380×WS^.25.
- 부하(헤드리스): c5 로드 421→787ms·턴 계산 비슷, c16(WS 3) 로드 1.7→2.7초.
- 검사: 옛 4800 좌표 고정 검사(cohesion-flanks·fortress-combat·matchups·select-focus·tap-feel·walk-facing)는 시작 때 `MAP_GROW=1`. third-drama는 ws 2×MAP_GROW, battle-forms 야전 간격 1100×MAP_GROW, engineers 재건 대기 23초. 1.5배에서 walk-facing 깜박임 .236(기준 .2, 1배는 .157). 이 작업 전 main에서도 실패하던 검사: hd-cliff·strats-ring·zoc-pathing·asset-library(따로 확인 필요).

## 대화 인물 비율과 초상 중심 · 2026-12-04

- (2026-12-04 정정) 대화 무대 전신(.vn-p)과 소개 그림(.vi-sd)은 그림마다 원래 종횡비를 지킨다(object-fit:contain, width auto, 높이·발 위치만 공통). 한때 모두를 연백 496×488 비율로 늘려(object-fit:fill) 단심·운학·비연·호연은 옆으로 약 1.4배 늘고 청명은 눌렸다. 원본 비율이 .68~1.45로 달라 강제 비율을 쓰지 않는다.
- 대화와 첫 등장 카드의 초상은 `VN_PORTRAIT_FOCUS`의 인물별 초점으로 프레임 가운데를 맞춘다. 전신 등장·복귀 연출은 폭과 높이의 배율을 따로 반영한다.
- 청명 대화 전신은 전신 대화 무대를 처음 넣은 `d11e9a3`의 `hero.webp` 원본으로 복원한다. 처음 대화에서 쓰인 얼굴 초상 `portraits/qing.webp`도 같은 원본이다.

## 전장 대화가 아래 메뉴에 가려짐 · 2026-12-04
- `#btalk`이 #stage 안에 붙어 z 60이어도 바깥의 #battlefooter(z30)·#apstrip(z31) 아래 깔렸다. document.body에 붙이고 `btalkPlace()`(hudStack 첫머리·btalk 열 때)가 보이는 #battlefooter·#apstrip 중 가장 높은 top 위로 bottom을 맞춘다. 320·390·844·1280에서 가림 없음.

## 대사 말투 개정: 웹툰식 입말·군주다운 말 · 2026-12-04
- 사용자 「대화가 딱딱하다, 요즘 웹툰 말투로. 부하가 다쳤는데 '어느 손이야? 손가락이 안 움직여?' 이게 군주가 할 말인가」. 지침 `notes/2026-12-04_대사말투개정지침.md`(입말·짧고 센 문장·리액션, 군주는 결정·명령·책임으로 말함, 자잘한 신체·생활 묘사 걷어냄, 유행어·밈·외래어 금지).
- index.html 안의 모든 `[화자,대사]` 줄(SAGA_Q/X pre·post·pov·선택, BONDS, ACT_INTRO, DRAMA·THIRD·GCMD 전장 대화, 전투 음성) 1307줄 중 1055줄을 고쳤다. 화자·줄 수·순서·조건 칸·사건·숫자·호칭 체계·말투 등급(남성 해요체 금지, 서진 하게체 등)·보호 문구·「아버지」 반전 규칙 불변. 귀왕·흑철 고정 대사 제외. 전투 음성 첫머리 「청명,」은 battleVoice 치환용이라 유지. 사신기.md 같은 문장으로 동기화.
- 방법: 정규식으로 `[화자,"대사"]` 위치를 뽑아 6묶음으로 나눠 고친 뒤 검사(60자·남성 「~요」 어미·금지어·보호 문구·따옴표)를 통과한 것만 뒤에서부터 위치 치환.

## 대기 단추·공병 대포·상점 폐지·창병 색·전장 대화 정지 · 2026-12-04
- 사용자 「대기를 고르면 그 이전까지 명령은 수행하고 그 이후 대기, 대기 뒤 메뉴 다시 안 뜨게, 이전 명령 취소 금지」: hold가 남은 AP 전부(apAdd 비용 목록에 hold), AP_NAMES hold 「대기」. 원형 메뉴 최상단은 공격·이동·기술 묶음 + 바로 실행되는 🛡 대기(left>0일 때) + 다음 부대. 옛 대기 묶음(진형·주둔·매복·방향)은 이동 묶음으로 옮김(방향 하위의 뒤로는 mov). 대기 뒤 남은 AP 0이라 apConfirm이 apNext로 넘어간다.
- 공병: 투석기(cat) 생성 폐지. engTick이 공병 부대 중심 속도 EMA<30이면 설치 진행 `ENG_SET`9초(백호 ENG_BOOST.build 6), 끝나면 `e.ready`·멈춰 있는 동안 `ENG_CD`5초마다 `ENG_RANGE`1100(×rng) 안 적에게 catShots(피해 stats.cat[1]×공병 공격 비율×dmg, CAT_R 120, 성문·목책·본진 1.6배·장수 .5). 속도 EMA>45면 해체(e.ready=false·p=0). engObjs가 대포(코드 그림, 진영색 깃발·발사 섬광)·설치 막대를 그림. stats.eng 속도 50→34. catStep은 빈 함수(cat 유닛은 더 생기지 않음). tests/engineers.cjs 갱신.
- 상점 폐지: 출진 준비 탭 편성·장비 둘(tab>1이면 1), 천하도 안내판 상점 단추·#rcoin 제거, gearPick의 상점 단추·안내 문구, openShop은 즉시 return. 장비는 전리품으로만. shopBody/buyItem/sellItem·ITEMS 가격은 남아 있음(호출 없음).
- 「청병」= 청명: 대화·초상 전신 hero.webp(와 fc/·도트 pixel/hero·dir·walk 사본)만 청록 갑옷이라 전장 일러스트처럼 남색으로. `tools/soldier-recolor-blue.py`(색상 125~200° 채도 .08 이상 → 222°, 채도×1.5+.28, 밝기×.74, 환경변수 HEAD=.3이면 알파 상자 위 30%(눈·머리 장식)는 그대로)로 덮어씀. 처음에 창병으로 잘못 읽고 바꾼 창병 그림은 원래대로 되돌림.
- 전장 대화(btalk): 열릴 때 state playing이면 paused(BT.paused), 끝나면 playing으로. 열려 있는 동안 pause() 무시. body.btalk-on이 #battlefooter·#apstrip·#ring·#ringback·#battlevoice·#tutcoach를 숨겨 어떤 경우에도 아래 메뉴와 겹치지 않음(btalkPlace 유지).
- 1장 대사 중복: Codex가 c1 pre에 넣은 「망자 궁병대장이 손을 들었다…」 서술이 전투 중 GCMD c1 see 대사와 같아 pre에서 뺐다(사신기.md 동기화). GCMD/DRAMA/THIRD와 SAGA 대사의 8자 겹침을 검사해 다른 중복은 없음.
- 병사 개인 안부 장면 축소: 석두(연백·홍염 방패병) 등 개인 병사 안부 32줄을 부대 피해 규모(부상 17명, 방패대 절반 등)로 바꿨다. 백호 기술자 사고도 한 사람 대신 여러 기술자 부상으로. 사신기.md 동기화.
- 적 증원 예보(사용자 「망루를 세우는 것보다 직관적으로, 증원 예측 고도화, 몇 초 후 반짝반짝 보이게」): `FORECAST_T`=AP_TURN×1.5, `forecasts()`(events 중 spawn·from이 있고 tag 없는 미완료 증원 + nextWave(`nextWave._ev`=waveEvent 캐시), 도착 지점은 지도 안 180으로 보정), `drawForecast()`(drawGhosts 뒤 지면층: 가산 빛, 흐르는 점선 고리, 진군 방향 화살, 반짝이 10개, 올 병종 unitArt 그림자 3~7개, upright 「적 증원 n초 뒤」·종류·인원, 6초 안이면 붉게), `drawForecastEdge(r)`(화면 공간, 화면 밖이면 가장자리 원+화살+초). raidText는 봉화대·운학 없이도 방향·종류, 18초 안이면 초 단위. 동작 줄이기면 반짝이·흐름 없음. 판정·저장 불변. `tests/reinforce-forecast.cjs`, waves-defense 기대값 갱신(봉화대 없이도 종류 표시). 망루 건설 자체는 그대로 두었다.

## 부두를 항구답게 · 2026-12-04
- 사용자 「이 맵의 어디가 항구 같지?」(c2 부두가 작은 잔교 하나·쪽배 둘). drawDock(지면층): 물가 쪽 돌 선창(950 길이)·잔교 셋(가운데 460·양옆 300)·배 넷(`DOCK_SHIPS`[lx,ly,방향,크기])·밧줄. `dockPt(d,lx,ly)`(dock 각도 기준 국소→월드), `dockObjs(objs)`(goalObjs 첫머리): 배마다 세운 돛대·돛(.75배, 알파 .92, 바람에 살짝 흔들림), 뭍 쪽 창고 둘(house 'depot', 물이면 생략), 짐 상자 다섯, 「浦」 청룡 깃발. 동작 줄이기면 흔들림 없음. 판정·통행·저장 불변.
- 후속 「호수잖아, 바다를 모르니」: 동해포(marsh 지형, donghae만 사용)를 바다로. `seaCoast(y)`(지형 캐시 2400 좌표, 2170±물결, y1360 중심 포구 만이 x≈1770까지 들어옴): terrainAt marsh는 x>seaCoast면 water(눈 와도 얼지 않음, 비 오면 해안선이 40 안으로 들어옴), 동쪽 호수 삭제, 서쪽 호수는 갯벌(marsh/비 ford/눈 가운데 ice). marsh E 진군로는 만 안쪽 (3300,2600)·(3300,3300)·(3500,3800)로. c2 goal at {x:3300,y:2720}(만 가장자리, dockSpot이 물가로 옮김). 그림: pixelRegionBackground 지형 루프가 marsh면 y 0~2400 전체(바다가 위·아래 끝까지), 해안 모래 50·물가 거품·먼 바다 짙게·잔물결, 가장자리 나무와 바다 위 소품은 genProps 뒤에서 제거, drawPixelMapSkirt·drawReliefEdge의 바다 쪽 단면을 바닷물 색. waveEvent가 출발점이 물이면 nearestCell(동쪽 기병 기습·보급소 습격). 판정은 terrainAt 그대로(길찾기·사격 공통).
- goal-marks-gear의 c3 목표 띠 확인은 글자가 나올 때까지 최대 2초 기다린다(230ms 고정이라 부하에 따라 실패하던 것).

## 둘만의 이야기(1대1 개인 장면) · 2026-12-04
- 사용자 「시나리오가 밋밋한 건 개인 대화가 하나도 없어서. 모든 대화가 회의처럼, 연극 무대처럼. 개인과 개인이 따로 만나는 대화를 현 이벤트 그대로 두고 전체 길이의 50% 정도 추가」.
- `DUOS`(장 id → [{when:'pre'|'post',place,scene,cond?:{c13},lines:[[화자,대사],...]}]) 한 줄 JSON, SAGA 배열과 분리(대사 개정 때 SAGA를 JSON 교체해도 영향 없음). 26장 61장면 677줄(기본 609줄 + c13 갈래별 약 34줄), 장면마다 서술로 시작하고 화자는 정확히 두 명.
- 재생: `playDuos(c,when,done)`. startChapter0의 전투 전 대화 onClose → pre 장면 → launchChapter. sagaBattleDone의 전투 뒤 대화(선택 있는 장은 playChapterChoice 뒤, 최종장도) → post 장면 → 결과 창. `duoList`가 떠난 인물(`duoGone`: 완료한 장의 depart, 예: c15 post부터 묵철)과 다른 c13 선택 장면을 거른다. `duoLeft`(주인공이 있으면 왼쪽, 없으면 첫 화자), `duoTitle`(「둘만의 이야기 · 장소 · 청명과 비연」). 관리자 장면 보기 목록에 duo:i 항목.
- 집필 규칙(검사 스크립트로 확인): 60자, 따옴표 금지, 남성 해요체 금지, c9/x6 전 「아버지」 금지, 귀왕·흑철 없음, 화자는 그 장 시점에 합류했거나 sceneCast에 있는 인물·그 장에 나온 군주, 떠나는 인물은 그 장 pre까지만, 새 사건·새 인물 금지. 사신기.md 각 장 끝에 「둘만의 이야기」 블록으로 동기화(dialogue-stage가 대본 일치·3화면 무스크롤을 DUOS까지 검사). `tests/duo-scenes.cjs`.

## 작은 보상: 전장 드랍·승리 카드·레벨업 연출 · 2026-12-04
- 사용자 「한 판이 길고 무겁다」→ 제안 중 3번(보상을 자주, 작게)만. 판 길이·조작은 그대로.
- 드랍: `dropTick`(update의 remnantTick 뒤, .3초)이 side 1·제3세력 아님·적장 없는 squad를 보고, 살아 있는 병사가 없거나 전원 rout면 한 번(`drops.done`) `squadDrop`. 처음 병사 수 `drops.n0`가 2 미만이면 없음. 군량 `gold`+=clamp(n×3,15,60)×(1+.15×막) 즉시. 이야기 전투만 상자: 확률 .3(지휘관 부대 .6), `DROP_MAX`3, 보급품(`SUPPLY_KEYS`) 반·lootRoll(1) 반, `drops.box`. 그림 fx `coin`(12개)·`chest`(등급색 빛)·라벨, `drawDropFx`(fx 루프의 chunk 앞, upright 목록에 추가). `#boxhud`(군량 표시 아래, `boxHud()` loop). meritReset이 dropReset, meritReport가 battleReport.box. sagaBattleDone 승리에서 지급(보급품은 SUPPLY_MAX까지), 결과 목록 「전장 상자」. 패배·퇴각은 없음.
- 카드: `boonOpen(c,rp,dep)`(#saga-next가 부름, 끝나면 closeModal+sagaAfterChapter). `boonCards`가 up(MVP 60%·상한 남은 종류)·strat(출진 장수가 못 쓰는 STRATS)·gear(lootRoll(2))·sup(SUPPLY_MAX 미만)·xp(가장 낮은 레벨, c.xp×1.2) 후보 중 가중치(3·2.2·3·1.4·1.6)로 서로 다른 3종. `boonPick(i)`: up→`h.bn[k]`(`BOON_UP` atk .06/.3·hp .08/.4·cd .06/.3), strat→`h.ls`, gear→bagAdd, sup→+2, xp→gainXp. 저장 R.saga.heroes[id].bn/ls(새 필드, 옛 저장은 없음=0). `heroBn(id,k)`가 applySagaUnitLevel 체력·공격, skillCd(하한 .4), heroPower에 더해진다. `heroStrats`는 기본+ls 합집합. 최종장은 카드 없음.
- `BOON_ON=!navigator.webdriver`: 자동 검사 브라우저에서는 카드를 건너뛴다(기존 #saga-next 흐름 검사 유지). tests/rewards.cjs가 직접 켠다.
- 레벨업: xpRows가 오른 줄에 `--i` 순번·「공+n% 체+n%」(`.lvst`), CSS lvJump·lvShine(빛 지나감)·lvPop2. 동작 줄이기면 없음. `tests/rewards.cjs`(4화면 카드 무스크롤).

## 되받아치기 대사 정리·2장→4장 연결 · 2026-12-04
- 사용자 「~하는구나」→「그럼 ~하세요」식 되받아치기 리듬이 어색하다: SAGA·DUOS의 해당 대사 24줄(그럼 ~하세요/그럼 됐어요/말장난)을 진짜 반응(서술·자기 얘기·질문·짧은 수긍)으로 고쳤다. 2장 밤배의 비연 줄은 서술로 바꿨다. 규칙은 notes/2026-12-04_대사말투개정지침.md 끝 「되받아치기 리듬 금지」.
- 「배를 타고 떠난 뒤 갑자기 현무 성을 지킨다」: 연대기 충돌 [c3|x2]에서 서진 편을 고르면 c3(흑수 상륙·포위·북문으로 가기로 함)를 건너뛰어 연결이 끊겼다. c4 pre 첫머리에 서술 3줄(흑수 상륙과 포위 돌파, 추격대를 내보내 빈 북문, 그래서 북문으로)을 넣었다.
- 장면 장소 이름 덮어쓰기: vnPlay `o.sceneLabel`, 장 데이터 `scene.postLabel`(c2 post 「밤배 · 등불 아래」, 그림은 camp 그대로).

## 장비 칸 폐지 · 2026-12-04
- 사용자 「장비칸은 아예 빼자」. `GEAR_ON=false`(bagAdd 앞): sagaGear가 중립값(xp·cd 1, 그 밖 0)이라 장착 장비 효과 없음, openChapter는 편성 탭만(mtabs 없음), openGrowth의 .gr-gear·「장비 포함」 문구 없음, sagaLoot 빈 목록, meritDown 적장 전리품 표시 없음, 전장 상자는 보급품만, 보상 카드에 장비 없음. 저장의 h.eq·가방 장비는 지우지 않는다(되돌리려면 GEAR_ON=true). ITEMS·gearPick·equipItem 코드는 남아 있다.
- 2026-12-04 후속 「새 계략 카드는 없애자」: `BOON_STRAT=false`면 boonCards가 strat 후보를 만들지 않는다. 이미 익힌 계략(h.ls)은 그대로 쓸 수 있다.

## 원형 메뉴 넷으로 · 2026-12-04
- 사용자 「배워야 할 게 너무 많다」→ 정리안 중 3번(원형 메뉴 넷)만. `RING_SIMPLE=true`: ringItems가 공격(지난 대상 있고 AP 2 이상이면 apContinue, 아니면 attack 고르기)·이동·필살기(장수 하나면 바로, 군주는 sub 'ult'로 dragon/heal)·대기(`holdKind(g)`: 확보 보급소 370 안+다친 병사면 garrison, 기병 아닌 부대가 coverNear면 ambush, 그 밖 hold; AP 0이면 다음 부대). 잠행·후퇴·진형·방향·계략·돌격 버튼 없음(코드·AP 행동은 남음, RING_SIMPLE=false면 옛 다섯 묶음). `DAM_ON=false`: flowEnsure가 저수지를 만들지 않아 둑 그림·적 둑 AI·미리 보기 모두 없음(수공 계략 물길 코드는 남음). 튜토리얼·HELP 문구 갱신. 옛 메뉴를 검사하는 시험은 RING_SIMPLE=false·DAM_ON=true로 연다.
- 2026-12-05 후속 「둑은 살려, 양쪽 다 전략적으로」: `DAM_ON=true`. 간단 메뉴에서 apPoint가 damNear(280) 안이고 AP 2 이상이면 「💧 둑 터뜨리기」(dam)가 다섯째로 나온다. 적 둑 AI·미리 보기(문구 「280 안으로 가면 메뉴에 둑 터뜨리기」)는 그대로. `tests/dam-simple.cjs`.

## 손맛 보강: 공격 방향·격파·장수 한마디 · 2026-12-05
- 사용자 「손맛·재미」 제안 중 1·3·5. 판정·저장 불변, 그림·소리만. 블록은 drawDropFx 앞.
- ① `ASPECT_HINT`·`ASPECT_TAG`·`drawAspectHints(top)`: planning·선택 부대·mode apengage/apcharge 또는 apTarget(그 부대)일 때. 땅층(drawCmdFx 뒤, top 없음)은 apTarget이면 apPoint→적 중심 점선 화살표(색=방향), 위층(drawSquadFlags 뒤 `drawAspectHints(1)`)은 보이는(seen≠false) 적 squad마다 2600 안이면 attackAspect({apPoint},지휘관) 배지 「정면/측면 ×1.5/뒤 ×2」(머리 위 −200, 뒤는 맥박). 배지가 땅층에 있으면 병사·이름표에 묻혀 안 보였다. modeBanner: apengage/apcharge는 「공격할(돌격할) 적 부대를 누르세요」, STRATS는 계략 이름, 필살기는 lordUlt 이름(예전엔 mode가 무엇이든 「회복진」).
- ③ `squadBreakFx(x,y)`(dropTick의 squadDrop 앞, side 1 적 부대 붕괴 때): 같은 ap.round면 `brk.n`++ 연속, playing·화면 안이면 slowmo .45, shake 6, chunk 10, fx `brk`(drawDropFx: 「격파!」 명조 큰 글씨·「연속 격파 ×n」, upright 목록에 추가), impact-heavy 소리, barkNear(break). 동작 줄이기면 흔들림·슬로우·흙덩이·팝 없음.
- ⑤ 장수 한마디 `BARK_ON`·`BARKS`(o_hero_qing/xuan·장수 12명 back/break/low, 남성 해요체 없음)·`BARK_DEF`·`bark(u,text,force)`(u.shout{dur 2.4}, 전역 1.5초·장수 5초 간격, inView만)·`barkNear`(화면 안 가장 가까운 아군 지휘관)·`barkTick`(update, dropTick 뒤 .5초, 이야기 전투, 부대 체력 35% 아래 한 번 `lowSaid`)·`barkFall`(shotDown 첫머리, 아군 장수 전사 시 화면 안 가장 가까운 지휘관이 「이름!」, g0 제외)·rearShock에 배후 한마디. drawCmdBubbles가 s.dur를 따른다. dropReset이 brk·lowSaid 초기화. `tests/feel-plus.cjs`.

## 클로즈업 정리·중요 인물 정면 등장 · 2026-12-05
- 사용자 「클로즈업 3/4로, 클로즈업 때 조금 느려지게, 끝나면 원래 화면으로, 지금은 난잡」. `CINE_ZK`.75: cineEvent 목표 배율 z0+(옛 목표−z0)×.75, dramaShot z1도 같은 비율. `SLOW_K`.5(loop의 슬로우 배율, 이전 .35), cineEvent slowmo=hold+.2(클로즈업 내내). `CINE_GAP`3.5초(이전 1.8)·쿨다운 6초(이전 4.2). `CINE_YAW=false`(클로즈업 회전 끔, 복귀는 기존 c0·a0·z0). dramaShot 기본 선회 ±.45(이전 .9).
- 「중요 인물 등장 때 다른 각도에서 정면」: dramaShot `o.face`(unit, 3D일 때) → `faceAngle(u)`(u.dir가 화면 아래를 향하는 각도, 72 표본) 쪽으로 IN 동안 회전(spin=그 각도−현재), z1=max(z0×1.9,1.2)≤1.6, shotTick 동안 face.vback=false(정면 그림). 연결: gcmdTick 첫 발견(hold 1.6), `bossIntroTick`(update, gcmdTick 뒤; 이야기 전투·playing·적장 보이고 아군 1100 안·판마다 한 번 `bossIntro`, dropReset 초기화) 「적장 ○○ 등장」. `bossTitle(b)`(지휘관 이름) — 적장 전사 장면 제목도 같은 함수(예전엔 battleCfg.boss가 문자열이 아니라 이름이 비었다).

## 3인 대화 청명 크기·대화 그림 그림자 · 2026-12-05
- 사용자 「청명 크기 문제, 너무 느려졌다」. Codex 27957fc의 3인 무대 규칙 `.vn-p{max-width:31%}` 때문에 칼을 든 넓은 그림 hero.webp가 폭에 걸려 키가 줄었다(390 화면 133→84px). `max-width:none`으로 바꿔 세 인물의 높이를 같게 했다(칼 끝이 옆 인물과 조금 겹친다). 말하지 않는 인물의 `drop-shadow`·`saturate` 필터를 없애고 `brightness(.9)`만 남겼다(휴대폰에서 큰 그림의 그림자 필터는 비싸다).
- 속도 측정(헤드리스, CPU 4배 느리게): 대화 누름→그리기, 전투 프레임, 출진 시간이 Codex 변경 전(2ecbd8d)과 같다. 출진은 넓은 판에서 0.6~1초(c9: buildBlock 0.8초·flowEnsure 0.23초)로 원래부터 무겁다. 누른 뒤 1초쯤 늦게 반응하는 경우는 인물 첫 등장 소개(0.32초 쉼+1.1초 날아옴)다.
- tests/vn-facing.cjs: 첫 화자가 왼쪽에 설 수 있게 되어(3인 무대) 자리와 상관없이 「왼쪽 자리는 오른쪽을, 오른쪽 자리는 왼쪽을 본다」로 검사.

## 스토리·천하도 화면 느려짐 · 2026-12-05
- 사용자 「전투 들어가기 전, 스토리 진행 화면이 심각하게 느리다」(인물 소개 창 위 배경 전체가 흐린 휴대폰 화면). 원인: 천하도(state realm)는 창·대화가 지도를 덮고 있어도 draw가 매 프레임 drawRealm을 불렀고, 그 위에 `backdrop-filter:blur`(#rmodal·#rpanel·#rzoom·veil 등 15곳)가 걸려 휴대폰이 매 프레임 화면 전체를 다시 흐리게 계산했다. 배경 atlas에도 blur(22px)·(18px) 필터가 있었다.
- `realmCovered()`(200ms 캐시: VN 열림, #rmodal.on, #chronscreen·#chapcard·#prologue·#titlescreen 보임)면 덮인 첫 프레임만 그리고 지도 다시 그리기를 멈춘다(닫으면 바로 재개). backdrop-filter는 전부 삭제(#rmodal 바탕 #16120ed9로 진하게), #rmapwrap::before·#chronscreen::before의 blur 필터 삭제(밝기만). 새 UI에 backdrop-filter·큰 blur 필터를 쓰지 않는다.
- 2026-12-05 후속(「서막 화면이 여전히 느리다」): 부팅 때 전투용 그림 344개·24MB(지형 HD 5.9MB·장수 일러스트 4.4MB·병사 걷기 4.3MB 등)를 한꺼번에 받아, 휴대폰에서는 서막·대화 그림이 그 뒤에 줄 서서 늦게 떴다. `battleAssets()`(한 번만: loadUnitArt·loadCompanionArt·loadAnim·loadPfx·loadMapArt·loadHdArt·loadBattleGroundArt)로 묶어 launchRealmBattle 첫머리, startChapter0 2.5초 뒤, openChapter 0.8초 뒤에 부른다. 부팅 때 받는 양 57개·4.4MB. 자동 검사 브라우저(navigator.webdriver)에서는 부팅 때 바로 부른다(그림이 미리 있다고 가정하는 검사 유지). 새 전투 그림 로더는 battleAssets에 넣는다.
- 이 작업 전 main에서도 실패하던 검사: asset-library·hd-cliff·tap-feel·zoc-pathing.

## 계획 단계 첫 화면은 고른 부대 · 2026-12-05
- 사용자 「전략 모드로 돌아와 캐릭터 움직임을 정할 때 첫 화면은 무조건 그 캐릭터를 가운데」. 원인: apEndRound가 choose로 첫 부대를 비춘 뒤 cineTick이 실행 중 클로즈업을 정리하며 `cineHome(1)`로 클로즈업 전 화면(c0, 실행 시작 군주 시점)으로 되돌렸고, 턴 끝 완공의 `cine.plan`·큰 장면(dramaShot)도 카메라를 옮겼다.
- cineTick은 planning이면 cineHome을 하지 않는다. apEndRound가 `cine.plan=null`·`planFocus=1`, `planFocusTick()`(loop, shotTick 뒤)이 shot·sweep·cine.plan·클로즈업·전장 대화가 모두 끝난 뒤 한 번 고른 부대 중심으로 focusPoint 미끄럼. 큰 장면은 그대로 보이고 끝나면 부대로 돌아온다. 턴 끝 시설 완공의 계획 중 비추기는 없어졌다(완공 배너·빛기둥은 그대로). `tests/plan-focus.cjs`, waves-defense의 towerCam 검사 삭제.

## 잠행 전략: 자동 잠행·발각·적 우회·정면 방패진 · 2026-12-05
- 사용자 「시야 시스템으로 숲·샛길을 잠행해 후방을 노리는 전략을 적극적으로, 적도 쓰고 나도 쓴다, 발각되면 손해」 → 1·2·3·4 전부. 블록은 `surpriseMul` 앞 「잠행 전략」.
- ① 자동 잠행 `AUTO_SNEAK`·`autoSneakTick()`(update의 formTick 뒤, .25초): 아군은 진행 중 행동이 move·retreat·engage, 적은 `u.sneakAI`이고 order wave인 부대가 보병(`sneakFoot`: 기병·적장·호위·잠듦·패주·구조물 제외)이고, 부대원 1/3 이상이 `coverSoft`(자기 자리나 80 앞뒤좌우에 coverAt 덤불)면 stealth·sneakMv·`autoSn`. 속도 `AUTO_SNEAK_SPD`.75(수동 잠행은 SNEAK_SPD .6 그대로). 벗어나거나 exposedT·revT 중이면 해제(발각 아님). concealR은 autoSn이고 coverSoft면 HIDE_SNEAK_COVER 140(등 뒤 ×.45=63). 계획 중 `drawSneakPreview()`(drawSightCones 뒤): 고른 부대의 move·retreat·engage 직선 경로 중 덤불 구간을 어두운 띠+흐르는 초록 점선, 「🌫 숨어서 이동」. 시야 부채꼴은 이동 계획이 있으면 진하게.
- ② 발각 `caughtSquad(v,o)`: computeVision에서 stealth(매복·같은 턴 매복 발동 제외)인데 상대 시야에 들면 부대 전체 stealth 해제·`exposedT`(1턴 다시 숨지 못함)·`caughtT`(4초)·기절 `CAUGHT_STUN`1.1·사기 −`CAUGHT_MOR`25(0이면 붕괴)·hidT 지움(기습 없음). 그동안 받는 피해 ×`CAUGHT_MUL`1.35(attackDamage). 아군이면 붉은 alertBanner 「⚠ 발각!」, 적이면 금빛 powerBanner 「👁 적 잠행 부대 발견!」, cineEvent.
- ③ 적 우회 `flankRound()`(apEndRound의 thirdRound 뒤): 이야기 판에서 c.amb 또는 c.front이고 `FLANK_TURN`(2)턴 끝에 한 번, 적 보병 4명 이상 부대 중 `coverRoute(a,b)`(160칸 다익스트라, 덤불 1·트인 곳 3.5, 덤불 비율 반환)가 본진 옆(KEEP±420, −260)까지 덤불 35% 이상인 가장 좋은 부대를 order wave·`sneakAI`·route로 보낸다. 운학 출진·봉화대 확보면 「잠행?」 흔적(ghost label)과 알림. `flankState`는 visionReset에서 초기화.
- ④ 정면 방패진 `c.front`(c7·c8·c10·x9, 덤불 길이 적장 뒤까지 39~64%): `battleCfg.frontHard`, `frontHard(u,t)`가 적장·호위·hold 중인 적(구조물 제외)의 정면 피해 ×`FRONT_HARD`.45. 브리핑 「🛡 정면 방패진 · 돌아가라」, 시작 배너 「🛡 적 정면 피해 ×0.45 · 숲길로 돌아 옆·뒤를 쳐라」, HELP 상성 한 줄(320×568 무스크롤). 저장 구조 불변. `tests/stealth-auto.cjs`.

## 출진 준비 뒤 화면 얼어붙음(그림 도착 처리)·화면 갱신 보호 · 2026-12-05
- 사용자 「천하도에서 진행이 안 된다, 안정성 철저히」. 원인: 전투 그림 받기를 부팅에서 출진 준비 뒤로 미룬 뒤, 「출진 준비」를 누르고 0.8초 뒤 그림 344장이 도착할 때마다 무거운 처리가 돌았다. HD 지형 그림 56장이 한 장 올 때마다 전장 배경 전체(`background()`)를 다시 그렸고, 지면 그림 6장도 같았고, 지도 그림은 천하도 바탕(`buildRealmRaster`)까지 다시 만들었고, 장수 그림마다 흑화 사본(shadowBlur 캔버스)을 만들었다. CPU 4배 느림 기준 16.4초(한 번에 최대 1.4초) 화면이 멈춰 누르기가 먹지 않았다. 자동 검사 브라우저는 부팅 때 그림을 받아(navigator.webdriver) 이 경로를 한 번도 타지 않았다.
- `artRefresh(realm)`·`artFlush()`·`artStale`·`ART_WAIT`1200: 그림 로더(loadMapArt·loadHdArt·loadBattleGroundArt)는 표시만 하고 1.2초에 한 번 묶어 처리한다. 천하도(state realm)에서는 전장 배경을 그리지 않고 미뤄 두며(`artStale` 유지), `prepareBattlefield`가 같은 지역이어도 artStale이면 배경을 다시 그린다. 천하도 바탕 재생성은 풍경화(realmArt)가 없을 때만. 새 전투 그림 로더의 onload에서 `background()`를 직접 부르지 않고 `artRefresh()`를 쓴다.
- `compArt(id)`: 흑화 장수 그림(`id:dark`)은 처음 쓸 때 만든다(companionArt에 캐시). drawCompanionArt는 companionArt.get 대신 compArt.
- 결과(같은 조건): 멈춘 시간 합 16.4→3.2초, 한 번에 최대 1389→150ms.
- 화면 갱신 보호: `loop`는 `loop0`(옛 본문)를 try로 감싸고 항상 다음 프레임을 예약한다. 그리기 중 오류가 나도 게임이 영영 멈추지 않고(이전에는 한 번의 오류로 화면 갱신이 끝났다), 캔버스 상태를 되돌린 뒤 2초에 한 번 콘솔에 남긴다(`loopErrN`).
- `tests/real-device-flow.cjs`: navigator.webdriver를 끄고 CPU 4배 느리게, 타이틀→새 게임→서막→연대기→천하도→출진 준비→대화→전투를 실제로 눌러 간다. 그림 도착 중 긴 작업(한 번 <700ms·합 <7초), 천하도에서 배경 미룸, 전투 진입 시 배경 갱신, 늦은 그림 12장→배경 1번, 흑화 그림 지연 생성, 그리기 오류 3번 뒤에도 계속 그림, 새로 고침→이어하기. 배포용 `dist/`에도 돌린다. 부하에 민감하니 단독으로 실행한다. **미루거나 조건부로 실행되는 코드를 바꾸면 이 검사를 돌린다.**
- 2026-12-05 후속(사용자 「제1장 화면이 두 번 나오고 거기서 멈춘다」): 같은 원인. 연대기 화면의 장 카드 뒤 장 제목 화면(chapterCard)이 떠 있는 동안 그림 도착 처리가 메인 스레드를 막아 2.7초 타이머가 밀렸다(이전 코드 재현: CPU 4배 느림·로컬에서 제목 화면 17.7초, 전투 도중 저장 「이어하기」는 30초 넘게 누르기 불가 → 고친 뒤 2.6초·4초). `startChapter`는 대화 중이거나 1.5초 안 재호출이면 무시(출진 단추 연타로 제목 화면이 겹치지 않게), chapterCard의 then()은 try로 감싸 오류가 나면 천하도로 돌아간다. real-device-flow가 연타 시 제목 화면 1번·6초 안에 대화로 넘어감을 검사한다. battle-size·sprite-anim·cast-deployment의 `companionArt.size>=30`은 흑화 사본을 미리 만들지 않으므로 20으로.

## 아랫사람의 말: 신하는 군주에게 예를 갖춘다 · 2026-12-05
- 사용자 「「그건 잘해요」 같은 어색한 대화 없애자. 아랫사람이 삼가면서 예의를 지키면서도 위에다 말하는 게 어렵나」. 신하가 자기 군주와 다른 나라 군주에게 하는 대사 258줄을 고쳤다(SAGA_Q/X·DUOS·BONDS·DRAMA·THIRD·GCMD·전투 음성). 군주 평가·놀림·명령·잔소리·탓하기(「~잖아요」)·되받아치기를 건의와 청으로, 반대는 「외람되지만」 같은 예를 갖춘 직언으로. 묵철은 청명에게 반말을 그만두고 짧은 합쇼체(동료·연백·적에게는 반말 그대로), 운학·연백·홍염·도겸·은랑·호연·사율도 군주에게는 합쇼체. 여성 신하는 해요체에 높임. 신하끼리·군주가 하는 말·적 대사는 그대로. 사건·화자·줄 수·조건·보호 문구·반전 규칙 불변. 사신기.md 동기화, CHARACTERS.md 9절에 「아랫사람의 말」·호칭표 갱신, notes 대화·연출원칙 1-3과 체크리스트에 규칙 추가.
- 새 대사를 쓸 때 이 규칙을 지킨다. 검토는 모든 `[화자,대사]` 줄을 뽑아 신하 줄 가운데 앞뒤가 군주인 줄을 보고, 남성 신하의 하오·반말 어미, 「잖아·됐어요·그만하세요·지금 당장·잘해요」를 찾아 문맥으로 판단했다.

## 군주는 손수 챙기지 않는다·대사 스킬 · 2026-12-06
- 사용자 「내가 직접 가서 볼게, 내가 직접 챙길게 이런 거. 군주가 지나치게 다 챙기고 평민 마인드다」. 군주(청명·서진·강현·연화) 대사 628줄을 검토해 47줄을 명령·위임·보고·책임의 말로 고쳤다(신하 줄 2줄은 흐름 맞춤). 출진 선두·선포·군주끼리 회담·책임·연애 장면 사적 대사는 그대로. 사신기.md 동기화, 원칙 문서 1-3·예시집 7번·체크리스트.
- 사용자 「휴머나이저를 받아서 할 수 없나」→ 작품 전용 스킬로 진행. `.claude/skills/spirit-war-dialogue/SKILL.md`: 먼저 읽을 것(원칙·예시집·CHARACTERS 9절), 신분별 말투, blader/humanizer(MIT, `LICENSE-humanizer.txt`) 가운데 한국어 대사에 통하는 8가지(A가 아니라 B 대조·한 줄 맺음·격언·억지 셋 나열·같은 첫머리·줄표·없는 반론·감정 해설), 형식·불변 조건, 고치는 절차. `tools/dialogue-audit.py`(모든 `[화자,대사]` 줄 추출·항목별 후보·`--show`·`--dump`). 원장이 새로 짚으면 예시집 표에 이어 적는다.

## 발각 알림 줄이기 · 2026-12-06
- 사용자 「발각 경고가 너무 많이 뜬다. 덜 뜨게, 아니면 캐릭터 옆에 덜 화려하게」. caughtSquad가 띄우던 화면 가로 붉은 경보(alertBanner)·적 발견 금빛 배너(powerBanner)·클로즈업(cineEvent pri3)·충격 고리(impactBurst)·매번 안내 문구를 뺐다. 대신 부대 장수 머리 위(−120)에 작은 글씨 fx `{kind:'impact',small:1}` 「👁 발각」(아군·붉은 주황)/「👁 적 발견」(적·금색) 1.6초, 15px·고리 없음·서서히 떠올랐다 사라짐. 설명 문구(say)는 판마다 편별로 한 번(`caughtSaid`, visionReset 초기화). 기절·사기·역습 배율·노출 1턴 등 판정은 그대로. stealth-auto는 큰 경보 없음·작은 글씨 하나를 검사.

## 밸런스: 정면 공격 반감·목적지 도달 저지대 · 2026-12-06
- 사용자 「측면·뒷면에서 치지 않으면 이기기 힘들 정도로. 주인공이 특정 지점에 도착하는 미션은 방해를 더 심하게」.
- `frontHard(u,t)`를 일반화: 우리 편(side 0)이 적·제3세력(side≥1)을 정면(attackAspect 'front')에서 치면 ×`FRONT_ALL`.5, 궁병·공병·사거리 360 초과는 ×`FRONT_RANGED`.7. 정면 방패진 판(c.front)의 적장·호위·hold 적은 기존 `FRONT_HARD`.45. 구조물·수레·패주·잠든 적 제외, 적의 공격은 그대로. 옆 ×1.5·뒤 ×2는 기존(정면 대비 옆 3배·뒤 4배). 표식 「정면 ×½」, 공격 대상 고르기 띠·HELP 상성 「정면은 절반(활 ×0.7)」.
- 목적지 도달(goal reach, 지금 c5): `reachHarass(h,s)`를 goalTick reach 분기에서 호출. 군주와 목적지 첫 거리 `s.d0`(최소 900)의 70%·45%·22% 안으로 들어올 때마다(`REACH_WAVES`) 군주~목적지 선 55% 지점 좌우에 저지대(창8·활6 / 방패8·기병6 / 창10·방패8·활6, 적 배율 .8~1.6)를 spawnAt(1,10)로 세우고 군주를 노리게(order attack·focus 군주·`harass`), 군주 1600 안의 가까운 적 부대 둘도 군주에게 돌린다. 첫 번째는 붉은 경보, 그 뒤는 주황 배너, 클로즈업 pri2. `REACH_HARASS=false`면 끔. 전투 임시 상태라 저장 불변.
- 검사 `tests/front-reach.cjs`(정면 = 뒤의 1/4·활 정면 0.7·적 공격 불변·저지대 세 번·다가갈수록 늘어남·군주를 노림). matchups·cohesion-flanks는 옛 상성 수치를 재므로 시작 때 `FRONT_ALL=FRONT_RANGED=1`.

## 본진 정문·건물 전멸 패배 · 2026-12-06
- 사용자 「기지의 문을 뚫어야, 업그레이드 건물이 파괴되면 업그레이드가 사라짐, 모든 건물이 다 파괴되면 게임 오버」. initFort가 앞 성벽 사이 빈틈(본진 기준 x2400·y3900, 280×60)에 `structure:'wall'`+`door:1` 정문(체력 2400)을 둔다. 성벽 수 5→6(fortress-smoke·big-map 기대값 갱신).
- `doorTick`(update의 baseAlarmTick 뒤, .25초): 적·제3세력 병사(구조물·패주·잠듦 제외)가 `DOOR_R`600 안이면 닫고 아니면 연다. 문 사각형+22 안에 아무 유닛이나 있으면 닫지 않고 `u.jam`(이름표 「병사가 있어 못 닫음」). `fortBlocked`가 열린 정문을 막힘으로 보지 않고, 바꿀 때 `doorCells`가 문 둘레 칸의 blockGrid·cellOK만 다시 계산한다(buildBlock 전체 재계산 없음). 길찾기 격자는 양 편 공통이라 닫힌 동안 우리 부대도 못 나간다.
- 그리기: 3D는 queueReliefWall 대신 `drawBaseDoor`→`drawReliefGate(u,open)`(열리면 문짝 없이 기둥·지붕만), 평면은 기둥·문짝 코드 그림. 부서지면 「정문 터」.
- `fortDown`: 정문 붕괴는 alertBanner 「정문이 뚫렸다」, 시설 붕괴는 `branch=null`(강화 사라짐·다시 지을 때 새로 고르고 낸다), 본진 건물 붕괴는 남은 시설·망루 수 경보. 패배 판정 `baseFallen()`: 본진(baseMain)과 살아 있는 시설·망루가 모두 없을 때(성벽·정문 제외), loseReason 'keep'. 본진이 무너지면 기존대로 충원·건설·보수는 막힌다.
- `tests/base-gate.cjs`(처음 열림·병사 있으면 못 닫음·적이 오면 닫힘·길 없음·멀어지면 열림·부수면 길·시설 강화 사라짐·건물 남으면 계속·모두 무너지면 패배). c4·c2·x3 실전 시뮬레이션에서 적이 문을 닫게 한 뒤 3~10턴에 정문을 부수고 본진을 친다.

## 임무 확인 단추 · 2026-12-06
- 사용자 「미션 확인할 수 있는 버튼」. setupBattleHUD가 #phasehud의 본진 단추 앞에 `#missionbtn`(「📜 임무」), #goalchip은 pointer-events auto·onclick으로 같은 창을 연다. `openMission()`은 도움말 창(#hmodal)을 빌려 쓰고 openHelp와 같은 helpPaused로 멈췄다가 closeHelp로 이어 간다. `missionHTML()`: 장 번호·제목, 🏆 goalHeadline, 진행 goalText·dramaText, 패배 조건(군주 전사·본진·시설·망루 전멸·호송 수레·턴 제한, 받침 `jo`로 이/가), 이 판의 특징(FORM_INFO·정면 반감·정면 방패진·매복·쫓기는 몸·항복·thirdText·passText·정문 상태), raidText, 「📍 목표 위치 보기」(`missionLook`, goalMarks 첫 표식으로 focusPoint 미끄럼). 높이 ≤500이면 두 칸(.mis grid). 320·390·844×390·1280 무스크롤. `tests/mission-panel.cjs`.

## 정문은 아군만 통과·두꺼운 성벽·본진 함락·기병 밸런스 · 2026-12-06
- 사용자 「벽을 부술 때까지 적은 못 들어가고 아군은 들어감, 두꺼운 벽 또는 잘 부서지는 문, 가운데 본진 건물을 부수면 함락, 망루·시설은 강화만 취소, 청명 쪽 한 명을 기병으로, 기병은 적으면 유격대·많으면 강함, 직선 돌격 강·옆 취약, 방향 전환 지연」. 위 「본진 정문·건물 전멸 패배」 항목의 닫힘·격자 교체·모두 무너져야 패배 규칙은 이것으로 대체.
- 정문: `fortBlocked`가 정문을 막힘으로 보지 않는다. `doorFill()`(buildBlock 끝)이 살아 있는 정문 둘레를 `doorGrid`(FINE 칸)·`doorCellG`(길찾기 칸)에 표시하고, `walkSide`가 0이 아닐 때만 walkable·findPath가 그 칸을 막는다. update의 유닛 루프가 이동 직전 `walkSide=u.side`, 루프 첫머리·이동 뒤·separateUnits 앞에서 0으로. 아군은 언제나 통과, 적·제3세력은 정문이 부서질 때까지 막힘. doorTick은 그림만(적 600 안이면 닫힌 그림), 정문 체력 1800. `WALL_DMG`.3: 정문이 아닌 아군 성벽은 hit 피해 ×.3(공성 ×3은 그대로).
- 패배 `baseFallen()`=본진 건물(baseMain) hp≤0. 시설·망루 붕괴는 강화만 사라짐(branch=null). 임무 창·패배 문구·HELP 갱신.
- 기병: `HORSE_MASS`·`horseCount(u)`(같은 편 기병 `HORSE_MASS_R`420 안)·`horseMass` = clamp(.55+(n−3)×.115, .55, 1.7)를 matchupInfo `mass`로 total에 곱함(라벨 「적은 기병 · 유격」/「기병 대군」). 기병이 맞을 때 측면 ×`HORSE_SIDE`1.5·후방 ×`HORSE_BACK`1.3 추가(측면 2.25·후방 2.6, 표시 「기병 측면 ×」). 진행 방향이 크게 바뀌면(dot<.65) `u.turnT=HORSE_TURN`.6초 동안 속도 ×`HORSE_TURN_SPD`.35, run 0.
- 단심(o_dan) 창병→기병: HERO_TYPES·SQUAD_NAME 「벽뢰 기병대」·COMPANIONS type/role/bio·연습 편성. 필살기 「벽뢰 창진」은 그대로. 그림(요청 12): `tools/illust-ride.py`가 `art-requests/request-12-dansim-ride/` 4장으로 `characters/illust/dir/dansim/*`(말발굽 중심 정렬·같은 상자)와 대화 전신 `characters/dansim.webp`·`fc/characters/dansim.webp`를 덮어쓰고 ILLUST_META.dansim 값을 출력한다. `ILLUST_CAV`에 dansim(코드 걸음 없이 한 장). `?pixel=1`의 옛 도트 단심은 걷는 그림 그대로. illust-leaders 검사의 보병 예시는 단심→운학.
- 옛 수치 검사는 시작 때 끈다: matchups·cohesion-flanks·movement-cavalry `HORSE_MASS=false;HORSE_SIDE=HORSE_BACK=1;HORSE_TURN=0`, flank-wrap `HERO_TYPES.o_dan='spear'`. `tests/base-gate.cjs`(편별 통과·성벽 ×.3·돌파·시설 강화만·본진 함락) 재작성, `tests/cavalry-balance.cjs` 추가. 실전(c4) 정문 10~14턴에 돌파.

## 절벽 꼭대기 고원 꾸미기 · 2026-12-06
- 사용자 「모래관(c6) 맵 퀄리티가 왜 이렇지, 숲 정도로」. 사용자 화면은 github.io 주소라 바닥 그림이 안 입혀진 옛 화면일 수 있다(공개 주소는 vercel). 그와 별개로 협곡·관문길·골짜기(`CLIFF_FORESTLESS`)의 절벽 꼭대기가 넓은 맨바닥이라 단조로웠다.
- `MESA_DRESS`(false면 이전 그림): battleNature가 절벽 꼭대기(가운데와 상하좌우 80이 모두 cliff·높이 CLIFF_Z) 210×WS^.25 간격에 장식을 더한다(사막 바위·고사목·마른 풀·폐허, 귀왕 고사목·바위, 그 밖 소나무·바위·고사목·들꽃, 절반은 1~2개 곁 바위·소나무). drawBattleNature가 reliefHeight로 꼭대기 높이에 세운다. drawCliffRelief: 꼭대기 클립 안에 `mesaPattern(desert)`(256px 얼룩·금·풀 무늬, 사막 .8·그 밖 .55) 덧칠, `mesaRim`이 꼭대기 가장자리에 밝은 선(북·서)·그늘 선(남·동), 모래관(battleSetting desert)은 절벽 면 사암색 #a8784a·층리 갈색, 층리는 배율 .2 이상에서, 칸 테두리 선은 없앰. `CLIFF_SMOOTH`: cliffGrid 높이를 3×3 평균과 원래 값 중 작은 쪽으로(안쪽으로만 깎여 걷는 땅 높이는 그대로) 계단 모서리를 누그러뜨림. 판정·통행·저장 불변. `tests/mesa-dress.cjs`.

## 신병 즉시 행군·절벽 면 세부 · 2026-12-06
- 사용자 「신병은 소집 즉시 본대를 향해 출발, 중간에 적이 있으면 자동전투」. `JOIN_MARCH`(false면 옛 규칙)·`JOIN_AGGRO`260·`joinFoe(u,live)`(사거리+260 안·보이는·사격 선이 트인 가장 가까운 적, 구조물 제외). joining 아군은 합류 턴 정지(joinedRound)를 받지 않고 걷고, apCanStrike는 언제나 참·apStrike는 AP를 쓰지 않음(첫 타격에 「신병 · 길을 막은 적과 교전」 cue). update가 joinFoe를 목표로 삼아 대상에게 다가가 싸우고(regroup 끔), 적이 없으면 기존 joining 행군(본대 반경 .85 안이면 joining 해제). royal-guards의 신병 기대값 `!u.can`→`u.can`. `tests/recruit-march.cjs`(합류 턴 이동·막힌 길 자동 교전·뒤에 합류).
- 사용자 「3D 절벽을 좀 더 디테일하게」. `CLIFF_DETAIL`(false면 이전 그림): drawCliffRelief가 모든 비탈 칸을 Path2D 하나로 바탕색+`cliffRockPattern(desert)`(128px 얼룩·짧은 금 무늬, 면을 따라 늘어나 결이 됨) 한 번 칠한 뒤 칸 묶음별 명암만 칠하고(묶음마다 7번 칠하던 것을 줄여 그리기 시간 유지), 층리 구간에 어두운 띠 둘·밝은 띠 하나(`bandD`·`bandL`)와 세로 균열(`crack`), `cliffFoot(c,B)`가 높이 0 모서리(절벽 발치)에 40px 그늘. 판정·충돌 불변. mesa-dress가 질감·발치 그늘 호출을 확인.


## 시가전·스승의 칙서·공방의 맹세 · 2026-12-06
- 사용자 「관계성이 밋밋하다. 청명은 아버지와의 사상 차이, 배신한 옛 친구의 정체, 서진과 백호 군주는 동문수학. 시가전도」. 시가전은 c10·현무 x7 두 판(장 데이터 `street:1`).
- 시가전: `fieldLayout`(launchRealmBattle이 setWorldScale 뒤 장의 street로 정함, 그 밖 null)이 `battleLayout()`을 'street'로 덮는다. `streetWallAt`(논리 2400 좌표, y680~1800 띠): `STREET_AVE` 남북 대로 x1200·430·1960, `STREET_ROW` 동서 거리 y800·1720, 광장 (1200,1250)=3(plain), `STREET_ALLEY` 골목=2(bamboo: 엄폐·화살 −45%), 나머지=1(cliff=집). layoutWall·terrainAt·attackSight·`CLIFF_FORESTLESS`(3D 높이)에 street 추가, `battleRoads` 거리 길, `battleSetting()`은 'city'(돌 포장), `LAYOUT_TACTICS.street`(광장 종루 고지), battlefieldTactic·prepareBattlefield·flowEnsure 키에 레이아웃 포함. 그림: pixelRegionBackground가 집 칸을 기와 지붕(용마루·처마 그늘, 현무는 검은 기와)·골목은 그늘로, drawCliffRelief는 street면 회벽 바탕·바위 무늬·균열·고원 꾸미기 없음, battleNature는 등롱·수레만, genProps는 띠 안 무작위 나무 없음. coverAt은 street면 칸 네 모서리 중 골목이 있으면 엄폐(좁은 골목이 칸 가운데를 비켜 가도). `tests/street-battle.cjs`.
- 드라마(정본 STORY.md 「스승의 칙서 · 아버지의 꿈 · 공방의 맹세」): 백륜 = 선왕의 참모이자 청명의 스승(살아 있는 사람, 망자 아님). DUOS 추가 6장면: c4 pre 북문 앞 군막(청명·묵철, 반전 전이라 「선왕」), c10 pre 휴전 깃발 아래(청명·백륜), c14 pre 출진 전날 군막(청명·묵철, 아버지의 꿈·「그날 제가 곁에 없으면」), c16 post 부서진 제단 아래(청명·백륜, 추방), x7 post 불 꺼진 연구실(서진·설화, 물레방아 설계도·공방 맹세·편지), x10 post 그날 밤 군막(서진·설화, 강현의 마지막 편지). SAGA는 c9 백륜·청명 세 줄(「……스승님?」)과 c10 청명 한 줄만 바꿨다. c16 sceneCast에 o_baek. 백륜 bio 갱신(index·ASSET_MANIFEST·CHARACTERS).
- 강현 말투(원장 지정 2026-12-06): 서진에게만 부드러운 해체, 그 밖의 모두에게는 차갑고 표독스러운 해라체 명령조. ruler:bai 대사 51줄 개정(사건·화자·줄 수 불변), 사신기.md·CHARACTERS 9절·대사 스킬에 반영.

## 둑 방향 · 2026-12-07
- 사용자 「둑을 터뜨리면 방향성이 있어야지, 지금은 그냥 자폭기」. 이전에는 저수지 한가운데서 물이 사방으로 흘러(뒤쪽으로 35~65%) 터뜨린 우리 부대가 휩쓸렸다.
- 8방향 `q`(각 q·45°, `damVec`). 터질 때 물이 나오는 자리를 그쪽 둑 밖 `DAM_OFF`140으로 옮기고, 흐르는 동안 `FLOW.Ht`=`damTilted(FLOW.tilts)`(그 방향으로 `DAM_TILT`.05×clamp(거리,−400,1400)만큼 땅을 낮춘 높이)를 flowStep이 쓴다(`H=FLOW.Ht||FLOW.H`, 그림은 원래 높이). 물이 다 빠지면(FLOW.live 거짓) tilts·Ht를 비운다. 결과: 고른 반대쪽으로 새는 물 0~4%(이전 35~65%), 물줄기 길이 약 1300.
- 물길 미리 계산 `damZone(d,q)`는 방향마다 필요할 때 한 번(d.zd 캐시). flowEnsure가 시작 때 하던 방사형 d.zone 계산은 없앴다(장 시작이 그만큼 가벼워짐). `damCount(d,q,side)`=[자기 편, 상대 편] 물길 안 병사, `damBest(d,side)`=상대×2−자기×3 최대.
- 우리: 원형 메뉴 「💧 둑 터뜨리기」→ `damStart(g)`(mode 'dam', PICK_MODES에 추가라 「✕ 취소」 단추)→ `damPick`(commandAt): 누른 방향을 8방향으로 맞춰 `damAim.q`, 같은 쪽을 한 번 더 누르면 apAdd('dam',{q}). drawFlowPreview가 여덟 화살표(고른 쪽 굵게)·그 방향 물줄기(진한 파랑)·「⚠ 우리 병사 n명 휩쓸림」/「한 번 더 누르면 터뜨림」, 계획된 dam은 연하게. modeBanner 안내. apStart가 damBreak(d,0,a.q). q 없이 부르면 damBest.
- 적 AI: 둑 380 안에 적이 있으면 1초마다 방향 하나씩 물길을 계산해(8초에 다 채움) damBest 방향의 우리 병사 ≥5·자기 병사 ≤ 그 1/3이면 터뜨린다.
- 무너진 둑 그림: 고른 쪽 테두리 4칸만 열리고 터진 물길 자국도 그 방향. 판정·저장 불변. water-flow(방향별 역류 ≤12%·반대쪽 비탈 무피해·두 번 누르기·적 방향)·dam-simple 갱신.

## 공병 대포는 「대기」로 · 2026-12-07
- 사용자 「공병의 대포 설치가 대기를 누르면 된다는 걸 직관적으로」. 규칙(멈춰 9초면 설치·움직이면 해체)은 그대로, 알려 주는 것만 바꿨다.
- 원형 메뉴: 공병 부대(`engGroupState(g)`)의 대기 항목은 「💣 대기 · 대포」, 힌트 「멈춰서 n초 뒤 대포 설치」/「대포 유지 · 계속 포격」. holdKind는 공병이면 숲에서도 매복 대신 hold.
- 계획 중 공병 부대를 고르면 `engPlanHint`(engObjs 첫머리): 부대(이동을 지정했으면 도착 지점)에서 오른쪽 위(+190,−190)에 깜박이는 반투명 대포(`drawCannon`, 설치된 대포와 같은 그림 함수·배율 1.6)와 점선 고리, 그 위 금색 띠 「💣 대기하면 대포 설치 · n초」/「도착해서 대기하면…」/「대포 설치됨 · 이동하면 해체」. `engRangeHint`(drawFlow 뒤 지면층)가 포 사거리(ENG_RANGE×rng) 점선 원. `ENG_HINT=false`면 끔. 공병 UNIT_ROLE tip 「「대기」하면 그 자리에 대포 설치(9초)…」(옛 「투석기 18초」 문구 정정). 판정·저장 불변.

## 보스 체력 낮춤 · 2026-12-07
- 사용자 「몰래 내민 손 등에서 보스 체력이 너무 크다」. 측정(c7, 아군 전 병력이 호위·다른 적 없이 적장만 침): 2400이면 5~6턴, 실제 호위·적군이 있으면 8턴 동안 600만 깎였다. `stats.boss` 체력 2400→1100(공격·속도·사거리·간격 그대로)으로 적장만 치면 3~4턴. 정면 방패진 판(c.front)의 정면 ×.45(FRONT_HARD)는 이제 호위·hold 적에만, 적장 본인은 일반 정면 ×.5(FRONT_ALL). 버티기 판 25% 하한·면갑·적장 피해 배율·저장 불변.

## 기습·매복 경고 줄이기 · 2026-12-07
- 사용자 「기습이 너무 남발된다, 화면 위에 갑자기 뜨는 심한 경고가 매번 뜬다」. 원인: 숲 칸에 서 있기만 해도(FOG_ON 은폐) `hidT`가 기록되어 숲에서 나오는 적의 첫 타격이 거의 다 「기습」이 됐고, 그때마다 화면 가로 붉은 경보(alertBanner)·가장자리 번쩍임·클로즈업 pri3가 떴다.
- computeVision: `hidT`는 잠행(stealth)·매복(ambush) 중 숨어 있을 때만 기록. 숲 은폐만으로는 기습(×배율·기절·진형 붕괴·사기 −30)이 되지 않는다(시야에 안 보이는 효과는 그대로). 양 진영 공통.
- surpriseMul 알림: 큰 경보 없음. 맞은 부대 머리 위 작은 글씨 fx(small) 「⚠ 기습/후방 기습」(우리가 치면 「⚡」 금색). 편마다 판에서 첫 기습만 클로즈업 pri2·안내(우리 쪽 금빛 배너 한 번, 적 쪽은 안내 문구 한 줄). `surpSaid`·`ambSaid`는 visionReset에서 초기화.
- 적 매복(ambushTick): 큰 붉은 경보는 판에서 첫 번째만, 그 뒤는 머리 위 작은 「⚠ 매복」+클로즈업 pri2. danger-alert 검사 갱신.

## 지엽적 전술 대사 정리 · 2026-12-08
- 사용자 「게임 진행에 도움이 안 되면서 쓸데없이 지엽적으로 자세한 대사」(7장 운학 「지휘관은 둘째 줄입니다. 앞줄만 헤치면 깃발까지 닿습니다.」). 게임에 없는 위치·대열을 그럴듯하게 늘어놓는 출진 전 작전 대사 11줄을 그 판의 실제 승리 조건·규칙에 맞게 고쳤다: c7 운학·묵철(정면 방패진→숲길로 돌아 옆, 지휘관을 빨리), c8 비연(정면 방패진→옆길로 수레), c11 설화(출입구만 지키기), c13 홍염(보급소 셋), c16 비연·홍염, x3 묵철·연백, c4 묵철, c6 사율(샛길 매복). 화자·줄 수·순서 불변, 사신기.md 동기화.
- 원칙 문서 1-4·예시집 8번·체크리스트, 대사 스킬 1절에 「작전 대사는 장 데이터 goal·front·amb·form과 맞춘다」 규칙 추가.

## 시점 높이(기울기)·정면 접근·원경 빠지기 · 2026-12-08
- 사용자 「시점을 위아래로 조절, 연출로 정면에서 원경으로 멀어지거나 가까워지게」. 투영의 세로 눌림 .5를 `battlePitch`(=sin 각, 기본 `PITCH_DEF` 30°→.5), 높이 배율을 `pitchZ`(=cos 각/cos30°, 기본 1)로. `setBattlePitch(a)`(`PITCH_MIN`14°~`PITCH_MAX`62°)가 둘과 ISO_H를 바꾼다. project·groundTransform·uprightAnchor(서 있는 그림은 크기 그대로, 들어 올림만 pitchZ)·wallPoint·flowLift가 이 값을 쓴다. 판정·사거리·저장 불변. reset·showRealm이 기본값으로.
- unproject(입체): 시선을 따라 가장 높은 땅부터 내려오며 처음 지면과 만나는 점을 찾고 이분법으로 다듬는다(옛 12회 고정점 반복은 낮은 각·절벽에서 엉뚱한 점을 골랐다). 절벽 뒤에 가린 땅을 누르면 앞 절벽 점을 고른다.
- 조작: #battle-orbit ▲(up)·▼(down) `tiltStep`(8°씩)·`tiltTo`(.3초, `tiltAnim`/`tiltTick`, 화면 가운데 지점 고정), 키 `]` `[`, 회전 드래그의 위아래(`pointer.orbit.pitch`), 두 손가락을 함께 위아래로 36px 넘게 끌면(`pinch.tilt`) 기울이기. 「기본」은 각도·높이 모두.
- 연출: dramaShot이 `p0`(원래 높이)·`sp`·`p1`을 갖고 IN 동안 p1로, OUT 동안 p0로. `face`·`pull`은 `SHOT_LOW`15°(정면 접근), 그 밖은 원래보다 6° 낮게(`o.tilt`로 지정 가능). `pull:1`이면 HOLD 동안 `SHOT_HIGH`56°로 올라가며 배율 ×(1−`SHOT_PULL`.55)로 빠진다(적장 쓰러짐·군주 전사). shotEnd는 끊겨도 p0로. 첫 장면(openSweep)은 SHOT_LOW·배율 ×1.6(최대 1.6)에서 시작해 원래 높이·배율로 올라가며 물러난다. 동작 줄이기·평면 전장은 높이 변화 없음. `tests/camera-pitch.cjs`(4화면: 투영 일관성·눌림/높이·단추·키·가운데 고정·최솟값·기본·서 있는 그림 크기·정면 접근·pull·끊김 복귀·첫 장면·새 판 기본·평면 무시·헤더 넘침 없음).

## 호송 수레 함께 출발·중간 사고 · 2026-12-08
- 사용자 「피난 수레는 아군과 같이 시작해야, 중간에 사고로 멈추는 부분도」. c8 goal `from:["home","home","home"]`·`to:"center"`·`toName:"주작성 남문"`(브리핑 「주작성 남문까지」, 사신기 동기화). spawnCart(at,g,ox,ci): 같은 지점에서 나는 수레는 x로 240씩 벌려 놓고 `u.d0`(처음 거리)·`u.ci` 기록. 도착 표식 글씨는 `g.toName`.
- `cartMishap(u,dt,near,threat)`(cartStep의 대기 판정 뒤): 남은 거리가 d0×`CART_MIS_AT`.55 아래가 되면 한 번 `u.mis`(`MISHAPS` 바퀴 빠짐·짐 쏟아짐·말 놀람, ci 순서)·`u.fixT`=`CART_FIX`8초. 곁 320에 아군이 있고 130 안에 적이 없을 때만 줄어들고, 그동안 수레는 서 있으며 글씨 「사고 · 고치는 중 n초 / 호위 필요 / 공격받는 중」. 판의 첫 사고는 주황 배너·안내, 매번 머리 위 작은 글씨와 클로즈업 pri3, 다 고치면 「✔ 다시 출발」. `cartMisSaid`는 reset에서. `CART_MISHAP=false`면 끔. `tests/cart-mishap.cjs`(c6·c8·x9: 아군 700 안 출발·중간 멈춤·혼자서는 안 고쳐짐·고친 뒤 도착).
- 휴대폰 세로(≤520px)는 상단 막대가 두 줄로 넘쳐 임무 단추가 가려져 ▲▼ 단추를 숨긴다(두 손가락 위아래 끌기로 기울임). 넓은 화면은 그대로.

## 둑은 한 판에 하나 이하 · 2026-12-08
- 사용자 「둑이 너무 많이 나온다, 한 스테이지에 하나 혹은 미만으로」. 이전에는 모든 판의 앞 두 언덕에 둑이 있었다. `DAM_STAGES`(장 id → 쓸 언덕 순번, 지금 c2·c5·c8·c11·c14·x2·x5·x9 모두 0)에 있는 판에만 걸을 수 있는 언덕 하나에 둑을 둔다. 나머지 18판과 연습전·튜토리얼은 둑 없음. 둑 판정·방향·적 AI는 그대로.
- `DAM_EVERY=true`면 모든 판에 둑 하나(검사 전용). water-flow는 이것으로 기존 물길 검사를 돌리고, 끈 상태에서 실제 배치(한 판 ≤1, 8판)를 확인한다. dam-simple은 c2 둑 하나.

## 무너지는 길·짙은 안개 · 2026-12-08
- 사용자가 둑 말고 다른 판 기믹 중 「무너지는 길」과 「안개 낀 판」을 골랐다. 둑(DAM_STAGES 8판)·붕괴·안개는 서로 겹치지 않는다. 블록은 `formInit` 바로 앞.
- 붕괴: `FALLS`(장 id → {t 턴, at:[논리 x,y,반지름], name, k 'tree'|'rock'}), 지금 c7 서쪽 숲길·c15 서쪽 협곡길·x4 가운데 협곡길·x10 가운데 숲길. 지점은 실제 terrainAt로 길의 가장 좁은 곳을 찾아 고르고, 관문선(논리 y1350)·구조물·보급소·봉화·영맥·아군 출발 위치와 겹치지 않으며, 막힌 뒤에도 다른 길로 본진까지 갈 수 있게 했다(c7은 야전이라 아군이 가운데에서 시작해 서쪽 길). `fallInit`(formInit)이 `fallPlan{when=(t−1)×AP_TURN+3}`. `fallTick`(update의 formTick 뒤): 한 턴 전 경고 배너·클로즈업, when에 `fallDo`: `fallZ=[lx,ly,r]`이면 terrainAt 첫머리가 그 원 안을 'cliff'로 돌려 통행·사격·길찾기·3D 높이·배경이 함께 바뀐다. buildBlock·경로 초기화·cliffRel·cliffEdgeCache·coverCache·FLOW(물이 없을 때) 무효화 뒤 background(). 안의 유닛은 hit(최대 체력 45%, 장수·적장 15%)·기절 1.2·nearestCell로 밀어냄. 흙덩이·충격파·흔들림, dramaShot pri3(실패하면 alertBanner). 그리기 `drawFall`(지면층, drawFlow 앞: 붕괴 전 주황 점선·금, 붕괴 후 쓰러진 나무 또는 바위 더미와 갈색 점선)·`fallObjs`(goalObjs에서, 「⚠ n턴 뒤 붕괴」/「✖ 막힘」). launchRealmBattle이 `fallClear`(preparedRegion 비워 지형·소품·배경을 다시 만듦)로 재시작 때 원래 길. `FALL_ON=false`면 끔.
- 안개: `MISTS`(c4·c12·x1·x3·x8), launchRealmBattle이 날씨를 fog로(궁병 −20%·화면 안개 효과), `fallInit`이 `mistOn`. concealR은 안개 판에서 잠행·매복이 아닌 유닛도 `MIST_R`520(숲·덤불 HIDE_COVER 220)을 돌려 양 편 모두 가까이 가야 보인다(등 뒤 ×SIGHT_REAR, 공격·피격 revT 2초는 드러남, 적장·구조물은 늘 보임). 우리 관측자는 봉화대 확보 시 ×`MIST_BEACON`1.35. 안개 판에서는 처음 본 적 없는 부대에 흔적(ghost)을 만들지 않는다(ghostVis===true일 때만). `drawMist`(drawHD 뒤): 1/4 크기 캔버스를 안개색으로 채우고 땅 변환(`mistT`, drawFlow 직전 ctx.getTransform)으로 우리 유닛(170 격자로 묶음)·본진 둘레를 방사형으로 지우고, 보이는 적 둘레도 조금 지운다. 브리핑·시작 배너·임무 창 문구.
- `tests/fall-mist.cjs`(겹침 없음, 네 판의 위치·경고·붕괴·피해·다른 길·다시 하면 원래 길, 다섯 판 안개 시야·봉화·드러남·그리기, 평소 판 영향 없음).

## 고지 투석대 · 2026-12-08
- 사용자가 판 기믹 5번(점령하면 쓰는 고정 투석대)을 골랐다. `HILLFORTS`(c3·c9·c13·x6, 둑·붕괴·안개 판과 겹치지 않음). 유닛이 아닌 별도 객체 `hillFort`(여러 유닛 목록에 섞이지 않게). 블록은 formInit 앞, `fortInit`은 formInit의 fallInit 뒤.
- 자리: HILLS 중 걸을 수 있고 관문·본진 300 밖, 지도 가운데에 가까운 언덕. 관문선이 있으면 PASS_Y−200보다 위(적 쪽)만(c3은 서쪽 샛문 너머, 우리 쪽에 두면 적이 관문 때문에 못 와서 공짜가 된다).
- `fortTick`(update의 fallTick 뒤): FORT_CAP 260 안 병사 수로 한 편만 있으면 cap이 ±1/FORT_T(8초)씩, ±1이면 그 편 소유(dramaShot pri2 또는 배너). 곁에 소유 편 병사가 있어야(crew) FORT_CD 6초마다 FORT_RANGE 1350 안(CAT_MIN 이상)에서 CAT_R 안 같은 편 수가 가장 많은 적에게 catShots(피해 stats.cat[1]×FORT_DMG 1.5, side=소유 편, catTick이 처리). 아군 쪽은 보이는(seen) 적만, 적 쪽은 숨지 않은 아군만. 적 AI(2초): 소유가 적이 아니고 아군이 점령 중이거나 곁에 있으면 2400 안 hold 수비 부대 하나(적장·호위·잠듦·매복 제외)를 order wave·route [투석대 곁]으로 보내고, 220 안에 오면 hold·post로 바꾼다.
- 그리기: `drawFortRing`(지면층, drawFall 뒤: 점선 고리·점령 호·계획 중 아군 소유면 사거리), `fortObjs`(goalObjs에서: catapult-ready/fire 그림 폭 300, 표적 쪽으로 좌우, 위에 「고지 투석대 · 중립/아군/적 · 점령 n% · 쉼」). 브리핑·시작 배너·임무 창 문구. 저장 불변.
- `tests/hill-fort.cjs`(겹침 없음, 네 판: 자리·관문 너머·임무 창·점령 진행·적 수비 부대 출동·아군 점령·포격 명중·곁을 비우면 쉼·적이 빼앗음·다시 하면 중립, 다른 판엔 없음).

## 공격 확인 창·발밑 원 단순화 · 2026-12-08
- 사용자 「적을 공격할 때 밑의 원에 나타나는 정보가 너무 많다, 단순화」. 적 발밑 `facingArc`는 정면(옅은 빨강)·뒤(초록) 부채꼴만, 글자 넷(정면·측면 ×1.5 둘·후방 ×2) 삭제. 지금 위치의 배율은 기존 drawAspectHints 배지 하나로만. `drawSightCones`는 apTarget이 있거나 mode apengage/apcharge이면 그리지 않는다.
- `apTargetUI` 확인 창: 「⚔ 적 ○○ 공격」 + 판정 한 줄(matchupPreview의 `word` 유리/보통/주의 · 지금 각도 정면 ×½/측면 ×1.5/뒤 ×2 · `why`(상성 이유) 중 방향·혼성 아닌 것 하나) + 단추 셋(제자리 공격 · 다가가 공격 · 이동만). 거리·범위·AP 줄, 단추 아래 설명, 각도·지형·「확정 전 AP 소모 없음」 줄 삭제. 제자리 공격이 안 되면 그 단추 아래에만 이유. 「접근 후 공격」을 「다가가 공격」으로. 동작(apTargetCommit)·판정 불변. cohesion-flanks 기대 문구 「뒤 ×2」.

## 청명 대화 그림 교체(SD v10) · 2026-12-08
- 사용자 「그동안 그린 청명 대화모드 그림 중 다른 캐릭터와 가장 위화감 없는 것으로」. git 이력의 후보 16장(7dc551b 전용 전신, hero.webp 원본·남색, cheongmyeong-sd~sd-v10, blue-saber·v2)을 운학·묵철·비연·단심·서진·강현과 나란히 비교. 칼을 옆으로 크게 뻗은 그림(hero·blue-saber)은 다른 인물이 모두 선 자세라 폭·동작이 튀었고, 7dc551b·5fafc0f는 화풍이 달랐다. `characters/dialogue/cheongmyeong-sd-v10.webp`(9f60f93, 왕관·턱선을 동료에 맞춘 SD판)를 git에서 되살려 vnActor 대화 전신 경로로 쓴다. blue-saber-v2 파일은 되돌리기용으로 남김. faction-outfit 검사 경로 갱신.
- 2026-12-08 후속(사용자가 고른 그림 「이걸로, 비율 맞춰서」): 칼을 옆으로 뻗은 남색 hero.webp(a9e0f98)로 되돌림. 웅크린 자세라 같은 높이면 얼굴이 운학보다 약 1.25배 커서, 위쪽에 투명 여백을 더해 몸을 0.92배로 줄인 대화 전용 `characters/dialogue/cheongmyeong-saber.webp`(555×417, 처음 0.8 → 「아주 조금만 키우자」 0.86 → 「주인공인데 조금만 더」 0.92)를 vnDialogueImage가 쓴다. 전장·초상·천하도의 hero.webp는 그대로. 바꾸려면 hero.webp에서 같은 방식(높이 384/0.92, 아래 맞춤)으로 다시 만든다.

## 현대 대화체·지나친 생략 받아치기 정리 · 2026-12-09
- 원장이 직접 고친 대사 약 150줄(f9f17f3·e52086a)의 기준을 나머지 2100줄 전체에 적용해 367줄을 고쳤다. 기준: ① 앞말에 기대 무엇을·누가·누구에게를 빼먹은 받아치기는 그 줄만 읽어도 뜻이 서게 주어·대상·행동을 밝힌다. ② 「~하오·~겠소·~구려·~시오」 옛말투 대신 관계에 맞는 반말·해요체·합쇼체(남성 해요체 금지 규칙 폐기). 청명은 묵철·다른 나라 장수에게 해요체, 다른 나라 군주에게 합쇼체, 비연·운학에게 반말. 서진은 반말 중심, 하게체는 연장자·격식 자리에서 조금. 동료끼리 반말. 강현 해라체·귀왕/망자 대사·보호 문구·반전 규칙 불변. 사신기.md 동기화.
- 원장 수정 중 한 줄씩 밀려 들어간 곳 두 군데를 바로잡았다: c2 밤배(묵철·비연·운학 줄), 그날 밤 묵철과 방패 끈 장면(청명·묵철 줄). c10 노헌 자백 뒤 청명 줄은 바뀐 운학 줄에 맞췄다.
- 스킬·원칙 문서·CHARACTERS 9절에 기준 반영, `tools/dialogue-audit.py`의 남성해요체 항목을 옛말투 항목으로 바꿨다.

## 거점 소유 표시·건물 붕괴 연출 · 2026-12-09
- 사용자 「건물이 부서지면 부서지는 연출, 우리 편 건물인지 중립인지 확실히」. `OWN_COL`·`ownState(p,r,v)`(200ms 캐시, r 안의 아군·적(제3세력 포함) 수와 확보 값 v로 ally/contest/enemy/taking/neutral)·`ownText`·`ownPill`(고리 아래 둥근 이름표, 축소할수록 커짐 최대 2.4배)·`ownFlag`(건물 옆 깃발, 아·적·중·!). `captureRing`은 소유 색(아군 청록 실선·중립 회색 점선·적 빨강·교전 노랑)과 이름표. 깃발: drawDepotSite·평면 보급소·영맥(HD·평면)·봉화대·군량소. 효과 규칙은 그대로(updatePoint: 한 번 확보하면 떠나도 유지, 적만 있을 때 5초에 걸쳐 0으로 빼앗김, 주둔 회복만 주둔 부대 필요).
- `collapseFx(u)`(hit 사망 분기, keep·gate만, fortDown 앞): `ruins`에 잔해 기록(reset이 비움), 충격파·흙덩이 16×크기·「💥 ○○ 붕괴」·흔들림 14(본진 1.6배)·실행 중 화면 안이면 slowmo .4. `drawRuins`(drawStructures 첫머리): 그을린 바닥·돌 18개·대들보, upright 돌무더기 14개·부러진 기둥 2개, 3.2초 흙먼지·12초 연기. 동작 줄이기면 잔해만. 판정·저장 불변. `tests/structure-ownership.cjs`.
- 원장 결정(2026-12-09): 거점 효과는 병사가 서 있지 않아도 유지한다(지금 규칙 그대로).
- 오래 실패하던 검사 정리(게임 코드 변경 없음): waves-defense(본진 곁 남은 적이 보수를 막음·보수 비추기가 클로즈업 간격에 걸림), hd-cliff(모래관은 사막 바닥), tap-feel(적을 옮긴 자리에 우리 병사가 겹침), asset-library(주소 `/asset-library/`로 실행), zoc-pathing(통과). 자세한 내용은 notes/2026-12-09_인계.md.

## 병사 챙기기·행정 대화 줄이기 · 2026-12-09
- 원장 「병사 챙기는 대화와 행정 대화가 대부분이다, 1/10만. 왕인에 대한 생각·세계관·각자의 생각·극적 분위기를」. 예시집 10번·원칙 1-4·대사 스킬에 규칙 추가.
- 2100줄 중 233줄 개정(SAGA·DUOS·BONDS·전투 대화). 손실·명단·교대·부상자·보급·조건 줄을 왕인을 두고 갈리는 입장(청명 파괴, 서진 연구, 강현 통제, 백륜·도겸 통일, 설화 반대, 주작 방어)과 「같은 망자가 십 년째 다시 일어난다」는 세계의 무게로 바꿨다. 화자·줄 수·순서·사건·목표·숫자·보호 문구·반전 규칙(c9/x6 전 「아버지」 금지)·망자 장수·귀왕·흑철 줄 불변. 옛말투 몇 줄 정리. 사신기.md 동기화. dialogue-stage·story-death·duo-scenes·battle-drama·gui-commanders·third-drama 통과.

## 1대1 토막 무대·2장 부두 6턴·총공세 · 2026-12-09
- 사용자 「둘이 하는 인연 대화엔 둘만, 항구 지키기는 6턴, 적 공세를 처음부터 거세게」. `vnStageCast`: 현재 줄이 든 토막(서술 줄 사이)의 화자가 둘이면(한 명이면 바로 앞 토막과 합쳐 둘인 경우) 무대에 그 둘만, leftActor 우선. 셋 이상 토막은 기존 최대 3명.
- c2: goal turns 4→6, foe .95, `rush:1`, ev 1턴 elite n·2 flank w·3 flank e·4 rear s·5 elite n. formInit: `c.rush&&RUSH_ON`이면 script 증원의 마지막 경로점을 부두 지점으로, center/west/east 태그 적(적장·호위·잠듦 제외)을 tag 'rush'로 묶어 1초에 부두로 진격(그 태그 행진 event 삭제). `RUSH_ON=false`면 옛 증원 `ev0`([[3,'flank','e']])만, 총공세 없음(c2를 일반 전장으로 쓰는 cine-alarm·recruit-join·walk-facing 검사용). 사신기·README 6턴. `tests/duo-cast-dock.cjs`.
- 이 작업 전부터 실패: game-speed·strats-ring(따로 확인 필요).

## 3D 모델 건물·풍경(M3D) · 2026-12-12
- 사용자 「2d 그리기 층. 바닥은 놔두고 현재 어설픈 3d 에셋을 전부 3d로 다시 그린다」. Tripo(text_to_model)로 33종 생성(`M3D_KEYS`: 성벽·모서리탑·정문·관문·목책·망루·본진·시설4·보급소·마을집·궁 기둥·사막 폐허·자연물 20종), `@gltf-transform/cli optimize --compress quantize --texture-compress webp`(건물 512·자연물 256)로 `models/3d/<key>.glb`(합 4.6MB). three.js r160 WebGLRenderer+GLTFLoader 묶음 `vendor/three-gltf.js`(esbuild, MIT `vendor/LICENSE-three.txt`)를 battleAssets→`m3dInit`이 동적 import. 런타임 npm 의존성 없음(빌드 없이 파일 그대로).
- 임포스터: `m3dDraw(key,x,y,o)`가 화면 밖 WebGL 캔버스(1024)에서 게임 project()와 같은 아핀 투영(각도 128단계·battlePitch·pitchZ·배율 2^(1/4) 단계, 깊이는 시선 방향 내적)으로 모델을 굽고 `M3D.cache`(LRU, 1400만 픽셀)에 둔 뒤 2D 캔버스에 화면 좌표로 drawImage. 2D 층·바닥·objs 깊이 정렬 그대로. 한 프레임 굽기 최대 6개·12ms(`M3D.bt`), 새 그림이 없으면 같은 자리 직전 그림(`M3D.last`, inst 객체 기준), 그것도 없으면 false→옛 그림. o: {w,d,h}(비균일)·{fit:[가로,높이]}(작은 쪽에 맞춤)·{h}·yaw·z·alpha·inst. `M3D_LONG` 모델은 긴 축을 X로, `M3D_TINT` 색 배율(성벽 2.5). 조명은 월드 고정(해 .15,1.2,.85 three 좌표=gx,gz,gy).
- 연결: drawBattleNature(natureMesh 크기 `natureBox`에 fit, yaw는 좌표 해시 8방향), queueReliefWall→`m3dWall`(약 180 길이 조각·모서리탑), drawReliefGate(정문·관문, 열림 상태도 같은 모델), drawFence 목책(130 조각), drawFortPart 망루, pixelHouse(3D면 HD_HOUSE 종류는 그 모델, 그 밖은 townhouse; 본진·시설·보급소). 평면(?relief=0)·`M3D_ON=false`(주소 ?m3d=0)면 옛 그림. 자동 검사 브라우저(navigator.webdriver)에서는 꺼지고 `?m3d=1`이면 켜진다(기존 검사의 그림 호출 수 유지). 그림 판정·저장 불변. 2D 그림 소품(나무 그림 forestProps·인물)은 그대로.
- 2026-12-12 후속(「시점을 돌릴 때 3D가 살짝 늦게 돈다」): 새 각도는 한 프레임 6개까지만 구워 나머지가 옛 각도 그림으로 남았다. `m3dPre`(m3dFrame에서 매 프레임 6ms까지): 지난 프레임에 그린 모델(`M3D.want`, 각도 뺀 기준 키 base)마다 지금 각도 ±1~4·6·8단계와 45° 눈금 8각도를 미리 굽는다(캐시가 70% 넘으면 ±2 밖·눈금은 건너뜀). 아직 없는 각도는 같은 모델의 가장 가까운 구운 각도(`M3D.idx`)로 그린다. 한 프레임 즉석 굽기 16개·10ms, 캐시 2000만 픽셀. m3d-models가 한 단계·45° 돌린 프레임에 새로 굽는 것이 0인지 검사.
- 검사 `tests/m3d-models.cjs`(swiftshader: 33개 로드·구운 그림 채움·회전/기울기 재굽기·전장 구조물/자연물 모델 사용·?m3d=0 옛 그림). 이 작업 전부터 실패: hd-common·fortress-smoke. 모델 다시 만들기는 notes/2026-12-12_3D모델생성.md.

## 리듬·기세: 북 박자·총공격·호령·도미노·반복 · 2026-12-12
- 사용자 「플레이가 리드믹하고 순간 쾌감이 있었으면」→ 제안 1~5 전부. 블록은 squadBreakFx 앞 「리듬·기세」. `RHY_ON`(자동 검사 브라우저에서는 꺼짐, 주소 `?rhythm=1`이면 켬; 기존 수치 검사 유지), 상태 `rhy`(dropReset→`rhyReset`). 저장 불변.
- ① 박자: `rhyTick`(update의 barkTick 뒤)이 ap.elapsed/`BEAT_LEN`4로 박(0~2)을 세고 `rhyBeat`가 북소리(gate-thud)와 함께 남은 공격 대기 u.cd가 `BEAT_SYNC`.9 이하인 양군 유닛의 cd를 0~.1로 맞춘다(일제 공격).
- ② 기세: `rhyGain`. 아군의 측면 +3·뒤 +6(`rhyFlank`, 대상 부대·종류별 1초), 기습 +15(surpriseMul), 적 부대 격파 +20(squadBreakFx), 연쇄 붕괴 +10, 완벽 호령 +10. `MOM_MAX`100이면 계획 중 `#mombtn`을 눌러 `rhyArm`(다시 누르면 취소), resumeCombat(true)의 `rhyGo`가 `rhy.allOut=time+AP_TURN`. 효과는 `bfv`에 곱하는 `rhyBf(u,k)`(아군만 atk ×`ALLOUT_ATK`1.25·spd ×`ALLOUT_SPD`1.2, 호령 atk). 총공격 중에는 기세가 쌓이지 않는다.
- ③ 호령: `rhyCry`(실행 중 턴당 한 번, `#rhyact`). 박자 ±`CRY_WIN`.5초 또는 첫 교전(cineFirstClash가 `rhy.clashAt`) .8초 안이면 완벽: 4초 ×`CRY_PERF`1.6+아군 220 안 적 병사 기절 .7, 아니면 3초 ×`CRY_ATK`1.3. 단추의 고리(em)가 다음 박자까지 조여든다.
- ④ 도미노: routSquad가 적(side 1) 붕괴 때 `rhyDomino`: `DOMINO_R`520 안의 다른 적 부대(적장·호위 부대·잠듦·제3세력 제외) 사기 −`DOMINO_MOR`22, 0 이하면 `rhy.dom`에 넣어 .4초(+.25초씩) 뒤 rhyTick이 routSquad(fx brk `dom:1` 「연쇄 붕괴!」·「연쇄 ×n」).
- ⑤ 반복: `rhyRepeatList`(2턴부터, 아직 지정 안 한 부대 중 ap.intent 대상이 살아 있고 보이는 부대)·`rhyRepeat`(apAdd를 거치지 않고 남은 AP 전부의 attack/engage 계획을 넣고 apMark, 남은 부대가 있으면 choose, 없으면 apNext→실행 확인). 계획 중 `#rhyact` 「⟳ 지난 공격 반복 n」.
- UI `rhyUI`(hudStack 첫머리): `#rhyhud`(오른쪽 위 군량·상자 표시 아래, 기세 막대 단추+행동 단추), 튜토리얼·큰 장면·전장 대화 중 숨김. `tests/rhythm.cjs`(3화면).

## 경쾌하게: 실행 빨리감기·계획 짧게 · 2026-12-13
- 사용자 「게임 플레이 좀 더 경쾌하게」→ 제안 1(빨리감기)·2(계획 짧게). 블록은 squadBreakFx 앞 「경쾌하게」. `LITE_ON`(자동 검사 브라우저에서는 꺼짐, `?lite=1`이면 켬). 판정·저장 구조 불변(설정만 localStorage `spiritwar-quickrun`).
- ① `ffMul()`: loop가 advancePhase에 GAME_SPEED×ffMul(). playing이고 shot·sweep·slowmo가 없을 때만, `ffCalm()`(.3초 캐시: 우리 병사 `FF_NEAR`1000 안에 보이는 적·제3세력 없음)이면 `FF_AUTO`2.5, `ff.man`이면 `FF_MAN`2. `#ffbtn`(liteUI, hudStack 첫머리, #rhyhud·#boxhud·#foodhud 아래, 실행·일시정지 중만, 튜토리얼·큰 장면·전장 대화 중 숨김).
- ② `liteAuto()`(apEndRound에서 apHold 뒤): 2턴부터 아직 지정 안 한 부대 중 ap.intent 대상이 살아 있고 보이면 남은 AP 전부의 attack/engage 계획(`auto:1`)을 넣고 apMark. 남은 부대가 없으면 .35초 뒤 apReadyOpen. `liteClaim(i)`(choose 첫머리): 계획이 모두 auto인 부대를 고르면 지우고 done에서 뺀다. apNext의 「모두 지정 완료」에서 `liteQuick()`(기본 켬)이면 확인 창·본진 턴 메뉴 없이 resumeCombat(true). 확인 창에 `#apready-quick` 체크(끄면 옛 확인 흐름). `tests/lite-play.cjs`(3화면).

## 장수 창 다듬기 · 2026-12-13
- 사용자 「장수 메뉴가 어색하다」. openRoster: 제목 「장수」, `.rost` 카드 격자(큰 초상·이름·Lv·병종·경험치 막대, 성장 곡선 이름 표시 없음), 설명 한 줄. openGrowth: 겹치던 합계 줄(gr-sum) 삭제, 0이면 「0%」(「−0%」 없음), 단추 「‹ 장수 목록」·「인물 이야기」(붉은 강조 없음).

## 필살기 사기 조건 · 2026-12-13
- 사용자 「필살기에 제한을, 시간이든 사기든」. 기존 재사용 대기(skillCd)에 더해 장수 필살기는 부대 사기 `ULT_MOR`50 이상일 때만 쓰고 쓰면 `ULT_MOR_COST`30이 깎인다(`ultWhy(id)`: 재사용·사기 붕괴·「사기 n/50」 이유, 원형 메뉴·필살기 단추·예약 거부 문구 공통). 군주 필살기(청룡강림·회복진)는 기존 기력 그대로. ultimates 검사는 실행마다 사기 100으로 되돌린다.

## 끝까지 플레이 점검·밸런스·셋 무대 원근 · 2026-12-13
- 사용자 「엔딩까지 플레이해 문제를 찾아」→ 강제 승리로 연대기 25장+엔딩 화면 도달 확인, 단순 자동 지휘로 26판 실전(9판 승). 사용자 「다 고쳐」.
- 2장 부두: foe .95→.65, ev [[2,flank,w],[3,aid],[4,rear,s]], 총공세는 center 태그만(`RT=['center']`). 지키기 판정 공통: 반경 `HOLD_R`340(이전 260), 아군×`HOLD_EDGE`1.3≥적이면 확보 시간(동수도 인정), `HOLD_TURN`.5. 자동 지휘로 c2 7턴 승리, c11 3턴 승리.
- 군주 생존: hit에서 아군 군주(side 0·type hero) 받는 피해 ×`LORD_DEF`.4.
- 후반 적 수: 대규모 판 적 배율 ×1.3 제거, 증원 간격 max(`WAVE_GAP_MIN`46, 60−waveN×2)(이전 max(34,60−waveN×4)).
- c13 「보급소 셋」은 `HOLDALL_NEED`3 그대로(2로 낮추면 2턴 만에 끝남).
- 대화 셋 무대: 둘째 인물(.vn-extra)은 가운데 뒤 높은 자리(높이 .8, 바닥에서 몸 높이 26% 위, 어둡게, 말하면 밝게·앞으로), 앞 둘은 24%·76%.
- 검사 갱신: duo-cast-dock(증원 23·47, 첫 턴 진격 120), ap-stragglers(동수도 확보 진행).

## 군주 자동 후퇴 · 2026-12-13
- `lordSaveTick`(update의 barkTick 뒤): 실행 중 아군 군주 체력이 `LORD_SAVE`40% 이하이고 그 부대가 붕괴 중이 아니면 routSquad로 군주·호위대를 물러나게 하고, 한 턴(`L.saveT`) 동안 받는 피해를 절반(LORD_DEF×.5)으로 줄인다. 배너 「⚑ 군주 후퇴」·안내·클로즈업. 재발동 간격 `LORD_SAVE_CD`2턴(`lordSaveAt`, dropReset 초기화). `LORD_DEF`는 let(검사에서 1로 끔). 군주를 매 턴 다시 공격시키면 전사할 수 있다(자동 지휘 시험에서 전사 시점이 15→18턴으로 늦춰짐). battle-impact 검사는 서진 위기 확인 때 LORD_DEF=1.

## 모든 부대 매 턴 지정·이전 명령 한 번에·본진 창 매 턴 · 2026-12-13
- 사용자 「의무적으로 모든 장수에게 명령턴, 이전 명령 지속은 터치 한 번, 본진 메뉴는 무조건」. `KEEP_FORCE=true`(let)면 liteAuto(지난 공격 자동 지정)·liteQuick(확인·본진 창 없이 바로 실행)·rhyRepeatList(지난 공격 일괄 반복)가 꺼진다. 매 턴 모든 부대를 차례로 지정하고, 다 지정하면 실행 확인과 본진 창(baseTurnMenu, 매 턴)이 뜬다. 옛 동작 검사(lite-play·rhythm)는 KEEP_FORCE=false.
- `keepSnap()`(resumeCombat(true)의 실행 시작): 부대별 계획을 `ap.lastPlan`에 저장(필살기·계략·둑·넘기기 제외). 원형 메뉴(간단) 맨 앞 「⟳ 이전 명령」(힌트=지난 행동 이름): `keepLast(g)`가 지난 행동을 같은 대상·지점으로 다시 넣는다. 대상이 죽었으면 apContinue(같은 부대 다른 병사), 그것도 안 되면 그 뒤를 멈춘다. 저장 구조 불변.
- 2026-12-13 후속(「이전 명령이 너무 많다, 가운데를 누르면 예전처럼 이동과 공격, 공격은 대상 고르기, 맨 위 이전 명령만 이어서」): 간단 원형 메뉴의 「공격」은 언제나 대상 고르기(order('attack')), 지난 대상을 잇는 cont(apContinue) 항목 삭제. 지난 명령을 잇는 것은 맨 앞 「⟳ 이전 명령」뿐. 가운데(부대 얼굴)를 누르면 메뉴를 닫고 「땅을 누르면 이동, 적을 누르면 공격」 안내(지도 직접 누르기는 기존 commandAt). ring-move-continue는 keep 항목으로 검사.

## 저장 칸 3개·넘김/취소 단추 키우기 · 2026-12-13
- `SLOT_N`3·`slotKey(i)`(1번은 옛 수동 저장 키 `-manual` 그대로, 2·3번 `-slot2/3`)·`openSlots(m,back)`(m=1이면 저장 단추, 튜토리얼 중 저장 불가)·`slotSave`(덮어쓰기 확인)·`slotLoad`·`slotDel`. 저장 메뉴 「저장 칸에 저장 · 불러오기」, 새 게임 줄 「저장 칸 불러오기」, 타이틀 링크 「저장 칸 불러오기」(back 'title'이면 돌아가기가 타이틀). 자동 저장은 그대로. 저장 구조 불변.
- 계획 막대 `#apstrip`의 「넘김 ›」·「↶ 취소」에 `.apbig`(높이 40·16px·금테), 다른 단추 34px.

## 대포 효과 강화 · 2026-12-13
- `cannonBlast(x,y)`(catTick 착탄): pfx slam 1.9·crit 1.6·poof 셋, 지면 `boom`(불빛 원+그을음)·충격파 두 겹(fx shock `s` 배율), 위층 `fball`(drawDropFx, 솟는 불덩이+연기), 흙덩이 16, 흔들림 12, impact-heavy 소리. `cannonMuzzle(x,y,face)`(공병 대포·고지 투석대 발사): 포구 불덩이·연기·흔들림 5. 동작 줄이기면 pfx만. 판정 불변.

## 매복 단추·매복 강타·화공 특수기·적 화공 · 2026-12-13
- 사용자 「숲에 들어가면 매복, 들키지 않고 지나가는 적에게 매우 큰 피해, 대기와 다른 기능, 매복이 될 때만 뜬다. 화공은 일부 캐릭터 특수기로, 화공 있는 적 앞에서 매복하면 큰 피해」. 블록은 holdKind 앞.
- holdKind는 더 이상 ambush를 돌려주지 않는다(대기는 대기·주둔만). 간단 원형 메뉴: `AMB_BTN`이고 기병·공병이 아니며 apPoint가 coverNear(숲·덤불)이면 「🍃 매복」(apAdd('ambush'), 남은 AP 전부). heroStrats에 fire가 있는 장수(운학·설화·사율·은랑·홍염 등)는 「🔥 화공」(stratPick('fire'), 군량 150·3 AP).
- 매복 발동(ambushTick)이 `u.sprungT`를 남기고 attackDamage가 `AMBUSH_WIN`3초 동안 ×`AMBUSH_MUL`2.5(기존 기습 배율과 곱해짐).
- stratTick 불길: 숨은(ambush·stealth) 유닛은 드러내고(revT 2초) 피해 ×`FIRE_HIDDEN`3, 그 뒤 3초(`burnT`)도 ×3. 작은 글씨 「🔥 숨은 부대가 불에 드러남」.
- 적 화공 `foeFireRound()`(apEndRound의 flankRound 뒤, 2턴부터 `FOE_FIRE_CD`3턴마다): `foeFireUser()`=화공을 가진 적 장수(c3 설화·c5 은랑·x2 운학)나 주작 판의 적장(c7). 숲에 있는 우리 부대 중(매복·잠행 중이면 적 900 안, 아니면 1300 안) 병사 많은 부대(숨은 부대 ×2)에 불, 붉은 경보·클로즈업. `foeFireAt`은 dropReset에서. `FOE_FIRE=false`면 끔. `tests/ambush-fire.cjs`. 저장 불변.

## 상성 다시 맞춤 · 2026-12-13
- 원장 「기병은 공병에 매우 큰 피해, 창병은 기병에 매우 큰 피해, 방패는 균형, 화살은 모두에게 별로·대신 장거리」. `MU`{spearHorse 2.2, spearHorseBraced 3.2, horseEng 2.6, bowAll .75}을 matchupInfo가 쓴다(궁병→창병 +35% 삭제, 궁병은 모든 대상 ×.75·방패 정면 −45%는 그대로). 기병→궁병 +40%는 유지. HELP 상성 갱신. 옛 수치 검사(matchups·cohesion-flanks)는 `MU={…,old:1}`로 옛 값.
- 적도 매복(장 데이터 amb, 숨으면 우리에게 안 보임)·화공(foeFireRound)을 이미 쓴다.

## 무료 효과음(Kenney CC0) · 2026-12-13
- 사용자 「무료 효과음으로 바꿔줘」. 합성음 24개 중 19개를 Kenney CC0 소리(Interface·RPG·Impact·Jingles)로 같은 이름 교체(앞 무음 제거·2.5초 자름·옛 소리 최대 음량에 맞춤, ogg+m4a). 코드 변경 없음. 목록·출처 `audio/sfx/LICENSE-kenney.txt`. arrow-release·hoofbeat·magic-cast·heal·alert는 받을 수 있는 CC0 원본이 없어 합성음 그대로. audio 검사 최소 크기 2000→1000바이트(짧은 클릭음).

## 살아 있는 전장(바람·물·구름·날림·새·연기) · 2026-12-13
- 사용자 「맵이 너무 움직이지 않는다」→ 7가지 전부. 그림만, 판정·저장 불변. 블록은 drawMist 앞 「살아 있는 전장」. `AMB_ON`(false면 끔), 동작 줄이기(rReduced)면 전부 없음.
- 공용 바람 `windA()`(방향)·`windS()`(세기, 돌풍), 실제 시간 기준. `swayK(x,y,amp)`/`swayAt(bx,by,amp)`: 밑동 고정 기울임(돌풍이 x를 따라 지나감). drawPixelProp(바위 제외)·m3dDraw `o.sway`(화면 변환 기울임)·drawBattleNature(pine 1·shrub .8·reed 1.5·flowers 1.2·snag .35). ownFlag 펄럭임이 바람 세기를 따름.
- `drawAmbientGround`(drawFlow 뒤 지면층): `ambWater()`(지역·날씨·크기 키 캐시, 70px 표본, 물가 sh) 위에 흐르는 반짝 물결선·물가 거품 호, 구름 그림자 5개(바람 쪽으로 이동, 어두운 방사 그라데이션).
- `drawAmbientSky`(drawHD 뒤 화면 공간): `ambKind()` 눈/재(귀왕)/모래(사막)/먼지(도성·궁)/낙엽(숲·골짜기, 비)/꽃잎 입자 36(가벼운 모드 16), 20~45초마다 화면을 가로지르는 새 떼, 실행 중 숲·덤불에서 움직이는 병사 곁에서 새 5마리가 날아오름(`ambBirdPop`, 5~10초 간격).
- `ambSmoke`: 3D 마을집 절반의 굴뚝 연기(바람 쪽으로 기욺), `ambLantern`: 등롱 불빛 깜박임(가산). 

## 물결·낙엽 키우기·호령 없앰 · 2026-12-13
- 물결선 길이 26→48·굵기 7·진하게, 물가 거품 굵기 8·알파 .4±.2. 낙엽·꽃잎 크기 ×2.4(이전 1.4)·알파 .9.
- 사용자 「호령은 없애자, 총공격으로 충분」: `CRY_ON=false`면 rhyCryOk가 거짓이고 실행 중 #rhyact(📣 호령)를 숨긴다. 기세·총공격·박자·도미노는 그대로. rhythm 검사는 CRY_ON=true로 옛 호령을 검사.
- 2026-12-13 후속 「연기·등롱은 없애」: `AMB_SMOKE=false`·`AMB_LANTERN=false`면 굴뚝 연기·등롱 불빛을 그리지 않는다(등롱 모델 자체는 그대로).

## 동행은 잠깐 갔다가 돌아옴 · 2026-12-13
- 원장 결정(정합성 점검 A-1): 다른 나라 장수의 동행은 잠깐 함께했다가 돌아오는 것으로 처리한다. 장 데이터 `back`(이 갈래의 roster·party에서만 뺌, 다른 갈래 R.twin은 그대로)·`backLabel`(결과 화면, 기본 「귀환」). c6 `back:['o_seol','o_yeon']` 「현무로 귀환」: c4 서진 「서쪽 길이 열리면 돌아와 보고해」, c6 post 끝 연백 작별·서술, x4 pre 「모래관에서 현무군 대열로 돌아왔다」. 그 뒤 청명편의 설화·연백 대사는 동맹 현무군으로 함께 있는 장면(c9·c10(서진·현무군 동행 서술 추가)·c11·c14·c15·c16).
- 홍염·해린: x5 연화 「남문의 그분이 나서면 그쪽으로 돌아가고」, c8에서 청명에게. x9 pre 「연화의 명으로 홍염·해린, 청명의 허락으로 은랑이 잠시 현무군 호위」, x9 post 끝 「빙설로 향한 청명의 군대를 뒤따라갔다」, x10 pre 「청명이 은랑·홍염·해린을 북문 쪽으로 보냈다」. 은랑 x8 「청명 폐하께는 일이 끝나면 돌아간다고 아뢰었습니다」. x9 「청명 님은 빙설로 떠나셨습니다」(귀왕성 → 빙설).
- 옛 저장: loadRealm이 청명 갈래에서 c6를 깬 저장의 roster·party에서 설화·연백을 뺀다. 사신기.md 동기화.
- 같은 날 후속(정합성 A-2·A-3): x3은 c4 다음 날 바깥 진지의 두 번째 공세로 고쳐 같은 사건 반복을 없앴다(「어제 말한 대로 보고서엔 놓쳤다고 썼다」, 통일파가 이미 오백을 거둬 감, 연백·묵철은 어제 약속을 이어 감). x10은 북문이 열려 청룡군이 들어가는 데서 끝나고, 왕인 파괴·강현 사망 소식·강현의 편지는 c16 post 둘만의 이야기 셋(귀왕성 북문 아래·그날 밤 군막·귀왕성 밖 언덕, 화자 ruler:xuan)으로 옮겼다. x10에는 새 둘만의 이야기 「무너진 문루 아래」(서진·설화, 연백 방패대 명부). x9·x10 sceneCast에서 o_dog 삭제. c10 운학 화자 문제(A-4)는 이미 노헌 등장 개정으로 해결돼 있었다.

## 의미 없는 숫자·개인 부상 묘사 삭제 · 2026-12-13
- 원장 「서른한 명이니 마흔이니, 병사 하나가 손을 못 쓰게 됐다 같은 것 없애」. 대사 16곳의 자잘한 인원수(아이 일곱·마흔일곱 명·스물셋·열둘·셋 등)와 개인 부상(기술자 손·손가락 셋)을 「병사들·많이·한 사람도 빠짐없이」 같은 말로 바꿨다. 이야기에 쓰이는 숫자(오백 병력, 서른두 명, 팔십 초, 4턴)는 유지. 사신기.md 동기화.

## 호송 수레 잘 보이게 · 2026-12-14
- 사용자 「이 미션에 수레가 있나, 안 보인다」(c6). 수레가 본진 보급소(home) 자리에서 나와 보급소 건물 뒤에 가려졌다. spawnCart가 from 'home'이면 목적지 쪽으로 520 앞에서 출발. drawCart 크기 128→168, 발밑 청록 맥박 고리, 이름표 어두운 판·16px 「🛒 이름」, 목표 표식은 작은 🛡 대신 큰 🛒(h 250). 판정·저장 불변. goal-marks-gear 기대 아이콘 갱신.

## 프레임 최적화·옛 그림 먼저 보이기 제거 · 2026-12-14
- 사용자 「PC에서 버벅이고, 예전 그림이 먼저 나왔다가 나중에 덮인다」. 판정·저장 불변.
- 지면 층 캐시 `groundLayer`·`groundPaint`·`GL`(`GL_ON=false`면 이전 방식): 검은 바탕·지도 가장자리·bg·3D 고지 메시(`drawRelief`, 삼각형마다 잘라 그림)·절벽(`drawCliffRelief`)을 화면 크기 캔버스에 그려 두고, 지면 변환 행렬·battlePitch·pitchZ·`bgVer`(background()가 올림)·지역·날씨가 같으면 그대로 붙인다(흔들림은 붙일 때 이동). 둑(drawDams)은 움직이므로 캐시 밖.
- 3D 모델 미리 굽기 `m3dPre(idle)`: 최근 1.5초 안에 시점이 돌거나 기울었을 때만 전체(±8단계·45° 눈금), 가만히 있으면 ±1단계만(`M3D_PRE_IDLE`). 이전에는 정지 화면에서도 매 프레임 모델을 하나씩 구웠다.
- `m3dWait(key)`(`M3D_WAIT`): 3D가 켜진 전장에서 모델이 아직 불러지거나 구워지지 않았으면 옛 2D 그림을 그리지 않고 비워 둔다(불러오기 실패 모델은 옛 그림, three.js 자체가 10초 안에 안 오면 옛 그림).
- drawHD의 화면 전체 복사(빛 번짐용)는 타격 순간(hdImpact>0)에만. hd2d 검사가 평소 0·타격 때 1을 확인.
- 헤드리스 소프트웨어 렌더 c6 기준 상위 10% 프레임 66→50ms, 최대 117→50ms.

## 처절 개정·질투·서진과 강현·군주의 바닥 · 2026-12-14
- 사용자 「더 감성적이고 처절하게, 인물 개성을 극단적으로, 단점이 드러나게, 큰 줄기 유지」+「여자들의 질투와 정염」+「서진과 백호 여왕의 썸」+「청명·서진·주작 여왕이 추하게 바닥을 보이는 장면」. 설계는 notes/2026-12-14_시나리오처절개정설계.md.
- 대사 1,082줄 고침·260줄 추가(SAGA·DUOS·전투 대화). 화자·순서·사건·목표·생사·선택·보호 문구·반전 규칙(c9/x6 전 「아버지」 금지)·귀왕/흑철 고정 대사 불변. 추가 줄은 같은 장면에 이미 있는 화자만, 조건 칸(c13 등)은 앞줄 것을 그대로 따른다.
- 단점이 손실로 이어짐: 묵철의 고집, 운학의 말 숨김, 비연의 질투로 앞서 달림, 연화의 소유욕(c8 비연을 순찰 명단에서 뺌·c13 회의에서 망신 주기), 설화의 질투, 서진의 연구 집착·강현에게 끌림(답장 없는 편지).
- 군주의 바닥(10장면): 청명이 단심을 탓하고 운학에게 퍼붓고(c10·c15) 비연에게 쏘아붙임(c13), 연화가 비연 갈래에서 청명에게 매달린 뒤 자기를 혐오(c13), 서진이 사람보다 연구 기록을 챙기고(x7) 설화에게 모질게 굴고(x8) 청명을 질투(x9), 강현의 바닥(x8). 청명은 절박할 때 반말로 무너질 수 있다(평소 말투 규칙은 그대로).
- 사신기.md 동기화. story-death 기대 문구를 바뀐 c13 조건 대사에 맞춤.

## 대사 입말 개정 · 2026-12-14
- 사용자 「대사 전부 검색해서 입말로 바꿔」. 대사 2,380줄 중 1,428줄을 글말·번역투에서 소리 내 하는 말로 고쳤다(긴 설명 끊기, 「~것이다·~하기 위해·~에 대해」 줄이기, 주어·조사 덜기, 「~거·근데·난」 같은 축약). 화자·줄 수·사건·숫자·신분 높임 체계·보호 문구·반전 규칙·귀왕/흑철 줄 불변. 서진의 하게체는 반말 쪽으로 더 풀렸다(2026-12-09 기준). 사신기.md 동기화, story-death 기대 문구 갱신.

## 지키기 임무 7턴 · 2026-12-14
- 사용자 「버티기 임무는 7턴이 기본」. goal hold 5판(c2 부두 6→7, c11·x7 연구소 출입구 2→7, c12 공방 3→7, x4 협곡 출구 4→7)의 turns와 브리핑·설화 대사(「7턴 버티면 다리가 서요」)·사신기.md·README를 7턴으로. 새 지키기 임무도 기본 7턴. all-goals 실행 턴 상한 8→10, duo-cast-dock 기대값 7.
- 같은 날 후속 「적 증원도 7턴에 맞게」: 지키기 판의 전투 중 사건(ev)을 7턴에 고르게 나눴다. c2 2턴 서 측면·3턴 원군·4턴 남 배후·5턴 동 측면·6턴 정예(foe .65→.6), c11 3턴 서 측면·5턴 정예, c12 2턴 동 측면·4턴 원군·5턴 정예·6턴 남 배후(foe 1.13→1.05), x4 2턴 서 측면·3턴 배후·5턴 정예·6턴 동 측면(foe .89→.85), x7 3턴 동 측면·5턴 정예. 일반 증원(planWave)은 그대로.

## 대사 일상체 다듬기 · 2026-12-14
- 사용자 「좀 더 일상체로 말하도록」. 대사 2,380줄 중 510줄을 더 편한 입말로(문어·연설조·사극투 → 소리 내 하는 말, 축약, 해요체/반말 정리). 화자·뜻·사건·숫자·신분 높임 체계(신하→군주 예의, 다른 나라 군주끼리 존대, 강현 해라체)·귀왕/망자 고정 대사·보호 문구·반전 규칙 불변. 사신기.md 동기화.

## 대화 중 말하는 사람 표시·흔들림 · 2026-12-14
- 사용자 「현재 발화하는 사람 표시, 살짝 흔드는 연출」. 말하는 인물(.vn-p.on)에 금빛 윤곽 빛(drop-shadow)을 더하고, `vnTalkFx`(vnShow가 매 줄 setTimeout 0으로 부름)가 그 인물에 `.talk`를 다시 붙여 발밑 기준 `vnTalk` .62초 흔들림(rotate 속성 −2.2°→1.8°→… 0, 거울 scale·translate와 겹치지 않음). 막 등장한 인물은 vnEnter 뒤 .3초에 흔듦. 동작 줄이기면 흔들림 없음. 판정·저장 불변.

## 아군 군주 방어 낮춤 · 2026-12-14
- 사용자 「아군 군주 방어력이 너무 강하다, 2/3으로」. `LORD_DEF` .4→.6(받는 피해 60% 감소→40% 감소). 군주 자동 후퇴 중 절반(LORD_DEF×.5)도 함께 .3으로.

## 부대 고를 때 부대장이 가운데 · 2026-12-14
- 사용자 「신병이 멀리 떨어져 와도 부대를 골랐을 때 부대장이 가운데 오는 시점으로」. `leadPoint(us)`: 살아 있는 장수(군주 hero·commander) 위치, 없으면 합류 중(joining)이 아닌 병사 중심. choose·planFocusTick·전투 시작(launchRealmBattle·reset)·첫 계획의 focusPoint가 centroid 대신 사용. select-focus·plan-focus 검사 기준도 leadPoint로.
- plan-focus는 이 변경 전에도 844×390 c2 3라운드에서 실패(고른 부대장이 화면 밖, 별도 확인 필요).

## 재치 문답 대사 정리 · 2026-12-14
- 사용자 「남문은 보지 말아요 → 그럼 오늘은 북문만 보겠습니다, 이 말투 빼」. x5 연화·서진 두 줄을 부탁(「남문 쪽 부대 일은 묻지 말아 주시고요」)과 대답(「그 일은 보고하지 않겠습니다」)으로, 뒤 연화 줄도 「보고하지 않아 줘서」로 맞춤. 원칙 문서 1-2에 「상대 말을 비틀어 받는 재치 문답 금지」 추가. 사신기.md 동기화.

## 원형 메뉴 설명 글씨는 튜토리얼에서만 · 2026-12-14
- 사용자 「이번 턴 제자리 방어 등 아이콘 설명 글씨는 튜토리얼 빼고 다 없애」. 원형 메뉴 항목 아래 설명(`#ring .ring-item em`)은 기본 숨김(「⟳ 이전 명령」 아래 지난 명령 이름만 늘 보임), `body.tut-on`(openRing이 `openRingTut()`로 TUT.on에 맞춰 토글)일 때만 보인다. 항목 이름·가운데 부대 정보는 그대로.

## 귀왕군 장수 교대 등장·생전 인연 · 2026-12-14
- 사용자 「귀왕군 부대가 돌아가며 나오도록, 스토리 중간중간, 각국 인물과 인연」 → 여러 장수 교대 등장·생전 인연 선택. `GCMD_X`(장 id → [{id,mute,see,down}])로 본 장수(GCMD) 외에 귀왕군 장수 한 명이 다른 부대를 맡는다(사용자 「한 판에 두 명 정도, 판마다 돌아가며」): c1 담욱·x1 소란·c4 위창·x4 소란·c8 담욱(침묵, 직책만), c9 위창, x6 소란, c11 철곤, c14 담욱, x10 담욱. 풀려난 장수(c9 이령·c11 소란·c14 위창·x10 철곤·c16 담욱) 뒤에는 나오지 않는다.
- 생전 인연: 이령=은랑의 활 스승, 철곤=연백의 축성 감독관, 위창=묵철의 원정 전우, 소란=홍염의 옛 군수 상관, 담욱=사율의 외숙부. 그 인물이 출진했으면 대사({need}), 아니면 주인공 줄({not}). c9 본 장수 이령 첫 대면에 은랑 줄 추가.
- `gxPick`(본 장수·다른 gx 부대·적장 호위 고리 제외, 병종 맞는 부대, 체력×2·피해×1.2)·`gxInit`(formInit, gcmdInit 뒤)·`gxTick`(update, gcmdTick 뒤, 보이고 아군 950 안이면 dramaShot pri2+btalk, 한 틱에 하나)·`gxDown`(shotDown, 재가 되는 장면). gcmdName이 u.gx면 침묵 판은 직책. 승리 조건·저장 불변. 사신기.md 「귀왕군 장수 교대 등장」. battle-drama 검사는 GCMD_X를 비우고 위기 턴을 잰다.

## 귀왕군 연표·다른 장수들의 귀왕군 장수 언급 · 2026-12-14
- 사용자 「다른 장수들도 귀왕군 장수에 대한 언급」·「귀왕군이 언제부터 나타났고, 어떻게 휩쓸었고, 몇 년 지속됐는지 설정 충돌 없이」. 정본 `notes/2026-12-14_귀왕군연표.md`(STORY.md 끝에 요약): 열한 해 전 가을 원정·맹세, 겨울 혼령곡 전멸·섭정 시작, 열 해 전 봄 현무 북문에 첫 출현, 현무 북쪽 → 백호·주작으로 번짐(청룡은 국경 전쟁 중이라 무사), 올봄 청룡 공격, 16판에서 꼬박 열 해 만에 멈춤.
- SAGA post에 대사 18줄(장마다 2줄): c4 연백·묵철(기병 북 버릇, 이름 없음), c8 단심·홍염(제단 수비 장수, 이름 없음), c9 호연·사율(이령·위창), c11 연백·단심(철곤), c14 사율·호연(담욱), c16 사율·은랑, x4 연백·설화(소란, 이름 없음), x6 홍염·해린(소란), x10 은랑·설화(철곤). 9판·현무 6판 전에는 이름을 쓰지 않는다. 사신기.md 동기화.

## 중반 선택·귀왕의 산 사람 흔적·추격 긴장·무너지고 일어서는 두 군주 · 2026-12-14
- 사용자 「부족한 것 1·2·7」+「서진 서사 보강 1·2, 뭔가 다 잃고 일어서는 장면, 청명도 전쟁을 끝내려다 자기가 불렀고 그게 아버지인 걸 알고 무너짐」.
- c10 선택 `trial`(공개 심판)·`banish`(유배): 노헌 처분. **선택 키는 장 데이터 필드 이름(exile 등)과 겹치면 안 된다**(c10[key]로 결과 대사를 두므로 `exile`이 「쫓기는 몸」 단계로 읽혀 rcost 오류). 메아리: c11 pre·c16 post 조건 줄. `condOk(o,S)`가 줄 4번째 칸의 모든 키를 R.saga.choices와 비교(partyLines·duoList). 결과 화면 이름은 sagaProgressHTML의 CH.
- 귀왕의 산 사람 흔적: c9 post 칼끝이 멈춤, c16 pre 「……명아.」, c16 post 「……돌아가거라…」. c7 pre 금군 추격 서술, THIRD.c8 「청룡 금군 추격대」 2턴 난입.
- 청명: c9 post에 「전쟁을 끝내겠다던 내가 이 전쟁을 불렀어」 무너짐 5줄, 「청룡성으로 간다」 앞에 묵철이 일으켜 세우는 3줄.
- 서진: x8 선택 `burn`(강현 설계도 태움)·`keep`(간직), x10 post 끝에 귀왕성 장치 폭발 불빛 → 서진이 다 잃고 쓰러짐(선택별 한 줄) → 설화가 일으켜 세움 10줄. 강현 사망 확인은 그대로 c16 둘만의 이야기. 사신기.md 동기화.

## 병종 강화 2단계·공병 작업장 · 2026-12-14
- 사용자 「모든 병종 업그레이드를 2단계로, 업그레이드가 없는 병종도 만든다」. `BASE_TECH.eng`(공병 작업장 170: 속성 포대 build .6 / 중포대 cdmg 1.35·crng 1.15), initFort가 다섯째 시설을 (2050,4340)에 둔다. 그림은 창술 시설(ally-facility-spear, 'fac-spear' 모델). engTick이 아군 공병이면 unitTech의 build·cdmg·crng를 대포 설치 시간·피해·사거리에 곱한다.
- 2단계 `upgradeFacility(t)`(완공 시설, 군량 ×`TECH2_COST`1.5, AP_TURN 공사, b.lv=2·b.up=1), `techLv(c,lv)`가 TECH_KEYS 배율의 효과 폭을 ×`TECH2_K`1.8(하한 .2)·이름 「Ⅱ」·tip 숫자도 1.8배. unitTech는 2단계 공사 중(b.up)에도 1단계 효과 유지. 파괴 시 lv·up 초기화. baseReady에 'u'+병종(2단계 가능), 알림 문구 「2단계로 올릴 수 있어요」. 카드: 완공 시설은 `.fc-st2` 한 줄(이름 + 「▲ 2단계 🌾n」 `.fc-upb`, 효과는 title). 저장 불변(전투 임시 상태). `tests/tech-tier2.cjs`(4화면 무스크롤).

## 대화 화자 표시·공격 대상 표시 정리 · 2026-12-14
- 사용자 「대화할 때 흔들림 대신 말하는 사람을 알게」: `VN_SHAKE=false`면 vnTalkFx가 흔들지 않는다. 말하는 인물(.vn-p.on)은 금빛 윤곽·밝게·margin-bottom 10px로 살짝 올라오고, 듣는 인물은 brightness .5·saturate .55로 물러난다(translate 속성은 가운데 맞춤에 쓰여 건드리지 않는다).
- 사용자 「화살표가 두 개인 이유, 눌렀을 때 바닥 표시를 깔끔하게」: 공격 대상을 고르면 apTargetDraw의 지정선 위에 drawAspectHints의 방향 힌트선이 하나 더 그려졌다. `ASPECT_ARROW=false`로 힌트선을 끄고(머리 위 「정면/측면/뒤」 배지는 유지), targetMark는 부대 고리와 정면·뒤 부채꼴만 그린다(`TARGET_BUSY=false`면 병사별 고리·도는 조준 괄호 없음).

## 크리티컬 빛 터짐 · 2026-12-14
- 사용자 「크리티컬 시 주변에 빛이 뿌려지게, 타격감 있게」. pfxHit의 측면·배후 타격(crit)에 `critBurst(x,y,k)`(배후 1.25·측면 1): fx `cspark`(.5초, 가산 합성 방사 빛, 처음 절반 동안 바깥으로 뻗는 빛줄기 8개, 사방으로 튀며 떨어지는 불티 14×k개), 흔들림 3×k. upright 목록에 추가. 화면 밖·fx 240개 넘음·동작 줄이기면 없음. `CRIT_BURST=false`면 끔. 판정 불변.

## 대기 중 자연 회복 · 2026-12-15
- 사용자 「장수는 대기 시 체력이 점차 회복, 병사는 보급소 옆에서만 대기 시 회복」. `idleHealTick(dt)`(update의 barkTick 뒤, 실행 중 .5초마다): 아군 부대의 진행 중 행동이 없거나 `hold`(대기)이고, 걷는 중(vmT)이 아니며 공격·피격 뒤 1초(revT+1)가 지났을 때. 장수(군주·지휘관)는 어디서든 초당 최대 체력 `IDLE_LEAD`1.5%, 일반 병사는 확보한 보급소 `IDLE_SUP_R`370 안에서만 `IDLE_SOLD`2%. 기존 주둔(garrison) 치료·복귀는 그대로. `IDLE_HEAL=false`면 끔. 판정 외 저장 불변.

## 안 쓰는 코드 정리(2단계) · 2026-12-15
- 사용자 「게임이 무겁지 않게 안 쓰는 코드 전부 지우자」. acorn으로 정의 외 참조가 없는 최상위 함수(baseLeft·manualSave·waveKnown·catStep)와 이미 폐지된 상점 코드(openShop·shopBody·buyItem·sellItem·shopRefresh·shopPer·shopLocked·SHOP_CATS·shopCat·shopPage, 효과음 연결 포함)를 지웠다. 쓰는 곳이 없는 CSS 규칙 158개(옛 지도 패널·통계·상점 등)도 지웠다(`:not()` 안의 클래스는 판정에서 뺀다). 약 26KB. ringKeys·M3D_KEYS·endingEchoes는 검사가 써서 남김. 꺼 둔 기능(장비 GEAR_ON·옛 원형 메뉴 RING_SIMPLE 등)은 되돌릴 수 있게 남겼다.
- 전체 검사에서 실패한 것은 모두 고치기 전 main에서도 실패한다(asset-library·forest-field·map-portraits·recruit-march·plan-focus·strats-ring·game-speed).

## 그래픽 품질·작전 중 프레임·자동 가벼운 모드 · 2026-12-15
- 사용자 「그래픽에 비해 무겁다, 특히 PC」. 측정(헤드리스 소프트웨어 렌더, c6): 그리는 화소 수가 시간을 좌우했다(2560×1440·배율 1.5에서 420만 화소 249ms → 210만 화소 44ms).
- (a) `GFX_Q`(localStorage `spiritwar-gfx`, 기본 'mid')·`GFX`{high: 배율≤3·420만 화소, mid: ≤2·210만, low: ≤1.25·110만}·`gfxCap()`을 measure가 쓴다. 큰 화면은 CSS 1px보다 낮게(최소 mid .75·low .6) 그려 늘린다. 소리 창(#sndpanel, 제목 「소리 · 그래픽」)에 「그래픽 높음/보통/낮음」(`data-gq`, `gfxSet`). 낮음은 바람·날림(AMB_ON)·HD 효과를 끄고 실행 중에도 30fps.
- (b) `gfxSkip`: 작전·일시정지 중에는 카메라 이동·회전·기울기·큰 장면·슬로우·최근 0.6초 입력이 없으면 초당 약 30번만 그린다.
- (c) `gfxWatch`: 실행·작전 중 한 프레임 계산 시간(대기 제외) 평균이 22ms를 넘는 상태가 4초 이어지면 바람·날림 효과를 끄고, 그래도 무거우면 `GFX_DROP`(최대 2)으로 해상도 상한을 0.7배씩 낮춘다. 높음을 고르면 자동으로 낮추지 않는다. 판정·저장 구조 불변.

## 실패하던 검사 7개 정리 · 2026-12-15
- asset-library: 저장소 루트 주소를 받으면 `/asset-library/`를 붙여 연다. forest-field·map-portraits: 그림이 없는 숨은 `img.vn-story-art`는 decode에서 뺀다. forest-field 초상 크기는 2px 테두리 안 그림이 아닌 `.vn-portrait-frame`(112px)으로 잰다. game-speed: 2턴 총공세의 큰 장면 슬로우모션이 측정에 섞여 측정 중 dramaShot·cineEvent를 끈다. strats-ring: 단심이 기병이 된 뒤(2026-12-06) 돌격은 단심·호연·비연만. plan-focus: 검사의 명령 단계가 1초 명령 확인 타이머를 남긴 채 실행을 눌러 전투가 시작되지 않던 것(apCancelAdvance·apSkip 뒤 실행).
- 게임 변경 하나: 신병 합류 해제 거리 squadFrames `f.radius*.85`→`.92`(뒤처진 병사 선과 같게). 본대 곁 반경 .85~.92에 멈춘 신병이 끝까지 joining으로 남던 것(recruit-march 「교전 뒤 합류」).

## 천하도 이동 연출 · 2026-12-15
- 사용자 「대륙을 이동하는 느낌이 없다, 지역 특색과 이동 연출」. startChapter가 chapterCard 전에 `realmTravel(c,then)`: 이 갈래의 `R.saga.lastPlace`(없으면 마지막 완료 장의 place)와 c.place가 다르면 `#rtravel`(z 94) 전체 화면에 천하도 그림(rBase·rOwner·rRoads)을 직접 그리고 `travelPath`(rAdj 너비 우선 탐색으로 이웃 지역 진군로 roadPts를 이음)를 따라 군주 초상 깃발 부대가 행군(거리에 따라 1.8~4.2초, 출발 근접→중간에 물러남→도착 근접, 카메라는 지도 밖을 보이지 않게 제한). 도착하면 `.rt-card`(출발→도착, 지역 이름 Song Myung, REGION_MAPS label·desc)와 `TRAVEL_FX`(지역별 눈·모래·꽃잎·재·불티·비·물보라·안개 입자, 지역 색) 2.6초. 누르기·Enter·Esc: 이동 중이면 소개로, 소개면 끝. 끝나면 `R.saga.lastPlace=c.place` 저장(새 필드, 옛 저장은 마지막 완료 장으로 대신). 첫 장·같은 지역·튜토리얼은 생략, 동작 줄이기는 소개만 1.6초. `TRAVEL_ON=!navigator.webdriver`(자동 검사 브라우저에서는 꺼짐, 검사가 켠다). `tests/realm-travel.cjs`(3화면).

## 레벨 각성·인연 단계 · 2026-12-15
- 사용자 「성장의 재미」→ 레벨 각성·인연 단계. 블록은 openGrowth 앞 「레벨 각성·인연 단계」. 판정은 이야기 전투(battleCfg.campaign.saga)에서만.
- 각성: `AW_LV`[5,10,15]·`AWAKEN`(장수별·군주는 `o_hero_qing/xuan` 이름 셋)·`awTier(id,lv)`(레벨에서 바로 계산, 저장 필드 없음). Ⅰ 필살기 위력 +25%(`awUlt`: ultEffect의 hurt·군주 resolveSpell 피해·회복량), Ⅱ 재사용 ×.8(skillCd)·사기 소모 −10(`ultCost`, 군주는 시작 기력 +20), Ⅲ 부대 공격·체력 +10%(`awStat`, applySagaUnitLevel·heroPower)·위력 +20%. 장수 창 `growAwHTML`(각성 칸 셋·다음 각성까지 n레벨·인연 칸), 결과 줄 「각성!」.
- 인연: `BOND_PAIRS`(청명–비연·청명–묵철 청명편, 서진–설화·서진–연백 현무편, 운학–단심·호연–사율·홍염–해린·묵철–연백), 점수 `R.saga.bond[키]`(새 필드, 없으면 0). `bondWin(dep)`(sagaBattleDone): 둘 다 출진·로스터에 있으면 +1, 그 판에서 `AP_TURN` 이상 곁(`BOND_R`520)에서 싸웠으면 +1(`bondUse`). `BOND_PTS`[2,5,9] → 전우·신뢰·생사지교. `bondTick`(update의 idleHealTick 뒤, .5초): 두 장수가 520 안이면 두 부대에 단계(`bondG`), `bondBf`가 bfv에 공격 ×(1+.04×단계)·받는 피해 ×(1−.04×단계), 켜질 때 머리 위 작은 「♥ 인연」. dropReset이 bondReset.
- 흐름: 결과 화면 「다음으로」→ `growEvents`(새 각성·인연 단계 카드 `.awcards`, 4화면 무스크롤)→ 신뢰·생사지교 장면 `BOND_TALK`(짝마다 둘, 시점 중립·사신기.md 「인연 단계 장면」)→ 보상 카드(boonOpen). `GROW_EV=!navigator.webdriver`(검사는 켠다). `AW_ON`·`BOND_ON=false`면 끔. `tests/awaken-bond.cjs`.

## 천하도 팀 행군·대사 조사 생략 정리 · 2026-12-15
- 사용자 「이동할 때 아이콘만 가는 게 아니라 아군 전체 팀이」. realmTravel이 군주와 출진 편성(R.saga.party 중 roster, 최대 6명)의 초상 토큰을 행군 길 위에 간격(gap=min(.07,60/L))을 두고 줄 세우고, 토큰마다 작은 병사 넷이 뒤따른다. 깃발은 군주만. (같은 날 후속 「실제 전장 캐릭터가 줄줄이, 길이 롤러코스터 같다, 길 색으로」) 초상 토큰 대신 `travelArt(id)`가 장수 일러스트 4방향(`characters/illust/dir`, ILLUST_META 발 기준)과 그 병종 걷기 프레임(`characters/soldier-walk`, 진영 TINT)을 불러, 장수마다 병사 2열×2를 거느린 행렬이 길을 따라 걷는다(진행 방향으로 fr/fl/br/bl, 출발 전 꼬리는 첫 구간 뒤로 늘임, y 순 정렬, 그림이 없으면 초상 원). `travelSmooth`가 진군로를 5단위로 다시 뽑아 이동 평균 3번으로 매끈하게, 길은 짙은 테두리+흙색 두 겹+바퀴 자국 점선(옛 노란 점선·진영색 진행선 삭제). (후속2 「캐릭터 더 크게, 간격 좁게, 병사 없이, 빈칸이 먼저 걸어감」) 병사 행렬 삭제, 장수만 군주 66·장수 58 높이·간격 30/26. `travelTeam`·`travelReady`·`travelPrefetch`(openChapter에서 미리 받음): 장수 그림 네 방향이 다 받아지거나 1.8초가 지나야 행군 시계가 시작되고 그 전에는 지도만, 받지 못한 그림은 빈 원 없이 건너뛴다.
- 사용자 「청명 놓친 값이래 → 청명을 놓친 값을 치르라는군, 전수조사」. 대사 2,585줄을 다섯 묶음으로 나눠 조사(을/를·이/가·의 등)가 빠져 어색한 줄 146줄을 고쳤다(SAGA·DUOS·BONDS·전투 대화·전투 음성). 망자 장수의 끊긴 말투(소란 등)는 의도라 그대로. 화자·줄 수·뜻·보호 문구·반전 규칙 불변. 사신기.md 동기화(사신기에 없던 전투 음성 5줄 제외, 어긋나 있던 전투 대화 4줄은 게임 문장으로 맞춤).

## 공병 공격력 강화 · 2026-12-15
- 사용자 「공병 공격력이 너무하다, 좀 세게」. 근접 공격 `stats.eng` 17→24(여전히 창병보다 약함), 대포 피해 `ENG_DMG`1.8배(stats.cat[1] 70×1.8, 고지 투석대는 그대로), 포격 간격 `ENG_CD` 5→4초. 설치 시간·사거리·성문 1.6배는 그대로.

## 고지 투석대 강화·턴 시작 소리 없앰 · 2026-12-15
- 사용자 「고지 투석대도 같이 세게」: `FORT_DMG` 1.5→2.7(공병 대포와 같은 1.8배), `FORT_CD` 6→5초.
- 사용자 「다음 턴이 올 때 나오는 기계음 없애」: 새 턴 계획 단계에서 원형 메뉴가 저절로 열리며 menu-open 소리가 났다. SOUND.hook이 pointerdown·keydown 시각(`S.inT`)을 기록하고, openRing 소리는 700ms 안에 사용자 입력이 있었을 때만 낸다(직접 누른 메뉴는 그대로 소리).

## 장수 체력·기병 상향 · 2026-12-15
- 사용자 「기병대가 너무 약하고 장수도 너무 빨리 죽는다」. 측정: 장수는 자기 병종 병사와 거의 같은 체력(운학 83·묵철 182)이었다. `LEAD_HP`5·`LEAD_ATK`1.5·`ldUp(u)`(u.ldB 표시, 군주 hero·적장 boss 제외, 체력 비율 유지)·`ldSync()`(ensureBattleCommanders 끝: 지휘관이면 올리고 지휘관을 잃은 병사는 되돌림). 전투 중 지휘관을 세우는 곳(증원 leader.commander, gcmd·gx 귀왕군 장수, 흑화 장수)도 ldUp. 이전 개별 배율은 바꿈: gcmd ×3/×1.35→ldUp+×1.3/×1.1, gx ×2/×1.2→ldUp, 흑화 ×2.6/×1.4→ldUp+×1.2/×1.1. 레벨·성장(applySagaUnitLevel)은 그 위에 곱한다. 9장 예: 운학 413·묵철 908·단심 1210.
- 기병: 체력 180→220, 수가 적을 때 하한 `horseMass` .55→.85, 기병이 받는 추가 `HORSE_SIDE`1.5→1.2·`HORSE_BACK`1.3→1.1(측면 ×1.8·뒤 ×2.2). 창병 상극·방향 전환 지연·대군 1.7배는 그대로. cavalry-balance 기대값 갱신.

## 튜토리얼 기병 단계 · 2026-12-15
- 사용자 「튜토리얼에 기병 쓰는 법」. TUT_STEPS 본진 다음에 정보 단계 「기병 쓰는 법」(달려와 부딪칠 때 셈·멀리서 찍어 달려가기·옆뒤로 돌아 궁병·창병 정면 피하기), 10단계. 상성 단계 문구를 지금 규칙(창→기병, 기병→궁병·공병, 활은 멀리서 약하게, 정면 절반)으로 고침. tutorial 검사: 기병 단계 화면 안·마지막 step 10.

## 튜토리얼 창병 방패진 단계 · 2026-12-15
- 사용자 「튜토리얼에 창병 정면 방패진 쓰는 법」. 기병 단계 다음에 정보 단계 「창병 정면 방패진」(대기로 세우면 「창진 준비 완료」(braced: spear·order hold·1.2초 정지), 정면으로 달려든 기병 돌격이 꺾임, 움직이거나 옆·뒤를 맞으면 풀림, 길목에 세우기), 11단계. 글이 길면 휴대폰에서 안내 카드가 원형 메뉴에 가려지니 기병 단계 길이 안으로 쓴다. tutorial 검사: 창병 단계 화면 안·마지막 step 11.

## 튜토리얼 방패병 단계·보병 맞부딪힘 효과 · 2026-12-15
- 사용자 「튜토리얼에 방패병 쓰는 법」. 창병 단계 다음 정보 단계 「방패병 쓰는 법」(정면 화살 ×.55, 대기로 세우면 정면 피해 ×.8·사기 손실 ×.6, 궁병 앞에 세워 붙잡기, 옆·뒤 빈틈 주의), 12단계. tutorial 검사: 방패병 단계 화면 안·마지막 step 12.
- 사용자 「보병끼리 부딪힐 때 이펙트를 더 화려하게」. `clashFx(u,t,tag)`(performAttack 근접 명중, slashFx 뒤): 공격자·대상이 모두 `CLASH_FOOT`(shield·spear·eng·hero·boss)일 때, 둘 사이 62% 지점에 fx `clash`(.4초): 가산 흰 섬광·퍼지는 타원 고리·양쪽 teamCol 칼빛 짧은 교차·불티 11(측면·배후·장수 16, 크기 K 1.7/2.3)·흔들림 2/3.5. 같은 squad는 260ms에 한 번(`clashAt`), fx 200개 넘음·화면 밖·동작 줄이기면 없음. `CLASH_ON=false`면 끔. 판정 불변. fx 수명은 계획 중에도 줄어든다(검사에서 그림을 볼 때는 life를 고정).
- 함께 고침: 장수 체력 ×5(LEAD_HP) 뒤 부대 체력 비율에 장수 몫이 커져, 병사가 거의 쓰러져도 「위기 한마디」(barkTick)·「부대 위기」 알림(battleImpactTick)이 나오지 않았다(feel-plus 실패). 두 곳 모두 병사가 둘 이상이면 장수를 뺀 병사 체력으로 35%를 잰다(알림 대상·초점은 그대로 장수). 전멸 판정은 그대로.

## 튜토리얼 궁병 단계 · 2026-12-15
- 사용자 「튜토리얼에 궁병 쓰는 법」. 방패병 단계 다음 정보 단계 「궁병 쓰는 법」(멀리서 쏘지만 약함(MU.bowAll .75), 방패병 뒤, 고지 사거리 +20%, 방패 정면은 화살 ×.55라 옆을 노림, 기병에게 약함), 13단계. tutorial 검사: 궁병 단계 화면 안·마지막 step 13.
- 후속(사용자 「불꽃 튀는 건 괜찮지만 새로 넣은 번쩍이는 연출은 빼라」): fx clash는 불티만 그린다(섬광·고리·교차 칼빛 삭제, 흔들림·간격 그대로).

## 튜토리얼 공병 단계·부대 고를 때 북소리 · 2026-12-15
- 사용자 「튜토리얼에 공병 쓰는 법」. 궁병 단계 다음 정보 단계 「공병 쓰는 법」(싸움이 약하니 앞에 두지 않기, 대기 9초 뒤 대포, 성문·목책에 셈, 움직이면 거둠, 뒤쪽에 두기), 14단계. tutorial 검사 마지막 step 14.
- 사용자 「골랐을 때 신나는 효과음 대신 둥 하고 북 한 번」. 부대를 골라 원형 메뉴가 열릴 때 나던 menu-open(Kenney) 대신 새 합성 북소리 `audio/sfx/drum.ogg/.m4a`(ffmpeg aevalsrc: 62Hz 음정이 떨어지는 사인+배음+짧은 타격 잡음, .55초, 최대 −6dB). SOUND.SFX에 'drum', openRing 후크가 sfx('drum',{vol:.9}). menu-open 파일은 남겨 둠. audio 검사 파일 76·해독 26.

## 군주 대사 격식·전장 채도·성 안 돌바닥 · 2026-12-15
- 사용자 「왕이 친구한테 얘기하듯이 한다. 사극체는 아니어도 격식 있게, 모든 대사가」. 군주(o_hero 청명·서진, ruler:qing/xuan/zhu/bai) 대사 818줄 중 659줄 개정(SAGA·DUOS·BONDS·전투 대화). 자기 신하·병사·연인에게 해라체(「~다/~라/~느냐」), 다른 나라 군주·장수·옛 스승 백륜에게 합쇼체, 해요체·친구 반말·축약(근데·거·잖아)·자네(하게체) 삭제, 사극체 없음. 강현은 해라체 유지(서진에게만 부드러운 반말). 뜻·화자·줄 수·조건·반전 규칙 불변. 사신기.md 동기화(줄 끝 일치로만 바꿔 다른 줄을 건드리지 않음), story-death 기대 문구 갱신. 규칙은 대사 스킬·원칙 문서·CHARACTERS 9절.
- 사용자 「첫째 판 풀밭 채도가 낮다, 덜 희끄무레하게」. `bgSat()`(background() 끝, 귀왕 지역 제외): 전장 배경 캔버스에 채도 `BG_SAT`1.35·대비 `BG_CON`1.05를 한 번 입힌다(ctx.filter, 없으면 화소 계산). 판정 불변.
- 사용자 「성 안 바닥은 녹색이 아니라 돌바닥색」. 성 안 마당 그림 qing-stone 평균색이 녹색(85,136,109)이라, 마당 칠한 뒤 'color' 합성 #9a9180·'multiply' #d8d2c6으로 회갈색 돌바닥으로.
- 사용자 「게임 전체에서 길이 직선이라 어색, 자연스럽게 구불거려야」. 전장 길(`battleRoads`)을 `battleRoads0`(옛 꺾은선)+`curveRoads`로: 60 간격으로 다시 뽑아 진행 방향 옆으로 두 사인 합(진폭 협곡·관문·골짜기 28, 숲 22, 강 40, 그 밖 72, 끝 260 구간은 0으로 줄여 문·보급소와 이어짐)만큼 흔들고, 옮긴 점이 물·절벽·얼음이면 원래 자리, Chaikin 2번으로 매끈하게. 지역·레이아웃·WS·날씨 키로 캐시. 도성(street) 판의 격자 길은 그대로. 길은 그림·소품 배치(nearRoad)에만 쓰여 통행·진군로(battleRoutes)는 불변. `ROAD_CURVE=false`면 옛 직선. 천하도 길은 원래 곡선이라 그대로.
- third-drama 검사(전사 장면 pri3)는 이 작업 전 커밋에서도 실패한다(따로 확인 필요).

## 추격·위기 사건(CHASE) · 2026-12-16
- 사용자 「악당과의 대면, 쫓김, 위기 장면이 너무 없다, 급박한 스토리를」. 블록은 `const GCMD_ON` 앞 「추격·위기 사건」. `CHASE`(장 id → [{t 턴, k 'pursuit'|'cut'|'villain', name, sub, spawn, L 전장 대화, cmd·ctype·flee(악당)}]): c1 마을 뒷길 기습(포위)·c3 청룡 금군 추격대·c5 백호 추격 기병·c7 청룡 금군 추격대·c15 벼랑 위의 매복(포위)·c16 근위대의 포위·x1 북문 안쪽 기습(포위)·x2 망자 도하(추격)·x6 통일파의 습격(백륜). DRAMA·THIRD·ev 턴과 겹치지 않게 골랐다.
- `chaseInit`(formInit의 gxInit 뒤, 튜토리얼 제외)·`chaseRound`(apEndRound 끝, 계획 단계에서 턴마다 하나)·`chaseGo`: pursuit는 우리 중심에서 적 중심 반대쪽 850(막히면 양옆 1000), cut은 군주 둘레 560~760, 모두 본진(baseMain) 950 밖에서 `chaseAt`(지도 안·걸을 수 있는 칸)으로. spawnAt(1,10,…,true)·적 배율 .8~1.6, 전원 order attack·focus 군주·`u.chase`. 붉은 경보(alertBanner, 2.6초 안이면 powerBanner)·dramaShot pri3 뒤 btalk.
- 악당: 그 판에 이미 같은 commander(예: x6 백륜은 원래 통일파 지휘관으로 배정됨)가 있으면 떼어 내고(ldSync) 새 부대 장수에게 붙인다. `maskFloor`.35로 죽지 않고, `chaseTick`(update의 gxTick 뒤)이 체력 40% 아래면 hp0·fled·poof로 물러나며 그 부대를 routSquad, flee 대사. btalkOk는 살아 있는 적 지휘관 id도 허용(백륜 대사가 걸러지지 않게).
- `CHASE_ON=false`면 끔. 저장 불변. 사신기.md 「추격·위기 사건 대화」. `tests/chase-crisis.cjs`(9판×2화면: 처음엔 없음·생성·군주 노림·대화·포위 거리·본진 밖·악당 물러남·다시 안 생김).

## 백륜은 숨은 인물이 아니다·전투 중 장수는 퇴각 · 2026-12-17
- 사용자 「청룡의 신하였던 백륜을 아무도 언급하지 않는 게 어색, 백륜이 휩쓸고 다녔는데 아무도 선왕의 정체를 모른다는 게 어색」. 통일파 우두머리가 청룡 선왕의 옛 참모 백륜이라는 건 처음부터 알려진 사실로 바꿨다. c2 pre 묵철이 칙서 도장 주인을 밝히고 청명이 놀람, c2 post 운학 「원정을 짠 참모가 원정 얘기는 한 번도 안 했다」·묵철이 말을 끊음, c5 pov 강현·c8 pov 연화·x1 post 연백·서진의 언급, c4 둘만의 이야기는 「왜 내 폐위에 도장을 찍으셨는지」로, c9 청명은 「……스승님?」(정체 발견) 대신 첫 대면 「도장을 찍으신 연유부터 듣겠습니다」. 선왕의 최후를 아는 산 사람은 백륜·노헌·(짐작만 하는) 묵철뿐이고, 백륜은 「그분이 망자가 됐다고 말하는 날, 통일을 말하던 입이 다 닫힌다」(c10 휴전 깃발 아래 둘만의 이야기 추가 2줄) 때문에 원정의 끝만은 말하지 않는다. 귀왕=선왕 반전(c9/x6)·「아버지」 규칙 불변. STORY.md 「백륜 = 청명의 스승이자 벗」 정본·사신기.md 동기화.
- 사용자 「전사가 아니라 전투 중엔 퇴각」. hit 사망 분기에서 이름 있는 장수(지휘관·적장·군주, 귀왕군 장수 gcmd/gx·흑화 장수 제외)는 날아가는 몸(fly) 대신 연기와 머리 위 「⚑ 퇴각」, `u.fled=1`. 장면 문구 「○○ 퇴각」·「적장 ○○ 퇴각」·「군주 퇴각」, 패배 안내·HELP·시작 배너도 「퇴각」. 판정(군주가 쓰러지면 패배, 퇴각한 장수는 그 판에서 돌아오지 않음)·저장 불변. 이야기 속 죽음(depart 「전사」)은 그대로. `tests/battle-retreat.cjs`, third-drama 기대 문구 「퇴각」.

## 대사 편집기 · 2026-12-17
- 사용자 「대사 편집기, 내가 직접 수정」→ 웹 편집기(Artifact, 비공개) https://claude.ai/artifact/TadAmVxTBuWV4iLptUaqKr . 고친 줄은 그 Artifact의 저장소 `edits`에 쌓이고, 「대사 편집 반영해」라고 하면 `tools/dialogue-editor/apply.py`로 index.html·사신기.md에 넣는다. 절차는 `notes/2026-12-17_대사편집기.md`. 편집기 원본 `tools/dialogue-editor/index.html`, 데이터 생성 `build.py`+`meta.cjs`. 게임 코드 변경 없음.
- 사용자가 「대사편집기 불러와」라고 하면 다른 작업 없이 편집기 링크 https://claude.ai/artifact/TadAmVxTBuWV4iLptUaqKr 를 바로 출력한다.
- 2026-12-17 첫 반영: c1 대사 20줄(원장 편집). 맞춤법만 손봄(부하들·거예요·침공해 온 거지), 청명 「기대하겠네」→「기대하겠다」(원장 승인). 「서른두 명」을 원장이 지워 뒤 장 단심 줄도 「창고에서 나온 사람들 가족」으로 맞춤(보호 문구에서 제외). 괄호 대사는 원장 뜻대로 그대로.
- 2026-12-17 두 번째 반영: c2 대사 17줄(원장 편집). 띄어쓰기·맞춤법(따라오는 게·두 번 다시·기억해 주세요·없는 건가요·거예요)만 손보고, 운학이 군주에게 하는 말은 합쇼체(하지 않으셨습니다), 비연이 연화를 부르는 말은 「연화 폐하」로 맞춤.
- 2026-12-17 세 번째 반영: c3·x1 대사 26줄(원장 편집). 맞춤법(푸셔야·현무의·오는 것까지·……·듯하군요)만 손보고, 원장 승인으로 c3 청명 「아버지」→「선왕」(9판 전 반전 규칙), 도겸 「제 연구」→「폐하의 연구」, 설화 「말씀대로」 삭제.
- 2026-12-17 네 번째 반영: c4·x2·x3 대사 38줄(원장 편집). 맞춤법·띄어쓰기(동행·닫지 말고·눈앞·쓸쓸할 테니·유효한 거지)만 손보고, 서진의 「난」은 군주끼리 존대에 맞게 뺌. 원장 승인: x3 「팔십 초」를 「조금이면」으로(보호 문구에서 제외), 도겸 「지는 쪽에 설 생각은 없습니다」.
- 2026-12-19 다섯 번째 반영: c4 대사 8줄(원장 편집, 설화·서진·연백·묵철·운학). 오타 둘(어떻게 할지는·약속을)만 손봄. 연백이 묵철에게 하는 말은 반말(「아까 망자 기병 봤나?」)로 맞춰졌다.
- 2026-12-20 여섯 번째 반영: c5 대사 7줄(원장 편집, 설화·강현·비연·단심). 고칠 것 없이 그대로 반영.
- 반영한 줄 표시(원장 지시 2026-12-17): `tools/dialogue-editor/applied.json`에 반영 기록(번호·처음 문장·반영 문장·날짜)을 쌓는다. apply.py가 반영할 때 자동으로 더하고, build.py가 지금 문장이 반영 문장과 같은 줄을 lines.json `done`에 넣어 편집기에 초록 「반영됨 · 처음: …」으로 계속 보인다(「고친 줄만」에도 포함). 그 줄을 다시 고쳐 반영하면 「처음」 문장은 그대로 유지된다.

## 흑철·무진·백륜은 이야기에 나오는 판에만 · 2026-12-18
- 사용자 「백륜이 처음부터 나오는데 청명과 전장에서 만나도 아무 말이 없다」「청명과 싸운 흑철이 서진 쪽에 보스로 나온다, 동시에 어떻게 있나, 그래서 망자군 장수를 여럿 추가했다」. 원인: `FACTION_ROSTERS.gui`(흑철·무진·백륜)가 모든 귀왕군 판의 일반 부대 지휘관으로 배정됐고(c1부터 백륜·무진이 이름표로 나옴), 흑철 적장이 양 갈래 11판·무진 5판이었다.
- `battleRoster(f)`: 전투 지휘관 배정(assignFactionCommander·ensureBattleCommanders)은 귀왕군이면 빈 목록. 인물첩의 FACTION_ROSTERS는 그대로.
- 장 데이터 actor: 흑철 c1·c14·x10, 무진 c15, 백륜 c10·c12·x8만 남기고 나머지는 귀왕군 장수 다섯이 돌아가며 맡는다(c2 담욱·c4 철곤·c6 이령·c8 위창·c11 위창·c13 담욱·x1 철곤·x3 철곤·x4 담욱·x5 철곤·x7 소란·x9 철곤). 같은 판의 GCMD·GCMD_X 장수와 겹치지 않고, 풀려난 뒤 판(이령 c9·소란 c11·위창 c14·철곤 x10·담욱 c16 이후)에는 쓰지 않았다. 정체 공개 전 판은 장 데이터 `boss`에 직책(망자 근위장 등)을 두어 이름을 숨긴다. `bossTitle`은 이야기 판이면 bossLabel을 먼저, 부대 카드 이름도 적장이면 bossLabel.
- `BOSS_TALK`(c1·c10·c12·c14·x8·x10): bossIntroTick의 「적장 ○○ 등장」 장면 뒤 전장 대화(장면이 막히면 바로 대화). 사신기.md 「적장과의 전장 대화」. 저장 불변.
- 검사: cast-deployment가 흑철·무진·백륜이 정해진 판에만 나오는지 확인, battle-retreat는 적 장수가 있는 c3로. third-drama(전사 장면 pri3)는 이 변경 전 코드에서도 같은 곳에서 실패한다.

## ChatGPT 작업 인계·서진 설계도 분기 정리 · 2026-12-19
- ChatGPT가 main에 올린 4커밋(8771378 인계 문서 `notes/청룡전기_현행인계와_드라마개편안.md`, 1a98764·e7a06dc·04c79b4)을 받았다. 대사 약 50줄 개정: 서진 7~10장(실험 강행의 책임 공개, 현무 조정의 북문 증원 보류, 「연구를 다시 열면 병력을 주겠다」는 유혹을 거절, 연백 전사 뒤 책임), 청명 9·10·15·16장(원정 기록 공개, 금군 일부 거부, 15장 단심 말을 끊은 대가, 16장 단심을 돌아보고 부대를 기다림), 선왕이 군령문을 연구해 왕인을 직접 발굴했다는 설정(STORY.md·노헌 대사). x9의 서진–설화 질투 장면(「그 아이보다 못한 왕」)은 조정 증원 딜레마 장면으로 바뀌었다.
- Claude 점검·수정: x8 선택(태운다/품는다) 앞 서진 줄 「설계도는 내가 갖겠다」→「맡는다」, x9 연백 「설계도를 넘기시면」→「강현의 설계를 되살리시면」, x10 설화 「설계도는 아직 품에」를 품은 경우만으로 하고 태운 경우 줄(「재가 됐는데도 조정은…」) 추가(태운 갈래와 모순). 사신기.md 동기화. dialogue-stage·story-death·duo-scenes·battle-drama·gui-commanders·chase-crisis 통과.
- ChatGPT 문서의 공개 주소는 GitHub Pages, 이 저장소의 배포 규칙은 Vercel(spirit-war.vercel.app)이다.
- 2026-12-19 후속(사용자 「다시 넣자」): ChatGPT가 지운 x9 서진 질투 장면(「그 아이보다 못한 왕」, 7줄)을 조정 증원 딜레마 앞에 되살렸다. 마지막 서술만 「그때 현무 조정의 서신이 도착했다」로 바꿔 「조정에서 답이 왔다」로 이어진다. 사신기.md 동기화.

## 몰렸다가 살아나는 전투·청명과 서진의 바닥 · 2026-12-19
- 사용자 「인물들이 물리적으로 몰려 패배·죽음 직전까지 갔다가 구원받는 서사, 청명은 더 처절하게 구르고 서진은 신념·미련이 무너지게. 전투에서도 이미 싸우는 누군가를 구원하거나, 절체절명 순간에 원군이 도착하는 시퀀스」.
- 구원 시퀀스 `RESCUE`(c4 바깥 진지 수비대·x3 들것 호위대·c13 주작 국경 수비대, 블록은 `const GCMD_ON` 앞): `rescueInit`(formInit, t≤1이면 4.2초 뒤)·`rescueRound`(apEndRound)·`rescueGo`: goalSpot(spot)에 우군을 `RESCUE_G`99 무리(우리 지휘 밖, `u.npc`·`npcName`, 체력 ×`RESCUE_HP`2.6·공격 ×`RESCUE_ATK`1.6, 남은 AP로 사거리 안 자동 공격), 둘레 420에 적(×`RESCUE_FOE`.8, `u.resFoe`, 가까운 우군 focus). 붉은 경보·장면·전장 대화. `rescueTick`(update, chaseTick 뒤): 둘러싼 적(퇴각·붕괴 제외)이 없으면 `rescueSaved`(가장 약한 우리 부대 g≥1로 편입·joining·전군 사기 +15), 우군이 전멸하면 `rescueLost`(사기 −12). 표시: 띠(dramaText→`rescueText`), 목표 표식 🆘(goalMarks→`rescueMark`), 임무 창, 이름표 「🆘이름」. tapPick·battleImpactTick은 npc 제외. 도움 없이 두면 2~5턴에 전멸.
- 위기(DRAMA) 부상 `wound`·`lordHp` → `dramaWound`: 포위 시작 때 우리 병사 체력 −wound(하한 20%), 군주 체력 lordHp 이하, 사기 −15. c10·c14 대사에 청명이 화살에 맞아 계단을 구르고·말에서 떨어지는 줄 추가. 새 DRAMA x7(4턴 포위→6턴 청룡 원군, 서진이 불타는 기록실로 달려가다 멈추고 청명이 구함).
- 둘만의 이야기 추가: c10 post 「성벽 계단 아래」(청명·묵철, 쓰러지고 일으켜지는 왕), x7 post 「봉쇄된 연구소 문 앞」(청명·서진, 「계산이 하나도 서지 않습니다」). 사신기.md 동기화(「구원 시퀀스 대화」 절·위기 대화). 저장 구조 불변. `tests/rescue-crisis.cjs`. third-drama는 이 변경 전에도 실패.

## Codex 작업 인계: 귀왕 정체는 혼령곡에서 처음 앎·대사 다듬기 · 2026-12-19
- Codex 커밋 2개(8c6a611·44d21ec)를 받았다. 정본 변경: 선왕은 혼령곡에서 **전사**했고 왕인이 그 몸을 일으켜 귀왕으로 조종했다. 청룡 기록은 「귀왕과 싸우다 전사」(옛 「병으로 붕어」 폐기). 노헌·백륜이 숨긴 것은 왕인 발굴과 원정 목적·원정을 짠 사람이며, **묵철·운학·노헌·백륜 모두 c9·x6 면갑이 갈라질 때까지 귀왕의 정체를 몰랐다**(묵철은 생전 철수 명령까지만 앎, 옛 「짐작했지만 숨김」 폐기). STORY.md·CHARACTERS.md·notes/2026-12-14_귀왕군연표.md·사신기.md 동기화돼 있다. 새 대사에서 묵철·운학이 정체를 미리 알았던 것처럼 쓰지 않는다.
- 44d21ec: 대사 약 40줄 다듬기(되받아치기·군주 하대·지엽적 말 정리, 조건·화자 불변). 확인: index.html·사신기에 「병으로 붕어」 잔재 없음, dialogue-stage·story-death·duo-scenes·battle-drama·gui-commanders·rescue-crisis·chase-crisis 통과.
- 대사 편집기(Version 9)를 다시 만들었다. build.py가 `RESCUE` 구원 시퀀스 대사를 「구원 시퀀스」로 분류(이전엔 기타).

## 배경음악 v2 넷 배치 · 2026-12-19
- 사용자 zip(spirit-war-bgm-v2: 01-normal·02-war·03-urgent·04-sad, 각 64초)을 `audio/bgm/{normal,war,urgent,sad}.ogg/.m4a`(vorbis q3·AAC 112k)로. BGM_DUR 64.
- SOUND.pick: 대화(#vn) normal, `SAD_SCENES`(c9 post·c13 pre/pov·c15 post·c16 pre/post·x7 post·x8 post·x10 post, SAGA와 DUOS 같은 키)에 든 대사면 sad(`sadMap`·`moodOf`가 vnPlay 첫 줄들로 판정, `S.vnSad`), 결과 화면 패배(pendingWin 거짓) sad·승리 aftermath, 전장 계획 단계는 지역 음악(battleTrack, 옛 planning 곡은 출진 준비만), 실행 중 war, `tense`(본진 피습·큰 위기)나 `crisis()`(DRAMA 포위 1~2단계·구원 시퀀스 진행·아군 군주 체력 40% 아래)면 urgent. 옛 town·battle·tension 파일은 남김(호출 없음). tests/audio.cjs 갱신(파일 84·대화·슬픈 장면·작전 지역곡·실행 war·급박·군주 위기·패배 sad).
- 같은 날 후속(사용자 「급박 상황을 줄여, 본진 피습 때 음악 바뀜 없애」): pick은 `crisis()`일 때만 urgent. crisis는 DRAMA 포위 1~2단계와 구원 시퀀스 진행 중뿐(본진 피습·큰 위기의 `tense`, 군주 체력 40% 조건 삭제). 본진 피습 경고음(alert)은 그대로. audio 검사는 본진 피습·군주 체력이 곡을 바꾸지 않음을 확인.

## 청명 동행은 나라마다 한 명·백호 실험은 사로잡은 망자 · 2026-12-20
- 사용자 「백호가 왕인이 없는데 실험은 뭘로? 청명을 따라가는 타 왕국 장수가 너무 많다(인원 제한·같은 병종)」→ 사로잡은 망자·나라마다 한 명 선택.
- c5 `joinAfter:['o_ho','o_sa']`, c8 `joinAfter:['o_hong','o_ha']` 삭제. 청명 장수는 묵철·운학·단심·비연(주작)·은랑(백호) 5명(c9~ 출진 칸 5에 맞음, 방패·활·기병 둘·공병). 호연·사율·홍염·해린은 각 장 sceneCast로 동맹군 장수로서 대사만(partyLines는 로스터에 없는 인물 대사를 거르지 않는다). loadRealm이 청명 갈래 저장의 roster·party에서 네 명을 뺀다. 현무편(x5 홍염·해린, x8 은랑)은 그대로.
- 대사: c5 post 강현이 호연·사율을 공방으로 돌려보내고 「청룡군 곁엔 따로 눈을 붙인다」(→ c6 은랑 감시), c8 post 연화가 홍염·해린을 남문에 남김(군량만 몰래), c10 pre 서술 「연화의 명으로 홍염과 해린도 주작 창병을 이끌고 뒤를 따랐다」 추가. 같은 날 후속(「같이 없는 사람이 대사하면 이상」): 네 사람이 나오는 청명편 장면을 모두 확인. c6(공병 수레 호위)·c7·c8(주작 땅)·c12(백호 공방)·c13(연화가 있는 염산)·c15·c16(연합군)은 그대로 맞고, c9 pre에 「호연·사율은 백호 기병을, 홍염·해린은 주작 창병을 이끌고 연합군에 섰다」, c14 pre에 「네 나라 군이 빙설 아래 모였다. 백호군은 군주 없이 호연과 사율이 이끌고 왔다」 서술 추가. 새 대사를 쓸 때 이 네 사람은 청명 곁 동료가 아니라 자기 나라 군을 이끌고 온 동맹 장수로 쓴다. c5 pov·post: 장치는 사로잡은 망자에게 씌운 굴레, 망자가 굴레를 끊고 기술자를 덮침. 사신기.md·STORY.md(정본 절 추가)·README 동기화.

## 호연 전사·강현의 운명 정리 · 2026-12-20
- 사용자 「강현의 운명 정리, 백호 쪽 부하도 죽는 사람이 나와야」→ 호연 선택. c16 pre: 장치에서 불꽃 → 「호연이 먼저 닿았다. 강현을 끌어안고 장치에 등을 돌렸다. 장치가 터졌다」 서술, 호연 「이번엔 안 늦었습니다. 보셨지요?」(c14 「이번엔 안 늦겠습니다」 회수), 강현 「바보 같은 놈. 왜 등을 돌렸느냐」, 강현이 먼저 숨지고 호연 「사율…… 강변은 너 혼자 가. 늦지 말고」, 사율이 둘을 백호 깃발로 덮음. 그 뒤 호연 대사는 사율·은랑으로(c16 post 5·21~24, 둘만의 이야기 「백호 깃발 아래」는 은랑과 사율). 현무편 설화·은랑의 전언, 청명편 두 결말(사율과 은랑이 공방을 닫음, 강현과 호연을 나란히 묻음) 갱신. 호연은 청명 로스터에 없어 depart 처리는 하지 않았다. 사신기·STORY·CHARACTERS 동기화.
- 2026-12-20 CHARACTERS.md 운학·단심 항목을 지금 게임에 맞게 다시 썼다: 운학은 흑수 편지 배신→c10 폭로→c12 화해·공개 기록→부고를 지는 생존자, 「폐하」·합쇼체, 정체를 미리 몰랐음. 단심은 기병(벽뢰 기병대), c15 말을 끊긴 대가→c16 묵철의 방패로 청명을 막다 전사·운학의 고백을 마지막에 허락. 대사 수는 전체 합계(운학 156·단심 102줄).

## 승리 결과 화면 환호 · 2026-12-22
- ChatGPT 시험본(origin/audio/stadium-cheer-preview의 cheer-close.mp3) 중 가까운 환호를 `audio/sfx/cheer.ogg/.m4a`(끝 .8초 페이드)로. SOUND.SFX에 'cheer', showResult 후크가 승리면 reward 뒤 .35초에 cheer(vol .85), 패배는 그대로 gate-thud. 출처 표시 `audio/sfx/LICENSE-cheer.txt`(Gregor Quendel, CC BY 4.0 — 빼면 안 됨), README 효과음 줄. 먼 환호(cheer-distant)는 쓰지 않음. 같은 날 확인: ChatGPT의 병사 함성·무기 타격음(audio/battlefield-foley)은 main에 합쳐졌다가 그 쪽에서 되돌림(ba57301), 지금 게임에 없음. tests/audio.cjs 파일 86·해독 27·승리 환호.
- 2026-12-22 후속(사용자 「소리 설정 창에 출처 넣어」): #sndpanel 아래 작은 줄 `small.credit` 「승리 환호: Gregor Quendel (CC BY 4.0) · 효과음 일부: Kenney (CC0)」. audio 검사가 출처 줄을 확인. 이날 ChatGPT 쪽 새 작업은 없음(battlefield-foley는 되돌린 상태, stadium-cheer-preview는 이번에 반영).

## 현무 3장 총공격·12턴 · 2026-12-22
- 사용자 「무진(=서진) 3장은 적들이 일제히 총공격해야지, 아무것도 안 하고 8턴 다 간다. 12턴으로, 적도 총공격」. x3 `survive` 80→144(12턴), brief·사신기 「12턴 동안 적의 총공격을 버텨라」, `ev` 4턴 정예(북)·6턴 서 측면·7턴 동 측면·9턴 남 배후·11턴 정예(북)를 포위전(siege) 1~3턴 증원 뒤에 더함.
- 장 데이터 `allin:1` → formInit(`ALLIN_ON`, false면 끔): 적 일반 부대 전부(적장·호위 고리·잠든 부대 제외)를 tag 'allin'으로 묶고 원래 tag의 행진 event를 지운 뒤 1초에 본진 앞(baseMain y−300)으로 진격하는 event 「적 총공격」. 측정(아군 가만히): 2턴 아군 500 안 적 9→29, 5턴 26→45. 저장 불변.
- 같은 날: all-goals의 지키기 검사가 x7(12-19 추가된 DRAMA 포위 4턴)에서 전장 대화로 멈추고(paused) 포위 증원이 지점을 덮어 실패하던 것(이번 변경 전부터)을 고침: 턴마다 events·nextWave를 비우고 지점 900 안의 새 적을 치우며, 전장 대화가 열리면 btalkStop. 게임 코드는 그대로.

## 진지 공격대·포위전/버티기 총공격 · 2026-12-22
- 사용자 「보스 부대를 뺀 나머지 적 중 대기하며 수동적으로 반응하는 적의 1/2은 능동적으로 아군 진지를 노리게, 포위전·버티기 판은 미친 듯이 몰아치게」. formInit: `ALLIN_ON`·`PRESS_ON`. 적장·적장 호위 고리(boss-ring)·호위·잠듦·매복·잠행 제외(`ok`).
- `battleCfg.crazy`=c.allin 또는 form siege 또는 c.survive(버티기): 그 적 전부 tag 'allin'으로 묶고 원래 tag 행진 event를 지운 뒤 1초에 진격 event 「적 총공격」. 증원 간격 26초(포위전 34·일반 max(46,…)보다 짧게), shaken에서 적(side 1) 사기 손실 ×.6.
- 그 밖(야전·야습·튜토리얼 제외): hold 중인 적 부대를 본진에서 가까운 순으로 골라 인원 절반쯤(≤62%)을 `u.press`·tag 'press', 1초에 진격 event 「진지 공격대」. 남은 부대·관문 수비대는 그대로. rush 판(c2 부두)은 rush 태그를 빼고, 목적지는 부두 지점.
- 진격 목적지: 아군 정문(door) 앞 200, 없으면 본진 앞 300(부두 판은 부두). 본진 안쪽을 목적지로 하면 관문 뒤에서 길을 못 찾아 멈췄다.
- 적 관문은 적만 통과: `FOE_GATE_OUT`. fortBlocked가 살아 있는 `fence:'door'`를 막힘으로 보지 않고, doorFill이 그 둘레를 `foeGrid`(FINE)·`foeCellG`(길찾기 칸)에 표시해 walkSide!==1이면 walkable·findPath가 막는다(우리 정문 doorGrid의 거꾸로). buildBlock의 cellOK 계산은 walkSide=9(양쪽 정문 모두 열림)로 하고, 실제 통행은 walkSide별로 막는다. separateUnits와 이동 뒤 walkable 되돌림도 그 유닛의 walkSide로 판정(전에는 0이라 관문에 들어선 적을 밖으로 밀어냈다). 목책(wall)은 그대로 양쪽 막힘.
- enemyAmbushInit은 press·allin 부대를 매복으로 옮기지 않는다.
- 측정(아군 가만히 4턴): c3·c9 관문 판도 진지 공격대 전원 관문을 나옴, 26판 진격 비율 약 절반(포위전 전부).
- 검사: gate-pass(절반 진격·남은 수비대 반격은 전진 거리 100 이상도 인정), crowd-pathing은 PRESS_ON=false, big-map은 유닛 편별 walkable, battle-drama는 대화 상자 등장 애니메이션이 끝난 뒤 잰다. walk-facing·third-drama는 이 작업 전 커밋(58da791)에서도 실패한다(따로 확인 필요).


## 실패하던 검사 3개 정리 · 2026-12-22
- third-drama: 장수 퇴각 장면 검사가 `hit(u,u.hp+999)`로 쳤는데 장수 체력 ×5·방어 보정 뒤로 49 남아 쓰러지지 않았다(게임 문제 아님). `hit(u,1e9)`로.
- walk-facing: 검사 머리말에 쓴 대로 맞아서 밀린 0.3초(`kbT`)를 실제로 빼고, 대상을 보며 감싸 도는 유닛(`wrap`, 의도된 규칙)도 뺐다. 진지 공격대로 접전·감싸기가 늘어 좌우 불일치 1.71%·최장 3.7초였던 것이 0.77%·0.8초.
- real-device-flow: 다른 검사와 동시에 돌리면 멈춤 합 8초로 실패, 단독으로는 2.2~2.5초로 통과. 게임 변경 없음. 이 검사는 반드시 혼자 돌린다.

## 대화 중 인물이 순간 바뀌던 것 · 2026-12-23
- 원인: vnShow가 줄마다 무대 인물을 대본 순서로 다시 줄 세워, 새 화자가 끼면 남아 있는 인물끼리 자리가 바뀌었다(전체 대화에서 345번). 그 자리의 img는 src를 바꾸면 새 그림이 불러질 때까지 이전 인물 그림을 그대로 보여 주고 등장 애니메이션까지 다시 돌아, 「잠깐 다른 인물로 바뀌었다 돌아오는」 것처럼 보였다.
- `vnSlots(cast)`(vnStageCast 결과를 받음, `VN.slots`에 지난 배치): 군주 시점 leftActor는 왼쪽 고정, 무대에 남는 인물은 지난 자리 그대로, 새 인물만 빈자리로. 자리 이동은 3인 무대가 2인으로 줄며 가운데 뒤 자리가 사라질 때만(5번). vnActor는 src를 바꿨는데 아직 안 불러졌으면 `.vn-load`(투명)로 숨겼다가 load/error 뒤 등장 애니메이션. `tests/vn-slots.cjs`.
- 같이 고친 낡은 검사: dialogue-stage의 버티기 초 기대값 [80,90]→[144,90](x3 12턴), vn-novel은 c16 첫 서술 줄 수를 데이터에서 셈.

## 플레이 테스트 보고 수정 · 2026-12-25
- 보고서(1920×945 크롬): 지형 세로 줄무늬, 튜토리얼 과다, 글씨 겹침·잦은 카메라 전환·라벨 잘림, 그래픽 버튼 「끔」, 배포본 관리자 메뉴, 보고서 중복, 오타 확인. 공모전 기간이라 출시·스토어 UI는 넣지 않는다. 아트·전투 판정·음악/효과음은 그대로.
- 줄무늬: 헤드리스(소프트웨어 렌더)에서는 재현되지 않았다. 지면 층 캐시(`groundLayer`)가 카메라가 움직이는 매 프레임 화면 크기 캔버스를 다시 굽고(배경 2400 그림의 삼각형 조각 확대 포함) 그 캔버스를 다음 프레임에 붙이는 구조라, GPU 캔버스가 굽기 도중 상태를 잃으면 깨진 캐시가 다음 계획 단계(화면을 다시 구울 때)까지 남을 수 있었다. 지금은 키가 바뀌는 동안(`GL_SETTLE`160ms)은 캐시 없이 화면에 바로 그리고, 멈춘 뒤에만 캐시를 쓰며, 같은 화면이어도 `GL_REFRESH`1초마다 다시 굽는다. 캐시·배경 캔버스의 contextlost/contextrestored에서 캐시를 버리고 배경을 다시 그린다. 결과 확인: 방향키 연속 이동·미니맵 점프·실행 중 적 부대 붕괴 세 경로 모두 줄무늬 검출 0.
- 튜토리얼 10단계(`TUT_STEPS`): 고르기 → 공격(`tutAutoWait`: 나머지 부대 apMark 후 바로 실행 확인, 본진 턴 메뉴 생략) → 12초 실행 → 첫 교전 → 이동과 대기 → 병종 카드(`TUT_CARDS`·`tutCards`, #hmodal) → 본진 → 필살기 → 승리 조건. `tutStage`가 가장 가까운 적 일반 부대를 군주 위쪽 430으로 옮겨 1턴에 교전(`TUT.stage`). 안내 상자는 왼쪽 아래(`tutPlace`가 계획 막대·미니맵 단추와 겹치지 않게 bottom 계산). 글 1,033자 → 534자.
- 글씨: `fxTextLayout`(fx 그리기 직전)이 dmg·impact·tagpop·flank를 160칸으로 묶어 자리당 `TXT_CAP`3, 우선순위 피해 > 사기(`txtPri`) > 그 밖, 종류별 고정 높이 `TXT_OY`와 같은 종류 쌓기 `TXT_STEP`(f.oy, 글씨만 옮기고 고리는 그대로). `SYS_CUE`에 걸리는 combatCue는 전장에 띄우지 않고 `cardCue`로 부대 카드 상태 칸에(3초), 선택 부대 이름표의 진행 상태(squadActionStatus)도 카드로 옮겼다. `vClamp`가 text·outlineText·정문 이름표를 화면 안으로 민다.
- 카메라: 소리 창 「카메라」 자동 클로즈업/전장 전체 보기(`CINE_AUTO`, localStorage `spiritwar-autocam`, `camSet`/`camUI`). 끄면 cineEvent 없음, dramaShot·첫 장면 선회는 `shotStill()`(동작 줄이기와 같은 경로: 띠·글씨만). CINE_GAP 3.5→6초, 쿨다운 6→9초.
- 그래픽 버튼: SOUND.panelSync·클릭 연결이 `.tg` 전체를 소리 켬/끔 단추로 다뤄 그래픽 버튼 글씨를 「끔」으로 덮었다 → `.tg[data-k]`만, 동기화 뒤 gfxUI.
- 관리자 메뉴: `ADMIN_TOOLS.enabled`는 localhost·127.x·0.0.0.0·[::1]에서만 참(`/*ADMIN_LOCAL*/` 표식), build/dist.mjs가 배포본에서 무조건 false로 바꿔 넣는다(실패하면 빌드 중단).
- 보고서 2쪽 중복: c1·c2·x1·튜토리얼에서 3번(단심)과 4번(빈 남는 칸) 부대 이름이 둘 다 「벽뢰 기병대」라 같은 마지막 기록을 두 줄로 보였다. apReport가 장수·병사·명중 없는 빈 부대를 빼고 같은 이름은 한 줄만.
- 오타 「적어 누겠습니다」: 코드에는 「적어 두겠습니다」(장수 한마디)로 이미 맞다. 바꾸지 않음.
- 검사 `tests/playtest-fixes.cjs`, `tests/tutorial.cjs` 새 흐름(1턴 교전·안내 상자가 고른 부대를 가리지 않음·병종 카드·글 700자 미만).
- 이 작업 전 커밋(cbfd169)에서도 실패하는 검사(따로 확인 필요): battle-forms(원군 합류·회복), cine-alarm(슬로우모션 뒤 시간), recruit-join, plan-focus, rhythm(배치), waves-defense. 동시 실행 부하에서만 실패: faction-trail·game-speed·select-focus·vn-intro(단독 통과). real-device-flow 단독 통과.

## 화공 불길을 빛무리로 · 2026-12-25
- 사용자 「불 효과를 2d 그림보다 빛무리의 연속처럼」. `drawStratFlames`의 불꽃 도형(2차 곡선)·연기 원을 없애고, `FIRE_GLOW`(64px 방사 그라데이션 캔버스 셋: 흰빛·주황·붉은빛, 처음 한 번 만듦)를 가산 합성(lighter)으로 겹쳐 그린다. 불 한 곳에 점 f.r/20개, 점마다 바닥 붉은 빛 하나와 빛무리 4개(동작 줄이기 2)가 차례로 피어올라 흰빛→주황→붉은빛으로 식으며 작아지고 흔들리며 오른다. 불티 2개(동작 줄이기면 없음). 시간은 performance.now라 계획 중에도 일렁인다. `drawStratGround`의 불 바닥은 진한 테두리 두 줄을 없애고 가산 합성 부드러운 빛(반지름 f.r×1.15)으로. 피해·번짐·바람·저장 불변.

## 물길도 빛무리로 · 2026-12-25
- 사용자 「쏟아지는 물도 빛과 같은 느낌으로」. `WATER_GLOW`(64px 방사 그라데이션 둘: 흰 청록·청록)·`waterGlow(i0,i1,j0,j1,fast)`(drawFlow 끝): 물 표면 위에 가산 합성으로 칸마다 청록 빛(깊을수록 크고 밝게, 일렁임, 최대 420칸)을 겹치고, 빠른 물살(옛 흰 선)은 흐름을 따라 흘러가는 흰 빛 알갱이 2개+번짐(동작 줄이기 1개·정지)으로. 평면 수공 원(drawStratGround floods)은 바탕을 옅게 하고 가운데 빛무리·바깥으로 퍼지는 빛 고리 셋·퍼져 나가는 빛 알갱이 14개(동작 줄이기 6개·정지). 시간은 performance.now. 물길 계산·피해·밀림·저장 불변.

## 필살기 빛무리·성벽이 먼저 맞는 본진 · 2026-12-25
- 사용자 「필살기 이펙트도 빛무리 느낌으로」. `ultFx(k,x,y,s)`(ULT_GLOW=false면 옛 pfx): fx `uglow`(1.6초, upright 목록)를 drawDropFx 첫머리 `drawUglow`가 가산 합성으로 그린다: 땅에 퍼지는 타원 빛(`glowSprite(색)`, 64px 캐시)·옅은 고리·가운데 빛기둥·잇달아 피어오르는 빛무리 18×s개(처음 20%는 흰 심지). 색 `ULT_COL`(bolt 청록·slam 금·heal 초록·volley·parry·crit·poofgui 보라), 효과음은 `ULT_SND`로 옛 pfx와 같다. resolveSpell(군주 필살기)과 ultEffect(장수 필살기)의 pfx를 모두 ultFx로. 동작 줄이기면 빛무리 6개·작게.
- 사용자 「본진 공격이 의미 있나, 항상 100%, 성벽 부서지는 정도를 보여주고 성벽이 부서진 다음에 본진 피해」. `KEEP_SHIELD`·`baseWalls()`(정문 포함 아군 성벽)·`baseBreached()`(하나라도 hp≤0)·`wallPct()`·`keepGuard(k)`(본진에 가장 가까운 적 쪽 성벽). hit 첫머리: 아군 본진(baseMain)이 맞는데 뚫리지 않았으면 그 피해를 keepGuard 성벽이 대신 받고(성벽 ×WALL_DMG 그대로) 본진 위에 4초에 한 번 「🛡 성벽이 막는 중 · 성벽 n%」. 금 간 성벽·정문 위 `wallBar`(막대+「성벽/정문 n%」, 3D 성벽의 옛 작은 % 글씨는 지움). 본진 창 #baseinfo는 「성벽 n%」·「본진 n%」 막대 둘, 본진 피습 경보·안내는 뚫리기 전 성벽 %, 뒤엔 본진 %. 턴 끝 띠는 본진 피해가 없으면 성벽 피해를 「성벽 내구도 n%」로. 패배 조건(본진 hp 0)·저장 불변. turn-ribbon 검사는 성벽 내구도도 인정.

## 망자 기병대장 기마 연출 · 2026-12-25
- 위창(o_wic)은 청명 4·9·14장과 현무 4장에서 기존 기병 부대를 이끈다. 전장에서는 characters/illust/dir/wichang/의 네 방향을 쓰고, 이동 위상에 따라 말 다리의 앞뒤를 나눠 움직인다. 그림을 불러오는 동안과 ?pixel=1에서는 기병 기본 그림을 쓴다. 대화와 인물첩에서는 기존 전신화를 쓴다.

## 새 배경음악 셋: 대전투·음모·평화 · 2026-12-26
- 사용자 zip(spirit-war-grand: 01-battle·02-conspiracy·03-peace, 각 96초)을 `audio/bgm/{grand,conspiracy,peace}.ogg/.m4a`로. 전투·음모 원본이 약 −26 LUFS라 loudnorm I −17(vorbis q3·AAC 112k). BGM_DUR 96.
- SOUND.pick: 12초 실행 중 `grandFight()`(장 데이터 big·huge·final, c3·c6·c9·c12·c15·c16·x3·x6·x9·x10)면 grand, 그 밖 war. 대화는 `vnMood`(vnPlay 후크): `sadMap`이 장면별 'sad'(SAD_SCENES)·'conspiracy'(`CONSP_SCENES` c2 pre·c3 pov·c5 pov·c8 pov·c10 pre/post·c12 pov·x1 post·x8 pre/pov, 슬픔이 우선)를 돌려주고, 해당 없으면 제목이 「둘만의 이야기」·「인연」으로 시작하면 peace, 아니면 normal. tests/audio.cjs 파일 92·음모·평화·대전투 확인.
- 2026-12-26 후속(두 번째 zip spirit-war-final): 01~03은 지난 곡과 같은 곡(평화는 소리 상관 .985, 전투·음모는 다시 믹싱한 것)이라 넣지 않고, 새 곡 05-battle-fierce-bright(88초)만 `audio/bgm/fierce.ogg/.m4a`(loudnorm I −17). 12초 실행 중 `fierceFight()`(battleCfg.crazy=적 총공격 판(allin·포위전·버티기) 또는 기세 총공격 rhy.allOut 중)면 fierce, 그다음 grand, 그 밖 war. 급박(crisis)이 가장 먼저. audio 검사 파일 94.

## 화공 약화 · 2026-12-26
- 사용자 「화공이 너무 강하다, 범위는 좁게 위력은 약하게」. stratTick 앞 상수: 반경 `FIRE_R`150(옛 210)·번진 불 `FIRE_R2`125(옛 180), 0.5초마다 최대 체력 `FIRE_DMG`3.5%(옛 7%)·장수 `FIRE_LEAD`1.2%(옛 2.5%), 번짐 `FIRE_GEN`2대(옛 4)·전체 `FIRE_MAX`6개(옛 14)·번지는 거리 `FIRE_STEP`150(옛 190), 지속 12초(옛 15)·번진 불 9초(옛 11), 숨은 부대 `FIRE_HIDDEN`2배(옛 3). 우리 화공·적 화공(foeFireRound) 공통. README 동기화.

## 호송 수레 멀리·느리게·세 번 사고, 적 둑은 한 턴 기다림 · 2026-12-27
- 사용자 「수레 호위는 목적지를 멀게, 속도 느리게, 자주 멈추게, 뭘 하기도 전에 끝난다」. 측정(적 없음·곁에 아군): c8 22초·c6/x9 약 47초였다. `escortDest(g)`: 본진→goal.to 방향으로 그 거리×`CART_FAR`1.5(최소 `CART_MIN_D`2600×WS), 지도 가장자리 300 안, 적장에게서 `CART_BOSS_GAP`750 밖이 될 때까지 당김. spawnCart의 dest·출발 방향과 goalState.spot(도착 표식)이 같은 함수. stats.cart 속도 52→30. 사고 `CART_MIS_AT`[.8,.55,.3](남은 길 비율, 수레마다 세 번, `u.misN`)·`CART_FIX`8→10초. 결과 c8 60초(약 5턴)·c6/x9 약 2분(약 10턴). cart-mishap 검사(첫 사고 .7~.9·세 번).
- 사용자 「적이 둑을 점령하면 한 턴만 기다려, 아군에게도 터뜨릴 기회」. flowTick의 적 둑 판단: 적이 둑 380 안에 처음 온 시각 `d.foeT`(떠나면 0)부터 `DAM_FOE_WAIT`=AP_TURN 동안 터뜨리지 않고, 처음 올 때 주황 배너 「⚠ 적이 둑을 점령 · 한 턴 뒤 터뜨린다」·둑 위 작은 글씨·클로즈업 pri2. water-flow 검사에 기다림 확인. README 동기화.

## 진지 공격대 줄임 · 2026-12-27
- 사용자 「적이 너무 공격성이 강하다」→ 진지 공격대만 줄이기 선택. `PRESS_K`1/3(옛 절반)·`PRESS_MAX`.45(옛 .62)·`PRESS_AT()`=AP_TURN×2−1(옛 1초, 2턴이 끝난 뒤 출발). 나머지는 제자리 수비. 포위전·버티기 총공격(crazy)·추격·포위 기습·증원은 그대로. 측정(아군 가만히 5턴, 본진 1500 안 적): c3·c9 0, c5·x4 5. README 동기화. battle-forms(야습 경보 뒤 모두 깸)는 이 변경 전에도 실패.

## 기병 내구력·장거리 돌격 강화 · 2026-12-27
- 사용자 「기병이 너무 약하다, 내구력이 심하고 멀리서 부딪힐 때 더 피해」. `stats.horse` 체력 220→300, 기병이 맞을 때 추가 `HORSE_SIDE`1.2→1.1·`HORSE_BACK`1.1→1(측면 ×1.65·뒤 ×2). 돌격 충돌 계수를 상수로: 멀리서 달린 돌격(run≥170) `CHG_F`4.2(옛 3.2)·`CHG_B`4(옛 3, 뒤 총 ×8), 짧은 재돌격(run 60~170) `RUSH_F`2.1(옛 1.6)·`RUSH_B`2(옛 1.5). chargeLabel은 계수×방향으로 계산. 창진 저지 .3·창병 상극·대군/소수 배율·방향 전환 지연은 그대로. 옛 수치 검사(matchups·cohesion-flanks)는 시작 때 옛 값, movement-cavalry·cavalry-balance 기대값 갱신. README 동기화.

## 수공 파란 구슬 효과 끔 · 2026-12-28
- 사용자 「수공효과에서 파란색 구슬 효과는 지워」. `WATER_ORBS=false`: drawFlow 끝의 waterGlow(물길 칸마다 겹치던 청록 빛무리·빠른 물살의 흰 빛 알갱이)를 부르지 않고, 평면 수공 원의 퍼져 나가는 빛 알갱이 14개도 그리지 않는다. 물 표면 색 덩어리·수공 원 바탕과 퍼지는 빛 고리·가운데 빛무리는 그대로. true면 되살림. 판정·저장 불변.

## 돌격 음악 교체 · 2026-12-29
- 사용자 「돌격 때 음악이 너무 평화롭다, 경쾌하고 격렬하게」. 분석: fierce.ogg(88초)는 평화 곡 peace와 주파수 분포 상관 .97로 사실상 같은 곡(템포 약 89·고음 적음)이었다. SOUND.pick에서 기세 총공격 중·총공격 판(allin·포위전·버티기)의 곡을 `FIERCE_TRACK`('urgent', 136bpm·가장 밝고 타격 많음)으로. fierce 파일은 남김(호출 없음). 급박(crisis)도 같은 곡. tests/audio 기대값 갱신.


## 대전투 음악도 급박으로 · 2026-12-29
- 사용자 「대전투 곡도 격렬한 걸로」. grand(분당 약 60박·저음 위주)도 평화롭게 들려 SOUND.pick의 넓은 판·대규모 판·최종장(grandFight) 실행 곡을 `GRAND_TRACK`('urgent')로. grand 파일은 남김(호출 없음). 이제 전장 실행 곡은 평소 war, 그 밖(대규모·총공격·기세·위기) urgent. tests/audio 기대값 갱신.

## 새 전투 곡 「격전」(clash) · 2026-12-29
- 사용자 「격렬한 새 전투 곡 하나 더」(vidIQ 음악 생성 25크레딧, 동양풍 타이코·현악·얼후·금관 150박, 87초)+「초반에 빰빰만 빼자」. 첫 7.47초(타격 뒤 끊기는 도입)를 잘라 마디(1.6초)×48 = 76.8초, loudnorm I −17, `audio/bgm/clash.ogg/.m4a`. BGM_DUR clash 76.8, `GRAND_TRACK`='clash'(넓은 판·대규모 판·최종장 실행 곡). 총공격·기세·위기는 그대로 urgent. tests/audio 파일 96.

## 빛과 그림자 통일 되돌림 · 2027-01-01
- 사용자 「난잡하다」로 bd3273c(지역별 해·땅 그림자·화면 색·3D 모델 조명)를 전부 되돌렸다. 같은 방식의 그림자·색 보정을 다시 넣지 않는다.

## 동작 그림 연결 준비(요청 13) · 2027-01-01
- 사용자 그래픽 일신 제안 중 ④(인물 동작 그림). 그림은 ChatGPT·Codex 몫이라 요청서(ART_REQUESTS 요청 13, 영어 지시서 `art-requests/request-13-brief.md`)와 게임 연결만 먼저 했다. 지금 화면은 그대로다.
- `characters/actions/manifest.json`({soldier|walk|atk:{이름:{방향:{n,m:[발x,발선y,몸 위y 비율]}}}}, 지금 `{}`)을 `loadActionFrames`(loadDirArt에서)가 읽어 `ACT.soldier/walk/atk`에 넣는다. 병사 공격 3장은 drawUnitArt의 걷기 분기 앞(`atkFrameOf`, 진영색 tinted), 장수 공격 3장·걷기 4장은 `illustOf`가 `illustFrame`으로 골라 `drawIllust`가 `drawActFrame`(몸 높이=h×ILLUST_BODY, 발 기준, 반전 상쇄)으로 그린다. 공격 프레임은 attackAnim(.68초)의 진행 비율(`atkIdx`), 걷기는 stp. 공격이 걷기보다 먼저. 귀왕 망자군 병사 전용 그림은 그 분기가 먼저라 동작 그림을 쓰지 않는다.
- 그림이 오면 `python3 tools/action-frames.py <폴더>/*.png`: 시트를 칸으로 나누고(흰 배경은 unwhite) 공통 상자로 자른 뒤 가장 낮은 칸 높이를 몸 높이 384px로 맞추고 발 x를 재서 `characters/actions/<kind>/<이름>/<방향>-<n>.webp`와 manifest를 쓴다. index.html은 고치지 않는다. 넣은 뒤 전장에서 크기·발 위치를 눈으로 확인한다.
- `tests/action-frames.cjs`(가짜 프레임: 병사 공격 순서·실제 그리기, 장수 걷기·공격 우선). walk-facing은 이 변경 전에도 실패(깜박임 .216 > .2, 따로 확인 필요).

## 동작 그림 적용(요청 13) · 2027-01-01
- ChatGPT가 `art/request-13-soldier-attacks` 브랜치로 보낸 188장(병사 공격 20·장수 공격 84·장수 걷기 84, `art-requests/request-13-actions/`)을 `tools/action-frames.py`로 648장(`characters/actions/`, 8.7MB)으로 넣었다. 시트 칸 너비가 제각각이라 도구는 투명한 세로 틈으로 칸을 나누고(운학처럼 지팡이 틈이 있으면 좁은 틈부터 합침), 칸마다 발 x·발선을 같은 자리에 맞춘 한 크기 캔버스로 만든다. 크기는 같은 방향 정지 그림과 「몸 높이」(폭이 가장 넓은 줄의 35% 이상인 줄 맨 위~발, 창·칼 같은 가는 부분 제외)가 같게 m[2]를 정한다(병사 정지 그림은 전체 높이=h, 장수는 ILLUST_META 머리~발). 저장 크기 몸 높이 병사 130·장수 190px, webp 품질 76·알파 60.
- 게임은 부팅 때 manifest만 읽고(`ACT.man`), 그 병종·장수가 처음 그려질 때 `actReq`로 그 인물 네 방향 프레임만 받는다(`actGet`·`actHas`). 받기 전에는 지금 그림(코드 걸음·내밀기). 기병 장수도 걷기 그림이 생겨 hasWalk가 참(코드 도약 작게).
- illust-leaders 검사는 옛 코드 걸음을 재므로 시작 때 ACT.man·맵을 비운다.

## 전장 그림은 필요한 만큼만·전투 준비 한 번 · 2027-01-01
- 사용자 「무대 그림 불러오는 게 너무 느리다, 게임 시작 중에 불러와지는 듯」+「공격 모션이 안 보인다」. 측정(실기기 흉내: webdriver 숨김·20Mbps·CPU 4배 느림, c2): 전투 하나 시작에 24.3MB를 받아 지형 그림이 11.5초 뒤에야 다 왔고, 전투 준비 계산이 2.2초였다.
- 받는 양: HD 지형은 그 판 지역 종류 묶음만(`hdWant(t)`·`hdThemeOf(place)`·`HD_SHARED` 공용은 늘, 귀왕 지역 gui-*·그 밖 qing-*), prepareBattlefield와 openChapter에서 부른다(부팅 때 reset의 prepareBattlefield는 battleAssets.done 전이라 받지 않음). 바닥 질감 `loadBattleGroundArt(kinds)`는 forest·field+그 판 설정(city·hall·sand)만. 장수 일러스트는 `illReq(n)`로 나오는 인물만(`castPreload`: 출진 준비 때 편성+군주, 전투 배치 뒤 지휘관·군주·적장), illustOf가 없으면 요청. 병사 걷기 `loadSoldierWalk(type)` 병종별, 망자군 병사 그림은 귀왕 적이 그려질 때만(`loadGuiSoldier` 한 번). 동작 그림은 castPreload가 전투 시작 때 그 병종·장수만 미리 받는다(첫 공격부터 보이게; 전에는 첫 공격 순간에야 받기 시작). 지형 그림 fetchPriority high, 병사 걷기·효과 시트 low. 자동 검사 브라우저(navigator.webdriver)에서는 예전처럼 전부 받는다(검사가 전부 있다고 가정).
- 전투 준비 한 번: prepareBattlefield가 기억 키를 계산한 뒤에 battleRegion을 바꿔, 키의 레이아웃이 옛 지역 것이라 reset에서 같은 지형(buildBlock·background)을 또 만들었다. 키 계산 전에 battleRegion을 먼저 바꾼다.
- 결과(같은 조건): 전투 시작 24.3→16.8MB, 지형 그림 11.5초→약 4.5초, 전투 준비 2.2→1.2초, real-device-flow 긴 멈춤 합 약 250ms. 귀왕 망자군 병사는 전용 그림이라 동작 그림이 없다(코드 움직임 그대로).
- real-device-flow 기대값: 출진 준비 뒤 장수 그림 3~10명(예전 10명 이상).

## 첫 턴 빨리감기 끔·걸음 느리게·귀왕 동작 그림 준비 · 2027-01-01
- 사용자 「첫 턴에 왜 갑자기 빠르지」: 적이 멀면 저절로 2.5배속이 걸리던 자동 빨리감기(FF_AUTO)를 1로 껐다(let, lite-play 검사는 2.5로 켜서 확인). 수동 「⏩ ×2」는 그대로.
- 사용자 「발이 너무 빨리 움직여 어색」: 걸음 위상 stp의 한 걸음 거리를 병사 13→28·장수 19→42·기병 20→42·장수 기병 26→52로(걷기 그림 프레임·코드 다리 흔들기·발 먼지가 모두 이 값을 따름). 그림이 바뀌는 간격이 약 2.2배 길어졌다.
- 사용자 「귀왕 쪽도 동작 그림」: 그림은 ChatGPT 몫이라 요청 14(`art-requests/request-14-brief.md`, 망자군 4병종×4방향 공격 3장·걷기 4장)를 쓰고, 연결을 먼저 했다. manifest 종류 `guiatk`·`guiwalk`(병종 이름), drawUnitArt의 망자군 분기가 공격·걷기 프레임을 먼저 쓰고 없으면 지금 그림, hasWalk는 guiwalk가 있으면 참, castPreload가 귀왕 판 적 병사 프레임을 미리 받는다. `tools/action-frames.py`가 `gui-<병종>-<방향>-attack|walk.png`를 받는다(몸 높이 130, 정지 그림 characters/soldier-gui 기준). `tests/gui-action.cjs`.
- walk-facing의 방향 깜박임(.216>.2)은 이 변경 전부터 실패.

## 귀왕 망자군 동작 그림 적용·공격 잘 보이게 · 2027-01-01
- ChatGPT가 `art/request-14-gui-actions`로 보낸 32장(`art-requests/request-14-gui-actions/`)을 병합하고 `tools/action-frames.py`로 `characters/actions/guiatk|guiwalk/<병종>/` 112프레임. 창병 공격은 창대를 수평으로 찔러 몸 높이를 작게 재서 약 1.15배 크게 나와, 도구의 `SCALE_FIX{('guiatk','spear'):.87}`로 줄인다(다시 돌려도 유지). gui-soldier 검사: 망자군도 걷기 프레임이 있다(hasWalk 참).
- 사용자 「공격 모션이 있어도 티가 안 난다」: 공격 3장을 고르게 나누던 것을 준비 24%·타격 50%·마무리 26%(`ATK_CUT`)로 바꿔 때리는 그림을 오래 보이고, 내미는 거리 14→`ATK_LUNGE`24·위 7, 타격 순간 크기 ×(1+`ATK_POP`.18, 세로 .6배), 근접 칼자국(slash) 반지름 32→46(강타 46→64)·굵기 6→9·수명 .22→.3초. 판정·공격 시간(.68초) 불변.

## 배후 증원 2배·버티기 판 총대장 진군·공성대장 보스 정리 · 2027-01-01
- 사용자 「뒤에 적들이 나타날 땐 지금의 2배, 버티기는 일정 시간 뒤 적 총대장이 진군, 공성대장 설명이 나오는데 다른 애가 보스인 어색함 해결」.
- `REAR_MUL=2`: waveEvent가 남쪽(배후, dir s)에서 오는 증원(배후 기습대·보급 습격대·장 데이터 ev의 rear)의 병력을 2배로, `rear:1` 표시. launch는 배후 증원이면 적 병력 상한(room)을 그 병력만큼은 허용한다. 추격 사건(CHASE pursuit, 뒤에서 쫓아옴)도 2배.
- `BOSS_MARCH=.5`: 버티기 판(c.survive, 지금 x3·x5)은 버티기 시간의 절반(x3 72초·x5 45초)에 적장과 호위 고리를 tag 'bossgo'로 묶어 진지(정문 앞)로 진격시킨다(「적 총대장 진군」 배너·클로즈업). formInit의 총공격·진지 공격대와 같은 go().
- c4·x1 보스를 철곤(망자 공성대장)으로: 대화·전장 대화가 공성대장을 강조하는데 적장은 소란(군수장)·위창(기병대장)이었다. 장 데이터 actor/boss를 o_chg·「망자 공성대장」으로 바꾸고, gcmdInit은 GCMD 장수가 그 판의 적장(actor)이면 일반 부대에 같은 장수를 또 세우지 않고 적장 유닛에 gcmd 장면(see·half·down)을 붙인다(bossIntroTick의 「적장 등장」 장면은 생략, 중복 방지). 측면 장수 GCMD_X(c4 위창·x1 이령)는 그대로.

## 같은 적은 한 곳에만·판이 지날수록 성벽 공성 강화 · 2027-01-01
- 사용자 「같은 적이 청명·서진에 동시에 못 나오게, 판이 지날수록 적이 성벽을 잘 부숴 지원하러 가거나 아군 한 부대를 주둔시켜야만 하도록」.
- 연대기 순서로 귀왕군 장수 등장을 점검: 같은 봄에 벌어지는 c1(버들골)과 x1(현무 북문)에 이령·철곤이 양쪽 다 나왔다. c1 측면 장수 GCMD_X 철곤→담욱(망자 근위장, c2 적장으로 이어짐), x1 측면 장수 이령→소란(망자 군수장, x4로 이어짐), x1 pre의 「궁병대장」 서술을 일반 궁병으로. 이제 이령은 청명편(c1·c6·c9)만, 철곤은 현무 북문 전선(x1·c4·x3)과 현무편 뒤쪽. 같은 장소·같은 사건의 연속 판(c4→x3, c6→x4, c8↔x5, c9=x6, x7→c11)은 같은 전선으로 본다. c14 빙설과 x10 귀왕성의 흑철·담욱은 퇴각 뒤 도성으로 물러난 것으로 둔다. 사신기.md 동기화.
- `sagaProg()`(CHRONICLE 안 위치 0~1)·`siegeMul(u)`: hit이 아군 keep 구조물(성벽·정문·본진·시설·망루)이 받는 피해에 ×(1+`WALL_GROW`2×진행)을 곱한다(첫 판 ×1·마지막 ×3, 성벽 ×WALL_DMG·공성 ×3은 그대로). `baseGuarded()`(.5초 캐시, 본진 `GUARD_R`700 안에 합류 중이 아닌 아군 병사)이면 ×`GUARD_K`.45. 진지 공격대 비율도 ×(1+`PRESS_GROW`.6×진행)(상한 .6/.7). 성벽 피격 안내에 「수비대 있음/없음」, 임무 창 특징에 「적 공성 피해 ×n · 본진 곁에 부대를 두면 ×0.45」. 판정 외 저장 불변.

## 장수 성향(맷집·기동·공격·기습) · 2027-01-01
- 사용자 「같은 병종이라도 맷집이 강한 타입, 이동력이 강한 타입, 공격력이 강한 타입, 기습에 강한 타입」. `BENTS`{tank 맷집형 체력×1.25·gDef×.9·공격×.9, swift 기동형 이동×1.2·체력×.92, fierce 공격형 공격×1.2·체력×.9, shadow 기습형 기습·매복·배후 피해×1.35·concealR×.8}, `HERO_BENT`(같은 병종끼리 다르게: 기병 단심 맷집·비연 기동·호연 공격, 궁병 운학 기습·설화 공격·해린 기동, 방패 묵철 맷집·연백 공격, 공병 은랑 공격·사율 기동·도겸 기습, 창 홍염 맷집), `LORD_BENT`{qing 공격형, xuan 맷집형}, `heroBent(id)`·`bentTag`. applySagaUnitLevel 끝에서 이야기 전투(battleCfg.campaign.saga)만 그 장수 부대 전원에 `u.bent`와 배율. attackDamage 끝·concealR이 shadow를 본다. 적 장수에는 없음. `BENT_ON=false`면 끔.
- 표시: 장수 창 머리·`.gr-bent` 줄(높이 ≤500이면 줄 숨김·머리 한 줄 말줄임), 장수 목록 카드 「병종 · 성향」, 편성 카드 아이콘(≤380px 숨김, title에 설명). 옛 수치 검사 growth-shop-beacon·front-reach는 시작 때 BENT_ON=false. 저장 불변.

## 출진 칸 일찍 늘림 · 2027-01-01
- 사용자 「전투 참여 인원을 좀 일찍 늘려줘, 수비와 후방도 해야 하니」. slots(군주 뺀 장수 수): c2·c3·c4 3→4, c5 3→5, c6·c7·c8 4→5, c11(야습) 3→4, x6 4→5, x7(야습) 3→4, x8 4→5. 각 장 시점에 합류한 장수 수 안에서 최대. 현무편 x1~x5는 동료가 셋(설화·연백·도겸)이라 3 그대로(새 합류 인물을 넣지 않음). battle-forms 야습 칸 기대값 4(이 검사의 「경보 뒤 모두 깸」은 이전부터 실패).

## 현무편 초반 동행·장수 쓰러짐 흔들림 · 2027-01-01
- 사용자 「현무편 초반에도 합류 인물 넣어서 부대 늘려줘」. 새 인물 없이 청명편과 겹치지 않는 구간만 골랐다(연대기 순서 c1 x1 c2 [c3|x2] c4 x3 c5 c6 x4 c7 x5 c8): 호연은 c5·c6 전, 사율은 c6 뒤~c9 전이 비어 있다. x1 `join:['o_ho']`(강현이 망자를 산 채로 잡아 오라고 보냄) → x3 `back:['o_ho']`「백호로 귀환」(사로잡은 망자를 서량 공방으로 가져감 = c5 장치 사고의 망자). x4 `join:['o_sa']`(강현이 협곡 길 안내를 맡김) → x5 `back:['o_sa']`(연합군 기병을 데리러 백호로, c9·x6에 백호 기병을 이끌고 옴). x1~x5 slots 3→4(현무편 1장부터 5부대). 대사 14줄 추가(x1 pre 3·x3 pre 1·x3 post 5·x4 pre 3·x5 post 2), sceneCast에 o_ho/o_sa. 사신기.md 동기화.
- loadRealm 현무 저장 보정을 일반화: 완료한 장의 join·joinAfter를 채우고 back으로 떠난 인물은 roster·party에서 뺀다.
- 사용자 「장수가 죽거나 전선 이탈할 땐 화면 흔들면서 슬로모션」. `downJolt(u)`(shotDown 첫머리, `DOWN_JOLT=false`면 끔): 지휘관·군주·적장·귀왕군 장수가 쓰러지거나 퇴각하면 카메라 설정(CINE_AUTO)과 상관없이 흔들림 14(군주·적장 20)·실행 중이면 느린 동작 1.2초(1.6초). 동작 줄이기면 없음. 판정·저장 불변.

## 출진 창 오류·청명과 현무의 맞대결은 장수 둘 퇴각 · 2027-01-01
- 사용자 화면 제보(출진 준비 창): 같은 「장수」 단추 둘 → 「? 도움말」(openHelp(0))·「장수 목록」. 안개 판에서 계절 날씨(봄 안개)와 짙은 안개가 겹쳐 「🌫 짙은 안개 · 시야 좁음」 하나로. 편성 카드는 이름 옆 성향 아이콘(`.pk-b`)·「병종 · Lv」·특성 이름(`.pk-t`) 각 한 줄, 줄바꿈·자간 벌어짐 없이 말줄임. 「장수 4/4」가 군주를 빼고 세어 카드 5장과 달랐던 것 → `S.party.length+1`/`c.slots+1`「(군주 포함)」, 초과 안내도 군주 포함 수.
- goal `heroes`(c3·x2, 「현무/청룡 장수 2명 퇴각」): `goalInit`이 `heroSpread()`(적 장수 부대끼리 `HEROES_GAP`900 안이면 가장 먼 일반 부대와 자리를 맞바꿈, 적장 호위 고리 제외)로 떼어 놓고 `goalState.heroIds`(적장 뺀 이름 있는 적 장수)를 기록, `heroDowns()`가 살아 있지 않은 수를 센다. 적장 격파로는 끝나지 않음. 목표 표식 ⚔. c3 연백·설화가 113 거리로 붙어 있던 것 → 약 2500. brief·운학 대사·사신기 동기화. battle-goals·all-goals 검사 갱신.

## 지형 경계 부드럽게·그린 아이콘·손그림 효과 연결 · 2027-01-02
- 사용자 「그래픽 일신」 제안 중 2(이모지→그린 아이콘)·3(손그림 효과)·4(지형 경계). 2·3은 그림 요청서와 연결만, 4는 코드.
- 4: `SOFT_EDGE`(false면 옛 32칸 네모 칠). HD·설정 지역 배경에서 `softGrid()`(150×150 칸의 terrainAt)로 `softFill(c,kind,pat,col,alpha,G)`가 plain·bamboo 칸 가면을 400px로 부드럽게 늘린 뒤 값 잡음(`softNoise`)으로 경계를 불규칙하게 하고 2400 캔버스에서 바닥 무늬를 destination-in으로 칠한다. 길(path)은 둥근 끝·넓은 옅은 그늘 세 겹(도성 제외). `groundDecals(c,setting,R,G)`: 지형 경계 칸과 battleRoads 양옆에 풀 덤불·자갈·들꽃(사막은 자갈만, 도성·궁 안 없음, 물·절벽·관문길·습지 제외). 사막 판의 길 테두리가 녹색 팔레트(P.shadow·pathDark)로 그려지던 것을 갈색으로. 판정·통행·저장 불변. 배경 만들기 약 +80~180ms(헤드리스).
- 2: `ICO`(이름→이모지 50개)·`loadIcons()`(부팅 때 `icons/manifest.json` 이름 배열만 읽음, 지금 `[]`)·`icoStart`/`icoSwap`(MutationObserver가 글자 속 그 이모지를 `<img class="ico">`로, canvas·입력칸·select 제외)·`drawIco(e,x,y,size)`(goalObjs 전장 목표 표식). 요청서 ART_REQUESTS 요청 15·`art-requests/request-15-brief.md`, 넣기 `tools/icons-pack.py <폴더>`(96px webp·manifest 갱신).
- 3: `fx/paint/manifest.json`(지금 `{}`)에 있는 PFX 키는 loadPfx가 `fx/paint/<키>.webp`로 바꾸고(`PFX_PAINT`, 옛 시트가 늦게 와도 덮지 않음) drawPfx가 부드럽게·`m.sc` 배율로 그린다. 요청서 요청 16·`request-16-brief.md`, 넣기 `tools/fx-paint.py <폴더>`(칸 나눔·여백 자르기·기준점·옛 크기 맞춤 sc).
- `tests/art-hooks.cjs`(가짜 그림으로 아이콘 교체·다시 씀·전장 아이콘·효과 시트·부드러운 경계 판정 동일).

## 그린 아이콘·손그림 효과 적용(요청 15·16) · 2027-01-02
- ChatGPT의 `art/request-15-16`(원본 `art-requests/request-15-icons/` 50장, `request-16-fx/` 10장)을 병합. `tools/icons-pack.py` → `icons/*.webp` 50개(96px, 392KB)·manifest, `tools/fx-paint.py` → `fx/paint/*.webp` 10개·manifest.
- 효과 원본 중 poof·poofgui·slam은 칸 전체에 거의 흰 연무가 불투명하게 깔려 있어 전장에서 흰 네모로 보였다. fx-paint.py가 칸마다 ① `dewhite`(밝고 채도 낮은 색의 알파를 걷음, 앞쪽 절반 프레임은 가운데 섬광 보존) ② `feather`(타원 가장자리 흐림 + 옅은 알파 걷기, `HAZE` 문턱) ③ 시트 전체 뒤에 옅은 어두운 번짐(밝은 땅에서도 보이게)을 굽는다. 원본을 다시 받으면 같은 도구로 다시 만든다.
- 게임: 손그림 효과는 옛 도트용 어두운 고리(`PFX_READABILITY`·drawImpactMark)를 그리지 않고, 크기는 manifest sc × `PAINT_SC`1.3.

## 아이콘이 메뉴 규칙에 걸려 생긴 검은 띠·세로로 길어진 카드 · 2027-01-02
- 사용자 「전투 중 가운데 블랙박스, 일부 메뉴가 세로로 길쭉」. 원인: 아이콘을 `<span class="ico"><i>이모지</i></span>`로 바꿔 넣었더니 기존 CSS의 자식 태그 규칙이 걸렸다. `#letterbox i`(큰 장면 위아래 검은 띠, position absolute·left/right 0·검정)가 큰 장면 글씨 속 이모지의 `<i>`를 화면 가로 검은 띠로 만들었고, `#production.bw .trainrow span{display:block}`·`.card span` 등이 아이콘을 줄마다 쪼개 충원 카드가 세로로 길어졌다(휴대폰 350→428px).
- 아이콘은 이제 기존 CSS가 모르는 전용 태그 `sw-t`(줄 묶음, inline)·`sw-i`(그림, inline-block 1.2em)·`sw-e`(숨은 이모지 글자, 글자 크기 0)로 넣고, 크기·배경·위치를 !important로 고정한다. 새 CSS를 쓸 때 `sw-*` 태그를 겨냥하지 않는다. 숨은 이모지 글자는 남아 있어 textContent·검사는 그대로. art-hooks가 큰 장면 띠·충원 카드에서 아이콘 모양이 그대로인지 확인한다.
