import { ReactNode } from "react";

type Variant = "brand" | "accent" | "success" | "warning" | "error" | "neutral";
type Size    = "sm" | "md";

interface BadgeProps {
  variant?: Variant;
  size?: Size;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  brand:   "bg-[var(--color-brand-light)]   text-[var(--color-brand)]   border border-[var(--color-zellige-200)]",
  accent:  "bg-[var(--color-accent-light)]  text-[var(--color-accent)]  border border-[var(--color-medina-200)]",
  success: "bg-[var(--color-success-light)] text-[var(--color-success)] border border-[var(--color-zellige-200)]",
  warning: "bg-[var(--color-warning-light)] text-[var(--color-warning)] border border-amber-200",
  error:   "bg-[var(--color-error-light)]   text-[var(--color-error)]   border border-red-200",
  neutral: "bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] border border-[var(--color-border)]",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-2 py-0.5 gap-1",
  md: "text-sm px-2.5 py-1 gap-1.5",
};

const dotColors: Record<Variant, string> = {
  brand:   "bg-[var(--color-brand)]",
  accent:  "bg-[var(--color-accent)]",
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  error:   "bg-[var(--color-error)]",
  neutral: "bg-[var(--color-text-muted)]",
};

export function Badge({ variant = "neutral", size = "sm", dot, children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center font-medium rounded-full",
        variants[variant],
        sizes[size],
        className,
      ].join(" ")}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
}
