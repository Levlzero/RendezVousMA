import { InputHTMLAttributes, forwardRef, ReactNode } from "react";

// On omet `prefix` car il entre en conflit avec InputHTMLAttributes (type string)
type InputBaseProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix" | "suffix">;

interface InputProps extends InputBaseProps {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, prefix, suffix, className = "", id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const hintId  = inputId ? `${inputId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-text)]"
          >
            {label}
          </label>
        )}

        <div
          className={[
            "flex items-center gap-2 h-10 px-3 rounded-lg border transition-colors duration-150",
            "bg-[var(--color-surface-input)]",
            error
              ? "border-[var(--color-error)] focus-within:border-[var(--color-error)] focus-within:ring-2 focus-within:ring-red-200"
              : "border-[var(--color-border)] focus-within:border-[var(--color-border-focus)] focus-within:ring-2 focus-within:ring-[var(--color-zellige-100)]",
          ].join(" ")}
        >
          {prefix && (
            <span aria-hidden="true" className="text-[var(--color-text-tertiary)] shrink-0 text-sm">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-describedby={hintId}
            aria-invalid={error ? true : undefined}
            className={[
              "flex-1 bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] min-w-0",
              className,
            ].join(" ")}
            {...props}
          />
          {suffix && (
            <span aria-hidden="true" className="text-[var(--color-text-tertiary)] shrink-0 text-sm">
              {suffix}
            </span>
          )}
        </div>

        {(error || hint) && (
          <p
            id={hintId}
            role={error ? "alert" : undefined}
            className={`text-xs ${error ? "text-[var(--color-error)]" : "text-[var(--color-text-tertiary)]"}`}
          >
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
