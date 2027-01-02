import type { ReactNode } from "react";

export type ChipVariant = "neutral" | "outline" | "glass";

const VARIANT_CLASSES: Record<ChipVariant, string> = {
  neutral:
    "rounded bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600",
  outline:
    "inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-stone-600 uppercase shadow-2xs",
  glass:
    "inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase backdrop-blur-xs",
};

interface ChipProps {
  readonly variant?: ChipVariant;
  readonly className?: string;
  readonly children: ReactNode;
}

export const Chip = ({
  variant = "neutral",
  className = "",
  children,
}: ChipProps) => {
  return (
    <span className={`${VARIANT_CLASSES[variant]} ${className}`}>
      {children}
    </span>
  );
};

