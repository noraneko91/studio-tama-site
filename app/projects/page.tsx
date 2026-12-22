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
    <main className="flex-1 wrap pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mb-10 grid gap-4 md:grid-cols-12 md:gap-5">
        <h1 className="rise text-[32px] font-semibold tracking-[-0.03em] md:col-span-6 md:text-[48px]">
          Projects
          <sup className="ml-1 align-super text-[16px] font-semibold tabular-nums text-mute md:text-[16px]">
            ({projects.length})
          </sup>
        </h1>
        <p className="rise max-w-md text-[16px] leading-[1.85] text-mute [animation-delay:100ms] md:col-span-6 md:self-end">
          From retail to F&amp;B, spaces shaped by Studio TAMA through
          structure, circulation, material and light.
        </p>
      </div>

      {/* 필터 값은 브라우저에서 읽어요. 읽기 전에는 전체 목록을 먼저 보여줍니다. */}
      <Suspense fallback={<ProjectsView />}>
        <ProjectsBrowser />
      </Suspense>
    </main>
  );
}
