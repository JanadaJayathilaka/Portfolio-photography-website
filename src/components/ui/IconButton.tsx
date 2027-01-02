"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconButtonVariant =
  | "ghost"
  | "danger"
  | "dark"
  | "overlay"
  | "overlayDanger"
  | "selected"
  | "selectedDanger";

export type IconButtonSize = "xs" | "sm" | "md";

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  ghost:
    "text-stone-500 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-35",
  danger:
    "text-stone-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-35",
  dark: "text-stone-400 hover:bg-stone-800 hover:text-white disabled:opacity-35",
  overlay:
    "rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35",
  overlayDanger:
    "bg-black/70 text-white hover:bg-red-600 disabled:opacity-35",
  selected:
    "text-white/70 hover:bg-white/15 hover:text-white disabled:opacity-35",
  selectedDanger:
    "text-white/70 hover:bg-red-500/80 hover:text-white disabled:opacity-35",
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  xs: "rounded p-1",
  sm: "rounded-md p-1.5",
  md: "rounded-full p-2.5",
};

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: IconButtonVariant;
  readonly size?: IconButtonSize;
  readonly children: ReactNode;
}

export const IconButton = ({
  variant = "ghost",
  size = "xs",
  type = "button",
  className = "",
  children,
  ...props
}: IconButtonProps) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center transition ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

