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
  en: "Interior & spatial branding studio based in Seoul",
};

// 스튜디오 소개 글이에요. (2026 Portfolio 2쪽)
export const statement = {
  headline:
    "Studio TAMA reveals ideas through bold visuals and the language of space.",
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
  },
  {
    title: "Pop-up & Exhibition",
    ko: "팝업 · 전시 공간",
    description:
      "Pop-up stores and exhibition spaces that leave a strong impression in a short time.",
  },
  {
    title: "F&B Space",
    ko: "카페 · 베이커리 · 레스토랑",
    description:
      "Comfortable, memorable spaces shaped around how guests stay and how staff work.",
  },
  {
    title: "Space Branding",
    ko: "공간 브랜딩 · 비주얼",
    description:
      "Graphics, signage and displays that connect a brand's visual language to space.",
  },
];

export const process = [
  {
    title: "Consulting",
    ko: "상담",
    description: "We define the purpose, schedule and budget together.",
  },
  {
    title: "Planning",
    ko: "기획",
    description: "We study the brand and its users to set direction and circulation.",
  },
  {
    title: "Design",
    ko: "디자인",
    description: "We propose detailed plans, materials, lighting and fixtures.",
  },
  {
    title: "Build & Open",
    ko: "시공 · 오픈",
    description: "We review construction with you and see the space through to opening.",
  },
];
