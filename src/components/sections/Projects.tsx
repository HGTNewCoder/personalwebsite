import { Section } from "@/components/layout/Section";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" title="Selected work">
      {projects.map((project) => (
        <ProjectRow key={project.title} project={project} />
      ))}
    </Section>
  );
}
