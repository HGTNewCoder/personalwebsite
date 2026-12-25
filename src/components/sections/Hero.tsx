"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PillLink } from "@/components/ui/PillLink";
import { heroImages } from "@/data/projects";
import { resume } from "@/data/resume";
import { defaultTransition, fadeUp, softEase } from "@/lib/motion";

const settle = (delay: number) => ({
  variants: fadeUp,
  initial: "hidden",
  animate: "visible",
  transition: { ...defaultTransition, delay },
});

/** Resting place of each card once the stack fans out: left, center, right. */
const fan = [
  { x: "-62%", y: "9%", rotate: -10 },
  { x: "0%", y: "0%", rotate: 0 },
  { x: "62%", y: "9%", rotate: 10 },
];

export function Hero() {
  return (
    <section id="hero" className="on-dark relative overflow-hidden text-white">
      <div aria-hidden className="ember-hero grain absolute inset-0" />

      <div className="relative flex flex-col items-center px-6 pt-36 md:pt-40">
        <motion.p {...settle(0.1)} className="mb-5 font-medium">
          {resume.title}
        </motion.p>
        <motion.p
          {...settle(0.2)}
          className="max-w-5xl text-balance text-center font-serif text-5xl leading-none md:text-7xl lg:text-[5.5rem]"
        >
          {resume.tagline}
        </motion.p>
        <motion.div {...settle(0.35)} className="mt-10">
          <PillLink href="#projects" variant="light">
            See my projects
          </PillLink>
        </motion.div>

        <div
          aria-hidden
          className="relative mt-16 aspect-[4/3] w-[52vw] max-w-[30rem] md:mt-20 md:w-[36vw]"
        >
          {heroImages.map((src, index) => (
            <motion.div
              key={src}
              initial={{ x: "0%", y: "12%", rotate: 0, opacity: 0 }}
              animate={{ ...fan[index], opacity: 1 }}
              transition={{ duration: 1.2, ease: softEase, delay: 0.5 }}
              className={`absolute inset-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/30 ${
                index === 1 ? "z-10" : ""
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 52vw, 480px"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        <motion.h1
          {...settle(0.8)}
          className="mt-20 whitespace-nowrap pb-10 font-serif text-[min(18vw,20rem)] italic leading-[0.9] text-background md:mt-24"
        >
          {resume.name}
        </motion.h1>
      </div>
    </section>
  );
}
