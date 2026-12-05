import Link from "next/link";
import { NAV_FOOTER, STUDIO } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-canvas-soft">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="text-[14px] leading-[1.43] text-ink-secondary">
          <p>{STUDIO.lockup}</p>
          <p>{STUDIO.tagline}</p>
          <p className="mt-3">{STUDIO.copyright}</p>
        </div>
        <div className="text-[14px] leading-[1.43] text-ink-secondary md:text-center">
          <a href={`mailto:${STUDIO.email}`} className="hover:text-ink">
            {STUDIO.email}
          </a>
        </div>
        <nav
          className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] leading-[1.43] text-ink-secondary md:justify-end"
          aria-label="Footer"
        >
          {NAV_FOOTER.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
