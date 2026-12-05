import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS, WORK_PAGE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — Kubic Studio",
};

export default function WorkPage() {
  return (
    <main className="pb-24 md:pb-32">
      <PageIntro eyebrow={WORK_PAGE.eyebrow} title={WORK_PAGE.title}>
        {WORK_PAGE.lead}
      </PageIntro>
      <div className="container-page grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.name} project={project} priority={index === 0} />
        ))}
      </div>
    </main>
  );
}
