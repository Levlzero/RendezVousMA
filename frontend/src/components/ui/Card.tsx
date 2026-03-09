import { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "sm" | "md" | "lg" | "none";
  hoverable?: boolean;
}

const paddings = {
  none: "",
  sm:   "p-3",
  md:   "p-4",
  lg:   "p-6",
};

export function Card({ children, padding = "md", hoverable, className = "", ...props }: CardProps) {
  return (
    <div
      className={[
        "bg-[var(--color-surface-raised)] rounded-xl border border-[var(--color-border)]",
        "shadow-[var(--shadow-sm)]",
        paddings[padding],
        hoverable
          ? "transition-shadow duration-150 hover:shadow-[var(--shadow-md)] cursor-pointer"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
