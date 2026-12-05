import { SERVICES, SWATCHES } from "@/lib/content";

export function Services() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="container-page">
        <h2 className="type-display text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
          Co nabízíme
        </h2>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="overflow-hidden rounded-lg border border-hairline bg-surface"
            >
              <div
                className="h-16"
                style={{ backgroundColor: SWATCHES[service.swatch] }}
                aria-hidden="true"
              />
              <div className="p-6">
                <h3 className="type-display text-[22px] leading-[1.27]">{service.name}</h3>
                <p className="mt-2 text-[16px] leading-[1.5] text-ink-secondary">{service.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
