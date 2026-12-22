"use client";

import { useSyncExternalStore } from "react";

// 지금 고른 언어("en" 또는 "ko")를 <html data-lang>에 적어 두고, 브라우저에 기억해요.
export const LANG_KEY = "tama-lang";
export type LangCode = "en" | "ko";

function read(): LangCode {
  return document.documentElement.dataset.lang === "ko" ? "ko" : "en";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  return () => observer.disconnect();
}

export function useLang(): LangCode {
  return useSyncExternalStore(subscribe, read, () => "en");
}

export function setLang(lang: LangCode) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
}
