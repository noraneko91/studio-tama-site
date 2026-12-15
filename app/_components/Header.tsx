"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";
import Mark from "./Mark";

// 상단 메뉴예요. 지금 보고 있는 메뉴는 괄호로 감싸져요. 예) (Projects)
const menu = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Press", href: "/press" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header fixed left-0 top-0 z-50 w-full bg-paper/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-5 md:h-20 md:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2 text-[15px] font-semibold tracking-[0.06em] md:text-[17px]"
        >
          <Mark />
          {site.name}
        </Link>

        <nav className="hidden items-center gap-9 text-[15px] md:flex">
          {menu.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group transition-colors ${
                  active ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                <Paren show={active}>(</Paren>
                {item.label}
                <Paren show={active}>)</Paren>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="text-[16px] md:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "(Close)" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-10 pt-8 md:hidden">
          <nav className="flex flex-col">
            {menu.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-4"
              >
                <span className="text-[15px] tabular-nums text-mute">
                  0{index + 1}
                </span>
                <span
                  className={`text-3xl font-medium tracking-tight ${
                    isActive(item.href) ? "text-ink" : "text-ink/60"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-10 flex flex-col gap-1 text-[15px] text-mute">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram.url} target="_blank" rel="noreferrer">
              Instagram {site.instagram.handle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// 괄호는 항상 자리를 차지하고 있다가, 선택되거나 마우스를 올리면 나타나요. (글자가 흔들리지 않게)
function Paren({ show, children }: { show: boolean; children: string }) {
  return (
    <span
      className={`transition-opacity ${
        show ? "opacity-100" : "opacity-0 group-hover:opacity-100"
      }`}
    >
      {children}
    </span>
  );
}
