import type { FontFamilyKey } from "@/types";

export interface FontOption {
  readonly key: FontFamilyKey;
  readonly label: string;
  readonly category: "serif" | "sans";
  readonly cssVariable: string;
}

export const FONT_OPTIONS: readonly FontOption[] = [
  {
    key: "Playfair Display",
    label: "Playfair Display",
    category: "serif",
    cssVariable: "var(--font-playfair)",
  },
  {
    key: "Cormorant Garamond",
    label: "Cormorant Garamond",
    category: "serif",
    cssVariable: "var(--font-cormorant)",
  },
  {
    key: "Bodoni Moda",
    label: "Bodoni Moda",
    category: "serif",
    cssVariable: "var(--font-bodoni)",
  },
  {
    key: "Lora",
    label: "Lora",
    category: "serif",
    cssVariable: "var(--font-lora)",
  },
  {
    key: "Lato",
    label: "Lato",
    category: "sans",
    cssVariable: "var(--font-lato)",
  },
  {
    key: "Inter",
    label: "Inter",
    category: "sans",
    cssVariable: "var(--font-inter)",
  },
  {
    key: "DM Sans",
    label: "DM Sans",
    category: "sans",
    cssVariable: "var(--font-dm-sans)",
  },
  {
    key: "Montserrat",
    label: "Montserrat",
    category: "sans",
    cssVariable: "var(--font-montserrat)",
  },
  {
    key: "Nunito Sans",
    label: "Nunito Sans",
    category: "sans",
    cssVariable: "var(--font-nunito)",
  },
  {
    key: "Plus Jakarta Sans",
    label: "Plus Jakarta Sans",
    category: "sans",
    cssVariable: "var(--font-jakarta)",
  },
] as const;

const FONT_LOOKUP = new Map<FontFamilyKey, FontOption>(
  FONT_OPTIONS.map((font) => [font.key, font])
);

export function resolveFontCssValue(fontKey: FontFamilyKey): string {
  const option = FONT_LOOKUP.get(fontKey);
  if (!option) {
    return "var(--font-inter), sans-serif";
  }
  const fallback = option.category === "serif" ? "Georgia, serif" : "system-ui, sans-serif";
  return `${option.cssVariable}, ${fallback}`;
}
