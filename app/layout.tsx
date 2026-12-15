import type { Metadata } from "next";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import SpaceBackdrop from "./_components/SpaceBackdrop";
import { INTRO_KEY } from "./_components/introKey";
// 글씨체 Pretendard: 화면에 필요한 글자만 나눠서 불러오는 버전
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "STUDIO TAMA — Space and Visual",
    template: "%s — STUDIO TAMA",
  },
  description:
    "스튜디오 타마는 강렬한 비주얼과 공간의 언어를 통해 개념을 드러내는 서울의 공간 디자인 스튜디오입니다.",
};

// 화면이 그려지기 전에 실행돼서, 인트로를 이미 봤으면 바로 숨깁니다. (Intro.tsx 참고)
// 홈 주소: 평소에는 "/", GitHub Pages에서는 "/studio-tama-site/"
const homePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;
const introScript = `(function(){var d=document.documentElement;var p=location.pathname;if(p!=="${homePath}"&&p+"/"!=="${homePath}")return;try{var seen=sessionStorage.getItem("${INTRO_KEY}")==="1";var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.intro=seen||reduce?"done":"playing"}catch(e){d.dataset.intro="done"}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`.intro-overlay{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-paper pt-16 font-sans md:pt-20 text-ink">
        <SpaceBackdrop />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
