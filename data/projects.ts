// 프로젝트 목록이에요. 여기에 항목을 추가하면 목록 페이지와 상세 페이지가 자동으로 생겨요.
// 새 프로젝트를 올리는 방법은 README.md의 「포트폴리오 추가하기」를 참고하세요.
//
// - slug: 주소이자 사진 폴더 이름이에요. 예) slug: "verish-anguk"
//         → 주소 /projects/verish-anguk, 사진 public/images/projects/verish-anguk/
// - date: "2025.08"처럼 적으면 최신순으로 자동 정렬돼요. 월을 모르면 "2025"만 적어도 돼요.
// - 사진: 폴더에 넣기만 하면 돼요. 크기는 자동으로 읽어요. (scripts/images.mjs)
//   · cover를 적지 않으면 폴더의 첫 사진(이름순)이 대표 사진이 돼요.
//   · sections를 적지 않으면 나머지 사진이 모두 한 묶음으로 보여요.
//   · sections를 적으면 묶음마다 제목·설명과 사진 파일 이름을 적어요.
// - concept: 프로젝트 설명 (없어도 돼요)

import { asset } from "@/lib/asset";
import { photoSizes } from "./images.generated";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
};

export type ProjectSection = {
  title?: string;
  text?: string;
  /** 한국어 설명 (KR 버튼을 누르면 보여요. 없으면 영문이 그대로 보여요) */
  textKo?: string;
  images: ProjectImage[];
};

type Info = {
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
  concept?: {
    title?: string;
    lead?: string;
    body: string[];
    /** 한국어 버전 (KR 버튼을 누르면 보여요. 없는 항목은 영문이 그대로 보여요) */
    ko?: { title?: string; lead?: string; body?: string[] };
  };
};

// data에 적는 모양
type ProjectEntry = Info & {
  cover?: string;
  sections?: { title?: string; text?: string; textKo?: string; photos: string[] }[];
};

// 화면에서 쓰는 모양 (사진 크기까지 채워진 것)
export type Project = Info & {
  cover: ProjectImage;
  sections: ProjectSection[];
};

const entries: ProjectEntry[] = [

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
      lead: "Unfolding the possibilities of new brands yet to be opened.",
      body: [
        "UNBOXED begins with the moment a wrapped box is opened. It is an exhibition-style pop-up that captures how hidden possibilities slowly unfold and the stories held inside come into view.",
        "Rather than recreating that process literally, the space reinterprets the feeling of an opening package as a design language. Instead of over-staging the brands, the space stays in the background so that each brand's story and philosophy can take the lead.",
        "By arranging different brands within a shared context and flow, the space sharpens each brand's own world. Visitors do not simply look at products; they come to understand each brand's philosophy, attitude and the way its style takes shape.",
      ],
      ko: {
        title: "NEXT IN BRAND : UNBOXED",
        lead: "아직 열리지 않았던 새로운 브랜드의 가능성을 풀어내다.",
        body: [
          "UNBOXED는 포장된 상자를 여는 순간에서 출발한 개념입니다. 아직 드러나지 않았던 가능성이 천천히 풀리고, 그 안에 담겨 있던 이야기가 모습을 드러내는 과정을 담은 전시형 팝업 공간입니다.",
          "그 과정은 직접적으로 재현되기보다, 패키지가 열리는 순간의 감각을 디자인 언어로 재해석하여 공간에 담아냅니다. 이러한 방식은 브랜드를 과도하게 연출하기보다 각 브랜드가 지닌 이야기와 철학이 중심이 되도록 공간을 배경으로 남겨둡니다.",
          "서로 다른 브랜드의 감각을 맥락과 흐름 속에서 연출하여 각 브랜드가 지닌 고유한 세계관을 더욱 선명하게 드러내고, 방문자는 단순히 제품을 감상하는 것이 아니라 브랜드가 가진 철학과 태도, 그리고 스타일이 형성되는 과정을 이해하게 됩니다.",
        ],
      },
    },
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
        "A select shop in Jeju for Long Distance Club, capturing the energy of running brands with stainless steel, wood and vivid blue accents. Curved fixtures guide the flow through the store.",
      ],
      ko: {
        body: [
          "스테인리스와 우드, 선명한 블루 포인트로 러닝 브랜드의 에너지를 담아낸 롱디스턴스클럽 제주 셀렉트숍. 곡선형 집기가 매장 안의 흐름을 자연스럽게 이끕니다.",
        ],
      },
    },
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
      title: "Time to Discover Your Taste",
      body: [
        "MUSINSA GIRLS is MUSINSA's first offline store focused on young casual womenswear. Rather than defining a single style, the space set out to make the very process of trying on, choosing and combining clothes visible.",
        "Floors, walls and furniture finished in light wood give the whole space a calm stability and a background that welcomes many styles. Built-in furniture along the walls organizes circulation, while the fixtures in between allow free combination and choice.",
        "Closer to a state of repeated choosing and trying than to a finished image, MUSINSA GIRLS weaves moments of self-expression through clothing into a single scene.",
      ],
      ko: {
        title: "취향을 알아가는 시간",
        body: [
          "무신사 걸즈는 무신사가 처음으로 선보이는 영캐주얼 여성복 중심의 오프라인 매장입니다. 이 공간은 하나의 스타일을 정의하기보다, 옷을 입고 고르고 조합하는 과정 자체가 자연스럽게 드러나는 장면을 만드는 데서 출발했습니다.",
          "밝은 톤의 우드로 마감된 바닥과 벽, 가구는 공간 전반에 안정감을 부여하며, 다양한 스타일을 자연스럽게 수용하는 배경이 됩니다. 벽을 따라 배치된 고정 가구가 동선과 흐름을 정리하고, 그 사이에 놓인 집기들은 자유로운 조합과 선택을 가능하게 합니다.",
          "무신사 걸즈는 완성된 이미지보다 선택과 시도가 반복되는 상태에 가까운 온도를 유지하며, 옷을 통해 자신을 표현하는 장면들을 하나의 씬으로 엮어낸 공간입니다.",
        ],
      },
    },
    sections: [
      {
        photos: ["02.jpg"],
      },
      {
        title: "Facade & VMD Zone",
        text: "From outside, an angled facade draws the eye inward, and the central VMD reveals the flow of styles the store proposes. Built like cassettes, the VMD recalls the night before wearing a favorite outfit, carefully styled and hung in the closet.",
        textKo: "외부에서는 정각이 아닌 형태의 파사드가 시선을 내부로 유도하며, 중심에 배치된 VMD를 통해 매장이 제안하는 스타일의 흐름을 드러냅니다. 카세트 방식으로 구성된 VMD는 마치 가장 아끼는 옷을 입기 전날, 정성스럽게 코디해 옷장에 걸어둔 듯한 상태를 연상시킵니다.",
        photos: ["03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"],
      },
      {
        title: "Bag & Cap Club",
        text: "The Bag & Cap Club is where a look is finished, imagined as the moment each person completes their expression with bags, caps and accessories.",
        textKo: "백 앤 캡 클럽은 스타일을 마무리하는 영역으로, 가방과 모자 등 소품을 통해 각자의 표현을 정리하는 순간을 상상했습니다.",
        photos: ["08.jpg", "09.jpg"],
      },
      {
        title: "Counter & Customer Flow",
        text: "The counter at the back of the store is the last point in the flow of choices. Screens set along the light wood line are arranged like a bedroom wall where favorite pictures and photos are changed over time. It is where a taste completed with clothes and accessories carries into everyday life.",
        textKo: "매장 안쪽으로 이어지는 카운터는 선택의 흐름을 정리하는 마지막 지점입니다. 밝은 우드 톤의 연장선 위에 배치된 스크린들은, 좋아하는 그림이나 사진을 시기별로 걸어두는 방의 벽처럼 구성됩니다. 옷과 액세서리로 완성된 취향이 일상의 감도로 이어지는 순간입니다.",
        photos: ["10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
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
      title: "Cheongyeon (Blue Smoke)",
      lead: "Cheongyeon means a bluish smoke that spreads quietly. It never asserts itself, yet it slowly seeps in and leaves a subtle texture across the whole space.",
      body: [
        "The Verish Anguk Flagship Store translates the mood of Cheongyeon into a spatial experience. While keeping a restrained, composed exterior, it was designed so that the brand's language and sensibility seep in naturally, following the movement, gaze and pace of the people who use it.",
        "Instead of instant attention or showy staging, it aims for a space where the grain of materials, the density of light and the spacing of details reveal themselves layer by layer within a calm structure, creating a subtle but distinct sensibility.",
        "Amid the cultural density of Anguk and the atmosphere of its surroundings, the store settles in by blending in rather than standing out. Rather than putting the brand's world up front, it lets visitors discover it gradually as they stay, leaving a quiet but vivid impression.",
      ],
      ko: {
        title: "청연(靑煙)",
        lead: "‘청연(靑煙)’은 푸른빛을 띠며 조용히 퍼지는 연기를 뜻합니다. 강하게 드러나지 않지만, 서서히 스며들며 공간 전체에 은은한 결을 남기는 상태입니다.",
        body: [
          "Verish Anguk Flagship Store는 ‘청연’의 정서를 공간 경험으로 풀어낸 프로젝트입니다. 외형적으로는 절제되고 단정한 태도를 유지하면서도, 공간을 사용하는 인물의 움직임과 시선, 머무는 리듬을 따라 브랜드의 언어와 감성이 자연스럽게 스며들도록 설계했습니다.",
          "즉각적인 주목이나 과시적 연출보다는, 차분한 구조 안에서 재료의 결과 빛의 밀도, 디테일의 간격이 겹겹이 드러나며 은은하지만 분명한 감도를 형성하는 공간을 지향했습니다.",
          "또한 안국이라는 장소가 지닌 문화적 밀도와 주변 환경의 분위기 속에서, 이 공간은 튀기보다 스며드는 방식으로 자리 잡고자 했습니다. 브랜드의 세계관이 전면에 드러나기보다, 머무는 시간 속에서 서서히 인식되는 경험을 통해 Verish Anguk은 조용하지만 선명한 인상을 남기는 공간으로 완성되었습니다.",
        ],
      },
    },
    sections: [
      {
        photos: ["02.jpg", "03.jpg", "04.jpg", "05.jpg"],
      },
      {
        title: "1F First Impression",
        text: "The first floor is seen straight from the street and shapes the first impression of the brand. Facing the street, it centers on activewear with clear forms and silhouettes rather than underwear, so first-time visitors can step in easily and grasp the products and mood at a glance. System furniture built on wooden columns combines display, lighting and mirrors in one structure to create a natural flow of movement and sight, while Cheongyeon details placed throughout come together in space and rhythm, letting the products calmly take center stage.",
        textKo: "1층은 외부에서 바로 인지되는 공간으로, 브랜드에 대한 첫인상을 형성하는 층입니다. 거리와 맞닿은 특성을 고려해 속옷보다는 형태와 실루엣이 비교적 분명한 액티브웨어를 중심으로 구성했으며, 처음 방문한 고객도 부담 없이 공간에 진입해 제품과 브랜드의 무드를 직관적으로 이해할 수 있도록 했습니다. 목재 기둥을 기반으로 한 시스템 가구는 진열·조명·거울의 기능을 하나의 구조 안에 통합해 자연스러운 동선과 시선의 흐름을 만들고, 공간 전반에 배치된 ‘청연’의 디테일은 여백과 리듬 속에서 결합되어, 제품이 차분하게 중심이 되는 1층의 풍경을 완성합니다.",
        photos: ["06.jpg", "07.jpg"],
      },
      {
        title: "Column-Based Hanger System",
        photos: ["08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg"],
      },
      {
        title: "Stair Structure",
        text: "More than a vertical route, the stair is planned as one mass continuous with the counter and acts as the central axis of the store. Its form and proportions were tuned so that stair and counter read as a single continuous volume rather than separate elements, drawing sight lines and movement naturally to the center of the space.",
        textKo: "이 계단은 단순한 수직 동선이 아닌, 카운터와 하나의 덩어리로 이어진 구조로 계획되어 공간의 중심축과 같은 역할을 합니다. 계단과 카운터가 분리된 요소로 인식되지 않도록 형태와 비례를 조율해, 매장 내부에서 하나의 연속된 매스로 인지되도록 설계했습니다. 이를 통해 시선과 동선이 자연스럽게 공간의 중심으로 모이도록 유도합니다.",
        photos: ["16.jpg", "17.jpg", "18.jpg", "19.jpg", "20.jpg", "21.jpg", "22.jpg", "23.jpg", "24.jpg", "25.jpg"],
      },
      {
        title: "Fitting Room Station",
        photos: ["26.jpg", "27.jpg", "28.jpg", "29.jpg"],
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
      lead: "Drawing a line under discomfort we took for granted.",
      body: [
        "Under the slogan \"Drawing a line under discomfort we took for granted,\" the project extends the mood of the summer campaign into space. Blue, the key color, is used throughout, with its saturation tuned to suit underwear and layered with soft materials and carpet to create an environment where tension and calm coexist. Since a pop-up must catch passers-by in an instant, the design focused on a bold image together with an easy, natural way in.",
        "The campaign's story of a mermaid crossing the city in a burst of freedom is reinterpreted as a route and structure within the pop-up. A blue metal structure is a metaphor for the mermaid flying through the city; it works as hangers and display, and leads the flow of the whole space.",
        "The idea that the mermaid's whereabouts make the news extends into a media-wall entrance gate and a checkout kiosk that recalls a newsstand, while an illuminated bra wall gathers attention and puts the product clearly in focus. Composed like a single scene, the pop-up lets visitors feel the sense of freedom Verish speaks of.",
      ],
      ko: {
        title: "Vreak Free",
        lead: "당연해진 불편함에 선을 긋다.",
        body: [
          "‘당연해진 불편함에 선을 긋다’라는 슬로건 아래, 여름 시즌 캠페인의 정서를 공간으로 확장한 프로젝트입니다. 키 컬러인 블루를 전면적으로 사용하되, 속옷이라는 제품의 성격에 맞춰 채도를 조율한 블루와 이를 부드럽게 받쳐주는 소재, 카펫의 물성을 겹쳐 적용하며 긴장과 안정이 공존하는 환경을 구성했습니다. 지나가는 행인들의 시선을 순간적으로 사로잡아야 하는 팝업의 특성을 고려해, 강렬한 이미지 연출과 동시에 부담 없이 진입할 수 있는 자연스러운 동선 구성에 집중했습니다.",
          "인어공주가 도시를 가로지르며 해방감을 표현한 캠페인 세계관은, 팝업 공간 안에서 하나의 동선이자 구조로 재해석되었습니다. 푸른 금속 구조물은 도시를 날아다니는 인어공주의 움직임을 은유적으로 담아내며, 행거와 전시 구조로 기능하고, 그 존재는 공간 전반의 흐름을 이끕니다.",
          "또한 인어공주의 행방이 ‘뉴스’로 다뤄진다는 설정은 미디어월 형태의 입구 게이트와 신문 가판대를 연상시키는 결제 키오스크로 확장되었고, 발광하는 브라월은 시선을 모아 속옷이라는 제품의 존재를 선명하게 부각시킵니다. 이 팝업은 하나의 장면처럼 구성된 공간 안에서, 베리시가 말하는 해방의 감각을 직관적으로 경험하도록 완성되었습니다.",
        ],
      },
    },
    sections: [
      {
        photos: ["02.jpg"],
      },
      {
        title: "Entrance News Media Wall",
        photos: ["03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg"],
      },
      {
        title: "Illuminated Bra Wall",
        photos: ["09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg"],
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
        "A dining space where solid wood furniture and light from large windows create a relaxed atmosphere. An open kitchen and bar seating bring the room to life.",
      ],
      ko: {
        body: [
          "원목 가구와 큰 창으로 들어오는 빛이 편안한 분위기를 만드는 다이닝 공간. 오픈 키친과 바 좌석으로 공간에 생기를 더했습니다.",
        ],
      },
    },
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
      title: "Variations on Minimalism",
      body: [
        "The design began with a question: how can we create variation while staying minimal? Built on the stability of minimalism, the space was composed to give a rich and dynamic impression as a whole.",
        "Metal panels at the front set a cool, repetitive rhythm that defines the impression of the space. Clothing and accessories are laid out on display tables of the same metal, keeping clear function and display within a unified structure.",
        "In contrast, the wood panels on both side walls are finished with chameleon pigment, so their color and brightness shift with the viewing angle and the background changes with where you stand and how you see the clothes. Height-adjustable hangers and red bead details add a witty balance to a space that could otherwise feel cold.",
      ],
      ko: {
        title: "미니멀함의 변주",
        body: [
          "이 공간의 디자인은 ‘미니멀함을 유지하면서 어떻게 변주를 만들어낼 것인가’라는 질문에서 출발했습니다. 미니멀함이 지닌 안정감을 바탕으로, 공간 전체가 풍부하고 역동적인 인상을 전달하도록 구성했습니다.",
          "전면의 메탈 패널은 차갑고 반복적인 리듬을 형성하며 공간의 인상을 정리하는 요소로 작동합니다. 의류와 액세서리는 동일한 메탈 소재의 디스플레이 테이블을 통해 전개되어, 구조적 통일감 속에서도 명확한 사용성과 전시성을 확보했습니다.",
          "반면 양측 벽면의 우드 패널에는 카멜레온 피그먼트를 적용해 시선의 각도에 따라 색과 밝기가 변화하도록 했으며, 이를 통해 공간을 바라보는 위치와 의류를 인식하는 방식에 따라 배경의 뉘앙스가 달라지도록 유도했습니다. 여기에 높이 조절이 가능한 행거와 붉은 비드 디테일을 더해, 자칫 차갑게 느껴질 수 있는 공간에 위트 있는 균형을 부여했습니다.",
        ],
      },
    },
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
      title: "Modern Grotesque",
      body: [
        "The space is set up as a single scene that condenses the experimental visual sense of Andersson Bell. The design starts from a modern grotesque expression, using the contrast between structure and surface to bring out the brand's character.",
        "A grid pattern and a minimal box-shaped counter set the framework, while gradient-finished plywood, bold fabric finishes and rivet details used in real garment making carry the brand's strong design language throughout.",
        "This daring combination translates the brand's identity into space and creates a store experience that leaves visitors with a strong, fresh impression.",
      ],
      ko: {
        title: "모던 그로테스크",
        body: [
          "이 공간은 실험적인 태도를 지닌 앤더슨벨의 시각적 감각을 응축한 하나의 장면으로 설정했습니다. 디자인의 접근은 모던한 그로테스크적 표현을 기반으로, 구조와 표면의 대비를 통해 브랜드의 개성을 선명하게 드러내는 데서 출발했습니다.",
          "격자 패턴과 미니멀한 박스형 카운터로 공간의 골격을 정리하는 한편, 그라데이션을 입힌 목재 합판과 화려한 패브릭 마감, 실제 의류 제작에 사용되는 리벳 디테일을 적용해 브랜드 고유의 강한 디자인 언어를 공간 전반에 반영했습니다.",
          "이러한 과감한 조합은 브랜드의 정체성을 공간적으로 번역하는 동시에, 방문객에게 강렬하고 새로운 인상을 남기는 매장 경험을 완성했습니다.",
        ],
      },
    },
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
  },
];

// 사진 파일 이름 → 주소와 크기. 폴더에 없는 이름을 적으면 바로 알려줘요.
function photo(slug: string, file: string): ProjectImage {
  const size = photoSizes[slug]?.[file];
  if (!size) {
    throw new Error(
      `사진을 찾을 수 없어요: public/images/projects/${slug}/${file}`,
    );
  }
  return {
    src: asset(`/images/projects/${slug}/${file}`),
    width: size[0],
    height: size[1],
  };
}

function build({ cover, sections, ...info }: ProjectEntry): Project {
  const files = Object.keys(photoSizes[info.slug] ?? {});
  const coverFile = cover ?? files[0];
  if (!coverFile) {
    throw new Error(`사진 폴더가 비어 있어요: public/images/projects/${info.slug}/`);
  }
  const groups = sections ?? [
    { photos: files.filter((file) => file !== coverFile) },
  ];
  return {
    ...info,
    cover: photo(info.slug, coverFile),
    sections: groups.map(({ photos, ...text }) => ({
      ...text,
      images: photos.map((file) => photo(info.slug, file)),
    })),
  };
}

// 최신순으로 정렬해요. 날짜가 같으면 위 목록에 적은 순서를 지켜요.
const sortKey = (date: string) => Number(date.replace(".", "").padEnd(6, "0"));
export const projects = entries
  .map(build)
  .sort((a, b) => sortKey(b.date) - sortKey(a.date));

// 프로젝트 분류예요. slug는 주소에 쓰여요. 예) /projects?category=retail
export const categories = [
  { slug: "retail", label: "Retail" },
  { slug: "fnb", label: "F&B" },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

// 연도만 뽑아요. 예) "2025.08" → "2025"
export function projectYear(project: Project) {
  return project.date.slice(0, 4);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026.07" → "Jul, 2026" / 월이 없으면 "2026"
export function projectDate(project: Project) {
  const [year, month] = project.date.split(".");
  const name = month ? MONTHS[Number(month) - 1] : undefined;
  return name ? `${name}, ${year}` : year;
}

// 모든 사진을 순서대로 모아요 (대표 사진 포함)
export function allImages(project: Project) {
  return [project.cover, ...project.sections.flatMap((section) => section.images)];
}
