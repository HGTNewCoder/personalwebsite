import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PillLink } from "@/components/ui/PillLink";
import { resume } from "@/data/resume";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20 md:py-28">
      <AnimatedSection className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 className="sr-only">About</h2>
        <div className="lg:ml-auto lg:max-w-4xl">
          <p className="font-serif text-4xl leading-[1.05] md:text-6xl md:[text-indent:6rem] lg:text-7xl">
            {resume.about}
          </p>
          <div className="mt-12">
            <PillLink href="#contact">Get in touch</PillLink>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
