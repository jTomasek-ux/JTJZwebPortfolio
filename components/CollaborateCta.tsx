import type { ReactNode } from "react";
import Link from "next/link";
import { STUDIO } from "@/lib/content";

type Variant = "primary" | "secondary";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-ink hover:bg-primary-active",
  secondary: "bg-surface text-ink shadow-soft",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`btn-press inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[16px] font-medium leading-[1.5] whitespace-nowrap ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}

export function CollaborateCta({ onClick }: { onClick?: () => void }) {
  return (
    <ButtonLink href="/contact" onClick={onClick}>
      {STUDIO.cta}
    </ButtonLink>
  );
}
