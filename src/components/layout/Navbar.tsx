"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PillLink } from "@/components/ui/PillLink";
import { navLinks, resume } from "@/data/resume";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const solid = scrolled || mobileOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...navLinks.map((link) => link.href.slice(1)), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        solid
          ? "border-border bg-background/95 text-foreground backdrop-blur-md"
          : "on-dark border-white/70 text-white"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6 md:px-10"
      >
        <a href="#hero" className="font-serif text-3xl leading-none">
          {resume.name}
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`font-medium underline-offset-8 hover:underline ${
                    isActive ? "underline decoration-accent decoration-2" : ""
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <PillLink href="#contact" variant={solid ? "accent" : "light"} size="sm">
            Get in touch
          </PillLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="-mr-2 p-2 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-border lg:hidden">
          <ul className="px-6 py-4 md:px-10">
            {[...navLinks, { label: "Contact", href: "#contact" }].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 font-serif text-4xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
