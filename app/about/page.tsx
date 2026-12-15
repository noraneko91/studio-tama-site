import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { elements, process, services, statement } from "@/data/site";
import Label from "../_components/Label";
import Mark from "../_components/Mark";

export const metadata: Metadata = {
  title: "About",
};

// 함께 작업한 브랜드 (프로젝트 목록에서 자동으로 모아요)
const clients = [...new Set(projects.map((project) => project.client))];

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* 소개 */}
      <section className="grid gap-6 px-5 pb-24 pt-12 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32 md:pt-20">
        <Label className="rise md:col-span-3">About</Label>
        <div className="md:col-span-9">
          <h1 className="rise max-w-4xl text-[26px] font-medium leading-[1.4] tracking-[-0.02em] [animation-delay:80ms] md:text-[40px]">
            {statement.headline}
          </h1>
          <div className="rise mt-12 grid gap-8 text-[16px] leading-[1.85] [animation-delay:160ms] md:mt-16 md:grid-cols-2 md:gap-5">
            <div className="space-y-4 text-ink/80">
              {statement.ko.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="space-y-4 text-mute">
              {statement.en.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 구조 · 동선 · 재료 · 빛 */}
      <section className="grid gap-6 border-t border-line px-5 pb-24 pt-8 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32">
        <Label className="md:col-span-3">Approach</Label>
        <div className="grid grid-cols-2 gap-5 md:col-span-9 md:grid-cols-4">
          {elements.map((element) => (
            <div key={element.title} className="reveal">
              <p className="text-[28px] font-light md:text-[40px]">
                <Mark />
              </p>
              <p className="mt-4 text-[15px] font-medium">{element.title}</p>
              <p className="text-[15px] text-mute">{element.ko}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 하는 일 */}
      <section className="grid gap-6 border-t border-line px-5 pb-24 pt-8 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32">
        <Label className="md:col-span-3">Services</Label>
        <div className="md:col-span-9">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="reveal grid gap-1 border-b border-line py-4 text-[16px] first:pt-0 md:grid-cols-[3rem_1fr_1.4fr] md:gap-5"
            >
              <span className="tabular-nums text-mute">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>
                <span className="font-medium">{service.title}</span>
                <span className="block text-[15px] text-mute">{service.ko}</span>
              </p>
              <p className="leading-7 text-ink/75">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 진행 과정 */}
      <section className="grid gap-6 border-t border-line px-5 pb-24 pt-8 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32">
        <Label className="md:col-span-3">Process</Label>
        <ol className="grid gap-8 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4 lg:gap-5">
          {process.map((step, index) => (
            <li key={step.title} className="reveal text-[16px]">
              <p className="tabular-nums text-mute">({String(index + 1).padStart(2, "0")})</p>
              <p className="mt-3 font-medium">
                {step.title} <span className="font-normal text-mute">{step.ko}</span>
              </p>
              <p className="mt-2 leading-7 text-ink/75">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 함께한 브랜드 */}
      <section className="grid gap-6 border-t border-line px-5 pb-24 pt-8 md:grid-cols-12 md:gap-5 md:px-8 md:pb-32">
        <Label className="md:col-span-3">Clients</Label>
        <div className="md:col-span-9">
          <p className="max-w-3xl text-[20px] leading-[1.6] tracking-[-0.01em] md:text-[26px]">
            {clients.join(", ")}
          </p>
          <Link href="/contact" className="mt-10 inline-block text-[15px] hover:text-mute">
            Start a project →
          </Link>
        </div>
      </section>
    </main>
  );
}
