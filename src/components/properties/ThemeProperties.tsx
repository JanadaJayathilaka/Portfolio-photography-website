"use client";

import type { FontFamilyKey } from "@/types";
import { FONT_OPTIONS } from "@/lib/theme/fonts";
import { useEditorStore } from "@/store/editorStore";
import {
  ColorField,
  FieldGroup,
  SelectField,
  TextField,
} from "./FieldPrimitives";
import { ColorPresetList } from "./items/ColorPresetList";

export const ThemeProperties = () => {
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
        <ColorPresetList onApply={updateTheme} />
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
};
