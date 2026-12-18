"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { INTRO_KEY } from "./introKey";

const HOLD = 2000; // 괄호가 모이고 별이 내려앉을 때까지 기다리는 시간(ms)
const FADE = 700; // 화면이 사라지는 시간(ms)

// 처음 들어왔을 때 한 번만 보여주는 인트로예요.
// 양쪽 괄호가 가운데로 모여 공간을 감싸고, 그 안에 별(개념)이 내려앉아요. → ( * )
// html 태그의 data-intro 값으로 상태를 표시해요. (globals.css에서 사용)
// playing: 재생 중 / leaving: 사라지는 중 / done: 끝
export default function Intro() {
  const [leaving, setLeaving] = useState(false);
  const skip = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const root = document.documentElement;

    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {}
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (seen || reduceMotion) {
      root.dataset.intro = "done";
      return;
    }
    root.dataset.intro = "playing";

    let left = false;
    const timers: number[] = [];

    const leave = () => {
      if (left) return;
      left = true;
      setLeaving(true);
      root.dataset.intro = "leaving";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
      timers.push(
        window.setTimeout(() => {
          root.dataset.intro = "done";
        }, FADE),
      );
    };
    skip.current = leave;
    timers.push(window.setTimeout(leave, HOLD));

    return () => {
      timers.forEach(clearTimeout);
      root.dataset.intro = "done";
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      onClick={() => skip.current()}
      className={`intro-overlay fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-paper ${
        leaving ? "intro-leave" : ""
      }`}
    >
      <p className="flex items-baseline text-[22vw] font-semibold leading-none md:text-[180px]">
        <span className="intro-left inline-block">(</span>
        <span className="intro-star inline-block px-[0.06em]">*</span>
        <span className="intro-right inline-block">)</span>
      </p>
      <p className="intro-name mt-8 text-[15px] font-semibold tracking-[0.3em]">
        {site.name}
      </p>
    </div>
  );
}
