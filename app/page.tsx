import Link from "next/link";
import {
  allImages,
  getProject,
  projects,
  projectYear,
} from "@/data/projects";
import { elements, intro, services, statement } from "@/data/site";
import HeroSlides, { type Slide } from "./_components/HeroSlides";
import Intro from "./_components/Intro";
import Label from "./_components/Label";
import ProjectCard from "./_components/ProjectCard";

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

      {/* 첫 화면: 대표 프로젝트 사진 */}
      <section className="rise grid gap-6 px-5 pb-8 pt-10 md:grid-cols-12 md:items-end md:gap-5 md:px-8 md:pb-12 md:pt-16">
        <h1 className="text-[28px] font-medium leading-[1.3] tracking-[-0.02em] md:col-span-8 md:text-[48px]">
          {intro.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div className="flex flex-col gap-3 text-[15px] md:col-span-4 md:items-end md:text-right">
          <p className="text-mute">{intro.en}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end">
            {services.map((service) => (
              <li key={service.title}>({service.title})</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="rise px-5 md:px-8">
        <HeroSlides slides={slides} />
      </div>

      {/* 스튜디오 소개 */}
      <section className="grid gap-6 px-5 pb-24 pt-28 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32 md:pt-40">
        <Label className="md:col-span-3">Studio</Label>
        <div className="md:col-span-9">
          <h2 className="reveal max-w-4xl text-[26px] font-medium leading-[1.4] tracking-[-0.02em] md:text-[40px]">
            {statement.headline}
          </h2>

          {/* 구조 · 동선 · 재료 · 빛 */}
          <ul className="reveal mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[15px] md:mt-16">
            {elements.map((element) => (
              <li key={element.title}>
                ({element.title}
                <span className="text-mute"> {element.ko}</span>)
              </li>
            ))}
          </ul>

          <div className="reveal mt-8 grid gap-6 border-t border-line pt-6 text-[16px] leading-[1.85] md:grid-cols-2 md:gap-5">
            <p className="text-ink/80">{statement.ko.join(" ")}</p>
            <p className="text-mute">{statement.en.join(" ")}</p>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-block text-[15px] hover:text-mute"
          >
            About the studio →
          </Link>
        </div>
      </section>

      {/* 최근 프로젝트 */}
      <section className="px-5 pb-28 md:px-8 md:pb-40">
        <div className="mb-6 flex items-baseline justify-between border-b border-line pb-3">
          <Label>Selected Projects</Label>
          <Link href="/projects" className="text-[15px] hover:text-mute">
            View all <span className="text-mute">({projects.length})</span> →
          </Link>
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
