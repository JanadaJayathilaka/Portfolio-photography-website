"use client";

import { ArrowRight } from "lucide-react";

interface HeroCtaLinkProps {
  readonly text: string;
  readonly href: string;
  readonly editable: boolean;
  readonly textColor?: string;
  readonly variant?: "solid" | "underline";
  readonly className?: string;
}

export const HeroCtaLink = ({
  text,
  href,
  editable,
  textColor,
  variant = "solid",
  className = "",
}: HeroCtaLinkProps) => {
  if (!text) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (editable) {
      e.preventDefault();
    }
  };

  if (variant === "underline") {
    return (
      <a
        href={href || "#gallery"}
        onClick={handleClick}
        className={`inline-flex items-center gap-2 border-b pb-1 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-70 ${className}`}
        style={{ borderColor: "var(--theme-text)" }}
      >
        {text}
        <ArrowRight className="h-3.5 w-3.5" />
      </a>
    );
  }

  return (
    <a
      href={href || "#gallery"}
      onClick={handleClick}
      className={`website-button inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-90 ${className}`}
      style={textColor ? { color: textColor } : undefined}
    >
      {text}
      <ArrowRight className="h-3.5 w-3.5" />
    </a>
  );
};

