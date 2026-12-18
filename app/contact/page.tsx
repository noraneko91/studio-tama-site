import type { Metadata } from "next";
import { site } from "@/data/site";
import ContactForm from "../_components/ContactForm";
import Label from "../_components/Label";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="flex-1 px-5 pb-28 pt-12 md:px-8 md:pb-40 md:pt-20">
      <h1 className="rise max-w-3xl text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[48px]">
        공간에 대한 이야기를
        <br />
        들려주세요.
      </h1>

      <div className="rise mt-16 grid gap-16 border-t border-line pt-8 [animation-delay:120ms] md:mt-24 md:grid-cols-12 md:gap-5">
        <div className="flex flex-col gap-8 text-[16px] md:col-span-5">
          <div>
            <Label>E-mail</Label>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-block text-[22px] font-semibold tracking-[-0.01em] hover:text-mute md:text-[28px]"
            >
              {site.email}
            </a>
          </div>
          <div>
            <Label>Instagram</Label>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-[22px] font-semibold tracking-[-0.01em] hover:text-mute md:text-[28px]"
            >
              {site.instagram.handle}
            </a>
            <p className="mt-1 text-[15px] text-mute">DM으로도 문의하실 수 있어요.</p>
          </div>
          <div>
            <Label>Studio</Label>
            <p className="mt-2 text-[22px] font-semibold tracking-[-0.01em] md:text-[28px]">
              {site.location}
            </p>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Label>Project Inquiry</Label>
          <p className="mb-8 mt-2 text-[16px] leading-[1.85] text-mute">
            문의 내용을 남겨주시면 확인 후 연락드리겠습니다.
          </p>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
