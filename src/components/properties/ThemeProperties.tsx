"use client";

import type { FontFamilyKey, WebsiteTheme } from "@/types";
import { FONT_OPTIONS } from "@/lib/theme/fonts";
import { useEditorStore } from "@/store/editorStore";
import {
  ColorField,
  FieldGroup,
  SelectField,
  TextField,
} from "./FieldPrimitives";

interface ColorPreset {
  readonly name: string;
  readonly colors: Pick<
    WebsiteTheme,
    | "primaryColor"
    | "backgroundColor"
    | "surfaceColor"
    | "textColor"
    | "mutedTextColor"
    | "accentColor"
  >;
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

export function ThemeProperties() {
  const website = useEditorStore((s) => s.website);
  const updateTheme = useEditorStore((s) => s.updateTheme);
  const updateProjectMeta = useEditorStore((s) => s.updateProjectMeta);

  if (!website) return null;

  const { theme } = website;
  const fontSelectOptions = FONT_OPTIONS.map((f) => ({
    value: f.key,
    label: `${f.label} (${f.category})`,
  }));

  return (
    <div className="space-y-5">
      <FieldGroup title="Brand Identity">
        <TextField
          label="Photographer / Studio Name"
          value={website.photographerName}
          onChange={(photographerName) =>
            updateProjectMeta({ photographerName })
          }
          placeholder="Your Studio Name"
        />
        <TextField
          label="Project Title"
          value={website.name}
          onChange={(name) => updateProjectMeta({ name })}
        />
      </FieldGroup>

      <FieldGroup title="Color Palettes">
        <div className="grid grid-cols-1 gap-2">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => updateTheme(preset.colors)}
              className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2 text-left transition hover:border-stone-900"
            >
              <span className="text-xs font-medium text-stone-800">
                {preset.name}
              </span>
              <div className="flex items-center gap-1">
                {[
                  preset.colors.backgroundColor,
                  preset.colors.surfaceColor,
                  preset.colors.primaryColor,
                  preset.colors.accentColor,
                ].map((hex, i) => (
                  <span
                    key={i}
                    className="h-4 w-4 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>
      </FieldGroup>

      <FieldGroup title="Custom Colors">
        <ColorField
          label="Primary / Buttons"
          value={theme.primaryColor}
          onChange={(primaryColor) => updateTheme({ primaryColor })}
        />
        <ColorField
          label="Background"
          value={theme.backgroundColor}
          onChange={(backgroundColor) => updateTheme({ backgroundColor })}
        />
        <ColorField
          label="Secondary Surface"
          value={theme.surfaceColor}
          onChange={(surfaceColor) => updateTheme({ surfaceColor })}
        />
        <ColorField
          label="Text"
          value={theme.textColor}
          onChange={(textColor) => updateTheme({ textColor })}
        />
        <ColorField
          label="Muted Text"
          value={theme.mutedTextColor}
          onChange={(mutedTextColor) => updateTheme({ mutedTextColor })}
        />
        <ColorField
          label="Accent"
          value={theme.accentColor}
          onChange={(accentColor) => updateTheme({ accentColor })}
        />
      </FieldGroup>

      <FieldGroup title="Typography">
        <SelectField<FontFamilyKey>
          label="Heading Font"
          value={theme.headingFont}
          options={fontSelectOptions}
          onChange={(headingFont) => updateTheme({ headingFont })}
        />
        <SelectField<FontFamilyKey>
          label="Body Font"
          value={theme.bodyFont}
          options={fontSelectOptions}
          onChange={(bodyFont) => updateTheme({ bodyFont })}
        />
        <SelectField
          label="Corner Style"
          value={theme.borderRadius}
          options={[
            { value: "none", label: "Sharp (Editorial)" },
            { value: "subtle", label: "Subtle Curves" },
            { value: "rounded", label: "Soft Rounded" },
          ]}
          onChange={(borderRadius) => updateTheme({ borderRadius })}
        />
      </FieldGroup>
    </div>
  );
}
