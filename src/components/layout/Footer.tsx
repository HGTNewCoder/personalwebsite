import { navLinks, resume } from "@/data/resume";

const columns = [
  { title: "Navigate", links: [...navLinks, { label: "Contact", href: "#contact" }] },
  {
    title: "Connect",
    links: [
      { label: "Email", href: `mailto:${resume.contact.email}` },
      { label: "LinkedIn", href: resume.contact.linkedin },
      { label: "GitHub", href: resume.contact.github },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark relative text-white">
      <div aria-hidden className="ember-footer grain absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-60 md:px-10">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          <p className="font-serif text-5xl leading-none sm:col-span-2 md:text-6xl">
            {resume.name}
          </p>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="mb-5 text-lg font-medium">{column.title}</p>
              <ul className="space-y-3">
                {column.links.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-16 border-t border-white/50 pt-8 text-sm">
          © {new Date().getFullYear()} {resume.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
