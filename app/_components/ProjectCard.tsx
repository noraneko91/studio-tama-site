import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { type Project, projectYear } from "@/data/projects";

// 카드 사진과 상세 페이지 대표 사진에 같은 이름(name)을 붙이면,
// 페이지를 이동할 때 사진이 자연스럽게 커지면서 이어집니다.
export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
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
            className="object-cover transition-opacity duration-500 group-hover:opacity-85"
          />
        </div>
      </ViewTransition>

      <p className="mt-2 flex items-baseline justify-between gap-3 text-[13px] leading-5 sm:text-[14px]">
        <span className="min-w-0 truncate">
          {project.name}
          <span className="text-mute"> {project.place}</span>
        </span>
        <span className="shrink-0 tabular-nums text-mute">{projectYear(project)}</span>
      </p>
    </Link>
  );
}
