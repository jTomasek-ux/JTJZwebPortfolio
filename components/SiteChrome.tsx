import type { ReactNode } from "react";
import { Header } from "@/components/Header";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col bg-canvas-soft">
      <Header />
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
