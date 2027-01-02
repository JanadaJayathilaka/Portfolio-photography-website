"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  getButtonClasses,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly radius?: ButtonRadius;
  readonly fullWidth?: boolean;
  readonly children: ReactNode;
}

export const Button = ({
  variant = "primary",
  size = "sm",
  radius = "md",
  fullWidth = false,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={getButtonClasses({
        variant,
        size,
        radius,
        fullWidth,
        className,
      })}
      {...props}
    >
      {children}
    </button>
  );
};

