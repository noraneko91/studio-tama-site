import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { type Project, projectDate } from "@/data/projects";

// 프로젝트 카드: 위에 한 줄 정보, 아래에 사진.
// 카드 사진과 상세 페이지 대표 사진에 같은 이름(name)을 붙이면,
// 페이지를 이동할 때 사진이 자연스럽게 커지면서 이어집니다.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <p className="mb-2 truncate text-[14px] leading-5 md:text-[15px]">
        {project.name} {project.place}
        <span className="text-mute">, {projectDate(project)}</span>
      </p>

      <ViewTransition name={`project-${project.slug}`} share="project-morph">
        <div className="relative aspect-[4/3] overflow-hidden rounded-soft bg-tint">
          <Image
            src={project.cover.src}
            alt={`${project.name} ${project.place}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          {/* 마우스를 올리면: 사진이 살짝 다가오고, 아래에 공간 종류가 떠올라요 */}
          <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-black/0 to-black/0 p-4 text-[14px] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="flex w-full translate-y-2 items-baseline justify-between gap-3 transition-transform duration-500 ease-out group-hover:translate-y-0">
              <span className="truncate">{project.type}</span>
              <span className="shrink-0">View →</span>
            </span>
          </div>
        </div>
      </ViewTransition>
    </Link>
  );
}
