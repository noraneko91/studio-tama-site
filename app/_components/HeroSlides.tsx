"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import type { ProjectImage } from "@/data/projects";

export type Slide = {
  href: string;
  title: string;
  meta: string;
  image: ProjectImage;
};

const INTERVAL = 5000; // 사진이 바뀌는 간격(ms)

// 메인 첫 화면이에요. 왼쪽에는 스튜디오 소개(children), 오른쪽에는 대표 사진이
// 몇 초마다 다음 프로젝트 사진으로 부드럽게 바뀌어요.
export default function HeroSlides({
  slides,
  children,
}: {
  slides: Slide[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      INTERVAL,
    );
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const slide = slides[index];
  const go = (step: number) =>
    setIndex((current) => (current + step + slides.length) % slides.length);

  return (
    <section className="rise grid gap-8 px-5 pt-10 md:grid-cols-12 md:gap-5 md:px-8 md:pt-14">
      {/* 소개 + 지금 보이는 사진 정보 */}
      <div className="flex flex-col justify-between gap-8 md:col-span-5 md:pr-8">
        <div className="md:pt-6">{children}</div>

        <div className="hidden text-[15px] md:block">
          <Controls index={index} total={slides.length} go={go} />
          <Link href={slide.href} className="mt-3 block hover:text-mute">
            <span className="font-medium">{slide.title}</span>
            <span className="block text-mute">{slide.meta}</span>
          </Link>
        </div>
      </div>

      {/* 대표 사진 */}
      <div
        className="md:col-span-7"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <Link
          href={slide.href}
          className="relative block aspect-[4/3] overflow-hidden rounded-soft bg-tint md:aspect-auto md:h-[min(62svh,600px)]"
        >
          {slides.map((item, i) => (
            <Image
              key={item.href}
              src={item.image.src}
              alt={item.title}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              preload={i === 0}
              className={`object-cover transition-opacity duration-[1400ms] ease-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </Link>

        {/* 모바일: 사진 아래에 정보 */}
        <div className="flex items-baseline justify-between gap-4 pt-3 text-[15px] md:hidden">
          <Link href={slide.href} className="min-w-0 truncate">
            {slide.title}
          </Link>
          <Controls index={index} total={slides.length} go={go} />
        </div>
      </div>
    </section>
  );
}

function Controls({
  index,
  total,
  go,
}: {
  index: number;
  total: number;
  go: (step: number) => void;
}) {
  return (
    <div className="flex shrink-0 items-baseline gap-4 tabular-nums">
      <button
        type="button"
        onClick={() => go(-1)}
        className="text-mute hover:text-ink"
        aria-label="이전 사진"
      >
        ←
      </button>
      <span>
        ({String(index + 1).padStart(2, "0")}
        <span className="text-mute"> / {String(total).padStart(2, "0")}</span>)
      </span>
      <button
        type="button"
        onClick={() => go(1)}
        className="text-mute hover:text-ink"
        aria-label="다음 사진"
      >
        →
      </button>
    </div>
  );
}
