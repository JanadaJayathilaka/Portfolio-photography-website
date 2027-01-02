"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import {
  getButtonClasses,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  readonly href: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly radius?: ButtonRadius;
  readonly fullWidth?: boolean;
  readonly external?: boolean;
  readonly children: ReactNode;
}

export const ButtonLink = ({
  href,
  variant = "primary",
  size = "sm",
  radius = "md",
  fullWidth = false,
  external = false,
  className = "",
  onClick,
  children,
  ...props
}: ButtonLinkProps) => {
  const classes = getButtonClasses({
    variant,
    size,
    radius,
    fullWidth,
    className,
  });

  if (href.startsWith("#")) {
    const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    };

    return (
      <a href={href} onClick={handleHashClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes} {...props}>
      {children}
    </Link>
  );
};
