import type { Metadata } from "next";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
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
    "Studio TAMA is a Seoul-based interior and spatial branding studio that reveals ideas through bold visuals and the language of space.",
};

// 화면이 그려지기 전에 실행돼서, 인트로를 이미 봤으면 바로 숨깁니다. (Intro.tsx 참고)
// 홈 주소: 평소에는 "/", GitHub Pages에서는 "/studio-tama-site/"
const homePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`;
const introScript = `(function(){var d=document.documentElement;var p=location.pathname;if(p!=="${homePath}"&&p+"/"!=="${homePath}")return;try{var seen=sessionStorage.getItem("${INTRO_KEY}")==="1";var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.intro=seen||reduce?"done":"playing"}catch(e){d.dataset.intro="done"}})();`;

// 화면이 그려지기 전에, 지난번에 고른 언어(EN | KR)를 적용해요. 처음 오면 영문이에요.
const langScript = `(function(){try{if(localStorage.getItem("tama-lang")==="ko"){var d=document.documentElement;d.dataset.lang="ko";d.lang="ko"}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <noscript>
          <style>{`.intro-overlay{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-paper pt-16 font-sans md:pt-20 text-ink">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
