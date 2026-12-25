import { ReactNode } from "react";

type Space = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32;

interface StackProps {
  children: ReactNode;
  space?: Space;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "footer";
  align?: "start" | "center" | "end" | "stretch";
}

/* Clases completas: Tailwind no detecta nombres construidos dinámicamente */
const alignStyles = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
} as const;

export function Stack({ children, space = 4, className = "", as: Component = "div", align = "stretch" }: StackProps) {
  return (
    <Component
      className={`flex flex-col gap-[var(--space)] ${alignStyles[align]} ${className}`}
      style={{ "--space": `var(--space-${space})` } as React.CSSProperties}
    >
      {children}
    </Component>
  );
}

/* Inline variant for horizontal spacing */
export function InlineStack({ children, space = 4, className = "", wrap = true }: StackProps & { wrap?: boolean }) {
  return (
    <div
      className={`inline-flex gap-[var(--space)] ${wrap ? "flex-wrap" : ""} ${className}`}
      style={{ "--space": `var(--space-${space})` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}