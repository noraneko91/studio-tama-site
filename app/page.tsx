import { projects } from "@/data/projects";
import { intro } from "@/data/site";
import Intro from "./_components/Intro";
import ProjectCard from "./_components/ProjectCard";
import Lang from "./_components/Lang";

export default function Home() {
  return (
    <main className="flex-1">
      {/* 처음 들어올 때 나오는 인트로 */}
      <Intro />

      {/* 스튜디오 한 줄 소개 */}
      <section className="wrap pt-10 md:pt-14">
        <h1 className="max-w-3xl text-[24px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[34px]">
          <Lang
            className="block"
            en={intro.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            ko={intro.linesKo.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          />
        </h1>
      </section>

      {/* 전체 프로젝트 */}
      <section className="wrap pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="card-grid grid grid-cols-1 gap-x-2.5 gap-y-8 sm:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.slug} className="reveal">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
