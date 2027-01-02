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

export function ButtonLink({
  href,
  variant = "primary",
  size = "sm",
  radius = "md",
  fullWidth = false,
  external = false,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses({
    variant,
    size,
    radius,
    fullWidth,
    className,
  });

  if (external || href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

