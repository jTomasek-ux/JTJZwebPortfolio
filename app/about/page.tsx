import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ABOUT, STUDIO } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Kubic Studio",
};

export default function AboutPage() {
  return (
    <main className="pb-24 md:pb-32">
      <PageIntro eyebrow={ABOUT.eyebrow} title={ABOUT.title}>
        {ABOUT.lead}
      </PageIntro>
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <p className="max-w-2xl text-[16px] leading-[1.5] text-ink-secondary lg:col-span-7">
          {ABOUT.body}
        </p>
        <dl className="space-y-6 lg:col-span-4 lg:col-start-9">
          {ABOUT.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="eyebrow text-ink-muted">{fact.label}</dt>
              <dd className="mt-1 text-[16px] leading-[1.5] text-ink">{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt className="eyebrow text-ink-muted">Mail</dt>
            <dd className="mt-1 text-[16px] leading-[1.5] text-ink">
              <a href={`mailto:${STUDIO.email}`} className="hover:text-ink-muted">
                {STUDIO.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
