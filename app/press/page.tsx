import type { Metadata } from "next";
import Link from "next/link";
import { getProject } from "@/data/projects";
import { press } from "@/data/press";
import Label from "../_components/Label";

export const metadata: Metadata = {
  title: "Press",
};

const groups = [
  { kind: "Magazine", label: "Domestic Magazines" },
  { kind: "Online", label: "International Online Publications" },
] as const;

export default function PressPage() {
  return (
    <main className="flex-1 px-5 pb-28 pt-12 md:px-8 md:pb-40 md:pt-20">
      <h1 className="rise mb-16 text-[32px] font-medium tracking-[-0.03em] md:mb-24 md:text-[48px]">
        Press
        <sup className="ml-1 align-super text-[16px] font-normal tabular-nums text-mute md:text-[16px]">
          ({press.length})
        </sup>
      </h1>

      <div className="flex flex-col gap-16 md:gap-24">
        {groups.map((group) => (
          <section
            key={group.kind}
            className="rise grid gap-4 md:grid-cols-12 md:gap-5 [animation-delay:120ms]"
          >
            <Label className="md:col-span-3">{group.label}</Label>
            <div className="md:col-span-9">
              <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-line pb-2 text-[13px] text-mute md:grid-cols-[1.2fr_1.6fr_6rem]">
                <span>Publication</span>
                <span className="hidden md:block">Project</span>
                <span className="text-right">Issue</span>
              </div>
              {press
                .filter((item) => item.kind === group.kind)
                .map((item) => {
                  const project = getProject(item.project);
                  return (
                    <div
                      key={`${item.publication}-${item.project}`}
                      className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-line py-3 text-[15px] md:grid-cols-[1.2fr_1.6fr_6rem]"
                    >
                      <span>
                        <span className="font-medium">{item.publication}</span>
                        {item.note && (
                          <span className="ml-2 text-mute">({item.note})</span>
                        )}
                        {project && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="block text-mute hover:text-ink md:hidden"
                          >
                            {project.name} {project.place}
                          </Link>
                        )}
                      </span>
                      <span className="hidden md:block">
                        {project && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-mute"
                          >
                            {project.name}
                            <span className="text-mute"> {project.place}</span>
                          </Link>
                        )}
                      </span>
                      <span className="text-right tabular-nums text-mute">
                        {item.issue ?? "—"}
                      </span>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
