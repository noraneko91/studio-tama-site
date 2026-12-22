import type { ReactNode } from "react";

// 영문/한국어 글을 함께 넣어 두고, 헤더의 EN | KR 버튼으로 하나만 보여줘요.
// 화면에서 숨기는 일은 globals.css의 .lang-en / .lang-ko 규칙이 해요.
// ko가 없으면 영문이 그대로 보여요.
export default function Lang({
  en,
  ko,
  as: Tag = "span",
  className,
}: {
  en: ReactNode;
  ko?: ReactNode;
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
  className?: string;
}) {
  if (ko === undefined || ko === null || ko === "") {
    return <Tag className={className}>{en}</Tag>;
  }
  return (
    <>
      <Tag lang="en" className={`lang-en ${className ?? ""}`}>
        {en}
      </Tag>
      <Tag lang="ko" className={`lang-ko ${className ?? ""}`}>
        {ko}
      </Tag>
    </>
  );
}
