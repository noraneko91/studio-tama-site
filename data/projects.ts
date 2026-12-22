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
  concept?: { title?: string; lead?: string; body: string[] };
};

// data에 적는 모양
type ProjectEntry = Info & {
  cover?: string;
  sections?: { title?: string; text?: string; photos: string[] }[];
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
    },
    sections: [
      {
        photos: ["02.jpg"],
      },
      {
        title: "Facade & VMD Zone",
        text: "From outside, an angled facade draws the eye inward, and the central VMD reveals the flow of styles the store proposes. Built like cassettes, the VMD recalls the night before wearing a favorite outfit, carefully styled and hung in the closet.",
        photos: ["03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"],
      },
      {
        title: "Bag & Cap Club",
        text: "The Bag & Cap Club is where a look is finished, imagined as the moment each person completes their expression with bags, caps and accessories.",
        photos: ["08.jpg", "09.jpg"],
      },
      {
        title: "Counter & Customer Flow",
        text: "The counter at the back of the store is the last point in the flow of choices. Screens set along the light wood line are arranged like a bedroom wall where favorite pictures and photos are changed over time. It is where a taste completed with clothes and accessories carries into everyday life.",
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
    },
    sections: [
      {
        photos: ["02.jpg", "03.jpg", "04.jpg", "05.jpg"],
      },
      {
        title: "1F First Impression",
        text: "The first floor is seen straight from the street and shapes the first impression of the brand. Facing the street, it centers on activewear with clear forms and silhouettes rather than underwear, so first-time visitors can step in easily and grasp the products and mood at a glance. System furniture built on wooden columns combines display, lighting and mirrors in one structure to create a natural flow of movement and sight, while Cheongyeon details placed throughout come together in space and rhythm, letting the products calmly take center stage.",
        photos: ["06.jpg", "07.jpg"],
      },
      {
        title: "Column-Based Hanger System",
        photos: ["08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg"],
      },
      {
        title: "Stair Structure",
        text: "More than a vertical route, the stair is planned as one mass continuous with the counter and acts as the central axis of the store. Its form and proportions were tuned so that stair and counter read as a single continuous volume rather than separate elements, drawing sight lines and movement naturally to the center of the space.",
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
