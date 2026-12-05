import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-page pt-16 pb-10 md:pt-24 md:pb-12">
      <p className="eyebrow text-ink-muted">{eyebrow}</p>
      <h1 className="type-display mt-3 text-[clamp(32px,4.5vw,54px)] leading-[1.04]">{title}</h1>
      {children ? (
        <div className="mt-5 max-w-2xl text-[16px] leading-[1.5] text-ink-secondary">{children}</div>
      ) : null}
    </header>
  );
}
