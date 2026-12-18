import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { type Project, projectYear } from "@/data/projects";

// 카드 사진과 상세 페이지 대표 사진에 같은 이름(name)을 붙이면,
// 페이지를 이동할 때 사진이 자연스럽게 커지면서 이어집니다.
export default function ProjectCard({
  project,
  number,
  compact = false,
}: {
  project: Project;
  number: number;
  /** 목록 페이지처럼 여러 개를 촘촘히 보여줄 때: 사진 비율을 낮춰요 */
  compact?: boolean;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <ViewTransition name={`project-${project.slug}`} share="project-morph">
        <div
          className={`relative overflow-hidden rounded-soft bg-tint ${
            compact ? "aspect-square sm:aspect-[4/5]" : "aspect-[3/4]"
          }`}
        >
          <Image
            src={project.cover.src}
            alt={`${project.name} ${project.place}`}
            fill
            sizes={
              compact
                ? "(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                : "(min-width: 1024px) 33vw, 50vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </ViewTransition>

      <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-x-2 text-[13px] leading-5 sm:mt-3 sm:grid-cols-[2.25rem_1fr_auto] sm:text-[15px]">
        <span className="hidden tabular-nums text-mute sm:block">
          {String(number).padStart(2, "0")}
        </span>
        <span className="min-w-0">
          <span className="font-semibold">
            {/* 마우스를 올리면 별(*)이 나타나요 */}
            <span className="mr-0 inline-block w-0 overflow-hidden align-bottom transition-all duration-300 group-hover:mr-1 group-hover:w-[0.6em]">
              *
            </span>
            {project.name}
          </span>
          <span className="block text-mute">{project.place}</span>
        </span>
        <span className="tabular-nums text-mute">{projectYear(project)}</span>
      </div>
    </Link>
  );
}
