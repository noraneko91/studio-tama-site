import { projects } from "@/data/projects";
import { intro } from "@/data/site";
import Intro from "./_components/Intro";
import Label from "./_components/Label";
import ProjectCard from "./_components/ProjectCard";
import { ArrowLink } from "./_components/ui";

const featured = projects.slice(0, 6);

export default function Home() {
  return (
    <main className="flex-1">
      {/* 처음 들어올 때 나오는 인트로 */}
      <Intro />

      {/* 스튜디오 한 줄 소개 */}
      <section className="wrap pt-10 md:pt-14">
        <h1 className="max-w-3xl text-[24px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[34px]">
          {intro.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
      </section>

      {/* 최근 프로젝트 */}
      <section className="wrap pb-20 pt-10 md:pb-28 md:pt-14">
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
