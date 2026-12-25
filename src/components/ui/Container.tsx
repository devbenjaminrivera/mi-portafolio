import { ReactNode } from "react";

type Size = "sm" | "md" | "lg" | "xl" | "full";

interface ContainerProps {
  children: ReactNode;
  size?: Size;
  className?: string;
  as?: "div" | "main" | "section" | "header" | "footer";
}

const sizeStyles: Record<Size, string> = {
  sm: "max-w-[640px]",
  md: "max-w-[960px]",
  lg: "max-w-[1100px]",
  xl: "max-w-[1280px]",
  full: "max-w-full",
};

export function Container({ children, size = "lg", className = "", as: Component = "div" }: ContainerProps) {
  return (
    <Component className={`mx-auto px-4 md:px-8 ${sizeStyles[size]} ${className}`}>
      {children}
    </Component>
  );
}