import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { resume } from "@/data/resume";

export function ExperienceTimeline() {
  return (
    <Section id="experience" title="Experience">
      {resume.experience.map((job) => (
        <AnimatedSection
          key={`${job.company}-${job.period}`}
          className="grid gap-8 border-b border-border py-12 lg:grid-cols-2 lg:gap-16 lg:py-16"
        >
          <div>
            <h3 className="max-w-xl text-balance font-serif text-4xl leading-[1.1] md:text-5xl">
              {job.role}
            </h3>
            <p className="mt-6 font-medium">{job.company}</p>
            <p className="mt-1 text-muted">{job.period}</p>
          </div>
          <ul className="space-y-4">
            {job.highlights.map((highlight) => (
              <li key={highlight} className="relative pl-6 leading-relaxed">
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      ))}
    </Section>
  );
}
