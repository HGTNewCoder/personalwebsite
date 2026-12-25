import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PillLink } from "@/components/ui/PillLink";
import { Project } from "@/data/projects";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <AnimatedSection className="border-b border-border">
      <article className="group grid items-center gap-8 py-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        <h3 className="text-balance font-serif text-4xl leading-[1.1] md:col-span-2 md:text-5xl lg:col-span-1">
          {project.title}
        </h3>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl transition-transform duration-500 ease-out motion-safe:lg:-rotate-3 motion-safe:lg:group-hover:rotate-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover object-top"
          />
        </div>

        <div>
          <p className="leading-relaxed">{project.description}</p>
          <ul aria-label="Tags" className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent-deep"
              >
                {tag}
              </li>
            ))}
          </ul>
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <PillLink href={project.liveUrl} size="sm">
                  Live<span className="sr-only"> demo of {project.title}</span>
                </PillLink>
              )}
              {project.githubUrl && (
                <PillLink href={project.githubUrl} variant="outline" size="sm">
                  Code<span className="sr-only"> for {project.title}</span>
                </PillLink>
              )}
            </div>
          )}
        </div>
      </article>
    </AnimatedSection>
  );
}
