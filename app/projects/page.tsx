import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/data/projects";
import ProjectsBrowser, {
  ProjectsView,
} from "../_components/ProjectsBrowser";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1 px-5 pb-28 pt-12 md:px-8 md:pb-40 md:pt-20">
      <div className="mb-10 grid gap-4 md:grid-cols-12 md:gap-5">
        <h1 className="rise text-[32px] font-semibold tracking-[-0.03em] md:col-span-6 md:text-[48px]">
          Projects
          <sup className="ml-1 align-super text-[16px] font-semibold tabular-nums text-mute md:text-[16px]">
            ({projects.length})
          </sup>
        </h1>
        <p className="rise max-w-md text-[16px] leading-[1.85] text-mute [animation-delay:100ms] md:col-span-6 md:self-end">
          리테일부터 F&amp;B까지, 스튜디오 타마가 구조와 동선, 재료와 빛으로
          풀어낸 공간들입니다.
        </p>
      </div>

      {/* 필터 값은 브라우저에서 읽어요. 읽기 전에는 전체 목록을 먼저 보여줍니다. */}
      <Suspense fallback={<ProjectsView />}>
        <ProjectsBrowser />
      </Suspense>
    </main>
  );
}
