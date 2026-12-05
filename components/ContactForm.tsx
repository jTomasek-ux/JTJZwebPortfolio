"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, STUDIO } from "@/lib/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Spolupráce — ${name || "Kubic"}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${STUDIO.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const fieldClass =
    "mt-2 w-full rounded-xs border border-hairline bg-surface px-3 py-2.5 text-[15px] leading-[1.33] text-ink placeholder:text-ink-faint focus:shadow-soft focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block text-[15px] leading-[1.33] text-ink">
        {CONTACT.nameLabel}
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          className={fieldClass}
        />
      </label>
      <label className="block text-[15px] leading-[1.33] text-ink">
        {CONTACT.emailLabel}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </label>
      <label className="block text-[15px] leading-[1.33] text-ink">
        {CONTACT.messageLabel}
        <textarea name="message" rows={6} required className={`${fieldClass} resize-y`} />
      </label>
      <button
        type="submit"
        className="btn-press inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-[16px] font-medium leading-[1.5] text-ink hover:bg-primary-active"
      >
        {CONTACT.submit}
      </button>
      {sent ? (
        <p className="text-[14px] leading-[1.43] text-ink-muted">
          Otevírá se váš e-mail. Pokud se nic nestalo, napište na{" "}
          <a href={`mailto:${STUDIO.email}`} className="underline">
            {STUDIO.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
