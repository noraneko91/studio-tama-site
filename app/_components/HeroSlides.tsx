"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectImage } from "@/data/projects";

export type Slide = {
  href: string;
  title: string;
  meta: string;
  image: ProjectImage;
};

const INTERVAL = 5000; // 사진이 바뀌는 간격(ms)

// 메인 첫 화면의 큰 사진이에요. 몇 초마다 다음 프로젝트 사진으로 부드럽게 바뀌어요.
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
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Link
        href={slide.href}
        className="relative block h-[52svh] overflow-hidden bg-tint md:h-[60svh] md:max-h-[640px]"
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

      <div className="flex items-baseline justify-between gap-6 pt-3 text-[15px]">
        <Link href={slide.href} className="min-w-0 truncate">
          <span className="font-medium">{slide.title}</span>
          <span className="ml-3 text-mute">{slide.meta}</span>
        </Link>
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
            <span className="text-mute">
              {" "}
              / {String(slides.length).padStart(2, "0")}
            </span>
            )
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
      </div>
    </section>
  );
}
