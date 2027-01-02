"use client";

import type { HeroSection as HeroSectionModel, WebsiteTheme } from "@/types";
import { getContrastTextColor } from "@/lib/theme/themeStyle";
import { HeroSplit } from "./hero/HeroSplit";
import { HeroMinimal } from "./hero/HeroMinimal";
import { HeroEditorial } from "./hero/HeroEditorial";
import { HeroCover } from "./hero/HeroCover";

interface HeroSectionProps {
  readonly section: HeroSectionModel;
  readonly theme: WebsiteTheme;
  readonly editable: boolean;
}

export const HeroSection = ({ section, theme, editable }: HeroSectionProps) => {
  const { content, settings } = section;
  const buttonTextColor = getContrastTextColor(theme.primaryColor);

  switch (settings.variant) {
    case "split":
      return (
        <HeroSplit
          content={content}
          buttonTextColor={buttonTextColor}
          editable={editable}
        />
      );
    case "minimal":
      return <HeroMinimal content={content} editable={editable} />;
    case "editorial":
      return (
        <HeroEditorial
          content={content}
          buttonTextColor={buttonTextColor}
          editable={editable}
        />
      );
    case "centered":
    case "cinematic":
    default:
      return (
        <HeroCover
          content={content}
          settings={settings}
          buttonTextColor={buttonTextColor}
          editable={editable}
        />
      );
  }
};
