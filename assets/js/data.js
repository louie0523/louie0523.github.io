/* =========================================================
   사이트 데이터 — 관리자 페이지(admin/)에서 편집하거나 직접 수정하세요.
   이미지 경로는 사이트 루트(index.html 위치) 기준입니다.
   마지막 저장: 2026. 12. 14. 오전 10:40:03
   ========================================================= */
window.SITE = {

  /* 프로필 · 연락처 · 소셜 링크 */
  profile: {
    "name": "벨로",
    "nameEn": "BELLO",
    "role": "Unity Game Developer",
    "email": "louie07230723@gmail.com",
    "avatar": "Image/profile.jpg",
    "since": 2024,
    "socials": [
      {
        "id": "youtube",
        "label": "YouTube",
        "url": "https://www.youtube.com/@bellow3270"
      },
      {
        "id": "github",
        "label": "GitHub",
        "url": "https://github.com/louie0523"
      },
      {
        "id": "instagram",
        "label": "Instagram",
        "url": "https://www.instagram.com/bellocitygames/"
      },
      {
        "id": "itch",
        "label": "itch.io",
        "url": "https://bellocity.itch.io"
      }
    ],
    "secret": "위 위 아래 아래 왼쪽 오른쪽 왼쪽 오른쪽 B A!",
    "burgerCount": 23,
    "affiliation": ""
  },

  /* 메인 상단 대표작 (projects의 id). 첫 번째가 가장 크게 표시 */
  featured: [
    "random-br",
    "private-detective-v",
    "human-farm"
  ],

  /* 데브로그 시즌 (최신 시즌이 위). 로그는 날짜로 자동 분류 */
  seasons: [
    {"id":2,"name":"Season 2","title":"랜덤 초능력자 배틀로얄","start":"2026.06.01","desc":"대회 시즌을 마치고 돌아왔습니다."},
    {"id":1,"name":"Season 1","title":"Baldo Master","start":"2026.01.01","end":"2026.05.31","desc":"2D 액션 게임 Baldo Master를 중심으로 거의 매일 작업을 기록한 첫 시즌입니다. 중간에 게임잼 2회에 참가했습니다. \n대회 참여러 공백기가 길어져 시즌을 나눴습니다."}
  ],

  /* 수상 — level: national > contest > regional > school / tier: gold silver bronze excel merit */
  awards: [
    {"level":"national","year":2026,"event":"전국기능경기대회","field":"게임개발 직종","result":"동메달","tier":"bronze"},
    {"level":"national","year":2025,"event":"전국기능경기대회","field":"게임개발 직종","result":"장려상","tier":"merit","project":"national-2025"},
    {"level":"contest","year":2026,"event":"청강게임대전","field":"게임 공모전","result":"우수상","tier":"excel"},
    {"level":"regional","year":2026,"event":"부산 기능경기대회","field":"게임개발 직종","result":"금상","tier":"gold","project":"busan-2026"},
    {"level":"regional","year":2025,"event":"부산 기능경기대회","field":"게임개발 직종","result":"은상","tier":"silver","project":"busan-2025"},
    {"level":"school","year":2024,"event":"교내 전공실기 대회","field":"게임 개발 동아리","result":"금상","tier":"gold","project":"stygian-road"}
  ],

  /* 게임잼 */
  jams: [
    {"date":"2026.05","event":"월별 게임잼 26년 5월","theme":"128x128","result":"출품","project":"private-detective-v"},
    {"date":"2026.01","event":"웨루 게임잼 26년 1월","theme":"연쇄반응","result":"출품","project":"blood-chain"},
    {"date":"2025.12","event":"월별 웨루 게임잼 25년 12월","theme":"겨울","result":"출품","project":"john-snow"},
    {"date":"2025.07","event":"청강하이게임잼","theme":"협동","result":"아이디어상","project":"gunner-rider"},
    {"date":"2025.02","event":"웨루 게임잼 3R","theme":"설계도","result":"3R 진출 · 팀","project":"turn-and-tact"},
    {"date":"2025.01","event":"웨루 게임잼 2R","theme":"노 텍스트","result":"패자부활 3R 진출","project":"be-not-afraid","highlight":true},
    {"date":"2025.01","event":"웨루 게임잼 1R","theme":"직선","result":"2R 진출","project":"straight-line-slash","highlight":true},
    {"date":"","event":"'개웃겨서 도티 낳음' 대회","theme":"","result":"출품","project":"dotty"}
  ],

  /* 프로젝트 — status: dev | paused | done / dim: 2D 3D Web UGC */
  projects: [
    {"id":"please take this survey","no":20,"status":"done","dim":"3D","year":2026,"title":"Please take this survey","desc":"당신은 1번부터 99번까지의 방 중 하나에서 깨어납니다.\n\n눈앞의 컴퓨터에는 설문조사가 띄워져 있고, 복도 어딘가에는 무언가가 돌아다니고 있습니다.\n\n그것이 당신의 방을 찾아내기 전에, 설문조사를 끝까지 완료하세요.","tags":["Unity","3D","Horror","URP"],"dev":"#","link":"https://bellocity.itch.io/please-take-this-survey","period":"2026.12.7 ~ 2026.12.13","sub":"설문조사형 공포게임","long":"🎧 소리가 가장 중요한 게임입니다. 헤드폰이나 이어폰으로 플레이해 주세요.\n\n⏱ 플레이 시간: 약 10분\n\n[ 조작법 ]\n\n· 마우스 클릭: 화면 속 물체를 보거나, 모니터의 설문에 응답\n\n· S / Space: 뒤돌기\n\n· 우클릭 / ESC: 시점 나가기\n\n· 시작 컷신: Space 또는 클릭으로 다음, ESC로 건너뛰기\n\n━━━━━━━━━━━━━━━━━━━━\n\n이 아래는 게임 로직 설명입니다.\n\n어렵게 느껴질 때만 참고하세요!\n\n\n\n\n\n\n\n\n\n━━━━━━━━━━━━━━━━━━━━\n\n[ 방 ]\n\n· 1~99번 방은 실제로 복도에 늘어선 물리적인 위치입니다. 번호가 가까운 방일수록 가깝습니다.\n\n· 방마다 조명 색과 벽 재질이 다릅니다. 시작할 때 보여주는 내 방 정보를 잘 기억해 두세요.\n\n· 일부 방은 잠겨 있어, 그것이 문을 여는 데 시간이 더 걸립니다. 당신의 방도 잠겨 있습니다.\n\n[ 의심 ]\n\n그것은 방마다 '의심도'를 쌓고, 의심이 높은 곳부터 찾아갑니다.\n\n· 그것이 3칸 이내에 있을 때 마우스 클릭 소리를 내면 의심이 쌓입니다. 가까울수록 많이 쌓입니다.\n\n· 미스매치 감지기의 알림음도 그것에게 들립니다.\n\n· 설문에서 방의 조명, 번호, 벽 재질을 묻는 질문에 사실대로 답하면 그것이 그 정보를 학습합니다.\n\n몇 개는 거짓말로 답해서 엉뚱한 방으로 유도하는 것을 추천합니다.\n\n· 멀리서 다른 방 문이 부서지는 소리가 들린다면, 당신의 거짓말이 통했다는 뜻입니다.\n\n· 처음 잠시 동안은 의심이 천천히 쌓입니다.\n\n[ 위험 신호 ]\n\n· 모니터가 지지직거리고 숨소리가 들린다면, 그것이 당신의 문 앞에서 귀를 기울이고 있는 것입니다.\n\n아무것도 하지 마세요.\n\n· 걷던 발소리가 갑자기 멈췄다면, 그것이 멈춰 서서 듣고 있는 것입니다.\n\n이때는 더 먼 곳의 소리까지 들으니 주의하세요.\n\n· 문 앞에서 소리를 들켰다면, 그것은 떠난 척하고 조용히 다시 돌아올 수 있습니다.\n\n[ 미스매치 감지기 ]\n\n· 다음 경우 미스매치가 쌓입니다.\n\n- \"방금 질문에 거짓으로 응답하셨습니까?\" 질문에서 거짓말이 들킨 경우\n\n- \"방금 소리를 들으셨습니까?\", \"조명이 꺼졌던 것을 눈치채셨습니까?\" 같은 질문에 사실과 다르게 답한 경우\n\n· 3번 쌓이면 경보가 울리고, 그것이 곧장 당신에게 달려옵니다.\n\n· 13문항 연속으로 미스매치 없이 응답하면 하나가 줄어듭니다.\n\n[ 캡-챠 ]\n\n· 이상한 답을 고르거나 너무 빨리 문항을 넘기면 캡-챠가 뜰 수 있습니다.\n\n· 사진에서 이상한 부분을 모두 골라 주세요.\n\n· 캡-챠를 너무 많이 받으면… 당신이 사람인지 의심받게 됩니다.\n\n[ 후반부 ]\n\n· 시간이 지나고 설문이 진행될수록 그것은 점점 빨라지고 예민해집니다.\n\n· 막바지에는 분노해서 주변 방문을 닥치는 대로 열며 다닙니다.\n\n· 마지막에는 당신의 방 번호를 직접 묻습니다. 어떤 번호를 고르든, 그것은 그 방으로 달려갑니다.\n\n[ 그 밖에 ]\n\n· 죽으면 사망 사유가 표시됩니다. 다음 판에 참고하세요.\n\n· 다시 시작하면 방 번호와 방 정보가 새로 정해집니다.\n\n· 아직 테스트 중인 기능이지만, 설문 응답에 따라 엔딩 장면이 조금씩 달라집니다.","img":"Image/project20.png","main":true},
    {"id":"random-br","no":19,"status":"dev","main":true,"dim":"3D","year":2026,"period":"2026 ~ 주력 개발 중","title":"랜덤 초능력자 배틀로얄","sub":"1인칭 카툰 배틀로얄 · 멀티플레이 · 가제","img":"Image/project-br.png","desc":"죽을 때마다 초능력이 무작위로 바뀌는 1인칭 카툰 배틀로얄입니다.","long":"죽을 때마다 초능력이 무작위로 바뀌는 1인칭 카툰 배틀로얄입니다. '영혼'이 상점 재화이면서 동시에 승리 조건이라, 써서 강해질지 모아서 이길지 계속 고민하게 만드는 것이 핵심입니다. 기획부터 네트워크까지 혼자 개발하고 있습니다.","points":["재화이자 승리 조건인 *소울\"을 모아야 합니다!","사망 시 강력하고 조커적인 초능력이 무작위로 배정됩니다!","8~12인의 난장판 배틀로얄!"],"tags":["Unity 6","URP","Photon Fusion 2","Multiplayer","FPS"],"dev":"devlogs.html?project=%EB%9E%9C%EB%8D%A4%20%EC%B4%88%EB%8A%A5%EB%A0%A5%EC%9E%90%20%EB%B0%B0%ED%8B%80%EB%A1%9C%EC%96%84","devLabel":"개발 일지","link":"#","pendingLabel":"공개 예정","logKey":"랜덤 초능력자 배틀로얄","fdColor":"blue"},
    {"id":"Project_P","no":18,"status":"paused","dim":"2D","year":2026,"title":"Project P","desc":"실시간 턴제 게임과 ai 기반 스킬 생성 게임","tags":["Unity","2D","Unity 6","AI","Turn","Action"],"dev":"#","link":"#","period":"2026.07.13 ~ 2026.08.07","sub":"실시간 턴제와 ai 기반 스킬 생성","pendingLabel":"비공개","logKey":"프로젝트 P","fdColor":"grey"},
    {"id":"parallax","no":17,"status":"done","dim":"2D","year":2026,"title":"Parallax","desc":"시점을 바꾸며 소코반 류 퍼즐을 클리어 하는 게임입니다!","tags":["Unity"],"dev":"#","link":"#","main":true,"sub":"시점을 바꾸는 2d 퍼즐 소코반 게임","pendingLabel":"공개 예정","logKey":"Parallax","award":"청강게임대전","awardTier":"bronze","jam":"우수","fdColor":"blue"},
    {"id":"private-detective-v","no":16,"status":"done","dim":"2D","year":2026,"period":"2026.05.01 ~ 05.03","title":"Private Detective V","sub":"게임잼 출품작 · 탐정","img":"devlog/Thumb/42.gif","jam":"게임잼 출품","desc":"3일간의 게임잼에서 기획, 일러스트, 인트로 컷씬까지 직접 작업한 탐정 게임입니다. 완성했지만 현재 빌드는 비공개입니다.","tags":["Unity","Cutscene","Game Jam"],"dev":"devlogs.html?project=Private%20Detective%20V","devLabel":"개발 일지","link":"#","pendingLabel":"빌드 비공개","logKey":"Private Detective V","fdColor":"red"},
    {"id":"baldo-master","no":15,"status":"paused","dim":"2D","year":2026,"period":"2026.01 ~ 05 · 일시 중지","title":"Baldo Master","sub":"2D 액션 · 발도","img":"devlog/Thumb/41.gif","desc":"'발도'를 핵심 액션으로 한 2D 액션 게임입니다. 증강, 상점, 보스 패턴, 컷씬 시스템을 직접 설계했습니다. 지금은 배틀로얄 개발에 집중하기 위해 잠시 멈춘 상태입니다.","tags":["Unity","2D","Action","Cinemachine","LuaFlow"],"dev":"devlogs.html?project=Baldo%20Master","devLabel":"개발 일지","link":"#","pendingLabel":"개발 일시 중지","logKey":"Baldo Master","imgPoster":"devlog/Thumb/41.still.webp","fdColor":"blue"},
    {"id":"random-arena","no":14,"status":"done","dim":"Web","title":"RANDOM ARENA","img":"Image/project14.png","desc":"사다리타기나 룰렛, 너무 단순하지 않으신가요? 그런 분들을 위해 만들었습니다!","tags":["Web","Vibe Coding","Tool"],"pendingLabel":"빌드 종료","link":"#","dev":"#"},
    {"id":"busan-2026","no":13,"status":"done","dim":"3D","year":2026,"title":"2026 부산 기능경기대회","img":"Image/project13.png","award":"부산 금상","awardTier":"gold","desc":"부산 기능경기대회 게임개발 기획서를 기반으로 제작한 3D 슈팅 게임입니다.","tags":["Unity","3D","Shooting","Competition"],"dev":"#","link":"https://bellocity.itch.io/2026busangigang"},
    {"id":"blood-chain","no":12,"status":"done","dim":"2D","year":2026,"period":"2026.01.23 ~ 01.27","title":"Blood Chain","img":"Image/project12.png","jam":"테무산 게임잼","desc":"캐릭터끼리의 조합을 맞춰 최대한 연속적인 콤보를 만드는 2D 오토 배틀러 게임입니다.","tags":["Unity","2D","Auto Chess","Combo"],"dev":"dev/dev12.html","link":"https://bellocity.itch.io/blood-chain","logKey":"Blood Chain","fdColor":"red"},
    {"id":"john-snow","no":11,"status":"done","dim":"3D","title":"존 스노우의 완벽한 크리스마스 이브","img":"Image/project11.png","desc":"크리스마스 이브에 완벽한 하루를 만들기 위해 고군분투하는 존의 3D 병맛 스토리 게임입니다.","tags":["Unity","3D","Comedy","Story"],"dev":"dev/dev11.html","link":"https://bellocity.itch.io/johnsnowsperpectday","fdColor":"blue"},
    {"id":"hsr-arena","no":10,"status":"done","dim":"UGC","title":"붕괴: 스타레일 영웅 대난투","img":"Image/project10.png","desc":"원신의 '별바다 세계'로 제작한, 붕괴: 스타레일 요소를 ARPG 형식으로 구현한 유즈맵입니다. 게임 UID: 16338722770","tags":["Use Map","Miliastra Wonderland","Fan Game"],"dev":"dev/dev10.html","link":"#","pendingLabel":"게임 내 UID로 플레이","fdColor":"blue"},
    {"id":"dotty","no":9,"status":"done","dim":"2D","title":"순풍순풍 도티낳기","img":"Image/project9.png","jam":"도티 낳음 대회","desc":"'개웃겨서 도티 낳음' 대회 출품작으로, 도티를 낳아 저출산을 극복한다는 컨셉의 2D 병맛 클리커 게임입니다.","tags":["Unity","2D","Comedy","Clicker"],"dev":"dev/dev9.html","link":"https://bellocity.itch.io/soonpungdottyclickergame","fdColor":"green"},
    {"id":"national-2025","no":8,"status":"done","dim":"3D","year":2025,"title":"2025 전국기능경기대회","img":"Image/project8.png","award":"전국 장려상","awardTier":"merit","awardLevel":"national","desc":"전국기능경기대회 게임개발 기획서를 기반으로 제작한 3D 농장 게임입니다.","tags":["Unity","3D","Farm","Competition"],"dev":"#","link":"#","pendingLabel":"빌드 비공개","fdColor":"green"},
    {"id":"gunner-rider","no":7,"status":"done","dim":"3D","title":"Gunner & Rider","img":"Image/project7.png","desc":"한 명은 쫓아오는 적을 처리하는 거너, 한 명은 말을 조종하는 라이더로 나눠 플레이하는 3D 협동 게임입니다.","tags":["Unity","3D","Co-op"],"dev":"dev/dev7.html","link":"https://bellocity.itch.io/ridder-gunner","jam":"청강하이게임잼","fdColor":"grey"},
    {"id":"human-farm","no":6,"status":"done","dim":"3D","title":"인간농장","sub":"3D 공포 · 스토리","img":"Image/project6.png","desc":"나폴리탄 괴담과 조지 오웰의 '동물 농장'에서 영감을 받아 제작한 3D 공포 게임입니다.","tags":["Unity","3D","Horror","Story"],"dev":"dev/dev6.html","link":"https://bellocity.itch.io/humanfarm"},
    {"id":"busan-2025","no":5,"status":"done","dim":"3D","year":2025,"title":"2025 부산 기능경기대회","img":"Image/project5.png","award":"부산 은상","awardTier":"silver","desc":"부산 기능경기대회 게임개발 기획서를 기반으로 제작한 3D 어드벤처 게임입니다.","tags":["Unity","3D","Adventure","Competition"],"dev":"#","link":"https://bellocity.itch.io/adventure250410","fdColor":"green"},
    {"id":"turn-and-tact","no":4,"status":"done","dim":"2D","year":2025,"period":"2025.02.09 ~ 02.14","title":"Turn & Tact!","img":"Image/project4.png","jam":"웨루 게임잼 3R","desc":"탑뷰와 사이드뷰를 번갈아 가며, 각 뷰의 다른 요소를 이용해 스테이지를 클리어하는 2D 퍼즐 게임입니다.","tags":["Unity","2D","Puzzle","Top View","Side View"],"dev":"dev/dev4.html","link":"https://superjoy.itch.io/turnandtact"},
    {"id":"be-not-afraid","no":3,"status":"done","dim":"2D","year":2025,"period":"2025.01.24 ~ 01.27","title":"Be not Afraid...","img":"Image/project3.png","jam":"웨루 게임잼 2R","desc":"마을에 숨겨진 흑마법사와 마법진을 찾아 해주하는 것이 목표인 2D 오컬트 퍼즐 게임입니다.","tags":["Unity","2D","Occult","Puzzle"],"dev":"dev/dev3.html","link":"https://bellocity.itch.io/be-not-afraid"},
    {"id":"straight-line-slash","no":2,"status":"done","dim":"2D","year":2025,"period":"2025.01.11 ~ 01.13","title":"Straight line slash!","img":"Image/project2.png","jam":"웨루 게임잼 1R","desc":"직선을 그어 공격하거나 적의 탄막을 막아내며, 강력한 보스와 전투를 펼치는 2D 게임입니다.","tags":["Unity","2D","Bullet Hell"],"dev":"dev/dev2.html","link":"https://bellocity.itch.io/straight-line-slash"},
    {"id":"stygian-road","no":1,"status":"done","dim":"3D","year":2024,"period":"2024.10.07 ~ 10.31","title":"Stygian Road","img":"Image/project1.png","award":"교내 금상","awardTier":"gold","desc":"나폴리탄 괴담에서 영감을 받아, 정해진 규칙을 지키며 생존해야 하는 3D 공포 게임입니다.","tags":["Unity","3D","Horror"],"dev":"dev/dev1.html","link":"https://bellocity.itch.io/stygian-road-neapolitan-ghost-story"}
  ],

  /* 데브로그 (최신이 위) */
  devlogs: [
    {"no":73,"date":"2026.12.01","project":"랜덤 초능력자 배틀로얄","title":"랜덤 능력 대거 추가 + 게임 매커니즘 변경","desc":"랜덤 능력 약 10종과 대형 능력 2종을, 히든 능력 1종을 추가하였습니다.\n또한 추가로 게임 매커니즘 적으로 대폭 수정되었습니다.\n\n밤 시스템 - 낮과 밤이 구분됩니다. 일부 능력의 매커니즘으로 사용됩니다.\n방어구 시스템 - 방어구는 인첸트 스톤으로 주 스텟과 부 스텟이 5% 증가하는 강화를 할 수 있습니다. 특정 구간마다 특수 인첸트가 부여됩니다.","thumb":"73.gif","end":"2026.12.07","poster":"73.still.webp","tags":[]},
    {"no":72,"date":"2026.11.18","thumb":"72.jpg","kind":"interlude","end":"2026.11.30","title":"독감 & 해외 연수","desc":"독감에 걸려 일주일 동안 쉬고, 바로 다음주 해외 연수를 다녀왔습니다!","tags":[],"project":""},
    {"no":71,"date":"2026.11.10","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Tooling"],"title":"신규 무기 종류 2종 + 몸 전체 애니메이터 기능 추가","desc":"신규 무기 종류 유탄과 투창류 및 신규 무기 2종을 추가함과 동시에\n변화 상태 및 모션 도중에 캐릭터의 몸 자체에도 모션을 넣을 수 있는 기능을 추가하였습니다.","thumb":"71.png","end":"2026.11.16"},
    {"no":70,"date":"2026.11.06","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI","Vfx","Tooling"],"title":"타이틀 + UI 3차 수정","desc":"타이틀과 UI를 카툰 그래피티 풍으로 전면 수정하고, 드디어 플레이어 캐릭터의 첫 3d 모델을 추가했습니다.","thumb":"70.png","end":"2026.11.09"},
    {"no":69,"date":"2026.11.05","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI"],"title":"UI 3차 대수정 및 인첸트 매커니즘 변경","desc":"UI를 총 3번 갈아엎고 디자인 수정을 계속했습니다.\n\n이제 무기의 근접 무기 피해 증가 옵션이 근접 무기로 가하는 스킬의 피해도 증가 시킵니다.","thumb":"69.png"},
    {"no":68,"date":"2026.11.04","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI"],"title":"UI 대대적 개편 + UI 아이콘 추가 및 설명 수정","desc":"UI의 대대적 개편과 동시에 기존 메인 클래스 / 랜덤 능력의 아이콘들을 추가하고, 스킬 세부 설명에서 스텟에 색 및 아이콘을 추가하는 작업을 진행하였습니다.","thumb":"68.png"},
    {"no":67,"date":"2026.10.29","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI"],"title":"로비 + 룸 / 설정 시스템 추가","desc":"게임 속 로비 + 룸 시스템을 추가해 멀티 플레이 시스템의 기반을 다졌습니다.\n\n또한 설정 시스템으로 언어/그래픽/사운드/보이스/조준점/HUD 크기 등 여러가지 설정을 세부적으로 수정할 수 있습니다.","thumb":"67.png","end":"2026.11.02"},
    {"no":66,"date":"2026.10.28","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Tooling"],"title":"전설의 용언 모델링 추가 및 일격의 대가 모션 추가 등","desc":"전설의 용언의 능력인 변신 상태의 모델링을 추가하고, 일격의 대가(클래스)의 숨고르기, 궁극기 모션 추가와 함께 기존 즉사급이였던 '시공의 폭풍' 능력의 매커니즘을 변경하였습니다.\n\n또한 애니메이션 툴에 차징/총기류 반동 미리보기 / 2타 이상 존재하는 근거리 무기의 이전 타의 위치 계승으로 조금더 자연스러운 애니메이션이 가능하도록 하였습니다.","thumb":"66.png"},
    {"no":65,"date":"2026.10.26","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Effect","Vfx"],"title":"신 능력 4종 프로토타입 개발","desc":"신규 능력 4종(지구던지기, 동지, 미래로 가자, 전설의 용언)의 로직을 추가하고\n지구던지기 : 모델 및 스킬\n동지 : VFX 및 변화 효과, 스킬\n미래로 가자 : 모션 등을 추가하였습니다.","thumb":"65.png","end":"2026.10.27"},
    {"no":64,"date":"2026.10.25","project":"랜덤 초능력자 배틀로얄","tags":["Game System"],"title":"거신병 디테일 추가","desc":"체스의 거신병의 디테일( 모션 프레임에 맞는 판정, 다른 모션중 다른 모션 불가 등)을 작업했습니다.","thumb":"64.png"},
    {"no":63,"date":"2026.10.23","project":"랜덤 초능력자 배틀로얄","tags":["Game System"],"title":"손가락 끝 리깅 매커니즘 변경 및 스킬 모델링 추가중","desc":"손가락 끝마디가 항상 꺽이는 문제를 발견했고, 이를 수정함과 동시에 기존 모션도 전부 수정했습니다. \n또한 체스의 거신병 모델링을 추가했습니다.( 애니메이팅은 안함)","thumb":"63.png"},
    {"no":62,"date":"2026.10.23","project":"랜덤 초능력자 배틀로얄","tags":["Game System"],"title":"신 능력 13종 프로토타입 추가","desc":"신 랜덤 능력 13종을 추가했습니다!","thumb":"62.png"},
    {"no":61,"date":"2026.10.22","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Vfx"],"title":"보이스 채팅 및 등용문 상태이상 추가","desc":"경기/팀 보이스 및 채팅 기능 프로토타입을 포톤 보이스 2로 구현하고, 일부 랜덤 능력의 특수 변신 상태 등용문 추가","thumb":"61.png"},
    {"no":60,"date":"2026.10.21","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Vfx","Tooling"],"title":"탐식자 스킬 이펙트 및 모션 추가","desc":"탐식자 직업의 스킬 모션과 VFX를 작업하고, 작업을 위한 모션 툴을 조금 수정하였습니다.","thumb":"60.gif","poster":"60.still.webp"},
    {"no":59,"date":"2026.10.13","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI","Tooling","Effect","Vfx"],"title":"데브 콘솔 및 빌드 테스트, 클래스 선택 추가","desc":"데브콘솔이라는 치트 콘솔 기능과 랜덤 능력 UI, 직업 선택 패널, 일부 직업 로직 변경과 상태이상 로직 수정 등 여러가지 작업을 동시에 진행하였습니다.","thumb":"59.png","end":"2026.10.18"},
    {"no":58,"date":"2026.10.12","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Vfx"],"title":"클래스 4종 프로토타입 추가 및 일부 스킬 모델링 작업중","desc":"신규 클래스 쉐도우 워커, 조커, 무구의 달인, 탐식자의 프로토타입( 스킬 코드, 세부 수치, 설명 등)을 추가하고 기존 클래스+신 클래스들의 Vfx를 생성하고 있습니다.","thumb":"58.png"},
    {"no":57,"date":"2026.10.11","project":"랜덤 초능력자 배틀로얄","tags":["Tooling","Game System"],"title":"Vfx 편집기 추가","desc":"새 이펙트를 쉽게 만들 수 있는 툴을 추가했습니다.\n또한 일부 스킬의 이펙트를 추가했습니다.( 죽음의 기사 - 승마_돌진 등 )","thumb":"57.png"},
    {"no":56,"date":"2026.10.10","project":"랜덤 초능력자 배틀로얄","tags":["Tooling","Game System"],"title":"Vfx 툴 추가 및 이펙트 추가","desc":"VFX 툴을 추가하여 상태이상과 일부 스킬 이펙트를 추가하였습니다","thumb":"56.gif","poster":"56.still.webp"},
    {"no":55,"date":"2026.10.09","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI","Tooling"],"title":"직업 3종 스킬 및 패시브 기초 추가, 모션 기능 추가","desc":"건마스터, 대장장이, 죽음의 기사 3종의 패시브 & 스킬 기초를 구현하고, 모션의 보간 기능 추가 및 스킬 설명 UI가 키를 받아 정확한 수치를 보여주도록 작업하였습니다.","thumb":"55.png"},
    {"no":54,"date":"2026.10.08","project":"랜덤 초능력자 배틀로얄","tags":["Game System","Tooling"],"title":"투사체 미리보기 및 모션 툴 수정","desc":"화살이나 RPG 같은 무기가 차징, 발사시 투사체를 볼 수 있는 기능을 추가하였습니다.\n추가로 애니메이팅을 담당하는 모션 툴의 기능을 추가하였습니다.","thumb":"54.png"},
    {"no":53,"date":"2026.10.07","project":"랜덤 초능력자 배틀로얄","tags":["UI","Game System"],"title":"순위표 및 스폰포인트 추가","desc":"순위표 및 스폰포인트 기능과 상태이상 화면 UI, 스킬 무기류 제한 UI등을 작업하였습니다.","thumb":"53.png"},
    {"no":52,"date":"2026.10.06","project":"랜덤 초능력자 배틀로얄","tags":["UI","Game System"],"title":"데미지 인디게이터와 신규 상태이상 로직","desc":"데미지 인디게이터와 신규 상태이상 로직 '중독' 시스템 및 특수 인챈트의 로직을 변경했습니다.\n데미지 인디게이터에 사용한 에셋은 저작권 문제 없는 에셋이라고 합니다!","thumb":"52.gif","poster":"52.still.webp"},
    {"no":51,"date":"2026.10.05","project":"랜덤 초능력자 배틀로얄","tags":["UI","Game System"],"title":"특수 인챈트와 상태이상, 대장장이 클래스 프로토타입 추가","desc":"장비의 특수 인챈트와 상태이상 기능 그리고 대장장이 클래스의 프로타입을 추가했습니다.","thumb":"51.png"},
    {"no":50,"date":"2026.10.03","project":"랜덤 초능력자 배틀로얄","tags":["Game System","UI"],"title":"전체 로직 확인 및 수정, UI 일부 수정","desc":"프로토타입을 거의 완성했으니 전체적인 게임의 로직, 특히 스킬 부분을 수정했습니다.\n스킬 랭크와 스킬 포인트, 그게 맞는 UI 수정과 그외 혼자선 확인이 불가능했던 오류들을 수정했습니다.","thumb":"50.png","end":"2026.10.04"},
    {"no":49,"date":"2026.10.02","project":"랜덤 초능력자 배틀로얄","tags":["UI","Game System"],"title":"UI 상점 + 인챈트 + 특수 상점 칸 추가","desc":"UI 프로토타입의 마지막 상점과 인첸트 UI까지 제작 완료했습니다.\n또한 멀티플레이에서의 아이템 줍기 문제(소유자 관련)을 수정했습니다.","thumb":"49.png"},
    {"no":48,"date":"2026.10.01","project":"랜덤 초능력자 배틀로얄","title":"인벤토리 패널 구현","desc":"인벤토리 패널로 현재 가진 무기 및 아이템, 각 아이템의 상세수치를 확인 가능하게 하였습니다.","thumb":"48.png","tags":["UI"]},
    {"no":47,"date":"2026.09.30","project":"랜덤 초능력자 배틀로얄","tags":["UI"],"title":"툴팁뷰 추가","desc":"게임 내 인벤토리 UI를 위한 툴팁뷰의 프로토타입을 완성했습니다.\n내일은 인벤토리까지 끝내보려합니다.","thumb":"47.png"},
    {"no":46,"date":"2026.09.29","project":"랜덤 초능력자 배틀로얄","tags":["UI"],"title":"어빌리티 패널 프로토타입 완성","desc":"플레이어가 자신의 스킬 및 패시브, 메인 클래스를 확인할 수 있는 어빌리티 패널을 완성했습니다.","thumb":"46.png"},
    {"no":45,"date":"2026.09.28","project":"랜덤 초능력자 배틀로얄","tags":["UI"],"title":"프로토타입 상세 스킬 UI 작업중","desc":"오늘은 스킬의 UI를 한번에 확인 가능한 상세 스킬 UI의 기초적은 툴을 잡았습니다.","thumb":"45.png"},
    {"date":"2026.09.02","project":"랜덤 초능력자 배틀로얄","end":"2026.09.26","title":"랜덤 능력자! 프로토타입 제작","tags":["Game System","UI","Tooling","Sound","Multiplayer"],"desc":"랜덤 초능력자의 기초 프로토타입을 개발했습니다! 이 부분도 데브로그로 쓰고 싶었는데 너무 잊고 있었네요.\n\n간단히 개발한 것들을 소개하자면 다음과 같습니다.\n- 포톤 기반 멀티 플레이어 세팅\n- HP,Movement,Attack 시스템\n- 플레이어간 동기화 시스템\n- 무기 및 무기 공격, 애니메이팅 툴 시스템\n- 캐릭터 패시브 및 스킬 툴 추가\n- 랜덤 능력 프로토타입 추가\n- 손 리깅, 모션별 손 동작, 손가락 ik 추가 및 툴 시스템\n- 원거리 무기(활,총기류,기타) 시스템 추가\n- 상점 추가\n- 인첸트 추가\n- 상자 & 인첸트 스톤 추가\n- UI 씬 분리 후 UI 작업중","thumb":"44.png","no":44},
    {"kind":"interlude","date":"2026.06.01","end":"2026.09.25","title":"대회 시즌","desc":"5개월 동안 데브로그는 멈췄지만, 대회 준비와 출전에 집중한 기간이었습니다.","events":[{"date":"2026.06","name":"BIC 출품 준비","result":"출품 실패"},{"date":"2026.07","name":"청강게임대전","result":"우수상","tier":"excel"},{"date":"2026.08","name":"전국기능경기대회 게임개발 직종","result":"동메달","tier":"bronze"}],"no":43,"tags":[],"project":""},
    {"no":42,"date":"2026.05.01","end":"2026.05.03","project":"Private Detective V","tags":["Game Jam","Cutscene","Game System"],"thumb":"42.gif","title":"게임잼 참가 3일차","desc":"1일차는 기획, 2~3일차는 그림만 죽어라 그리다가 인트로 컷씬을 만들어봤습니다."},
    {"no":41,"date":"2026.04.27","project":"Baldo Master","tags":["UI","Game System"],"thumb":"41.gif","title":"컷씬 시스템 복기 및 응용 시스템","desc":"컷신 시스템을 복기하고, 플레이어가 특정 구역을 갈 수 없도록 자연스러운 접근 금지 구역 기능을 추가하였습니다.","poster":"41.still.webp"},
    {"no":40,"date":"2026.04.27","project":"Baldo Master","tags":["UI","Game System"],"thumb":"40.gif","title":"급습 시스템 보완 및 상점 UI 개편","desc":"시험이 끝났습니다. 급습 시스템을 보완하여 등장, 점프, 직선등장, 이동등장 등 여러 가지 기능을 추가하였으며, 상점 UI를 개편하였습니다.","poster":"40.still.webp"},
    {"no":39,"date":"2026.04.20","project":"Baldo Master","tags":["Game System"],"thumb":"39.gif","title":"급습 시스템 기초 추가 및 게임 베이스 재작업","desc":"매우 오랜만입니다. 게임의 긴장감을 더해줄 '급습' 시스템 기초를 추가하고, 오랜만에 와서 까먹은 부분은 그냥 아예 더 효율적으로 코드를 짰습니다.","poster":"39.still.webp"},
    {"no":38,"date":"2026.03.15","end":"2026.04.19","project":"Baldo Master","tags":["Competition"],"thumb":"38.jpg","title":"대회 참가 및 잘 쉬기","desc":"기능경기대회를 준비하느라 한 달 가까이 작업을 쉬었습니다. 다시 본격적으로 시작해볼까 합니다.<br>여담이지만 이번 대회에서 운 좋게 좋은 결과를 얻을 수 있었습니다. 자세한 이야기는 추후 일지로 남기겠습니다."},
    {"no":37,"date":"2026.03.14","project":"Baldo Master","tags":["Game System"],"thumb":"37.gif","title":"증강 4종 추가","desc":"증강 4종을 추가했습니다. 아마 이후로 2~3개 정도 추가하고 데모 버전 증강은 끝낼 것 같네요.","poster":"37.still.webp"},
    {"no":36,"date":"2026.03.13","project":"Baldo Master","tags":["Game System"],"thumb":"36.gif","title":"증강 3종 추가 및 증강 SO 다수 추가","desc":"'발도참' 및 여러 신규 증강 추가와 새로운 증강을 기획하였습니다.","poster":"36.still.webp"},
    {"no":35,"date":"2026.03.12","project":"Baldo Master","tags":["Game System"],"thumb":"35.png","title":"증강 2종 추가","desc":"증강 2종 추가했습니다. :-P"},
    {"no":34,"date":"2026.03.11","project":"Baldo Master","tags":["Level Design","Game System"],"thumb":"34.png","title":"스테이지 구조 추가 및 수정, 증강 3종 추가 및 잡다한 로직 최적화 + 오류 수정","desc":"2-1 스테이지의 마지막 구조를 추가하고, 오류가 나는 부분을 수정하였습니다. 또한 증강 3종을 추가하고, 씬 체인지에 따른 오류들을 수정하였습니다."},
    {"no":33,"date":"2026.03.10","project":"Baldo Master","tags":["Level Design","Game System"],"thumb":"33.gif","title":"함정 효과와 길잡이 박쥐, 스테이지 구조 일부 추가","desc":"함정 효과 및 기본적인 이동으론 가기 힘든 구역을 갈 수 있게 해주는 길잡이 박쥐를 추가하고, 스테이지 구조 일부를 추가하였습니다.","poster":"33.still.webp"},
    {"no":32,"date":"2026.03.09","project":"Baldo Master","tags":["Game System"],"thumb":"32.gif","title":"증강 1종 및 기합 시스템 항목 추가","desc":"증강 1개와 증강끼리의 연계 오류 일부를 수정하고, 기합 시스템의 신규 항목을 추가하였습니다.","poster":"32.still.webp"},
    {"no":31,"date":"2026.03.08","project":"Baldo Master","tags":["Cutscene","Game System"],"thumb":"31.gif","title":"TitleCutsceneManager 및 인트로씬 제작","desc":"타이틀 씬을 위한 TitleCutsceneManager를 추가하고, TitleCutsceneManager를 활용한 인트로 씬을 제작하였습니다.","poster":"31.still.webp"},
    {"no":30,"date":"2026.03.07","project":"Baldo Master","tags":["UI"],"thumb":"30.png","title":"타이틀 씬 추가","desc":"음."},
    {"no":29,"date":"2026.03.06","project":"Baldo Master","tags":["Game System"],"thumb":"29.png","title":"기합 시스템 추가","desc":"발도 시 플레이어가 녹음한 사운드가 출력되는 '기합' 시스템을 추가하였습니다."},
    {"no":28,"date":"2026.03.05","project":"Baldo Master","tags":["UI"],"thumb":"28.png","title":"상점 UI 및 아이콘 디자인","desc":"상점의 스탯 로직 일부를 수정하고, 상점 UI 및 아이콘을 수정하였습니다."},
    {"no":27,"date":"2026.03.02","project":"Baldo Master","tags":["AI","Game System"],"thumb":"27.gif","title":"공중 적 A* 알고리즘 및 다용도 오브젝트 스크립트 제작","desc":"공중 적이 A* 알고리즘으로 플레이어를 추적하게 하고, 기믹 및 게임 플레이에 필요한 오브젝트 로직을 수행하는 스크립트를 제작하였습니다.","poster":"27.still.webp"},
    {"no":26,"date":"2026.02.28","project":"Baldo Master","tags":["Boss","UI","Game System"],"thumb":"26.gif","title":"공중 적과 보스 소환 패턴 추가 및 보스 HP UI 추가","desc":"공중 적에 대한 로직과 보스 패턴 및 보스 HP 슬라이더를 추가했습니다.","poster":"26.still.webp"},
    {"no":25,"date":"2026.02.27","project":"Baldo Master","tags":["Boss","Sound"],"thumb":"25.gif","title":"보스 패턴 및 사운드 추가","desc":"보스의 원거리 투사체 공격과 피격 효과, 사운드 등을 추가하였습니다.","poster":"25.still.webp"},
    {"no":24,"date":"2026.02.25","project":"Baldo Master","tags":["Boss","Game System"],"thumb":"24.gif","title":"보스 기초 패턴 추가","desc":"보스의 원거리 공격과 은신 공격 같은 기초적인 패턴을 추가했습니다.","poster":"24.still.webp"},
    {"no":23,"date":"2026.02.24","project":"Baldo Master","tags":["Boss","Game System"],"thumb":"23.gif","title":"보스 스크립트 및 테스트","desc":"보스를 구성하는 데 필요한 스크립트들을 제작하였습니다.","poster":"23.still.webp"},
    {"no":22,"date":"2026.02.23","project":"Baldo Master","tags":["UI","Effect"],"thumb":"22.gif","title":"Parallax background 효과 및 아이콘 디자인","desc":"시차에 따라 각기 다른 위치로 이동하는 배경 효과를 추가하고, 증강체 아이콘을 디자인했습니다.","poster":"22.still.webp"},
    {"no":21,"date":"2026.02.20","project":"Baldo Master","tags":["Game System"],"thumb":"21.png","title":"증강 2종 및 연계 효과 추가","desc":"암살 발도, 발도는 돌아오는거야 및 증강끼리의 연계성을 추가했습니다."},
    {"no":20.5,"date":"2026.02.12","end":"2026.02.19","project":"","tags":["New Year","Gamgi"],"thumb":"새해.png","minor":true,"title":"명절로 인한 위치 이동 및 감기","desc":"할머니 집으로 올라가 작업을 못 했습니다. 또한 복귀 후 감기에 걸려서 쉬었습니다."},
    {"no":20,"date":"2026.02.11","project":"Baldo Master","tags":["Game System"],"thumb":"20.gif","title":"증강 4종 효과 추가","desc":"빽도, 열광의 발도, 빛의 발도 등의 증강 효과를 구현하였습니다.","poster":"20.still.webp"},
    {"no":19,"date":"2026.02.10","project":"Baldo Master","tags":["Game System"],"thumb":"19.gif","title":"환영 발도 및 삼중 발도 증강 효과 추가","desc":"증강 효과 기초 로직을 추가하고, 환영 발도 및 삼중 발도 효과를 추가하였습니다.","poster":"19.still.webp"},
    {"no":18,"date":"2026.02.09","project":"Baldo Master","tags":["UI","Game System"],"thumb":"18.png","title":"증강 및 상점 관련 일부 버그 수정","desc":"증강과 상점과 관련한 일부 버그를 수정하였습니다. 앞으론 디자인 및 증강체 효과 작업을 시작할 것 같습니다."},
    {"no":17,"date":"2026.02.07","project":"Baldo Master","tags":["UI","Game System"],"thumb":"17.png","title":"상점 시스템 대부분의 기능 제작","desc":"증강 구매 관련 오류 및 새로고침 기능을 추가하고, 증강체 업그레이드 기능을 제작하였습니다."},
    {"no":16,"date":"2026.02.05","end":"2026.02.06","project":"Baldo Master","tags":["UI","Game System"],"thumb":"16.png","title":"상점 시스템 기초 로직","desc":"상점 시스템의 기초 로직을 작업했습니다."},
    {"no":15,"date":"2026.02.03","project":"Baldo Master","tags":["UI","Game System"],"thumb":"15.png","title":"증강 시스템 기초 제작","desc":"증강체 시스템의 기초 로직을 만들었습니다."},
    {"no":14,"date":"2026.02.02","project":"Baldo Master","tags":["Effect"],"thumb":"14.gif","title":"타격감 개선","desc":"Cinemachine을 위한 Camera Shake Manager와 타격 시 파티클을 추가하여 타격감을 더했습니다.","poster":"14.still.webp"},
    {"no":13,"date":"2026.02.01","project":"Baldo Master","tags":["Level Design","Game System"],"thumb":"13.gif","title":"튜토리얼 스테이지 레벨 디자인 기초 완료","desc":"튜토리얼 스테이지의 대략적인 부분들을 대부분 제작하였습니다. 앞으론 몇 가지 상호작용 및 디자인을 수정 후, 1스테이지 맵을 제작할 것 같습니다.","poster":"13.still.webp"},
    {"no":12,"date":"2026.01.31","project":"Baldo Master","tags":["Level Design","Sound"],"thumb":"12.png","title":"튜토리얼 스테이지 50% 완성, 적 사운드 문제 해결","desc":"튜토리얼 스테이지의 50% 정도를 제작 완료하였습니다. 또한 적의 공격이 캔슬될 때 공격 사운드가 같이 끊기고, 피격 소리는 거리 영향을 받지 않는 등을 작업하였습니다."},
    {"no":11,"date":"2026.01.30","project":"Baldo Master","tags":["Game System"],"thumb":"11.gif","title":"TriggerObjects 시스템","desc":"게임에서 중요한 기믹 역할을 종합적으로 수행하는 시스템을 구축하고, Unit이 해당 스크립트와 호환 가능하게 하였습니다.<br><del>게임잼 이후로 너무 놀아서, 내일은 무조건 작업 많이 해야 할 것 같습니다.</del>","poster":"11.still.webp"},
    {"no":10,"date":"2026.01.29","project":"Baldo Master","tags":["Level Design","Game System"],"thumb":"10.png","title":"패링 메커니즘 변경 및 지형 추가","desc":"이제 패링 시 마우스 방향으로 투사체가 날아가며, 원거리 적을 위한 특수한 지형을 추가했습니다."},
    {"no":9,"date":"2026.01.23","end":"2026.01.27","project":"Blood Chain","tags":["Game Jam"],"thumb":"9.png","url":"dev/dev12.html","title":"블러드 체인 개발","desc":"월간 웨루 테무산 게임잼 출품작입니다. 자세한 이야기는 개발 비화에서 볼 수 있습니다."},
    {"no":8,"date":"2026.01.21","project":"Baldo Master","tags":["Game System"],"thumb":"8.gif","title":"투사체 공격을 하는 적과 투사체 패링","desc":"투사체 공격을 하는 적을 추가하고, 투사체를 반사할 수 있는 로직을 추가하였습니다.","poster":"8.still.webp"},
    {"no":7,"date":"2026.01.20","project":"Baldo Master","tags":["UI","Architecture"],"thumb":"7.gif","title":"Fade In/Out 효과와 매니저의 역할 분담","desc":"Fade In/Out 효과를 추가하고, 발도 매니저가 모든 역할을 도맡지 않게끔 다른 매니저와 역할을 분담했습니다.","poster":"7.still.webp"},
    {"no":6,"date":"2026.01.19","project":"Baldo Master","tags":["Cutscene"],"thumb":"6.gif","title":"테스트 컷씬 추가","desc":"Dialogue Manager와 LuaFlow를 연계하여 테스트 컷씬을 추가했습니다.","poster":"6.still.webp"},
    {"no":5,"date":"2026.01.18","project":"Baldo Master","tags":["Cutscene","Tooling"],"thumb":"5.gif","title":"LuaFlow 로직 커스텀","desc":"컷씬 시스템인 LuaFlow (By <a href=\"https://hyuki.dev/\" target=\"_blank\" rel=\"noopener\">hy</a>)의 로직을 현재 프로젝트에 맞게 수정하였습니다. 대표적으론 Animator 부분의 구조와 Camera를 Cinemachine 구조로 변경했습니다.","poster":"5.still.webp"},
    {"no":4,"date":"2026.01.17","project":"Baldo Master","tags":["Cutscene","Tooling"],"thumb":"4.png","title":"LuaFlow와 Hierarchy Decorator 적용","desc":"컷씬 시스템인 LuaFlow (By <a href=\"https://hyuki.dev/\" target=\"_blank\" rel=\"noopener\">hy</a>)와 하이어라키 정리 시스템인 Hierarchy Decorator (By <a href=\"https://github.com/WooshiiDev\" target=\"_blank\" rel=\"noopener\">Damian Slocombe</a>)를 적용했습니다."},
    {"no":3,"date":"2026.01.16","project":"Baldo Master","tags":["Effect","UI","Game System"],"thumb":"3.png","title":"발도 시작 이펙트 및 발도 UI","desc":"발도 시작 이펙트 로직을 추가하고, 발도 UI로 쿨타임을 확인할 수 있게 하였습니다. 추가로 적을 처치하면 '신속 발도'의 쿨타임이 초기화되는 게임 시스템을 추가했습니다."},
    {"no":2,"date":"2026.01.14","project":"Baldo Master","tags":["Effect","UI"],"thumb":"2.png","title":"피격 효과 및 연속 발도 가시성 증가","desc":"유닛이 피해를 받을 때 피격 효과가 나오게 했고, 연속 발도의 사거리를 인게임에서 직접 표시하게 했습니다. 추가로 연속 발도 중 마우스 휠로 카메라 반경을 늘릴 수 있도록 했습니다."},
    {"no":1,"date":"2026.01.13","project":"Baldo Master","tags":["UI"],"thumb":"1.png","title":"데미지 인디케이터 매니저","desc":"유닛이 피해를 입으면 피해값과, 피해량에 비례한 크기의 숫자가 나오게 했습니다."}
  ],

  /* 노트 — cat: tip(꿀팁) | trouble(트러블슈팅) | code(코드 정리) | daily(일상) | etc */
  notes: [
    {"no":1,"date":"2026.10.06","cat":"tip","title":"무료 이미지 업스케일링 툴","summary":"https://www.waifu2x.net/\n빠르고 가볍게 업스케일링이 가능하다.","tags":["Tool"],"cover":"note/img1/cover.jpg"}
  ],

  /* 음악 CD — tracks: [{ title, url(유튜브 영상/재생목록) }], cdFx · cdRim · cdText = 디스크 꾸미기 */
  music: [
    {"no":1,"date":"2026.10.06","title":"흥을 돈는 작업용","artist":"Aaron_park","tracks":[{"title":"맘껏 뛰어 노는 하우스","url":"https://www.youtube.com/watch?v=6UpfMOSqHQQ&list=RD6UpfMOSqHQQ&start_radio=1"},{"title":"그래도 가야해","url":"https://www.youtube.com/watch?v=wc6P0aoNb3Y&list=RDwc6P0aoNb3Y&start_radio=1&rv=6UpfMOSqHQQ"},{"title":"긴장과 이완","url":"https://www.youtube.com/watch?v=MWVNF2Utsro&list=RDMWVNF2Utsro&start_radio=1&t=16s"}],"tags":["집중"],"memo":"마음이 편안해져요!","cover":"music/cover1.png","cdFx":["holo","full"]}
  ]
};
