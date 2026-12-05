"use client";

import Link from "next/link";
import { useRef } from "react";
import { CollaborateCta } from "@/components/CollaborateCta";
import { NAV_FOOTER } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useGSAP(
    () => {
      const node = root.current;
      if (!node) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!mounted.current) {
        mounted.current = true;
        gsap.set(node, { display: "none", autoAlpha: 0, y: -8 });
        if (!open) return;
      }

      if (open) {
        gsap.set(node, { display: "block" });
        if (reduced) {
          gsap.set(node, { autoAlpha: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          node,
          { autoAlpha: 0, y: -8 },
          { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" },
        );
        return;
      }

      if (reduced) {
        gsap.set(node, { autoAlpha: 0, display: "none" });
        return;
      }

      gsap.to(node, {
        autoAlpha: 0,
        y: -8,
        duration: 0.16,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(node, { display: "none" });
        },
      });
    },
    { dependencies: [open], scope: root },
  );

  return (
    <div
      ref={root}
      id="mobile-nav"
      className="absolute inset-x-0 top-full z-40 border-b border-hairline bg-surface md:hidden"
      style={{ display: "none" }}
      aria-hidden={!open}
    >
      <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
        {NAV_FOOTER.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="rounded-sm px-3 py-3 text-[15px] leading-[1.33] text-ink hover:bg-canvas-soft"
          >
            {item.label}
          </Link>
        ))}
        <div className="px-3 pt-3 pb-1">
          <CollaborateCta onClick={onClose} />
        </div>
      </nav>
    </div>
  );
}
