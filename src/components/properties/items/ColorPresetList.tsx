"use client";

import type { WebsiteTheme } from "@/types";
import { ColorSwatchGroup } from "@/components/common/ColorSwatchGroup";

type ThemeColors = Pick<
  WebsiteTheme,
  | "primaryColor"
  | "backgroundColor"
  | "surfaceColor"
  | "textColor"
  | "mutedTextColor"
  | "accentColor"
>;

interface ColorPreset {
  readonly name: string;
  readonly colors: ThemeColors;
}

const COLOR_PRESETS: readonly ColorPreset[] = [
  {
    name: "Ivory Linen",
    colors: {
      primaryColor: "#8C725A",
      backgroundColor: "#FAF8F5",
      surfaceColor: "#F2ECE4",
      textColor: "#292521",
      mutedTextColor: "#756B61",
      accentColor: "#B89B7D",
    },
  },
  {
    name: "Obsidian Gold",
    colors: {
      primaryColor: "#E2B778",
      backgroundColor: "#0C0D10",
      surfaceColor: "#15171D",
      textColor: "#F4F2EE",
      mutedTextColor: "#9A9893",
      accentColor: "#D4A054",
    },
  },
  {
    name: "Gallery White",
    colors: {
      primaryColor: "#141414",
      backgroundColor: "#FFFFFF",
      surfaceColor: "#F6F6F5",
      textColor: "#141414",
      mutedTextColor: "#6B6B68",
      accentColor: "#404040",
    },
  },
  {
    name: "Terracotta Clay",
    colors: {
      primaryColor: "#B66A4B",
      backgroundColor: "#FBF7F2",
      surfaceColor: "#F4EAE0",
      textColor: "#332924",
      mutedTextColor: "#7E6D63",
      accentColor: "#7A8B75",
    },
  },
  {
    name: "Sage Slate",
    colors: {
      primaryColor: "#4E6354",
      backgroundColor: "#F6F8F6",
      surfaceColor: "#E9EFEA",
      textColor: "#1E2621",
      mutedTextColor: "#606E65",
      accentColor: "#8FA394",
    },
  },
];

interface ColorPresetListProps {
  readonly onApply: (colors: ThemeColors) => void;
}

export const ColorPresetList = ({ onApply }: ColorPresetListProps) => {
  return (
    <div className="grid grid-cols-1 gap-2">
      {COLOR_PRESETS.map((preset) => (
        <button
          key={preset.name}
          type="button"
          onClick={() => onApply(preset.colors)}
          className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 text-left transition hover:border-stone-900"
        >
          <span className="text-xs font-medium text-stone-800">
            {preset.name}
          </span>
          <ColorSwatchGroup
            colors={[
              preset.colors.backgroundColor,
              preset.colors.surfaceColor,
              preset.colors.primaryColor,
              preset.colors.accentColor,
            ]}
          />
        </button>
      ))}
    </div>
  );
};

