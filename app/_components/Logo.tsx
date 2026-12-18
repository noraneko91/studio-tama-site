import { wordmarkPath, wordmarkViewBox } from "./logoPaths";

// 스튜디오 타마 글자 로고 TA(m*)A. 글자색(currentColor)을 따라가고,
// 높이는 className으로 정해요. 예) className="h-5"
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={wordmarkViewBox}
      role="img"
      aria-label="STUDIO TAMA"
      className={`block w-auto ${className}`}
      fill="currentColor"
    >
      <path fillRule="evenodd" d={wordmarkPath} />
    </svg>
  );
}
