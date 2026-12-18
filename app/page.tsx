import {
  allImages,
  getProject,
  projects,
  projectYear,
} from "@/data/projects";
import { intro, services } from "@/data/site";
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

      {/* 첫 화면: 왼쪽 소개 + 오른쪽 대표 사진 */}
      <HeroSlides slides={slides}>
        <h1 className="text-[28px] font-semibold leading-[1.35] tracking-[-0.02em] md:text-[clamp(28px,2.7vw,46px)]">
          {intro.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-5 text-[15px] text-mute">{intro.en}</p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
          {services.map((service) => (
            <li key={service.title}>({service.title})</li>
          ))}
        </ul>
      </HeroSlides>

      {/* 최근 프로젝트 */}
      <section className="px-5 pb-28 pt-20 md:px-8 md:pb-40 md:pt-28">
        <div className="mb-6 flex items-baseline justify-between border-b border-line pb-3">
          <Label>Selected Projects</Label>
          <ArrowLink href="/projects">
            View all <span className="text-mute">({projects.length})</span>
          </ArrowLink>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 md:gap-y-12 lg:grid-cols-3">
          {featured.map((project, index) => (
            <div key={project.slug} className="reveal">
              <ProjectCard project={project} number={index + 1} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
