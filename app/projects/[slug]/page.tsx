import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getProject, projects } from "@/data/projects";
import { pressFor } from "@/data/press";
import ImageRows from "../../_components/ImageRows";
import Label from "../../_components/Label";
import Mark from "../../_components/Mark";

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

  // 제목이 있는 묶음에만 (01), (02)처럼 번호를 붙여요.
  let chapter = 0;

  return (
    <main className="flex-1">
      {/* 제목 · 정보 · 대표 사진 */}
      <section className="grid gap-10 px-5 pb-20 pt-10 md:grid-cols-12 md:gap-5 md:px-8 md:pb-28 md:pt-16">
        <div className="flex flex-col md:col-span-5 md:pr-8">
          <p className="rise text-[13px] text-mute">
            <Link href="/projects" className="hover:text-ink">
              Projects
            </Link>{" "}
            / {project.category} / {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="rise mt-8 text-[32px] font-medium leading-[1.1] tracking-[-0.03em] [animation-delay:80ms] md:mt-12 md:text-[48px]">
            {project.name}
            <span className="block text-mute">{project.place}</span>
          </h1>

          <dl className="rise mt-10 border-t border-line text-[13px] [animation-delay:160ms] md:mt-auto">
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
        </div>

        <div className="md:col-span-7">
          <ViewTransition name={`project-${project.slug}`} share="project-morph">
            <div className="relative aspect-[3/4] overflow-hidden bg-tint">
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

      {/* 프로젝트 설명 */}
      {project.concept && (
        <section className="grid gap-6 border-t border-line px-5 pb-20 pt-8 md:grid-cols-12 md:gap-5 md:px-8 md:pb-28">
          <Label className="md:col-span-3">Concept</Label>
          <div className="max-w-2xl md:col-span-9">
            {project.concept.title && (
              <h2 className="text-[22px] font-medium tracking-[-0.02em] md:text-[28px]">
                {project.concept.title}
              </h2>
            )}
            {project.concept.lead && (
              <p className="mt-4 text-[16px] leading-8 md:text-[17px]">
                {project.concept.lead}
              </p>
            )}
            <div className="mt-6 space-y-4 text-[14px] leading-7 text-ink/75">
              {project.concept.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 공간별 설명과 사진 */}
      <div className="flex flex-col gap-20 px-5 pb-24 md:gap-28 md:px-8 md:pb-32">
        {project.sections.map((section, i) => {
          const number = section.title ? ++chapter : 0;
          return (
            <section key={section.title ?? `photos-${i}`}>
              {section.title && (
                <div className="mb-6 grid gap-3 border-t border-line pt-4 md:mb-8 md:grid-cols-12 md:gap-5">
                  <p className="text-[13px] tabular-nums text-mute md:col-span-3">
                    ({String(number).padStart(2, "0")})
                  </p>
                  <div className="max-w-2xl md:col-span-9">
                    <h3 className="text-[18px] font-medium tracking-[-0.01em] md:text-[20px]">
                      {section.title}
                    </h3>
                    {section.text && (
                      <p className="mt-3 text-[14px] leading-7 text-ink/75">
                        {section.text}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {/* 큰 화면에서는 사진을 글과 같은 칸(오른쪽 9칸)에 맞춰 정돈해요 */}
              <div className="lg:grid lg:grid-cols-12 lg:gap-5">
                <div className="lg:col-span-9 lg:col-start-4">
                  <ImageRows images={section.images} alt={alt} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 이 프로젝트의 언론 보도 */}
      {press.length > 0 && (
        <section className="grid gap-6 border-t border-line px-5 pb-20 pt-8 md:grid-cols-12 md:gap-5 md:px-8">
          <Label className="md:col-span-3">Press</Label>
          <ul className="text-[13px] md:col-span-9">
            {press.map((item) => (
              <li
                key={`${item.publication}-${item.kind}`}
                className="grid grid-cols-[1fr_auto] gap-3 border-b border-line py-2.5"
              >
                <span>
                  {item.publication}
                  {item.note && <span className="ml-2 text-mute">{item.note}</span>}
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
      <nav className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-t border-line px-5 py-8 text-[13px] md:px-8 md:py-10">
        <Link href={`/projects/${prev.slug}`} className="group min-w-0">
          <span className="text-mute">← Prev</span>
          <span className="mt-1 block truncate font-medium group-hover:text-mute">
            {prev.name}
            <span className="hidden font-normal text-mute md:inline"> {prev.place}</span>
          </span>
        </Link>
        <Link href="/projects" aria-label="All projects" className="text-[18px] hover:text-mute">
          <Mark />
        </Link>
        <Link href={`/projects/${next.slug}`} className="group min-w-0 text-right">
          <span className="text-mute">Next →</span>
          <span className="mt-1 block truncate font-medium group-hover:text-mute">
            {next.name}
            <span className="hidden font-normal text-mute md:inline"> {next.place}</span>
          </span>
        </Link>
      </nav>
    </main>
  );
}
