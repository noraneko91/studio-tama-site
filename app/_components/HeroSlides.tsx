"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectImage } from "@/data/projects";
import { ArrowButton, Counter } from "./ui";

export type Slide = {
  href: string;
  title: string;
  meta: string;
  image: ProjectImage;
};

const INTERVAL = 5000; // 사진이 바뀌는 간격(ms)

// 메인 첫 화면이에요. 화면 가득 대표 사진이 몇 초마다 다음 프로젝트로
// 부드럽게 바뀌고, 아래 한 줄에 지금 사진의 프로젝트 이름과 넘기기 버튼이 있어요.
export default function HeroSlides({ slides }: { slides: Slide[] }) {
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
    <section
      className="flex h-[calc(100svh-4rem)] min-h-[420px] flex-col md:h-[calc(100svh-5rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Link
        href={slide.href}
        aria-label={slide.title}
        className="relative block flex-1 overflow-hidden bg-tint"
      >
        {slides.map((item, i) => (
          <Image
            key={item.href}
            src={item.image.src}
            alt={item.title}
            fill
            sizes="100vw"
            preload={i === 0}
            className={`object-cover transition-opacity duration-[1400ms] ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </Link>

      <div className="flex items-center justify-between gap-4 px-5 py-3 text-[15px] md:px-8">
        <Link href={slide.href} className="min-w-0 truncate hover:text-mute">
          {slide.title}
          <span className="hidden text-mute sm:inline"> {slide.meta}</span>
        </Link>
        <Controls index={index} total={slides.length} go={go} />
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
    <div className="-mx-3 flex shrink-0 items-center gap-1">
      <ArrowButton direction={-1} onClick={() => go(-1)} />
      <Counter index={index} total={total} />
      <ArrowButton direction={1} onClick={() => go(1)} />
    </div>
  );
}
