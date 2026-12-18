import {
  allImages,
  getProject,
  projects,
  projectYear,
} from "@/data/projects";
import { intro } from "@/data/site";
import HeroSlides, { type Slide } from "./_components/HeroSlides";
import Intro from "./_components/Intro";
import Label from "./_components/Label";
import ProjectCard from "./_components/ProjectCard";
import { ArrowLink } from "./_components/ui";

// 첫 화면에 번갈아 보여줄 사진이에요. [프로젝트 slug, 사진 파일 이름]
const heroPicks: [string, string][] = [
  ["verish-anguk", "02.jpg"],
  ["musinsa-songdo", "14.jpg"],
  ["andersson-bell-the-hyundai-seoul", "03.jpg"],
  ["pp-bakery", "02.jpg"],
  ["loe-bakeshop", "02.jpg"],
  ["seonsim", "03.jpg"],
];

const slides: Slide[] = heroPicks.flatMap(([slug, file]) => {
  const project = getProject(slug);
  const image = project && allImages(project).find((i) => i.src.endsWith(file));
  if (!project || !image) return [];
  return [
    {
      href: `/projects/${project.slug}`,
      title: `${project.name} — ${project.place}`,
      meta: `${project.type}, ${projectYear(project)}`,
      image,
    },
  ];
});

const featured = projects.slice(0, 6);

export default function Home() {
  return (
    <main className="flex-1">
      {/* 처음 들어올 때 나오는 인트로 */}
      <Intro />

      {/* 첫 화면: 화면 가득 대표 사진 */}
      <HeroSlides slides={slides} />

      {/* 스튜디오 한 줄 소개 */}
      <section className="px-5 pt-20 md:px-8 md:pt-28">
        <h1 className="max-w-3xl text-[24px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[34px]">
          {intro.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
      </section>

      {/* 최근 프로젝트 */}
      <section className="px-5 pb-28 pt-16 md:px-8 md:pb-40 md:pt-20">
        <div className="mb-5 flex items-baseline justify-between">
          <Label>Selected Projects</Label>
          <ArrowLink href="/projects">
            View all <span className="text-mute">({projects.length})</span>
          </ArrowLink>
        </div>
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-8 md:gap-y-10 lg:grid-cols-3">
          {featured.map((project) => (
            <div key={project.slug} className="reveal">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
