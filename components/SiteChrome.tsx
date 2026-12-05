"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(pathname === "/");

  useEffect(() => {
    const sections = ["hero", "beliefs"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      setOverDark(false);
      return;
    }

    const onScroll = () => {
      setOverDark(
        sections.some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top < 72 && rect.bottom > 72;
        }),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <div className="flex min-h-full flex-col bg-paper">
      <Header
        variant={pathname === "/" ? "mark" : "lockup"}
        inverted={overDark}
      />
      <div className="flex min-h-full flex-1 flex-col">{children}</div>
    </div>
  );
}
