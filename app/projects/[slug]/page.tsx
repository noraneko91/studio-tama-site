import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getProject, projects } from "@/data/projects";
import { pressFor } from "@/data/press";
import Label from "../../_components/Label";
import Mark from "../../_components/Mark";
import ProjectSections from "../../_components/ProjectSections";
import Lang from "../../_components/Lang";

type Props = {
  params: Promise<{ slug: string }>;
};

// 프로젝트 목록에 있는 slug만 페이지로 만들고, 나머지 주소는 404로 보냅니다.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} ${project.place}`,
    description: project.concept?.lead ?? project.concept?.body[0],
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const alt = `${project.name} ${project.place}`;
  const press = pressFor(project.slug);

  const details = [
    { label: "Client", value: project.client },
    { label: "Type", value: project.type },
    { label: "Location", value: project.location },
    { label: "Date", value: project.date },
    { label: "Floor Area", value: project.area },
    { label: "Photo", value: project.photo },
  ].filter((detail) => detail.value);

  return (
    <main className="flex-1">
      {/* 제목 · 정보 · 대표 사진 */}
      <section className="grid gap-10 wrap pb-16 pt-10 md:grid-cols-12 md:gap-5 md:pb-20 md:pt-14">
        <div className="flex flex-col md:col-span-5 md:pr-8">
          <p className="rise text-[15px] text-mute">
            <Link href="/projects" className="hover:text-ink">
              Projects
            </Link>{" "}
            / {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="rise mt-8 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] [animation-delay:80ms] md:mt-12 md:text-[48px]">
            {project.name}
            <span className="block text-mute">{project.place}</span>
          </h1>

          <dl className="rise mt-8 border-t border-line text-[15px] [animation-delay:160ms] md:mt-10">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-2.5"
              >
                <dt className="text-mute">{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>

          {/* 프로젝트 설명 */}
          {project.concept && (
            <div className="rise mt-10 [animation-delay:240ms]">
              {project.concept.title && (
                <h2 className="text-[20px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[24px]">
                  <Lang
                    en={project.concept.title}
                    ko={project.concept.ko?.title}
                  />
                </h2>
              )}
              {project.concept.lead && (
                <p className="mt-3 text-[16px] leading-[1.75] md:text-[17px]">
                  <Lang
                    en={project.concept.lead}
                    ko={project.concept.ko?.lead}
                  />
                </p>
              )}
              <Lang
                as="div"
                className="mt-5 space-y-4 text-[16px] leading-[1.85] text-ink/75"
                en={project.concept.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                ko={project.concept.ko?.body?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              />
            </div>
          )}
        </div>

        <div className="md:col-span-7">
          <ViewTransition
            name={`project-${project.slug}`}
            share="project-morph"
          >
            <div className="relative aspect-[6/5] overflow-hidden rounded-soft bg-tint md:sticky md:top-28 md:aspect-auto md:h-[min(52svh,520px)]">
              <Image
                src={project.cover.src}
                alt={alt}
                fill
                preload
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </ViewTransition>
        </div>
      </section>

      {/* 공간별 설명과 사진: 가로로 넘겨 보고, 누르면 크게 봐요 */}
      <div className="wrap pb-16 md:pb-24">
        <ProjectSections sections={project.sections} alt={alt} />
      </div>

      {/* 이 프로젝트의 언론 보도 */}
      {press.length > 0 && (
        <section className="grid gap-6 border-t border-line wrap pb-20 pt-8 md:grid-cols-12 md:gap-5">
          <Label className="md:col-span-3">Press</Label>
          <ul className="text-[15px] md:col-span-9">
            {press.map((item) => (
              <li
                key={`${item.publication}-${item.kind}`}
                className="grid grid-cols-[1fr_auto] gap-3 border-b border-line py-2.5"
              >
                <span>
                  {item.publication}
                  {item.note && (
                    <span className="ml-2 text-mute">{item.note}</span>
                  )}
                </span>
                <span className="text-mute">
                  {item.kind}
                  {item.issue && `, ${item.issue}`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 이전 · 다음 프로젝트 */}
      <nav className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-t border-line wrap py-8 text-[15px] md:py-10">
        <Link href={`/projects/${prev.slug}`} className="group min-w-0">
          <span className="text-mute">← Prev</span>
          <span className="mt-1 block truncate font-semibold group-hover:text-mute">
            {prev.name}
            <span className="hidden font-semibold text-mute md:inline">
              {" "}
              {prev.place}
            </span>
          </span>
        </Link>
        <Link
          href="/projects"
          aria-label="All projects"
          className="text-[18px] hover:text-mute"
        >
          <Mark />
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group min-w-0 text-right"
        >
          <span className="text-mute">Next →</span>
          <span className="mt-1 block truncate font-semibold group-hover:text-mute">
            {next.name}
            <span className="hidden font-semibold text-mute md:inline">
              {" "}
              {next.place}
            </span>
          </span>
        </Link>
      </nav>
    </main>
  );
}
