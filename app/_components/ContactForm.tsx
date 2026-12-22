"use client";

import { site } from "@/data/site";
import { useLang } from "./langStore";

// 문의 폼이에요.
// 지금은 Submit을 누르면 입력한 내용이 채워진 메일 앱이 열려요.
// 나중에 메일 발송 서비스(Resend, Formspree 등)를 연결하면 바로 전송되게 바꿀 수 있어요.

const fields = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: false,
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    required: true,
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "E-mail",
    type: "email",
    required: true,
    autoComplete: "email",
  },
] as const;

export default function ContactForm() {
  const lang = useLang();
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `[Project Inquiry] ${value("name") || value("email")}`;
    const body = [
      `Name: ${value("name")}`,
      `E-mail: ${value("email")}`,
      `Phone: ${value("phone")}`,
      "",
      value("message"),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const box =
    "mt-2 w-full border border-line bg-transparent px-4 py-3 outline-none transition-colors placeholder:text-mute/70 focus:border-ink";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 text-[16px] sm:grid-cols-2"
    >
      {fields.map((field) => (
        <label
          key={field.name}
          className={`block ${field.name === "email" ? "sm:col-span-2" : ""}`}
        >
          <FieldLabel text={field.label} required={field.required} />
          <input
            name={field.name}
            type={field.type}
            required={field.required}
            autoComplete={field.autoComplete}
            className={box}
          />
        </label>
      ))}

      <label className="block sm:col-span-2">
        <FieldLabel text="Message" required />
        <textarea
          name="message"
          required
          rows={6}
          placeholder={
            lang === "ko"
              ? "공간 유형, 위치·면적, 희망 일정, 예산 범위 등을 적어주세요."
              : "Type of space, location and size, schedule, budget range, etc."
          }
          className={`${box} resize-y leading-7`}
        />
      </label>

      <div className="flex items-center justify-between gap-4 sm:col-span-2">
        <span className="text-[13px] text-mute">
          {lang === "ko" ? "* 필수 항목" : "* Required"}
        </span>
        <button
          type="submit"
          className="bg-ink px-8 py-3.5 text-[15px] text-paper transition-opacity hover:opacity-80"
        >
          {lang === "ko" ? "보내기" : "Send"}
        </button>
      </div>
    </form>
  );
}

function FieldLabel({ text, required }: { text: string; required?: boolean }) {
  return (
    <span className="text-[15px] text-mute">
      {text}
      {required && <span aria-label="required"> *</span>}
    </span>
  );
}
