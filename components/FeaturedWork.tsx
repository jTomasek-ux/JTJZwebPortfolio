import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/content";

export function FeaturedWork() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="type-display text-[clamp(28px,3.4vw,40px)] leading-[1.1]">
            Vybraná práce
          </h2>
          <Link href="/work" className="text-[15px] leading-[1.33] text-ink-muted hover:text-ink">
            Všechny projekty
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.name} project={project} priority={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
