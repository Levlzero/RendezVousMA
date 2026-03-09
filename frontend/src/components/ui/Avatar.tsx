import Image from "next/image";

type Size = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: Size;
  className?: string;
}

const sizes: Record<Size, { px: number; cls: string; text: string }> = {
  xs: { px: 24, cls: "w-6 h-6",   text: "text-xs" },
  sm: { px: 32, cls: "w-8 h-8",   text: "text-xs" },
  md: { px: 40, cls: "w-10 h-10", text: "text-sm" },
  lg: { px: 48, cls: "w-12 h-12", text: "text-base" },
  xl: { px: 64, cls: "w-16 h-16", text: "text-xl" },
};

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getColor(name: string): string {
  const colors = [
    "bg-[var(--color-zellige-100)] text-[var(--color-zellige-700)]",
    "bg-[var(--color-medina-100)] text-[var(--color-medina-700)]",
    "bg-amber-100 text-amber-700",
    "bg-sky-100 text-sky-700",
    "bg-violet-100 text-violet-700",
  ];
  const code = name.trim().charCodeAt(0);
  const idx = isNaN(code) ? 0 : code % colors.length;
  return colors[idx];
}

export function Avatar({ src, name, size = "md", className = "" }: AvatarProps) {
  const { px, cls, text } = sizes[size];

  return (
    <span
      aria-label={name || undefined}
      className={[
        "relative inline-flex rounded-full overflow-hidden shrink-0",
        cls,
        !src ? `items-center justify-center font-semibold ${getColor(name)} ${text}` : "",
        className,
      ].join(" ")}
    >
      {src ? (
        <Image
          src={src}
          alt={name}
          width={px}
          height={px}
          className="object-cover w-full h-full"
        />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </span>
  );
}
