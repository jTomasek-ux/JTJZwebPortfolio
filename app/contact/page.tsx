import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { CONTACT, STUDIO } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Kubic Studio",
};

export default function ContactPage() {
  return (
    <main className="pb-24 md:pb-32">
      <PageIntro eyebrow={CONTACT.eyebrow} title={CONTACT.title}>
        {CONTACT.lead}
      </PageIntro>
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[16px] leading-[1.5] text-ink-secondary">
            Nebo rovnou napište na{" "}
            <a href={`mailto:${STUDIO.email}`} className="text-ink underline decoration-hairline underline-offset-4">
              {STUDIO.email}
            </a>
            .
          </p>
        </div>
        <div className="rounded-xl border border-hairline bg-surface p-6 md:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
