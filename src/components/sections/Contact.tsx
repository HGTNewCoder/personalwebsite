import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PillLink } from "@/components/ui/PillLink";
import { resume } from "@/data/resume";

export function Contact() {
  const { email, linkedin, github } = resume.contact;

  return (
    <section id="contact" className="scroll-mt-16 py-20 md:py-32">
      <AnimatedSection className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-10">
        <h2 className="text-balance font-serif text-4xl leading-[1.1] md:text-5xl">
          Let&apos;s build something meaningful.
        </h2>
        <p className="mt-4 leading-relaxed">
          Interested in working together? Feel free to reach out.
        </p>
        <a
          href={`mailto:${email}`}
          className="my-16 whitespace-nowrap font-serif text-[min(14vw,12.5rem)] italic leading-none transition-colors hover:text-accent md:my-24"
        >
          {email}
        </a>
        <div className="flex flex-wrap justify-center gap-3">
          <PillLink href={linkedin}>LinkedIn</PillLink>
          <PillLink href={github} variant="outline">
            GitHub
          </PillLink>
        </div>
      </AnimatedSection>
    </section>
  );
}
