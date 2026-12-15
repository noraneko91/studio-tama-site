// 언론 보도 목록이에요. 「Studio TAMA 2026 Portfolio」의 Selected Press를 기준으로 정리했어요.
// project에는 프로젝트의 slug를 적어요. (data/projects.ts 참고)

export type PressItem = {
  publication: string;
  kind: "Magazine" | "Online";
  issue?: string;
  note?: string;
  project: string;
};

export const press: PressItem[] = [
  {
    publication: "BOB Magazine",
    kind: "Magazine",
    issue: "2025.12",
    note: "Main Cover",
    project: "verish-anguk",
  },
  {
    publication: "INTERNI (인테르니)",
    kind: "Magazine",
    issue: "2025.12",
    project: "verish-anguk",
  },
  {
    publication: "Monthly Design (월간 디자인)",
    kind: "Magazine",
    issue: "2025.12",
    project: "verish-anguk",
  },
  { publication: "FRAME", kind: "Online", project: "verish-anguk" },
  { publication: "ArchDaily", kind: "Online", project: "verish-anguk" },
  { publication: "Superfuture", kind: "Online", project: "verish-anguk" },
  {
    publication: "FRAME",
    kind: "Online",
    project: "andersson-bell-the-hyundai-seoul",
  },
  {
    publication: "Superfuture",
    kind: "Online",
    project: "andersson-bell-the-hyundai-seoul",
  },
  {
    publication: "ArchDaily",
    kind: "Online",
    project: "andersson-bell-hyundai-pangyo",
  },
  {
    publication: "Yinji Space",
    kind: "Online",
    project: "andersson-bell-hyundai-pangyo",
  },
  { publication: "Yinji Space", kind: "Online", project: "seonsim" },
];

export function pressFor(slug: string) {
  return press.filter((item) => item.project === slug);
}
