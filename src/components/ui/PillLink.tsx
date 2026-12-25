import { ReactNode } from "react";

const styles = {
  accent: { pill: "bg-accent text-white hover:bg-accent-deep", dot: "bg-white" },
  light: { pill: "bg-background text-foreground hover:bg-white", dot: "bg-accent" },
  outline: {
    pill: "border border-foreground/30 text-foreground hover:border-foreground",
    dot: "bg-accent",
  },
};

interface PillLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  size?: "sm" | "md";
}

/** Rounded link with a small dot that stretches on hover. */
export function PillLink({
  href,
  children,
  variant = "accent",
  size = "md",
}: PillLinkProps) {
  const external = href.startsWith("http");
  const { pill, dot } = styles[variant];

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group/pill inline-flex items-center rounded-full font-medium transition-colors ${pill} ${
        size === "sm" ? "gap-3 px-5 py-2.5 text-sm" : "gap-6 px-6 py-4 text-base"
      }`}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full transition-[width] duration-300 group-hover/pill:w-4 ${dot}`}
      />
    </a>
  );
}
