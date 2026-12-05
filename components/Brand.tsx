import Link from "next/link";
import { STUDIO } from "@/lib/content";

export function BrandMark({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="text-[15px] font-medium leading-[1.33] tracking-[-0.01em] text-ink"
    >
      {STUDIO.mark}
    </Link>
  );
}
