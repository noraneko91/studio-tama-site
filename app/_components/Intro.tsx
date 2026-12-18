"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { INTRO_KEY } from "./introKey";

const HOLD = 1600; // 로고를 보여주는 시간(ms)
const FADE = 700; // 화면이 사라지는 시간(ms)

// 처음 들어왔을 때 한 번만 보여주는 인트로예요.
// 로고가 조용히 나타났다가 사라져요.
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
      <div className="intro-logo">
        <Logo className="h-[14vw] max-h-[96px]" />
      </div>
    </div>
  );
}
