"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export type SelectablePillVariant = "pill" | "tab" | "subtle" | "compact";

interface SelectablePillProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  readonly active: boolean;
  readonly variant?: SelectablePillVariant;
  readonly children: ReactNode;
}

const VARIANT_CLASSES: Record<
  SelectablePillVariant,
  { readonly base: string; readonly active: string; readonly inactive: string }
> = {
  pill: {
    base: "rounded-full px-4 py-1.5 text-xs font-medium transition",
    active: "bg-stone-900 text-white",
    inactive:
      "border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900",
  },
  tab: {
    base: "inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium transition",
    active: "bg-stone-900 text-white",
    inactive: "text-stone-600 hover:bg-stone-100",
  },
  subtle: {
    base: "inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition",
    active: "bg-white text-stone-900 shadow-2xs",
    inactive: "text-stone-500 hover:text-stone-900",
  },
  compact: {
    base: "rounded px-2.5 py-1 text-[11px] font-medium transition",
    active: "bg-stone-900 text-white",
    inactive: "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100",
  },
};

export const SelectablePill = ({
  active,
  variant = "pill",
  className = "",
  children,
  ...props
}: SelectablePillProps) => {
  const styles = VARIANT_CLASSES[variant];
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`${styles.base} ${active ? styles.active : styles.inactive} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

