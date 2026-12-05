import { ButtonLink } from "@/components/CollaborateCta";
import { STUDIO, SWATCHES } from "@/lib/content";

const HERO_CHIPS = ["terracotta", "brass", "sage", "sky"] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-night text-on-night">
      <div className="container-page flex min-h-[78vh] flex-col justify-end pb-16 pt-28 md:pb-24">
        <div className="pointer-events-none absolute top-10 right-6 flex gap-2 md:right-10 md:top-14" aria-hidden="true">
          {HERO_CHIPS.map((name) => (
            <span
              key={name}
              className="size-8 rounded-full md:size-10"
              style={{ backgroundColor: SWATCHES[name] }}
            />
          ))}
        </div>

        <h1 className="type-display max-w-[18ch] text-[clamp(32px,5.4vw,64px)] text-on-night">
          <span className="block">{STUDIO.hero[0]}</span>
          <span className="mt-[0.12em] block md:pl-[12%]">{STUDIO.hero[1]}</span>
        </h1>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/contact">{STUDIO.cta}</ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            {STUDIO.workCta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
