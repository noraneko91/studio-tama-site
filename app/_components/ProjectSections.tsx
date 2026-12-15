"use client";

import Image from "next/image";
import type React from "react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
  // 누른 사진의 화면 위치 (여기서부터 커지며 앞으로 나와요)
  const [origin, setOrigin] = useState<DOMRect | null>(null);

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
                start={start}
                onOpen={(index, rect) => {
                  setOrigin(rect);
                  setOpen(start + index);
                }}
              />
            </section>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          photos={photos}
          index={open}
          origin={origin}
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
  start,
  onOpen,
}: {
  images: ProjectImage[];
  alt: string;
  start: number;
  onOpen: (index: number, rect: DOMRect) => void;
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

  // 한 장씩 넘기기 (화살표·마우스 휠 공통)
  const step = useCallback((direction: number) => {
    const el = track.current;
    if (!el) return false;
    const atStart = el.scrollLeft <= 4;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if ((direction < 0 && atStart) || (direction > 0 && atEnd)) return false;
    const items = Array.from(el.children) as HTMLElement[];
    const now = Math.max(
      0,
      items.findIndex((item) => item.offsetLeft >= el.scrollLeft - 4),
    );
    const target = items[Math.min(Math.max(now + direction, 0), items.length - 1)];
    el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    return true;
  }, []);

  // 사진 줄 위에서 마우스 휠을 굴리면 옆으로 한 장씩 넘어가요.
  // 맨 끝에 닿으면 원래대로 페이지가 위아래로 스크롤돼요.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let lockedUntil = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // 트랙패드 가로 밀기는 그대로
      const direction = Math.sign(event.deltaY);
      if (!direction) return;
      const atStart = el.scrollLeft <= 4;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if ((direction < 0 && atStart) || (direction > 0 && atEnd)) return;
      event.preventDefault();
      if (Date.now() < lockedUntil) return;
      lockedUntil = Date.now() + 450;
      step(direction);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [step]);

  const fits = edges.start && edges.end; // 사진이 한 화면에 다 들어오면 화살표를 숨겨요

  return (
    <div>
      <div
        ref={track}
        onScroll={update}
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            data-photo={start + i}
            onClick={(event) =>
              onOpen(i, event.currentTarget.getBoundingClientRect())
            }
            aria-label={`사진 크게 보기 ${i + 1}`}
            className="group relative h-[35svh] shrink-0 snap-start overflow-hidden rounded-soft bg-tint md:h-[43svh] md:max-h-[500px]"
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

      <div className="mt-3 flex items-center justify-between text-[15px] tabular-nums">
        <span>
          ({String(current + 1).padStart(2, "0")}
          <span className="text-mute"> / {String(images.length).padStart(2, "0")}</span>)
        </span>
        {!fits && (
          <span className="flex gap-2">
            <ArrowButton direction={-1} disabled={edges.start} onClick={() => step(-1)} />
            <ArrowButton direction={1} disabled={edges.end} onClick={() => step(1)} />
          </span>
        )}
      </div>
    </div>
  );
}

// 전체 화면 사진 보기. 누른 사진이 제자리에서 커지며 앞으로 나오고,
// 닫으면 다시 원래 자리로 돌아가요. ← → 키로 넘기고, Esc나 Close로 닫아요.
const OPEN_MS = 560;
const CLOSE_MS = 420;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HEAD = 56; // 위쪽 정보 줄 높이
const FOOT = 40; // 아래 여백

function Lightbox({
  photos,
  index,
  origin,
  alt,
  onChange,
  onClose,
}: {
  photos: { image: ProjectImage; caption?: string }[];
  index: number;
  origin: DOMRect | null;
  alt: string;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const total = photos.length;
  const frame = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const [moved, setMoved] = useState(false); // 한 번이라도 넘겼는지
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  const { image, caption } = photos[index];

  // 화면 안에서 사진이 놓일 자리 (비율 유지, 가운데)
  const padX = viewport.width >= 768 ? 80 : 20;
  const availW = viewport.width - padX * 2;
  const availH = viewport.height - HEAD - FOOT;
  const fit = Math.min(availW / image.width, availH / image.height);
  const box = {
    width: image.width * fit,
    height: image.height * fit,
    left: (viewport.width - image.width * fit) / 2,
    top: HEAD + (availH - image.height * fit) / 2,
  };

  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 어떤 사각형(rect) 위치로 보이게 하는 transform
  const transformFrom = useCallback(
    (rect: DOMRect) => {
      const sx = rect.width / box.width;
      const sy = rect.height / box.height;
      return {
        transform: `translate(${rect.left - box.left}px, ${rect.top - box.top}px) scale(${sx}, ${sy})`,
        borderRadius: `${14 / sx}px / ${14 / sy}px`,
      };
    },
    [box.left, box.top, box.width, box.height],
  );

  // 열릴 때: 누른 사진 자리에서 커지며 앞으로
  useLayoutEffect(() => {
    if (reduced()) return;
    backdrop.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: OPEN_MS * 0.7,
      easing: "ease-out",
    });
    chrome.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 300,
      delay: OPEN_MS * 0.5,
      fill: "backwards",
    });
    if (origin) {
      frame.current?.animate(
        [transformFrom(origin), { transform: "none", borderRadius: "6px" }],
        { duration: OPEN_MS, easing: EASE },
      );
    }
    // 처음 열릴 때 한 번만
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 크게 보는 동안 원래 자리의 사진은 비워 둬요 (앞으로 나온 것처럼)
  useEffect(() => {
    const thumb = document.querySelector<HTMLElement>(`[data-photo="${index}"]`);
    if (thumb) thumb.style.visibility = "hidden";
    return () => {
      if (thumb) thumb.style.visibility = "";
    };
  }, [index]);

  // 닫을 때: 지금 사진의 원래 자리로 돌아가요
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (reduced()) return onClose();

    const thumb = document.querySelector<HTMLElement>(`[data-photo="${index}"]`);
    const track = thumb?.parentElement;
    // 넘겨 본 사진이 줄 밖에 있으면 줄을 그 사진 쪽으로 옮겨 둬요
    if (thumb && track) {
      const left = thumb.offsetLeft;
      if (left < track.scrollLeft || left + thumb.offsetWidth > track.scrollLeft + track.clientWidth) {
        track.scrollTo({ left, behavior: "instant" });
      }
    }
    const rect = thumb?.getBoundingClientRect();
    const visible = rect && rect.bottom > 0 && rect.top < window.innerHeight;

    chrome.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 150,
      fill: "forwards",
    });
    backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: CLOSE_MS,
      easing: "ease-in",
      fill: "forwards",
    });
    const animation = frame.current?.animate(
      visible
        ? [{ transform: "none", borderRadius: "6px" }, transformFrom(rect)]
        : [
            { transform: "none", opacity: 1 },
            { transform: "scale(0.94)", opacity: 0 },
          ],
      { duration: CLOSE_MS, easing: EASE, fill: "forwards" },
    );
    if (animation) animation.onfinish = onClose;
    else onClose();
  }, [index, onClose, transformFrom]);

  const go = useCallback(
    (step: number) => {
      setMoved(true);
      onChange((index + step + total) % total);
    },
    [index, total, onChange],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    const onResize = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    // 마우스 휠로도 한 장씩 넘겨요
    let lockedUntil = 0;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 4 || Date.now() < lockedUntil) return;
      lockedUntil = Date.now() + 500;
      go(Math.sign(delta));
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onWheel, { passive: false });
    // 열려 있는 동안 뒤 페이지가 스크롤되지 않게
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      document.body.style.overflow = overflow;
    };
  }, [go, close]);

  // 모바일: 좌우로 밀어서 넘기기
  const touchX = useRef<number | null>(null);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="사진 크게 보기"
      className="fixed inset-0 z-[70] text-[15px]"
      onClick={close}
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div ref={backdrop} className="absolute inset-0 bg-paper" />

      {/* 사진: 넘길 때는 자리와 크기가 부드럽게 바뀌어요 */}
      <div
        ref={frame}
        className="fixed overflow-hidden rounded-[6px] bg-tint transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ ...box, transformOrigin: "0 0" }}
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          key={image.src}
          src={image.src}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${moved ? "lightbox-swap" : ""}`}
        />
      </div>

      <div ref={chrome}>
        <div
          className="absolute inset-x-0 top-0 flex items-center justify-between px-5 md:px-8"
          style={{ height: HEAD }}
          onClick={(event) => event.stopPropagation()}
        >
          <span className="tabular-nums">
            ({String(index + 1).padStart(2, "0")}
            <span className="text-mute"> / {String(total).padStart(2, "0")}</span>)
            {caption && <span className="ml-3 text-mute">{caption}</span>}
          </span>
          <button type="button" onClick={close} autoFocus className="hover:text-mute">
            (Close)
          </button>
        </div>
        <div className="absolute bottom-10 left-0 top-14 hidden w-20 items-center justify-center md:flex">
          <ArrowButton
            direction={-1}
            onClick={(event) => {
              event.stopPropagation();
              go(-1);
            }}
          />
        </div>
        <div className="absolute bottom-10 right-0 top-14 hidden w-20 items-center justify-center md:flex">
          <ArrowButton
            direction={1}
            onClick={(event) => {
              event.stopPropagation();
              go(1);
            }}
          />
        </div>
      </div>
    </div>
  );
}

// 동그란 화살표 버튼 (누르기 쉬운 크기)
function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: number;
  disabled?: boolean;
  onClick: (event: React.MouseEvent) => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction < 0 ? "이전 사진" : "다음 사진"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-[18px] transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:text-line"
    >
      {direction < 0 ? "←" : "→"}
    </button>
  );
}
