"use client";

import type { HeroSection, HeroVariant } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import {
  FieldGroup,
  RangeField,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImageFieldControl } from "./ImageFieldControl";

interface HeroPropertiesProps {
  readonly section: HeroSection;
}

const HERO_VARIANTS: readonly { value: HeroVariant; label: string }[] = [
  { value: "centered", label: "Full-Bleed Centered" },
  { value: "cinematic", label: "Cinematic Lower-Third" },
  { value: "split", label: "Split Editorial" },
  { value: "editorial", label: "Asymmetric Magazine" },
  { value: "minimal", label: "Minimal Studio Frame" },
];

export const HeroProperties = ({ section }: HeroPropertiesProps) => {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  return (
    <div className="space-y-5">
      <FieldGroup title="Content">
        <TextField
          label="Eyebrow"
          value={section.content.eyebrow}
          onChange={(eyebrow) =>
            updateSectionContent<"hero">(section.id, { eyebrow }, `hero-eyebrow-${section.id}`)
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"hero">(section.id, { title }, `hero-title-${section.id}`)
          }
        />
        <TextAreaField
          label="Subtitle"
          value={section.content.subtitle}
          onChange={(subtitle) =>
            updateSectionContent<"hero">(section.id, { subtitle }, `hero-sub-${section.id}`)
          }
        />
        <TextField
          label="Button Label"
          value={section.content.buttonText}
          onChange={(buttonText) =>
            updateSectionContent<"hero">(section.id, { buttonText }, `hero-btn-${section.id}`)
          }
        />
        <TextField
          label="Button Link"
          value={section.content.buttonHref}
          placeholder="#gallery"
          onChange={(buttonHref) =>
            updateSectionContent<"hero">(section.id, { buttonHref }, `hero-href-${section.id}`)
          }
        />
      </FieldGroup>

      <FieldGroup title="Hero Photograph">
        <ImageFieldControl
          label="Cover Image"
          value={section.content.image}
          onChange={(image) => updateSectionContent<"hero">(section.id, { image })}
        />
      </FieldGroup>

      <FieldGroup title="Layout & Style">
        <SelectField
          label="Layout Variant"
          value={section.settings.variant}
          options={HERO_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"hero">(section.id, { variant })
          }
        />
        <SelectField
          label="Text Alignment"
          value={section.settings.alignment}
          options={[
            { value: "left", label: "Left" },
            { value: "center", label: "Center" },
            { value: "right", label: "Right" },
          ]}
          onChange={(alignment) =>
            updateSectionSettings<"hero">(section.id, { alignment })
          }
        />
        <RangeField
          label="Overlay Darkness"
          value={section.settings.overlayOpacity}
          min={0}
          max={0.8}
          step={0.05}
          formatValue={(v) => `${Math.round(v * 100)}%`}
          onChange={(overlayOpacity) =>
            updateSectionSettings<"hero">(section.id, { overlayOpacity })
          }
        />
        <ToggleField
          label="Tall Hero Height"
          checked={section.settings.fullHeight}
          onChange={(fullHeight) =>
            updateSectionSettings<"hero">(section.id, { fullHeight })
          }
        />
      </FieldGroup>
    </div>
  );
};
