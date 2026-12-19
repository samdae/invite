/**
 * 모바일 청첩장 통합 데이터 (Single Source of Truth)
 * 이름, 날짜, 장소, 계좌번호, 연락처, 인사말, 갤러리 사진 정보는
 * 이 파일만 수정하면 v1 ~ v5 모든 시안과 메인 허브에 한 번에 반영됩니다.
 */
window.WEDDING_DATA = {
  siteUrl: "https://invite.daehun.app",

  bgm: {
    youtubeId: "1lYb9nLO_FY",
    title: "eill - フィナーレ。"
  },

  groom: {
    lastName: "이",
    firstName: "대훈",
    fullName: "이대훈",
    enName: "Lee Daehun",
    enUpper: "LEE DAEHUN",
    relation: "장남",
    father: "이성호",
    mother: "김정숙",
    phone: "010-2345-6789",
    fatherPhone: "010-1234-5678",
    motherPhone: "010-1234-5679"
  },

  bride: {
    lastName: "이",
    firstName: "세형",
    fullName: "이세형",
    enName: "Lee Sehyung",
    enUpper: "LEE SEHYUNG",
    relation: "차녀",
    father: "이준영",
    mother: "최은지",
    phone: "010-9876-5432",
    fatherPhone: "010-8765-4321",
    motherPhone: "010-8765-4322"
  },

  event: {
    isoDate: "2027-02-13T18:00:00+09:00",
    year: 2027,
    month: 2,
    day: 13,
    monthEn: "February",
    monthEnUpper: "FEBRUARY",
    weekdayKo: "토요일",
    weekdayShortKo: "토",
    weekdayEn: "Saturday",
    timeKo: "오후 6시",
    dateDot: "2027. 02. 13",
    dateSlash: "2027 / 02 / 13",
    dateFilm: "'27 02 13",
    time24: "18:00"
  },

  venue: {
    name: "그래비티 조선 서울 판교",
    enName: "Gravity Josun Seoul Pangyo",
    hall: "B1 스페이스 볼룸",
    address: "경기도 성남시 분당구 판교역로 146번길 2",
    tel: "031-539-4800",
    searchQuery: "그래비티 조선 서울 판교",
    transit: {
      subway: "신분당선 · 경강선 판교역 3번 출구 도보 3분",
      shuttle: "판교역 · 현대백화점 판교점 정류장 하차 도보 2분",
      parking: "호텔 지하주차장 이용 가능 (하객 무료 주차 등록)"
    }
  },

  greeting: {
    title: "소중한 분들을 초대합니다",
    lines: [
      "계절이 가장 따뜻해지는 5월의 오후,",
      "오래 곁을 지켜 온 두 사람이",
      "이제 같은 이름으로 새로운 계절을 시작합니다.",
      "",
      "귀한 발걸음으로 함께 자리해 주시면",
      "오래도록 기억할 큰 기쁨이 되겠습니다."
    ]
  },

  story: [
    {
      date: "2023. 10",
      title: "성수동 작은 서점에서의 첫 만남",
      desc: "비를 피해 들어온 골목 서점에서 같은 사진집을 집어 든 우연이 인연이 되었습니다."
    },
    {
      date: "2026. 04",
      title: "교토 철학의 길에서의 프로포즈",
      desc: "흩날리는 늦벚꽃 아래, 서로의 모든 계절을 함께 걷기로 약속했습니다."
    },
    {
      date: "2027. 05",
      title: "두 사람이 하나가 되는 날",
      desc: "처음 만난 성수동에서, 가장 아끼는 분들을 모시고 새로운 시작을 알립니다."
    }
  ],

  qna: [
    {
      q: "Q1. 서로의 첫인상은 어땠나요?",
      a: "대훈: 조용하지만 웃을 때 분위기가 확 밝아지는 사람.\n세형: 말투는 차분한데 취향과 유머 코드가 의외로 잘 맞는 사람."
    },
    {
      q: "Q2. 결혼을 결심하게 된 순간은?",
      a: "특별한 이벤트보다 주말 아침 함께 커피를 내리고 동네를 걷는 평범한 하루가 계속 기대되더라고요. 이 사람과라면 어떤 날도 괜찮겠다는 확신이 들었습니다."
    },
    {
      q: "Q3. 신혼여행은 어디로 떠나나요?",
      a: "이탈리아 북부 돌로미티와 토스카나로 12일간 로드트립을 갑니다. 필름 카메라 두 대와 여유로운 일정표만 챙겨갈 예정이에요."
    }
  ],

  schedule: [
    {
      time: "17:30",
      title: "Welcome Reception",
      desc: "웰컴 드링크 & 포토테이블"
    },
    {
      time: "18:00",
      title: "Wedding Ceremony",
      desc: "본식 세레머니 · 서약 및 성혼선언"
    },
    {
      time: "18:40",
      title: "Dinner & Toast",
      desc: "저녁 피로연 및 식사 (B1 스페이스 볼룸)"
    }
  ],

  accounts: {
    groom: [
      { role: "신랑", name: "이대훈", bank: "신한", number: "110-482-910234" },
      { role: "아버지", name: "이성호", bank: "국민", number: "412801-04-289103" },
      { role: "어머니", name: "김정숙", bank: "카카오뱅크", number: "3333-08-7412906" }
    ],
    bride: [
      { role: "신부", name: "이세형", bank: "카카오뱅크", number: "3333-19-5048217" },
      { role: "아버지", name: "이준영", bank: "우리", number: "1002-648-192045" },
      { role: "어머니", name: "최은지", bank: "하나", number: "294-910428-33107" }
    ]
  },

  gallery: [
    {
      src: "../assets/images/hero-editorial.jpg",
      captionKo: "고요한 아침빛 아래, 아뜰리에",
      captionEn: "Morning Light at Atelier",
      frameNo: "01A",
      isPortrait: true
    },
    {
      src: "../assets/images/hero-botanical.jpg",
      captionKo: "오후의 온실과 올리브 잎",
      captionEn: "Afternoon Greenhouse",
      frameNo: "02A",
      isPortrait: true
    },
    {
      src: "../assets/images/hero-film.jpg",
      captionKo: "성수동 돌담길 산책 스냅",
      captionEn: "Seongsu Stone Wall Walk",
      frameNo: "03A",
      isPortrait: true
    },
    {
      src: "../assets/images/gallery-bouquet.jpg",
      captionKo: "흰 카라와 스위트피 부케",
      captionEn: "Calla Lily & Sweet Pea",
      frameNo: "04A",
      isPortrait: true
    },
    {
      src: "../assets/images/hero-hanok.jpg",
      captionKo: "한옥 중정에 머무는 오후",
      captionEn: "Quiet Hanok Courtyard",
      frameNo: "05A",
      isPortrait: true
    },
    {
      src: "../assets/images/gallery-rings.jpg",
      captionKo: "두 사람의 계절을 담은 반지",
      captionEn: "Platinum & Champagne Gold",
      frameNo: "06A",
      isPortrait: true
    },
    {
      src: "../assets/images/gallery-table.jpg",
      captionKo: "늦은 오후의 리셉션 테이블",
      captionEn: "Reception Table Setting",
      frameNo: "07A",
      isPortrait: false
    },
    {
      src: "../assets/images/hero-evening.jpg",
      captionKo: "촛불이 켜지는 저녁의 약속",
      captionEn: "Candlelit Evening Promise",
      frameNo: "08A",
      isPortrait: true
    }
  ],

  guestbookSeed: [
    {
      id: "seed-1",
      name: "이민수",
      date: "2027.04.22",
      message: "대훈아 결혼 진심으로 축하한다! 두 사람 닮아 따뜻하고 멋지게 잘 살길 바랄게. 5월에 보자.",
      pin: "1234"
    },
    {
      id: "seed-2",
      name: "정하은",
      date: "2027.04.25",
      message: "세형님 너무 예쁘고 두 분 정말 잘 어울려요! 사진 분위기가 영화 한 편 같네요. 행복하게 사세요.",
      pin: "1234"
    },
    {
      id: "seed-3",
      name: "최지훈 · 윤소라",
      date: "2027.05.01",
      message: "두 분의 새로운 출발을 마음 깊이 축하드립니다. 결혼식 날 기쁜 마음으로 참석하겠습니다.",
      pin: "1234"
    },
    {
      id: "seed-4",
      name: "한도윤",
      date: "2027.05.04",
      message: "오래 봐 온 커플이라 더 뭉클하네요. 이탈리아 신혼여행도 안전하고 즐겁게 다녀오세요!",
      pin: "1234"
    }
  ],

  versions: [
    {
      id: "v1",
      label: "V1",
      category: "classic",
      categoryLabel: "클래식 스크롤",
      title: "Atelier Editorial",
      subtitle: "매거진 에디토리얼",
      desc: "아이보리와 차콜 헤어라인, 세리프 타이포그래피로 완성한 미니멀 하이패션 매거진 무드.",
      tags: ["미니멀", "에디토리얼", "클래식"],
      palette: ["#FAF8F5", "#1A1918", "#8C8277", "#E6DFD5"],
      hero: "assets/images/hero-editorial.jpg",
      path: "v1/"
    },
    {
      id: "v2",
      label: "V2",
      category: "classic",
      categoryLabel: "클래식 스크롤",
      title: "Jardin Botanique",
      subtitle: "로맨틱 보태니컬",
      desc: "아치형 인물 프레임과 세이지 그린, 올리브 엠블럼이 어우러진 5월 야외 온실 가든 무드.",
      tags: ["아치프레임", "보태니컬", "스토리라인"],
      palette: ["#FBF9F4", "#6F826A", "#2F3D2D", "#B89B6A"],
      hero: "assets/images/hero-botanical.jpg",
      path: "v2/"
    },
    {
      id: "v3",
      label: "V3",
      category: "classic",
      categoryLabel: "클래식 스크롤",
      title: "Portra 35mm",
      subtitle: "필름 아카이브",
      desc: "코닥 필름 타임스탬프, 컨택트 시트 갤러리, 커플 인터뷰 Q&A를 담은 인디 아날로그 스냅 무드.",
      tags: ["35mm필름", "인디감성", "인터뷰"],
      palette: ["#F5F3EE", "#111111", "#D96B27", "#6E6A63"],
      hero: "assets/images/hero-film.jpg",
      path: "v3/"
    },
    {
      id: "v4",
      label: "V4",
      category: "classic",
      categoryLabel: "클래식 스크롤",
      title: "Seowon Hanji",
      subtitle: "모던 한옥 & 여백",
      desc: "은은한 한지 질감, 세로쓰기 혼인 타이틀과 붉은 낙관, 전시 도록 같은 절제된 한국적 여백미.",
      tags: ["한지여백", "세로쓰기", "모던전통"],
      palette: ["#F4EFE6", "#1C1B19", "#A83B2A", "#78736A"],
      hero: "assets/images/hero-hanok.jpg",
      path: "v4/"
    },
    {
      id: "v5",
      label: "V5",
      category: "classic",
      categoryLabel: "클래식 스크롤",
      title: "Nocturne Champagne",
      subtitle: "미드나잇 시네마틱",
      desc: "옵시디언 다크 톤과 샴페인 골드 라인, 영화 포스터 풀블리드 히어로로 연출한 저녁 리셉션 무드.",
      tags: ["다크무드", "시네마틱", "골드포일"],
      palette: ["#0E0D0C", "#171513", "#D8C198", "#F5EFE6"],
      hero: "assets/images/v5-main-couple.jpg",
      path: "v5/"
    },
    {
      id: "v6",
      label: "V6",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Vertical Snap Reel",
      subtitle: "세로 스냅 슬라이드",
      desc: "5장의 풀스크린 세로 스냅 슬라이드와 우측 도트 네비게이션. 짧은 릴스처럼 한 장씩 넘어가는 구성.",
      tags: ["세로스냅", "풀스크린", "도트네비"],
      palette: ["#FAF6F2", "#5C1F2B", "#D8C3B8", "#2B1E1F"],
      hero: "assets/images/hero-editorial.jpg",
      path: "v6/"
    },
    {
      id: "v7",
      label: "V7",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Horizontal Card Deck",
      subtitle: "가로 스와이프 카드 덱",
      desc: "세로 스크롤 없이 좌우로 밀어보는 5장 카드 덱. 옆 카드가 살짝 보이는 매끄러운 스와이프 구조.",
      tags: ["가로스와이프", "카드덱", "제로스크롤"],
      palette: ["#FBF8EE", "#1D3557", "#E6D9B8", "#457B9D"],
      hero: "assets/images/hero-botanical.jpg",
      path: "v7/"
    },
    {
      id: "v8",
      label: "V8",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Story Viewer",
      subtitle: "인스타 스토리형",
      desc: "상단 진행 바, 좌우 탭 전환, 스와이프와 하단 빠른 이동을 지원하는 스토리 뷰어 템플릿.",
      tags: ["스토리뷰어", "좌우탭", "다크펄"],
      palette: ["#141517", "#23252A", "#E5D2B8", "#F4F2EE"],
      hero: "assets/images/hero-evening.jpg",
      path: "v8/"
    },
    {
      id: "v9",
      label: "V9",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Stacked Stationery",
      subtitle: "3D 스택 카드 넘기기",
      desc: "겹쳐진 5장의 종이 청첩장 카드를 좌우로 넘기며 보는 입체 카드 스택 템플릿.",
      tags: ["3D스택", "스와이프", "테라코타"],
      palette: ["#EFE7DC", "#FFFDF9", "#9E4731", "#3B2F2B"],
      hero: "assets/images/hero-film.jpg",
      path: "v9/"
    },
    {
      id: "v10",
      label: "V10",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Pocket Lookbook Zine",
      subtitle: "미니 도록 페이저",
      desc: "미술관 포켓 도록처럼 6페이지를 좌우로 넘기는 에디토리얼 슬라이드. 하단 썸네일 인덱스 제공.",
      tags: ["도록형", "좌우페이지", "딥그린"],
      palette: ["#F8F9F6", "#1E3A2F", "#C8B89A", "#5F6F65"],
      hero: "assets/images/hero-hanok.jpg",
      path: "v10/"
    },
    {
      id: "v11",
      label: "V11",
      category: "slide",
      categoryLabel: "슬라이드 · 스토리",
      title: "Open Envelope Suite",
      subtitle: "봉투 레터 + 4슬라이드",
      desc: "열린 종이 봉투 SVG와 왁스 실 아래 4장의 가로 엽서 슬라이드가 펼쳐지는 컴팩트 초대장.",
      tags: ["봉투레터", "가로엽서", "더스티로즈"],
      palette: ["#FBF4F3", "#F3E7E5", "#8A4F57", "#C5A276"],
      hero: "assets/images/gallery-bouquet.jpg",
      path: "v11/"
    },
    {
      id: "v12",
      label: "V12",
      category: "compact",
      categoryLabel: "앱 · 벤토 · 컴팩트",
      title: "Bento Dashboard",
      subtitle: "모듈형 벤토 그리드",
      desc: "애플 스타일 라운드 타일로 사진·D-Day·달력·지도·계좌·RSVP를 1.5화면에 압축한 대시보드형.",
      tags: ["벤토그리드", "초컴팩트", "타일형"],
      palette: ["#F2F3F5", "#FFFFFF", "#111318", "#335C81"],
      hero: "assets/images/hero-editorial.jpg",
      path: "v12/"
    },
    {
      id: "v13",
      label: "V13",
      category: "compact",
      categoryLabel: "앱 · 벤토 · 컴팩트",
      title: "Native Mini-App",
      subtitle: "하단 탭바 4화면 앱형",
      desc: "홈·갤러리·오시는 길·안내 4개 탭을 하단 네비로 즉시 전환하는 제로 스크롤 네이티브 앱 UI.",
      tags: ["앱탭바", "4화면전환", "미니멀"],
      palette: ["#FFFFFF", "#F7F5F2", "#2B2520", "#8A7D70"],
      hero: "assets/images/hero-botanical.jpg",
      path: "v13/"
    },
    {
      id: "v14",
      label: "V14",
      category: "compact",
      categoryLabel: "앱 · 벤토 · 컴팩트",
      title: "Accordion Folder",
      subtitle: "아코디언 서랍형",
      desc: "한 번에 한 서랍만 펼쳐지는 폴더 UI. 지도 서랍이 기본으로 열려 있어 길을 바로 확인 가능.",
      tags: ["아코디언", "원스크린", "딥모스"],
      palette: ["#F0EFEA", "#FAF9F6", "#2A332B", "#7E877D"],
      hero: "assets/images/hero-hanok.jpg",
      path: "v14/"
    },
    {
      id: "v15",
      label: "V15",
      category: "compact",
      categoryLabel: "앱 · 벤토 · 컴팩트",
      title: "Split Photo Sheet",
      subtitle: "상단 사진 + 하단 시트",
      desc: "상단 42% 고정 스와이프 사진 아래 라운드 바텀 시트 탭으로 초대·지도·달력·축의를 전환.",
      tags: ["분할화면", "바텀시트", "미드나잇"],
      palette: ["#F6F3EC", "#1B2845", "#C7A97A", "#FFFFFF"],
      hero: "assets/images/hero-film.jpg",
      path: "v15/"
    },
    {
      id: "v16",
      label: "V16",
      category: "compact",
      categoryLabel: "앱 · 벤토 · 컴팩트",
      title: "Planner Essentials",
      subtitle: "일정·지도 우선 실용형",
      desc: "하객이 가장 먼저 찾는 날짜·약도·교통편을 맨 위에 압축 배치한 실용 중심 컴팩트 템플릿.",
      tags: ["지도우선", "실용주의", "초간결"],
      palette: ["#F4F7FA", "#FFFFFF", "#273B5B", "#3A7D7C"],
      hero: "assets/images/gallery-table.jpg",
      path: "v16/"
    },
    {
      id: "v17",
      label: "V17",
      category: "concept",
      categoryLabel: "컨셉 템플릿",
      title: "First-Class Pass",
      subtitle: "보딩패스 3티켓 슬라이드",
      desc: "SEL→FOREVER 항공권 디자인의 3장 티켓 슬라이드. 바코드·게이트 안내·도착지 지도를 탑재.",
      tags: ["항공권", "티켓덱", "브래스골드"],
      palette: ["#F8F6F0", "#13294B", "#C5A059", "#E9E3D5"],
      hero: "assets/images/hero-film.jpg",
      path: "v17/"
    },
    {
      id: "v18",
      label: "V18",
      category: "concept",
      categoryLabel: "컨셉 템플릿",
      title: "Vinyl LP Player",
      subtitle: "바이닐 4트랙 플레이어",
      desc: "BGM 재생 시 회전하는 LP 레코드판과 4개 트랙 전환 탭으로 구성된 감성 오디오 청첩장.",
      tags: ["LP레코드", "BGM연동", "다크월넛"],
      palette: ["#191412", "#241D1A", "#F3E8D8", "#D98C5F"],
      hero: "assets/images/hero-evening.jpg",
      path: "v18/"
    },
    {
      id: "v19",
      label: "V19",
      category: "concept",
      categoryLabel: "컨셉 템플릿",
      title: "Wedding Gazette",
      subtitle: "미니 신문 3면 페이저",
      desc: "호외 신문 헤드라인과 1면 특보·2면 화보·3면 지도·안내 탭으로 넘겨보는 레트로 지면 템플릿.",
      tags: ["신문컨셉", "3면전환", "레트로"],
      palette: ["#F3EFE4", "#151515", "#8B2620", "#DCD5C3"],
      hero: "assets/images/gallery-rings.jpg",
      path: "v19/"
    },
    {
      id: "v20",
      label: "V20",
      category: "concept",
      categoryLabel: "컨셉 템플릿",
      title: "Messenger Invite",
      subtitle: "대화형 메신저 초대장",
      desc: "이대훈·이세형이 직접 말을 건네는 채팅 UI. 말풍선 사진·지도 카드·하단 퀵리플라이 제공.",
      tags: ["메신저형", "채팅UI", "지도카드"],
      palette: ["#EEF3F0", "#FFFFFF", "#2E5E4E", "#1D2A25"],
      hero: "assets/images/hero-botanical.jpg",
      path: "v20/"
    }
  ]
};
