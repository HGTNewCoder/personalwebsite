import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { resume } from "@/data/resume";

export function Skills() {
  return (
    <section
      id="skills"
      className="on-dark relative scroll-mt-0 overflow-hidden pb-56 pt-56 text-white md:pt-72"
    >
      {/* A soft red dome rising into the band */}
      <div
        aria-hidden
        className="absolute left-1/2 top-44 h-[28rem] w-[130%] -translate-x-1/2 rounded-[50%] bg-[#b3261e] blur-3xl"
      />
      <div aria-hidden className="ember-band grain absolute inset-x-0 bottom-0 top-44" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <AnimatedSection>
          <h2 className="text-balance text-center font-serif text-5xl leading-[1.05] md:text-7xl lg:text-[5rem]">
            Tools and foundations
          </h2>
        </AnimatedSection>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-2">
          {resume.skills.categories.map((category) => (
            <AnimatedSection key={category.title}>
              <h3 className="border-b border-white/60 pb-6 font-serif text-4xl leading-[1.1] md:text-5xl">
                {category.title}
              </h3>
              {category.groups.map((group) => (
                <div key={group.label} className="mt-8">
                  <h4 className="mb-4 font-medium">{group.label}</h4>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-2xl bg-white/12 px-5 py-3 font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
