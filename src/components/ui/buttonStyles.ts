export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "dangerOutline"
  | "dangerGhost"
  | "inverted"
  | "darkOverlay";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

export type ButtonRadius = "sm" | "md" | "lg" | "full";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-40",
  secondary:
    "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-40",
  outline:
    "border border-stone-300 bg-white text-stone-800 hover:border-stone-900 hover:bg-stone-50 disabled:opacity-40",
  ghost:
    "text-stone-600 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40",
  danger:
    "bg-red-600 text-white hover:bg-red-700 disabled:opacity-40",
  dangerOutline:
    "border border-stone-200 bg-white text-stone-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-40",
  dangerGhost:
    "text-stone-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40",
  inverted:
    "bg-white text-stone-900 hover:bg-stone-200 disabled:opacity-40",
  darkOverlay:
    "bg-stone-900/80 text-white shadow-lg backdrop-blur-xs hover:bg-stone-900 disabled:opacity-40",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "gap-1 px-2 py-1 text-[11px] font-medium",
  sm: "gap-1.5 px-3 py-1.5 text-xs font-medium",
  md: "gap-1.5 px-4 py-2 text-xs font-semibold",
  lg: "gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase",
};

const RADIUS_CLASSES: Record<ButtonRadius, string> = {
  sm: "rounded",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export function getButtonClasses({
  variant = "primary",
  size = "sm",
  radius = "md",
  fullWidth = false,
  className = "",
}: {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly radius?: ButtonRadius;
  readonly fullWidth?: boolean;
  readonly className?: string;
}): string {
  return [
    "inline-flex items-center justify-center transition",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    RADIUS_CLASSES[radius],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

