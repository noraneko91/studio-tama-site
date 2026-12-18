import type { Metadata } from "next";
import { site } from "@/data/site";
import ContactForm from "../_components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

// 연락처 목록이에요. 순서를 바꾸거나 줄을 추가하면 그대로 화면에 반영돼요.
const details = [
  { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { label: "Instagram", value: site.instagram.handle, href: site.instagram.url },
  { label: "Studio", value: site.location },
];

export default function ContactPage() {
  return (
    <main className="flex-1 px-5 pb-28 pt-12 md:px-8 md:pb-40 md:pt-20">
      <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-12 md:gap-5">
        <h1 className="rise text-[32px] font-semibold tracking-[-0.03em] md:col-span-6 md:text-[48px]">
          Contact
        </h1>
        <p className="rise max-w-md text-[16px] leading-[1.85] text-mute [animation-delay:100ms] md:col-span-6 md:self-end">
          프로젝트 문의는 메일이나 아래 양식으로 보내주세요.
          <br />
          확인 후 연락드리겠습니다.
        </p>
      </div>

      <div className="rise grid gap-14 [animation-delay:160ms] md:grid-cols-12 md:gap-5">
        <dl className="text-[16px] md:col-span-4">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4 border-t border-line py-4 last:border-b"
            >
              <dt className="text-mute">{item.label}</dt>
              <dd className="text-right">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="transition-colors hover:text-mute"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="md:col-span-7 md:col-start-6">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
