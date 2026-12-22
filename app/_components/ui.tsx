import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

// 사이트 곳곳에서 같은 모양으로 쓰는 작은 부품들이에요.
// 여기만 고치면 화살표·번호·링크 모양이 한꺼번에 바뀌어요.

// (01 / 14) 처럼 지금 몇 번째인지 보여주는 번호
export function Counter({ index, total }: { index: number; total: number }) {
  return (
    <span className="tabular-nums">
      ({String(index + 1).padStart(2, "0")}
      <span className="text-mute"> / {String(total).padStart(2, "0")}</span>)
    </span>
  );
}

// 사진 넘기기 화살표. 글자는 크게, 누르는 영역은 넉넉하게.
export function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: -1 | 1;
  onClick: (event: MouseEvent) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction < 0 ? "Previous photo" : "Next photo"}
      className="group inline-flex h-11 w-11 items-center justify-center text-[24px] leading-none text-ink/70 transition-colors hover:text-ink disabled:pointer-events-none disabled:text-line"
    >
      <span
        className={`transition-transform duration-300 ${
          direction < 0 ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
        }`}
      >
        {direction < 0 ? "←" : "→"}
      </span>
    </button>
  );
}

// "View all →" 같은 이동 링크. 마우스를 올리면 화살표가 살짝 밀려나요.
export function ArrowLink({
  href,
  children,
  back = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  back?: boolean;
  className?: string;
}) {
  const arrow = (
    <span
      className={`inline-block transition-transform duration-300 ${
        back ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
      }`}
    >
      {back ? "←" : "→"}
    </span>
  );
  return (
    <Link
      href={href}
      className={`group inline-flex items-baseline gap-1.5 text-[15px] transition-colors hover:text-mute ${className}`}
    >
      {back && arrow}
      <span>{children}</span>
      {!back && arrow}
    </Link>
  );
}
