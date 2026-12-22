// 글은 영문이 기본이고, 이름 끝에 Ko가 붙은 항목(linesKo, descriptionKo …)은 KR 버튼을 누르면 보이는 한국어예요.
// 사이트 전체에서 쓰는 회사 정보예요. 연락처가 바뀌면 여기만 고치면 됩니다.
export const site = {
  name: "STUDIO TAMA",
  tagline: "Space and Visual",
  email: "info@tama.kr",
  instagram: {
    handle: "@studiotama.kr",
    url: "https://www.instagram.com/studiotama.kr/",
  },
  location: "Seoul, Korea",
};

// 메인 첫 화면 맨 위의 한 줄 소개예요. (줄바꿈은 lines 배열로 나눠요)
export const intro = {
  lines: ["An interior design studio", "building brands through space and visual."],
  linesKo: ["공간과 비주얼로 브랜드를 짓는", "인테리어 디자인 스튜디오"],
  en: "Interior & spatial branding studio based in Seoul",
};

// 스튜디오 소개 글이에요. (2026 Portfolio 2쪽)
export const statement = {
  headline:
    "Studio TAMA reveals ideas through bold visuals and the language of space.",
  headlineKo:
    "스튜디오 타마는 강렬한 비주얼과 공간의 언어를 통해 개념을 드러내는 작업을 합니다.",
  ko: [
    "형태와 감각의 경계를 탐구하며, 은유적으로 형성된 관계와 명확한 상징이 함께 작동하는 공간을 만듭니다.",
    "보이지 않는 개념을 구조, 동선, 재료와 빛으로 구체화하는 것이 우리의 방식입니다. 구조와 표면, 빛과 그림자가 만들어내는 긴장 속에서 시각적 인상과 미묘한 감정을 조율하며, 공간을 경험하고 해석할 수 있는 하나의 장으로 확장합니다.",
  ],
  en: [
    "Exploring the boundary between form and perception, we create spaces where metaphorically formed relationships and clear symbols operate together.",
    "Our approach is to materialize invisible concepts through structure, circulation, materials, and light. Within the tension created by structure and surface, light and shadow, we calibrate visual impact and subtle emotions, expanding space into a field to be experienced and interpreted.",
  ],
};

// 작업 방식의 네 가지 재료예요. (소개 글의 "구조, 동선, 재료와 빛")
export const elements = [
  { title: "Structure", ko: "구조" },
  { title: "Circulation", ko: "동선" },
  { title: "Material", ko: "재료" },
  { title: "Light", ko: "빛" },
];

export const services = [
  {
    title: "Retail & Flagship",
    ko: "리테일 · 플래그십 스토어",
    description:
      "Stores that become a brand's first impression, designed as one flow from circulation to fixtures and lighting.",
    descriptionKo:
      "브랜드의 첫인상이 되는 매장을 동선, 집기, 조명까지 하나의 흐름으로 설계합니다.",
  },
  {
    title: "Pop-up & Exhibition",
    ko: "팝업 · 전시 공간",
    description:
      "Pop-up stores and exhibition spaces that leave a strong impression in a short time.",
    descriptionKo:
      "짧은 기간 안에 강한 인상을 남기는 팝업 스토어와 전시 공간을 기획합니다.",
  },
  {
    title: "F&B Space",
    ko: "카페 · 베이커리 · 레스토랑",
    description:
      "Comfortable, memorable spaces shaped around how guests stay and how staff work.",
    descriptionKo:
      "머무는 시간과 운영 동선을 함께 고려해 편안하고 오래 기억되는 공간을 만듭니다.",
  },
  {
    title: "Space Branding",
    ko: "공간 브랜딩 · 비주얼",
    description:
      "Graphics, signage and displays that connect a brand's visual language to space.",
    descriptionKo:
      "그래픽, 사이니지, 디스플레이까지 브랜드의 시각 언어를 공간에 연결합니다.",
  },
];

export const process = [
  {
    title: "Consulting",
    ko: "상담",
    description: "We define the purpose, schedule and budget together.",
    descriptionKo: "공간의 목적과 일정, 예산을 함께 정리합니다.",
  },
  {
    title: "Planning",
    ko: "기획",
    description: "We study the brand and its users to set direction and circulation.",
    descriptionKo: "브랜드와 사용자를 분석해 공간의 방향과 동선을 잡습니다.",
  },
  {
    title: "Design",
    ko: "디자인",
    description: "We propose detailed plans, materials, lighting and fixtures.",
    descriptionKo: "평면, 소재, 조명, 집기까지 구체적인 디자인을 제안합니다.",
  },
  {
    title: "Build & Open",
    ko: "시공 · 오픈",
    description: "We review construction with you and see the space through to opening.",
    descriptionKo: "시공 과정을 함께 점검하며 오픈까지 완성도를 지킵니다.",
  },
];
