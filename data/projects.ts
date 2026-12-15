// 프로젝트 목록이에요. 여기에 항목을 추가하면 목록 페이지와 상세 페이지가 자동으로 생겨요.
// 내용은 「Studio TAMA 2026 Portfolio」 PDF를 기준으로 정리했어요.
// - slug: 주소에 쓰여요. 예) slug: "verish-anguk" → /projects/verish-anguk
// - date: "2025.08"처럼 적으면 최신순으로 자동 정렬돼요. 월을 모르면 "2025"만 적어도 돼요.
// - 사진: public/images/projects/<slug>/ 폴더에 있어요. img("폴더/파일", 가로, 세로)
// - concept: 프로젝트 설명 / sections: 공간별 설명과 사진 (제목·설명이 없는 묶음도 돼요)

import { asset } from "@/lib/asset";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
};

export type ProjectSection = {
  title?: string;
  text?: string;
  images: ProjectImage[];
};

export type Project = {
  slug: string;
  name: string;
  place: string;
  client: string;
  category: "Retail" | "F&B";
  type: string;
  location?: string;
  date: string;
  area?: string;
  photo?: string;
  concept?: { title?: string; lead?: string; body: string[] };
  cover: ProjectImage;
  sections: ProjectSection[];
};

function img(path: string, width: number, height: number): ProjectImage {
  return { src: asset(`/images/projects/${path}`), width, height };
}

const projectList: Project[] = [
  {
    slug: "musinsa-songdo",
    name: "MUSINSA STORE",
    place: "Songdo Triple Street",
    client: "MUSINSA",
    category: "Retail",
    type: "Multi-Brand Select Shop",
    location: "Yeonsu-gu, Incheon",
    date: "2026.07",
    area: "1,122㎡",
    cover: img("musinsa-songdo/01.jpg", 644, 966),
    sections: [
      {
        images: [
          img("musinsa-songdo/02.jpg", 557, 743),
          img("musinsa-songdo/03.jpg", 560, 840),
          img("musinsa-songdo/04.jpg", 557, 743),
          img("musinsa-songdo/05.jpg", 964, 1285),
          img("musinsa-songdo/06.jpg", 551, 735),
          img("musinsa-songdo/07.jpg", 553, 830),
          img("musinsa-songdo/08.jpg", 902, 1203),
          img("musinsa-songdo/09.jpg", 553, 738),
          img("musinsa-songdo/10.jpg", 902, 1354),
          img("musinsa-songdo/11.jpg", 1785, 1190),
          img("musinsa-songdo/12.jpg", 964, 1285),
          img("musinsa-songdo/13.jpg", 551, 827),
          img("musinsa-songdo/14.jpg", 1800, 1200),
          img("musinsa-songdo/15.jpg", 1800, 1200),
          img("musinsa-songdo/16.jpg", 1130, 753),
          img("musinsa-songdo/17.jpg", 554, 832),
          img("musinsa-songdo/18.jpg", 964, 1285),
          img("musinsa-songdo/19.jpg", 964, 1285),
          img("musinsa-songdo/20.jpg", 551, 735),
        ],
      },
    ],
  },
  {
    slug: "hieta",
    name: "HIETA",
    place: "Pop-up Store, The Hyundai Seoul",
    client: "HIETA",
    category: "Retail",
    type: "Pop-up Retail",
    location: "Yeongdeungpo-gu, Seoul",
    date: "2026.06",
    area: "39㎡",
    cover: img("hieta/01.jpg", 723, 964),
    sections: [
      {
        images: [
          img("hieta/02.jpg", 1130, 753),
          img("hieta/03.jpg", 624, 832),
          img("hieta/04.jpg", 557, 743),
          img("hieta/05.jpg", 559, 746),
          img("hieta/06.jpg", 557, 743),
          img("hieta/07.jpg", 1800, 1200),
          img("hieta/08.jpg", 917, 1375),
          img("hieta/09.jpg", 1127, 751),
          img("hieta/10.jpg", 618, 824),
        ],
      },
    ],
  },
  {
    slug: "loe-bakeshop",
    name: "LOE BAKESHOP",
    place: "Seocho",
    client: "LOE BAKESHOP",
    category: "F&B",
    type: "Bakery Cafe",
    location: "Seocho-gu, Seoul",
    date: "2026.05",
    area: "38㎡",
    cover: img("loe-bakeshop/01.jpg", 724, 1086),
    sections: [
      {
        images: [
          img("loe-bakeshop/02.jpg", 1785, 1190),
          img("loe-bakeshop/03.jpg", 970, 1294),
          img("loe-bakeshop/04.jpg", 1680, 1260),
          img("loe-bakeshop/05.jpg", 842, 1263),
          img("loe-bakeshop/06.jpg", 842, 1263),
          img("loe-bakeshop/07.jpg", 551, 735),
          img("loe-bakeshop/08.jpg", 1130, 848),
          img("loe-bakeshop/09.jpg", 624, 832),
          img("loe-bakeshop/10.jpg", 562, 749),
          img("loe-bakeshop/11.jpg", 557, 743),
          img("loe-bakeshop/12.jpg", 559, 746),
          img("loe-bakeshop/13.jpg", 557, 836),
          img("loe-bakeshop/14.jpg", 557, 836),
          img("loe-bakeshop/15.jpg", 560, 840),
        ],
      },
    ],
  },
  {
    slug: "musinsa-ak-suwon",
    name: "MUSINSA STORE",
    place: "AK Suwon",
    client: "MUSINSA",
    category: "Retail",
    type: "Multi-Brand Select Shop",
    location: "Paldal-gu, Suwon",
    date: "2026.04",
    area: "945㎡",
    cover: img("musinsa-ak-suwon/01.jpg", 726, 968),
    sections: [
      {
        images: [
          img("musinsa-ak-suwon/02.jpg", 1763, 1322),
          img("musinsa-ak-suwon/03.jpg", 1800, 1200),
          img("musinsa-ak-suwon/04.jpg", 964, 1285),
          img("musinsa-ak-suwon/05.jpg", 620, 827),
          img("musinsa-ak-suwon/06.jpg", 1785, 1190),
          img("musinsa-ak-suwon/07.jpg", 553, 738),
          img("musinsa-ak-suwon/08.jpg", 902, 1354),
          img("musinsa-ak-suwon/09.jpg", 1127, 751),
          img("musinsa-ak-suwon/10.jpg", 896, 597),
          img("musinsa-ak-suwon/11.jpg", 894, 596),
          img("musinsa-ak-suwon/12.jpg", 564, 752),
          img("musinsa-ak-suwon/13.jpg", 1127, 751),
          img("musinsa-ak-suwon/14.jpg", 1785, 1190),
        ],
      },
    ],
  },
  {
    slug: "musinsa-mnfs",
    name: "MUSINSA MNFS",
    place: "Pop-up Store, Seongsu",
    client: "MUSINSA",
    category: "Retail",
    type: "Pop-up Retail",
    location: "Seongdong-gu, Seoul",
    date: "2026.04",
    area: "330㎡",
    concept: {
      title: "NEXT IN BRAND : UNBOXED",
      lead: "아직 열리지 않았던 새로운 브랜드의 가능성을 풀어내다.",
      body: [
        "UNBOXED는 포장된 상자를 여는 순간에서 출발한 개념입니다. 아직 드러나지 않았던 가능성이 천천히 풀리고, 그 안에 담겨 있던 이야기가 모습을 드러내는 과정을 담은 전시형 팝업 공간입니다.",
        "그 과정은 직접적으로 재현되기보다, 패키지가 열리는 순간의 감각을 디자인 언어로 재해석하여 공간에 담아냅니다. 이러한 방식은 브랜드를 과도하게 연출하기보다 각 브랜드가 지닌 이야기와 철학이 중심이 되도록 공간을 배경으로 남겨둡니다.",
        "서로 다른 브랜드의 감각을 맥락과 흐름 속에서 연출하여 각 브랜드가 지닌 고유한 세계관을 더욱 선명하게 드러내고, 방문자는 단순히 제품을 감상하는 것이 아니라 브랜드가 가진 철학과 태도, 그리고 스타일이 형성되는 과정을 이해하게 됩니다.",
      ],
    },
    cover: img("musinsa-mnfs/01.jpg", 917, 1223),
    sections: [
      {
        images: [
          img("musinsa-mnfs/02.jpg", 1186, 791),
          img("musinsa-mnfs/03.jpg", 1127, 751),
          img("musinsa-mnfs/04.jpg", 564, 752),
          img("musinsa-mnfs/05.jpg", 1785, 1190),
          img("musinsa-mnfs/06.jpg", 553, 738),
          img("musinsa-mnfs/07.jpg", 1130, 753),
          img("musinsa-mnfs/08.jpg", 624, 832),
          img("musinsa-mnfs/09.jpg", 552, 829),
          img("musinsa-mnfs/10.jpg", 1127, 751),
          img("musinsa-mnfs/11.jpg", 894, 1341),
          img("musinsa-mnfs/12.jpg", 1785, 1190),
          img("musinsa-mnfs/13.jpg", 1130, 753),
          img("musinsa-mnfs/14.jpg", 624, 832),
          img("musinsa-mnfs/15.jpg", 561, 842),
          img("musinsa-mnfs/16.jpg", 559, 746),
          img("musinsa-mnfs/17.jpg", 630, 840),
          img("musinsa-mnfs/18.jpg", 1130, 848),
          img("musinsa-mnfs/19.jpg", 553, 830),
          img("musinsa-mnfs/20.jpg", 944, 1259),
          img("musinsa-mnfs/21.jpg", 551, 827),
          img("musinsa-mnfs/22.jpg", 630, 945),
          img("musinsa-mnfs/23.jpg", 708, 945),
        ],
      },
    ],
  },
  {
    slug: "long-distance-club",
    name: "LONG DISTANCE CLUB",
    place: "Jeju",
    client: "LONG DISTANCE CLUB",
    category: "Retail",
    type: "Multi-Brand Select Shop",
    location: "Singwang-ro, Jeju",
    date: "2026",
    area: "260㎡",
    photo: "@keemdg",
    concept: {
      body: [
        "스테인리스와 우드, 선명한 블루 포인트로 러닝 브랜드의 에너지를 담아낸 롱디스턴스클럽 제주 셀렉트숍. 곡선형 집기가 매장 안의 흐름을 자연스럽게 이끕니다.",
      ],
    },
    cover: img("long-distance-club/01.jpg", 795, 1112),
    sections: [
      {
        images: [
          img("long-distance-club/02.jpg", 822, 1099),
          img("long-distance-club/03.jpg", 814, 1117),
          img("long-distance-club/04.jpg", 798, 1090),
          img("long-distance-club/05.jpg", 820, 1116),
        ],
      },
    ],
  },
  {
    slug: "musinsa-girls",
    name: "MUSINSA GIRLS",
    place: "Times Square",
    client: "MUSINSA",
    category: "Retail",
    type: "Multi-Brand Select Shop",
    location: "Yeongdeungpo-gu, Seoul",
    date: "2025.12",
    area: "330㎡",
    concept: {
      title: "취향을 알아가는 시간",
      body: [
        "무신사 걸즈는 무신사가 처음으로 선보이는 영캐주얼 여성복 중심의 오프라인 매장입니다. 이 공간은 하나의 스타일을 정의하기보다, 옷을 입고 고르고 조합하는 과정 자체가 자연스럽게 드러나는 장면을 만드는 데서 출발했습니다.",
        "밝은 톤의 우드로 마감된 바닥과 벽, 가구는 공간 전반에 안정감을 부여하며, 다양한 스타일을 자연스럽게 수용하는 배경이 됩니다. 벽을 따라 배치된 고정 가구가 동선과 흐름을 정리하고, 그 사이에 놓인 집기들은 자유로운 조합과 선택을 가능하게 합니다.",
        "무신사 걸즈는 완성된 이미지보다 선택과 시도가 반복되는 상태에 가까운 온도를 유지하며, 옷을 통해 자신을 표현하는 장면들을 하나의 씬으로 엮어낸 공간입니다.",
      ],
    },
    cover: img("musinsa-girls/01.jpg", 723, 964),
    sections: [
      {
        images: [
          img("musinsa-girls/02.jpg", 1274, 849),
        ],
      },
      {
        title: "Facade & VMD Zone",
        text: "외부에서는 정각이 아닌 형태의 파사드가 시선을 내부로 유도하며, 중심에 배치된 VMD를 통해 매장이 제안하는 스타일의 흐름을 드러냅니다. 카세트 방식으로 구성된 VMD는 마치 가장 아끼는 옷을 입기 전날, 정성스럽게 코디해 옷장에 걸어둔 듯한 상태를 연상시킵니다.",
        images: [
          img("musinsa-girls/03.jpg", 1127, 751),
          img("musinsa-girls/04.jpg", 552, 829),
          img("musinsa-girls/05.jpg", 1800, 1200),
          img("musinsa-girls/06.jpg", 917, 1223),
          img("musinsa-girls/07.jpg", 553, 738),
        ],
      },
      {
        title: "Bag & Cap Club",
        text: "백 앤 캡 클럽은 스타일을 마무리하는 영역으로, 가방과 모자 등 소품을 통해 각자의 표현을 정리하는 순간을 상상했습니다.",
        images: [
          img("musinsa-girls/08.jpg", 1130, 753),
          img("musinsa-girls/09.jpg", 554, 832),
        ],
      },
      {
        title: "Counter & Customer Flow",
        text: "매장 안쪽으로 이어지는 카운터는 선택의 흐름을 정리하는 마지막 지점입니다. 밝은 우드 톤의 연장선 위에 배치된 스크린들은, 좋아하는 그림이나 사진을 시기별로 걸어두는 방의 벽처럼 구성됩니다. 옷과 액세서리로 완성된 취향이 일상의 감도로 이어지는 순간입니다.",
        images: [
          img("musinsa-girls/10.jpg", 552, 829),
          img("musinsa-girls/11.jpg", 1127, 751),
          img("musinsa-girls/12.jpg", 895, 1193),
          img("musinsa-girls/13.jpg", 896, 597),
          img("musinsa-girls/14.jpg", 894, 596),
        ],
      },
    ],
  },
  {
    slug: "pp-bakery",
    name: "P.P. BAKERY",
    place: "Gangnam",
    client: "P.P. BAKERY",
    category: "F&B",
    type: "Bakery Cafe",
    location: "Gangnam-gu, Seoul",
    date: "2025.12",
    area: "140㎡",
    cover: img("pp-bakery/01.jpg", 723, 964),
    sections: [
      {
        images: [
          img("pp-bakery/02.jpg", 1800, 1200),
          img("pp-bakery/03.jpg", 862, 1293),
          img("pp-bakery/04.jpg", 1680, 1260),
          img("pp-bakery/05.jpg", 842, 1263),
          img("pp-bakery/06.jpg", 562, 750),
          img("pp-bakery/07.jpg", 557, 743),
          img("pp-bakery/08.jpg", 559, 746),
          img("pp-bakery/09.jpg", 845, 634),
          img("pp-bakery/10.jpg", 845, 634),
          img("pp-bakery/11.jpg", 907, 1210),
          img("pp-bakery/12.jpg", 551, 735),
          img("pp-bakery/13.jpg", 895, 1193),
          img("pp-bakery/14.jpg", 551, 735),
          img("pp-bakery/15.jpg", 907, 1210),
          img("pp-bakery/16.jpg", 895, 1193),
          img("pp-bakery/17.jpg", 557, 743),
          img("pp-bakery/18.jpg", 559, 746),
          img("pp-bakery/19.jpg", 557, 743),
        ],
      },
    ],
  },
  {
    slug: "verish-anguk",
    name: "VERISH",
    place: "Anguk Flagship Store",
    client: "VERISH",
    category: "Retail",
    type: "Flagship Store",
    location: "Jongno-gu, Seoul",
    date: "2025.08",
    area: "220㎡",
    concept: {
      title: "청연(靑煙)",
      lead: "‘청연(靑煙)’은 푸른빛을 띠며 조용히 퍼지는 연기를 뜻합니다. 강하게 드러나지 않지만, 서서히 스며들며 공간 전체에 은은한 결을 남기는 상태입니다.",
      body: [
        "Verish Anguk Flagship Store는 ‘청연’의 정서를 공간 경험으로 풀어낸 프로젝트입니다. 외형적으로는 절제되고 단정한 태도를 유지하면서도, 공간을 사용하는 인물의 움직임과 시선, 머무는 리듬을 따라 브랜드의 언어와 감성이 자연스럽게 스며들도록 설계했습니다.",
        "즉각적인 주목이나 과시적 연출보다는, 차분한 구조 안에서 재료의 결과 빛의 밀도, 디테일의 간격이 겹겹이 드러나며 은은하지만 분명한 감도를 형성하는 공간을 지향했습니다.",
        "또한 안국이라는 장소가 지닌 문화적 밀도와 주변 환경의 분위기 속에서, 이 공간은 튀기보다 스며드는 방식으로 자리 잡고자 했습니다. 브랜드의 세계관이 전면에 드러나기보다, 머무는 시간 속에서 서서히 인식되는 경험을 통해 Verish Anguk은 조용하지만 선명한 인상을 남기는 공간으로 완성되었습니다.",
      ],
    },
    cover: img("verish-anguk/01.jpg", 652, 978),
    sections: [
      {
        images: [
          img("verish-anguk/02.jpg", 1685, 1263),
          img("verish-anguk/03.jpg", 1169, 1754),
          img("verish-anguk/04.jpg", 1074, 803),
          img("verish-anguk/05.jpg", 649, 869),
        ],
      },
      {
        title: "1F First Impression",
        text: "1층은 외부에서 바로 인지되는 공간으로, 브랜드에 대한 첫인상을 형성하는 층입니다. 거리와 맞닿은 특성을 고려해 속옷보다는 형태와 실루엣이 비교적 분명한 액티브웨어를 중심으로 구성했으며, 처음 방문한 고객도 부담 없이 공간에 진입해 제품과 브랜드의 무드를 직관적으로 이해할 수 있도록 했습니다. 목재 기둥을 기반으로 한 시스템 가구는 진열·조명·거울의 기능을 하나의 구조 안에 통합해 자연스러운 동선과 시선의 흐름을 만들고, 공간 전반에 배치된 ‘청연’의 디테일은 여백과 리듬 속에서 결합되어, 제품이 차분하게 중심이 되는 1층의 풍경을 완성합니다.",
        images: [
          img("verish-anguk/06.jpg", 1130, 753),
          img("verish-anguk/07.jpg", 775, 1160),
        ],
      },
      {
        title: "Column-Based Hanger System",
        images: [
          img("verish-anguk/08.jpg", 504, 671),
          img("verish-anguk/09.jpg", 1299, 867),
          img("verish-anguk/10.jpg", 584, 877),
          img("verish-anguk/11.jpg", 556, 833),
          img("verish-anguk/12.jpg", 567, 850),
          img("verish-anguk/13.jpg", 559, 841),
          img("verish-anguk/14.jpg", 625, 832),
          img("verish-anguk/15.jpg", 627, 834),
        ],
      },
      {
        title: "Stair Structure",
        text: "이 계단은 단순한 수직 동선이 아닌, 카운터와 하나의 덩어리로 이어진 구조로 계획되어 공간의 중심축과 같은 역할을 합니다. 계단과 카운터가 분리된 요소로 인식되지 않도록 형태와 비례를 조율해, 매장 내부에서 하나의 연속된 매스로 인지되도록 설계했습니다. 이를 통해 시선과 동선이 자연스럽게 공간의 중심으로 모이도록 유도합니다.",
        images: [
          img("verish-anguk/16.jpg", 1567, 1045),
          img("verish-anguk/17.jpg", 764, 1146),
          img("verish-anguk/18.jpg", 1787, 1191),
          img("verish-anguk/19.jpg", 1229, 819),
          img("verish-anguk/20.jpg", 1169, 877),
          img("verish-anguk/21.jpg", 1164, 873),
          img("verish-anguk/22.jpg", 863, 1150),
          img("verish-anguk/23.jpg", 863, 1150),
          img("verish-anguk/24.jpg", 1239, 826),
          img("verish-anguk/25.jpg", 1229, 819),
        ],
      },
      {
        title: "Fitting Room Station",
        images: [
          img("verish-anguk/26.jpg", 783, 1044),
          img("verish-anguk/27.jpg", 1567, 1045),
          img("verish-anguk/28.jpg", 1792, 1195),
          img("verish-anguk/29.jpg", 508, 677),
        ],
      },
    ],
  },
  {
    slug: "verish-starfield",
    name: "VERISH",
    place: "Starfield Pop-up",
    client: "VERISH",
    category: "Retail",
    type: "Pop-up Retail",
    location: "Hanam-si, Gyeonggi-do",
    date: "2025.06",
    area: "125㎡",
    concept: {
      title: "Vreak Free",
      lead: "당연해진 불편함에 선을 긋다.",
      body: [
        "‘당연해진 불편함에 선을 긋다’라는 슬로건 아래, 여름 시즌 캠페인의 정서를 공간으로 확장한 프로젝트입니다. 키 컬러인 블루를 전면적으로 사용하되, 속옷이라는 제품의 성격에 맞춰 채도를 조율한 블루와 이를 부드럽게 받쳐주는 소재, 카펫의 물성을 겹쳐 적용하며 긴장과 안정이 공존하는 환경을 구성했습니다. 지나가는 행인들의 시선을 순간적으로 사로잡아야 하는 팝업의 특성을 고려해, 강렬한 이미지 연출과 동시에 부담 없이 진입할 수 있는 자연스러운 동선 구성에 집중했습니다.",
        "인어공주가 도시를 가로지르며 해방감을 표현한 캠페인 세계관은, 팝업 공간 안에서 하나의 동선이자 구조로 재해석되었습니다. 푸른 금속 구조물은 도시를 날아다니는 인어공주의 움직임을 은유적으로 담아내며, 행거와 전시 구조로 기능하고, 그 존재는 공간 전반의 흐름을 이끕니다.",
        "또한 인어공주의 행방이 ‘뉴스’로 다뤄진다는 설정은 미디어월 형태의 입구 게이트와 신문 가판대를 연상시키는 결제 키오스크로 확장되었고, 발광하는 브라월은 시선을 모아 속옷이라는 제품의 존재를 선명하게 부각시킵니다. 이 팝업은 하나의 장면처럼 구성된 공간 안에서, 베리시가 말하는 해방의 감각을 직관적으로 경험하도록 완성되었습니다.",
      ],
    },
    cover: img("verish-starfield/01.jpg", 724, 966),
    sections: [
      {
        images: [
          img("verish-starfield/02.jpg", 842, 1263),
        ],
      },
      {
        title: "Entrance News Media Wall",
        images: [
          img("verish-starfield/03.jpg", 1130, 753),
          img("verish-starfield/04.jpg", 783, 1044),
          img("verish-starfield/05.jpg", 1213, 910),
          img("verish-starfield/06.jpg", 822, 617),
          img("verish-starfield/07.jpg", 819, 615),
          img("verish-starfield/08.jpg", 1800, 1200),
        ],
      },
      {
        title: "Illuminated Bra Wall",
        images: [
          img("verish-starfield/09.jpg", 783, 1044),
          img("verish-starfield/10.jpg", 1130, 848),
          img("verish-starfield/11.jpg", 783, 1044),
          img("verish-starfield/12.jpg", 1130, 848),
          img("verish-starfield/13.jpg", 783, 1044),
          img("verish-starfield/14.jpg", 775, 1033),
          img("verish-starfield/15.jpg", 806, 1072),
          img("verish-starfield/16.jpg", 777, 1036),
          img("verish-starfield/17.jpg", 892, 1190),
          img("verish-starfield/18.jpg", 1242, 828),
          img("verish-starfield/19.jpg", 1171, 781),
        ],
      },
    ],
  },
  {
    slug: "komu",
    name: "KOMU",
    place: "Restaurant",
    client: "KOMU",
    category: "F&B",
    type: "Restaurant",
    date: "2025",
    concept: {
      body: [
        "원목 가구와 큰 창으로 들어오는 빛이 편안한 분위기를 만드는 다이닝 공간. 오픈 키친과 바 좌석으로 공간에 생기를 더했습니다.",
      ],
    },
    cover: img("komu/01.jpg", 840, 777),
    sections: [
      {
        images: [
          img("komu/02.jpg", 1062, 777),
        ],
      },
    ],
  },
  {
    slug: "andersson-bell-hyundai-pangyo",
    name: "ADSB ANDERSSON BELL",
    place: "Hyundai Pangyo",
    client: "ADSB ANDERSSON BELL",
    category: "Retail",
    type: "Showroom",
    location: "Seongnam-si, Gyeonggi-do",
    date: "2024.08",
    area: "110㎡",
    concept: {
      title: "미니멀함의 변주",
      body: [
        "이 공간의 디자인은 ‘미니멀함을 유지하면서 어떻게 변주를 만들어낼 것인가’라는 질문에서 출발했습니다. 미니멀함이 지닌 안정감을 바탕으로, 공간 전체가 풍부하고 역동적인 인상을 전달하도록 구성했습니다.",
        "전면의 메탈 패널은 차갑고 반복적인 리듬을 형성하며 공간의 인상을 정리하는 요소로 작동합니다. 의류와 액세서리는 동일한 메탈 소재의 디스플레이 테이블을 통해 전개되어, 구조적 통일감 속에서도 명확한 사용성과 전시성을 확보했습니다.",
        "반면 양측 벽면의 우드 패널에는 카멜레온 피그먼트를 적용해 시선의 각도에 따라 색과 밝기가 변화하도록 했으며, 이를 통해 공간을 바라보는 위치와 의류를 인식하는 방식에 따라 배경의 뉘앙스가 달라지도록 유도했습니다. 여기에 높이 조절이 가능한 행거와 붉은 비드 디테일을 더해, 자칫 차갑게 느껴질 수 있는 공간에 위트 있는 균형을 부여했습니다.",
      ],
    },
    cover: img("andersson-bell-hyundai-pangyo/01.jpg", 726, 968),
    sections: [
      {
        images: [
          img("andersson-bell-hyundai-pangyo/02.jpg", 1274, 849),
          img("andersson-bell-hyundai-pangyo/03.jpg", 857, 1285),
          img("andersson-bell-hyundai-pangyo/04.jpg", 551, 827),
          img("andersson-bell-hyundai-pangyo/05.jpg", 1785, 1190),
          img("andersson-bell-hyundai-pangyo/06.jpg", 553, 738),
          img("andersson-bell-hyundai-pangyo/07.jpg", 902, 1203),
          img("andersson-bell-hyundai-pangyo/08.jpg", 561, 842),
          img("andersson-bell-hyundai-pangyo/09.jpg", 560, 840),
          img("andersson-bell-hyundai-pangyo/10.jpg", 560, 840),
          img("andersson-bell-hyundai-pangyo/11.jpg", 958, 1278),
          img("andersson-bell-hyundai-pangyo/12.jpg", 630, 945),
          img("andersson-bell-hyundai-pangyo/13.jpg", 839, 1259),
          img("andersson-bell-hyundai-pangyo/14.jpg", 551, 735),
          img("andersson-bell-hyundai-pangyo/15.jpg", 560, 840),
        ],
      },
    ],
  },
  {
    slug: "andersson-bell-the-hyundai-seoul",
    name: "ADSB ANDERSSON BELL",
    place: "The Hyundai Seoul",
    client: "ADSB ANDERSSON BELL",
    category: "Retail",
    type: "Showroom",
    location: "Yeongdeungpo-gu, Seoul",
    date: "2024.05",
    area: "84㎡",
    concept: {
      title: "모던 그로테스크",
      body: [
        "이 공간은 실험적인 태도를 지닌 앤더슨벨의 시각적 감각을 응축한 하나의 장면으로 설정했습니다. 디자인의 접근은 모던한 그로테스크적 표현을 기반으로, 구조와 표면의 대비를 통해 브랜드의 개성을 선명하게 드러내는 데서 출발했습니다.",
        "격자 패턴과 미니멀한 박스형 카운터로 공간의 골격을 정리하는 한편, 그라데이션을 입힌 목재 합판과 화려한 패브릭 마감, 실제 의류 제작에 사용되는 리벳 디테일을 적용해 브랜드 고유의 강한 디자인 언어를 공간 전반에 반영했습니다.",
        "이러한 과감한 조합은 브랜드의 정체성을 공간적으로 번역하는 동시에, 방문객에게 강렬하고 새로운 인상을 남기는 매장 경험을 완성했습니다.",
      ],
    },
    cover: img("andersson-bell-the-hyundai-seoul/01.jpg", 644, 966),
    sections: [
      {
        images: [
          img("andersson-bell-the-hyundai-seoul/02.jpg", 1274, 849),
          img("andersson-bell-the-hyundai-seoul/03.jpg", 1785, 1190),
          img("andersson-bell-the-hyundai-seoul/04.jpg", 907, 1210),
          img("andersson-bell-the-hyundai-seoul/05.jpg", 861, 1292),
          img("andersson-bell-the-hyundai-seoul/06.jpg", 902, 1203),
          img("andersson-bell-the-hyundai-seoul/07.jpg", 863, 1292),
          img("andersson-bell-the-hyundai-seoul/08.jpg", 861, 1292),
          img("andersson-bell-the-hyundai-seoul/09.jpg", 907, 1210),
          img("andersson-bell-the-hyundai-seoul/10.jpg", 1785, 1190),
          img("andersson-bell-the-hyundai-seoul/11.jpg", 878, 1170),
          img("andersson-bell-the-hyundai-seoul/12.jpg", 878, 1170),
          img("andersson-bell-the-hyundai-seoul/13.jpg", 894, 1341),
        ],
      },
    ],
  },
  {
    slug: "seonsim",
    name: "SEONSIM",
    place: "Mapo",
    client: "SEONSIM",
    category: "F&B",
    type: "Dining & Bar",
    location: "Mapo-gu, Seoul",
    date: "2024.05",
    area: "95㎡",
    cover: img("seonsim/01.jpg", 644, 966),
    sections: [
      {
        images: [
          img("seonsim/02.jpg", 905, 1206),
          img("seonsim/03.jpg", 1800, 1350),
          img("seonsim/04.jpg", 1785, 1190),
          img("seonsim/05.jpg", 631, 842),
          img("seonsim/06.jpg", 631, 842),
          img("seonsim/07.jpg", 631, 842),
          img("seonsim/08.jpg", 1127, 751),
          img("seonsim/09.jpg", 564, 752),
          img("seonsim/10.jpg", 907, 1210),
          img("seonsim/11.jpg", 842, 1263),
        ],
      },
    ],
  },
];

// 최신순으로 정렬해요. 날짜가 같으면 위 목록에 적은 순서를 지켜요.
const sortKey = (date: string) => Number(date.replace(".", "").padEnd(6, "0"));
export const projects = [...projectList].sort(
  (a, b) => sortKey(b.date) - sortKey(a.date),
);

// 프로젝트 분류예요. slug는 주소에 쓰여요. 예) /projects?category=retail
export const categories = [
  { slug: "retail", label: "Retail" },
  { slug: "fnb", label: "F&B" },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

// 화면에 보여줄 이름. 예) "VERISH — Anguk Flagship Store"
export function projectTitle(project: Project) {
  return `${project.name} — ${project.place}`;
}

// 연도만 뽑아요. 예) "2025.08" → "2025"
export function projectYear(project: Project) {
  return project.date.slice(0, 4);
}

// 모든 사진을 순서대로 모아요 (대표 사진 포함)
export function allImages(project: Project) {
  return [project.cover, ...project.sections.flatMap((section) => section.images)];
}
