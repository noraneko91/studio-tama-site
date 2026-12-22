import type { Metadata } from "next";
import Link from "next/link";
import { getProject, projects } from "@/data/projects";
import { press } from "@/data/press";
import { process, services, statement } from "@/data/site";
import Label from "../_components/Label";
import { ArrowLink } from "../_components/ui";
import Lang from "../_components/Lang";

export const metadata: Metadata = {
  title: "About",
};

// 함께 작업한 브랜드 (프로젝트 목록에서 자동으로 모아요)
const clients = [...new Set(projects.map((project) => project.client))];

// 소개된 매체 (data/press.ts)
const pressGroups = [
  { kind: "Magazine", label: "Magazine" },
  { kind: "Online", label: "Online" },
] as const;

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* 소개 */}
      <section className="grid gap-6 wrap pb-14 pt-10 md:grid-cols-12 md:gap-5 md:pb-20 md:pt-14">
        <Label className="rise md:col-span-2">About</Label>
        <div className="md:col-span-10">
          <h1 className="rise max-w-4xl text-[26px] font-semibold leading-[1.4] tracking-[-0.02em] [animation-delay:80ms] md:text-[40px]">
            <Lang en={statement.headline} ko={statement.headlineKo} />
          </h1>
          <Lang
            as="div"
            className="rise mt-8 max-w-2xl space-y-4 text-[16px] leading-[1.85] text-ink/80 [animation-delay:160ms] md:mt-10"
            en={statement.en.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            ko={statement.ko.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          />
        </div>
      </section>

      {/* 하는 일 */}
      <section className="grid gap-6 border-t border-line wrap pb-14 pt-6 md:grid-cols-12 md:gap-5 md:pb-20">
        <Label className="md:col-span-2">Services</Label>
        <div className="md:col-span-10">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="reveal grid gap-1 border-b border-line py-4 text-[16px] first:pt-0 md:grid-cols-[2.5rem_15rem_1fr] md:gap-5"
            >
              <span className="tabular-nums text-mute">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>
                <span className="font-semibold">{service.title}</span>
                <Lang
                  en=""
                  ko={
                    <span className="block text-[15px] text-mute">
                      {service.ko}
                    </span>
                  }
                />
              </p>
              <Lang
                as="p"
                className="leading-7 text-ink/75"
                en={service.description}
                ko={service.descriptionKo}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 진행 과정 */}
      <section className="grid gap-6 border-t border-line wrap pb-14 pt-6 md:grid-cols-12 md:gap-5 md:pb-20">
        <Label className="md:col-span-2">Process</Label>
        <ol className="grid gap-8 sm:grid-cols-2 md:col-span-10 lg:grid-cols-4 lg:gap-8">
          {process.map((step, index) => (
            <li key={step.title} className="reveal text-[16px]">
              <p className="tabular-nums text-mute">
                ({String(index + 1).padStart(2, "0")})
              </p>
              <p className="mt-3 font-semibold">
                {step.title}
                <Lang
                  en=""
                  ko={
                    <span className="font-semibold text-mute"> {step.ko}</span>
                  }
                />
              </p>
              <Lang
                as="p"
                className="mt-2 leading-7 text-ink/75"
                en={step.description}
                ko={step.descriptionKo}
              />
            </li>
          ))}
        </ol>
      </section>

      {/* 소개된 매체 */}
      <section
        id="press"
        className="grid gap-6 border-t border-line wrap pb-14 pt-6 md:grid-cols-12 md:gap-5 md:pb-20"
      >
        <Label className="md:col-span-2">Press</Label>
        <div className="flex flex-col gap-8 md:col-span-10">
          {pressGroups.map((group) => (
            <div key={group.kind}>
              <p className="border-b border-line pb-2 text-[15px] text-mute">
                {group.label}
              </p>
              {press
                .filter((item) => item.kind === group.kind)
                .map((item) => {
                  const project = getProject(item.project);
                  return (
                    <div
                      key={`${item.publication}-${item.project}`}
                      className="reveal grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-b border-line py-3 text-[16px] md:grid-cols-[18rem_1fr_6rem]"
                    >
                      <span>
                        <span className="font-semibold">
                          {item.publication}
                        </span>
                        {item.note && (
                          <span className="ml-2 text-mute">({item.note})</span>
                        )}
                      </span>
                      <span className="order-last col-span-2 text-[15px] md:order-none md:col-span-1 md:text-[16px]">
                        {project && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="text-mute hover:text-ink"
                          >
                            {project.name} {project.place}
                          </Link>
                        )}
                      </span>
                      <span className="text-right tabular-nums text-mute">
                        {item.issue ?? ""}
                      </span>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
      </section>

      {/* 함께한 브랜드 */}
      <section className="grid gap-6 border-t border-line wrap pb-14 pt-6 md:grid-cols-12 md:gap-5 md:pb-20">
        <Label className="md:col-span-2">Clients</Label>
        <div className="md:col-span-10">
          <p className="max-w-3xl text-[20px] leading-[1.6] tracking-[-0.01em] md:text-[26px]">
            {clients.join(", ")}
          </p>
          <ArrowLink href="/contact" className="mt-6">
            Start a project
          </ArrowLink>
        </div>
      </section>
    </main>
  );
}
