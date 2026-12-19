/**
 * 모바일 청첩장 통합 데이터 (Single Source of Truth)
 * 이름, 날짜, 장소, 계좌번호, 연락처, 인사말, 갤러리 사진 정보는
 * 이 파일만 수정하면 v1 ~ v5 모든 시안과 메인 허브에 한 번에 반영됩니다.
 */
window.WEDDING_DATA = {
  siteUrl: "https://invite.daehun.app",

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
    isoDate: "2027-05-15T14:30:00+09:00",
    year: 2027,
    month: 5,
    day: 15,
    monthEn: "May",
    monthEnUpper: "MAY",
    weekdayKo: "토요일",
    weekdayShortKo: "토",
    weekdayEn: "Saturday",
    timeKo: "오후 2시 30분",
    dateDot: "2027. 05. 15",
    dateSlash: "2027 / 05 / 15",
    dateFilm: "'27 05 15",
    time24: "14:30"
  },

  venue: {
    name: "아뜰리에 드 성수",
    enName: "Atelier de Seongsu",
    hall: "3F 가든홀",
    address: "서울특별시 성동구 연무장길 74",
    tel: "02-468-2027",
    searchQuery: "성수동 연무장길 74",
    transit: {
      subway: "수인분당선 서울숲역 5번 출구 도보 6분 · 2호선 성수역 4번 출구 도보 9분",
      shuttle: "성수역 4번 출구 앞 예식 1시간 전부터 10분 간격 셔틀버스 운행",
      parking: "건물 내 지하주차장 이용 가능 (하객 2시간 무료 주차 등록)"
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
      time: "14:00",
      title: "Welcome Reception",
      desc: "웰컴 드링크 & 포토테이블"
    },
    {
      time: "14:30",
      title: "Wedding Ceremony",
      desc: "본식 세레머니 · 서약 및 성혼선언"
    },
    {
      time: "15:10",
      title: "Dinner & Toast",
      desc: "가든 피로연 및 식사 (3F 다이닝홀)"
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
      title: "Nocturne Champagne",
      subtitle: "미드나잇 시네마틱",
      desc: "옵시디언 다크 톤과 샴페인 골드 라인, 영화 포스터 풀블리드 히어로로 연출한 저녁 리셉션 무드.",
      tags: ["다크무드", "시네마틱", "골드포일"],
      palette: ["#0E0D0C", "#171513", "#D8C198", "#F5EFE6"],
      hero: "assets/images/hero-evening.jpg",
      path: "v5/"
    }
  ]
};
