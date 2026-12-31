import type { CSSProperties } from "react";
import type { WebsiteTheme } from "@/types";
import { resolveFontCssValue } from "./fonts";

function resolveRadiusTokens(radius: WebsiteTheme["borderRadius"]): {
  sm: string;
  md: string;
  lg: string;
  pill: string;
} {
  switch (radius) {
    case "none":
      return { sm: "0px", md: "0px", lg: "0px", pill: "0px" };
    case "subtle":
      return { sm: "4px", md: "8px", lg: "12px", pill: "9999px" };
    case "rounded":
      return { sm: "10px", md: "16px", lg: "24px", pill: "9999px" };
  }
}

/**
 * Pure mapping from WebsiteTheme to CSS custom properties.
 * Ensures zero dynamic Tailwind class generation while enabling instant live theming.
 */
export function buildThemeCssVariables(theme: WebsiteTheme): CSSProperties {
  const radii = resolveRadiusTokens(theme.borderRadius);

  return {
    "--theme-primary": theme.primaryColor,
    "--theme-background": theme.backgroundColor,
    "--theme-surface": theme.surfaceColor,
    "--theme-text": theme.textColor,
    "--theme-muted": theme.mutedTextColor,
    "--theme-accent": theme.accentColor,
    "--theme-font-heading": resolveFontCssValue(theme.headingFont),
    "--theme-font-body": resolveFontCssValue(theme.bodyFont),
    "--theme-radius-sm": radii.sm,
    "--theme-radius-md": radii.md,
    "--theme-radius-lg": radii.lg,
    "--theme-radius-pill": radii.pill,
  } as CSSProperties;
}

/**
 * Computes perceived luminance of a hex color to pick readable foreground contrast.
 */
export function getContrastTextColor(hexColor: string): "#FFFFFF" | "#18181B" {
  const cleaned = hexColor.replace("#", "");
  const normalized =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((c) => c + c)
          .join("")
      : cleaned;

  const r = parseInt(normalized.slice(0, 2), 16) || 0;
  const g = parseInt(normalized.slice(2, 4), 16) || 0;
  const b = parseInt(normalized.slice(4, 6), 16) || 0;

  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#18181B" : "#FFFFFF";
}
