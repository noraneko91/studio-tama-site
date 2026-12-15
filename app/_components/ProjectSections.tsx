"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage, ProjectSection } from "@/data/projects";

// 프로젝트 상세의 공간별 설명과 사진이에요.
// 사진은 묶음마다 가로로 넘겨 보고(스와이프·화살표), 누르면 전체 화면으로 크게 봐요.
export default function ProjectSections({
  sections,
  alt,
}: {
  sections: ProjectSection[];
  alt: string;
}) {
  // 전체 화면 보기에서 쓸 모든 사진 (묶음 순서대로)
  const photos = sections.flatMap((section) =>
    section.images.map((image) => ({ image, caption: section.title })),
  );
  const [open, setOpen] = useState<number | null>(null);

  // 제목이 있는 묶음에만 (01), (02)처럼 번호를 붙이고,
  // 묶음마다 전체 사진 중 몇 번째부터 시작하는지 미리 계산해요.
  const meta = sections.map((section, i) => ({
    number: sections.slice(0, i + 1).filter((s) => s.title).length,
    start: sections.slice(0, i).reduce((sum, s) => sum + s.images.length, 0),
  }));

  return (
    <>
      <div className="flex flex-col gap-16 md:gap-24">
        {sections.map((section, i) => {
          const { number, start } = meta[i];
          return (
            <section key={section.title ?? `photos-${i}`}>
              {section.title && (
                <div className="mb-6 grid gap-3 border-t border-line pt-4 md:grid-cols-12 md:gap-5">
                  <p className="text-[15px] tabular-nums text-mute md:col-span-3">
                    ({String(number).padStart(2, "0")})
                  </p>
                  <div className="max-w-2xl md:col-span-9">
                    <h3 className="text-[18px] font-medium tracking-[-0.01em] md:text-[20px]">
                      {section.title}
                    </h3>
                    {section.text && (
                      <p className="mt-3 text-[16px] leading-[1.85] text-ink/75">
                        {section.text}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <Slider
                images={section.images}
                alt={alt}
                onOpen={(index) => setOpen(start + index)}
              />
            </section>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          alt={alt}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}

// 가로로 넘기는 사진 줄. 높이는 같고, 사진 비율대로 폭이 정해져요.
function Slider({
  images,
  alt,
  onOpen,
}: {
  images: ProjectImage[];
  alt: string;
  onOpen: (index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  // 스크롤 위치로 지금 보이는 사진 번호와 양 끝 도달 여부를 계산해요.
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    let nearest = 0;
    items.forEach((item, i) => {
      if (Math.abs(item.offsetLeft - el.scrollLeft) <
          Math.abs(items[nearest].offsetLeft - el.scrollLeft)) {
        nearest = i;
      }
    });
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setCurrent(end ? items.length - 1 : nearest);
    setEdges({ start: el.scrollLeft <= 4, end });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (direction: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const fits = edges.start && edges.end; // 사진이 한 화면에 다 들어오면 화살표를 숨겨요

  return (
    <div>
      <div
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`사진 크게 보기 ${i + 1}`}
            className="group relative h-[52svh] shrink-0 snap-start overflow-hidden rounded-soft bg-tint md:h-[64svh] md:max-h-[760px]"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={image.src}
              alt={alt}
              fill
              sizes="(min-width: 768px) 60vw, 90vw"
              className="cursor-zoom-in object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            />
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-baseline justify-between text-[15px] tabular-nums">
        <span>
          ({String(current + 1).padStart(2, "0")}
          <span className="text-mute"> / {String(images.length).padStart(2, "0")}</span>)
        </span>
        {!fits && (
          <span className="flex gap-4">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={edges.start}
              aria-label="이전 사진"
              className="hover:text-mute disabled:text-line"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={edges.end}
              aria-label="다음 사진"
              className="hover:text-mute disabled:text-line"
            >
              →
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

// 전체 화면 사진 보기. ← → 키로 넘기고, Esc나 Close로 닫아요.
function Lightbox({
  photos,
  index,
  alt,
  onChange,
  onClose,
}: {
  photos: { image: ProjectImage; caption?: string }[];
  index: number;
  alt: string;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const total = photos.length;
  const go = useCallback(
    (step: number) => onChange((index + step + total) % total),
    [index, total, onChange],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    // 열려 있는 동안 뒤 페이지가 스크롤되지 않게
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [go, onClose]);

  // 모바일: 좌우로 밀어서 넘기기
  const touchX = useRef<number | null>(null);

  const { image, caption } = photos[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="사진 크게 보기"
      className="fixed inset-0 z-[70] flex flex-col bg-paper text-[15px]"
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex h-14 shrink-0 items-center justify-between px-5 md:px-8">
        <span className="tabular-nums">
          ({String(index + 1).padStart(2, "0")}
          <span className="text-mute"> / {String(total).padStart(2, "0")}</span>)
          {caption && <span className="ml-3 text-mute">{caption}</span>}
        </span>
        <button type="button" onClick={onClose} autoFocus className="hover:text-mute">
          (Close)
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-5 md:px-20" onClick={onClose}>
        <div className="relative h-full w-full">
          <Image
            key={image.src}
            src={image.src}
            alt={alt}
            fill
            sizes="100vw"
            className="rise object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            go(-1);
          }}
          aria-label="이전 사진"
          className="absolute inset-y-0 left-0 hidden w-20 items-center justify-center text-[18px] hover:text-mute md:flex"
        >
          ←
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            go(1);
          }}
          aria-label="다음 사진"
          className="absolute inset-y-0 right-0 hidden w-20 items-center justify-center text-[18px] hover:text-mute md:flex"
        >
          →
        </button>
      </div>
      <div className="h-10 shrink-0" />
    </div>
  );
}
