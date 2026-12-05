import { BELIEFS } from "@/lib/content";

export function Beliefs() {
  return (
    <section id="studio" className="py-24 md:py-32">
      <div className="container-page">
        <p className="eyebrow text-ink-muted">{BELIEFS.eyebrow}</p>
        <h2 className="type-display mt-4 max-w-[20ch] text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
          {BELIEFS.title}
        </h2>
        <p className="mt-6 max-w-[42rem] text-[16px] leading-[1.5] text-ink-secondary">
          {BELIEFS.statement}
        </p>
      </div>
    </section>
  );
}
