import { ReactNode } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <AnimatedSection className="border-b border-foreground pb-10 md:pb-14">
          <h2 className="font-serif text-5xl leading-[1.05] md:text-7xl lg:text-[5rem]">
            {title}
          </h2>        </AnimatedSection>
        {children}
      </div>
    </section>
  );
}
