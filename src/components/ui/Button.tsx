"use client";

import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "ghost" | "outline" | "subtle";
type Size = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseButtonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "ref">;
type AnchorProps = BaseButtonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "ref">;

const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles: Record<Variant, string> = {
  solid: "bg-[var(--color-accent)] text-white border border-[var(--color-accent)] hover:bg-[var(--color-accent-strong)] hover:border-[var(--color-accent-strong)]",
  ghost: "bg-transparent text-[var(--color-fg-muted)] border border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)] hover:border-[var(--color-border-strong)]",
  outline: "bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)]",
  subtle: "bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-transparent hover:bg-[var(--color-accent)] hover:text-white",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-[length:var(--step--1)] min-h-[2.25rem]",
  md: "px-4 py-2 text-[length:var(--step-0)] min-h-[2.75rem]",
  lg: "px-5 py-2 text-[length:var(--step-0)] min-h-[2.875rem]",
};

function RenderButton({
  variant = "solid",
  size = "md",
  loading,
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps & { ref?: React.Ref<HTMLButtonElement> }) {
  const isDisabled = disabled || loading;
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {loading && <span className="animate-spin" aria-hidden="true">⏳</span>}
      {children}
    </button>
  );
}

function RenderAnchor({
  variant = "solid",
  size = "md",
  loading,
  className = "",
  children,
  ...props
}: AnchorProps & { ref?: React.Ref<HTMLAnchorElement> }) {
  return (
    <a
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${loading ? "pointer-events-none opacity-50" : ""}`}
      aria-disabled={loading}
      {...props}
    >
      {loading && <span className="animate-spin" aria-hidden="true">⏳</span>}
      {children}
    </a>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => <RenderButton ref={ref} {...props} />
);
Button.displayName = "Button";

export const ButtonLink = forwardRef<HTMLAnchorElement, AnchorProps>(
  (props, ref) => <RenderAnchor ref={ref} {...props} />
);
ButtonLink.displayName = "ButtonLink";