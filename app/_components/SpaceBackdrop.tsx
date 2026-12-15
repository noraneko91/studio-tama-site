"use client";

import { useEffect, useRef } from "react";

// 사이트 전체 뒤에 은은하게 움직이는 "공간 드로잉"이에요. (app/layout.tsx에 한 번만 넣어요)
// 페이지를 옮겨도 사라지지 않고 계속 이어져요.
// 얇은 선으로 그린 바닥·벽·천장·기둥(구조)이 천천히 다가오고(동선),
// 마우스를 따라 따뜻한 빛(빛)이 비춰요. 마우스에 따라 시점도 살짝 움직여요.
// 움직임 줄이기 설정을 켠 사용자에게는 멈춘 그림 한 장만 보여줘요.

const INK = "43, 38, 34"; // 글자색(--ink)과 같은 색
const LIGHT = "255, 214, 160"; // 따뜻한 빛 색

// 공간 크기 (단위는 대략 m)
const FLOOR = -1.6;
const CEIL = 2.6;
const WALL = 3.4;
const NEAR = 1.2;
const FAR = 34;
const BAY = 3.2; // 기둥 간격
const SPEED = 0.45; // 앞으로 다가오는 속도
const STRENGTH = 0.7; // 선 진하기 (1이면 기본, 낮출수록 흐려져요)

export default function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    // 마우스 위치 (0~1). 마우스가 없으면 빛이 천천히 떠다녀요.
    const pointer = { x: 0.3, y: 0.45, active: false };
    const eased = { x: 0.3, y: 0.45 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = (time - start) / 1000;

      if (!pointer.active) {
        pointer.x = 0.35 + Math.sin(t * 0.13) * 0.22;
        pointer.y = 0.45 + Math.sin(t * 0.09 + 1) * 0.15;
      }
      eased.x += (pointer.x - eased.x) * 0.05;
      eased.y += (pointer.y - eased.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 빛: 마우스 주변이 따뜻하게 밝아져요
      const lx = eased.x * width;
      const ly = eased.y * height;
      const radius = Math.max(width, height) * 0.45;
      const glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, radius);
      glow.addColorStop(0, `rgba(${LIGHT}, 0.32)`);
      glow.addColorStop(0.5, `rgba(${LIGHT}, 0.1)`);
      glow.addColorStop(1, `rgba(${LIGHT}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 시점: 마우스 반대쪽으로 살짝 (원근이 따라 움직여요)
      const camX = (eased.x - 0.5) * -1.4;
      const camY = (eased.y - 0.5) * 0.7;
      const focal = Math.min(width, height * 1.6) * 0.85;
      const cx = width * 0.5;
      const cy = height * 0.5;

      const project = (x: number, y: number, z: number) => [
        cx + ((x - camX) * focal) / z,
        cy - ((y - camY) * focal) / z,
      ];

      // 멀수록 흐려지고, 너무 가까워져도 스르르 사라져요
      const fade = (z: number) =>
        Math.min(1, (z - NEAR) / 1.5) * Math.max(0, 1 - z / FAR);

      const line = (
        a: [number, number, number],
        b: [number, number, number],
        alpha: number,
      ) => {
        if (alpha <= 0.002) return;
        const [x1, y1] = project(...a);
        const [x2, y2] = project(...b);
        ctx.strokeStyle = `rgba(${INK}, ${alpha * STRENGTH})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };

      ctx.lineWidth = 1;

      // 길이 방향 선: 바닥 줄눈, 벽과 바닥·천장이 만나는 모서리
      const depthLine = (x: number, y: number, alpha: number) => {
        const steps = 6; // 멀어질수록 흐려지게 몇 토막으로 나눠 그려요
        for (let i = 0; i < steps; i++) {
          const z1 = NEAR + ((FAR - NEAR) * i) / steps;
          const z2 = NEAR + ((FAR - NEAR) * (i + 1)) / steps;
          line([x, y, z1], [x, y, z2], alpha * fade((z1 + z2) / 2));
        }
      };
      for (let x = -WALL; x <= WALL + 0.01; x += WALL / 4) {
        depthLine(x, FLOOR, Math.abs(Math.abs(x) - WALL) < 0.01 ? 0.22 : 0.08);
      }
      depthLine(-WALL, CEIL, 0.18);
      depthLine(WALL, CEIL, 0.18);
      depthLine(-WALL * 0.35, CEIL, 0.07);
      depthLine(WALL * 0.35, CEIL, 0.07);

      // 다가오는 기둥·보 (일정한 간격의 프레임)
      const offset = reduced ? 0 : (t * SPEED) % BAY;
      for (let z = NEAR + BAY - offset; z < FAR; z += BAY) {
        const a = fade(z);
        line([-WALL, FLOOR, z], [-WALL, CEIL, z], 0.26 * a);
        line([WALL, FLOOR, z], [WALL, CEIL, z], 0.26 * a);
        line([-WALL, CEIL, z], [WALL, CEIL, z], 0.2 * a);
        line([-WALL, FLOOR, z], [WALL, FLOOR, z], 0.14 * a);
      }
      // 바닥 가로 줄눈 (기둥 사이를 4칸으로)
      for (let z = NEAR + BAY / 4 - (offset % (BAY / 4)); z < FAR; z += BAY / 4) {
        line([-WALL, FLOOR, z], [WALL, FLOOR, z], 0.05 * fade(z));
      }

      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    // 다른 탭을 보고 있을 때는 그리기를 멈춰서 배터리를 아껴요
    const onVisibility = () => {
      const was = visible;
      visible = !document.hidden;
      if (visible && !was && !reduced) frame = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
