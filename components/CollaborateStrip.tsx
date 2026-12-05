import { CollaborateCta } from "@/components/CollaborateCta";
import { COLLABORATE } from "@/lib/content";

export function CollaborateStrip() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl bg-surface p-8 shadow-soft md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="type-display text-[clamp(26px,3vw,40px)] leading-[1.1]">
              {COLLABORATE.title}
            </h2>
            <p className="mt-3 max-w-xl text-[16px] leading-[1.5] text-ink-secondary">
              {COLLABORATE.body}
            </p>
          </div>
          <CollaborateCta />
        </div>
      </div>
    </section>
  );
}
