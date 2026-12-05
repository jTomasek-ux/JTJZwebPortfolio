import Image from "next/image";
import { PROJECTS, SWATCHES } from "@/lib/content";

export type Project = (typeof PROJECTS)[number];

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-lg border border-hairline bg-surface">
      <div className="relative aspect-video overflow-hidden bg-canvas-soft">
        <Image
          src={project.image}
          alt={`${project.name} website`}
          fill
          className="object-cover object-top"
          sizes="(min-width: 768px) 50vw, 92vw"
          quality={80}
          priority={priority}
        />
      </div>
      <div className="p-6">
        <p className="eyebrow flex items-center gap-2 text-ink-muted">
          <span
            className="inline-block size-2 rounded-full"
            style={{ backgroundColor: SWATCHES[project.swatch] }}
            aria-hidden="true"
          />
          {project.field}
        </p>
        <h3 className="type-display mt-3 text-[22px] leading-[1.27]">{project.name}</h3>
        <p className="mt-2 text-[14px] leading-[1.43] text-ink-faint">
          {project.services.join(" · ")} · {project.year}
        </p>
      </div>
    </article>
  );
}
