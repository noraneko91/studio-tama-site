"use client";

import { site } from "@/data/site";

// 문의 폼이에요.
// 지금은 Submit을 누르면 입력한 내용이 채워진 메일 앱이 열려요.
// 나중에 메일 발송 서비스(Resend, Formspree 등)를 연결하면 바로 전송되게 바꿀 수 있어요.

const fields = [
  { name: "name", label: "Name", type: "text", required: false, autoComplete: "name" },
  { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
] as const;

export default function ContactForm() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `[프로젝트 문의] ${value("name") || value("email")}`;
    const body = [
      `이름: ${value("name")}`,
      `이메일: ${value("email")}`,
      `연락처: ${value("phone")}`,
      "",
      value("message"),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-[16px]">
      {fields.map((field) => (
        <label key={field.name} className="block">
          <FieldLabel text={field.label} required={field.required} />
          <input
            name={field.name}
            type={field.type}
            required={field.required}
            autoComplete={field.autoComplete}
            className="w-full border-b border-line bg-transparent py-2.5 outline-none transition-colors focus:border-ink"
          />
        </label>
      ))}

      <label className="block">
        <FieldLabel text="Message" required />
        <textarea
          name="message"
          required
          rows={5}
          placeholder="공간 유형, 위치·면적, 희망 일정, 예산 범위 등을 적어주세요."
          className="w-full resize-y border-b border-line bg-transparent py-2.5 leading-7 outline-none transition-colors placeholder:text-mute/70 focus:border-ink"
        />
      </label>

      <button
        type="submit"
        className="group mt-2 inline-flex items-baseline gap-1.5 self-start rounded-[10px] border border-ink px-7 py-3 text-[15px] transition-colors hover:bg-ink hover:text-paper"
      >
        Send inquiry
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>
    </form>
  );
}

function FieldLabel({ text, required }: { text: string; required?: boolean }) {
  return (
    <span className="text-[15px] text-mute">
      {text}
      {required && <span aria-label="필수"> *</span>}
    </span>
  );
}
