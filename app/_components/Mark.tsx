import { markPath, markViewBox } from "./logoPaths";

// 스튜디오 타마의 ( * ) 마크예요. 괄호가 공간을 감싸고, 별이 그 안의 개념(아이디어)을 뜻해요.
// 크기는 글자 크기(text-sm, text-4xl 등)를 따라가요.
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={markViewBox}
      aria-hidden="true"
      fill="currentColor"
      className={`inline-block h-[0.9em] w-auto align-[-0.1em] ${className}`}
    >
      <path fillRule="evenodd" d={markPath} />
    </svg>
  );
}
