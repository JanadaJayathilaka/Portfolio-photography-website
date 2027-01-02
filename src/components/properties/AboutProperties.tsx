"use client";

import type { AboutSection, AboutVariant } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImageFieldControl } from "./ImageFieldControl";

interface AboutPropertiesProps {
  readonly section: AboutSection;
}

const ABOUT_VARIANTS: readonly { value: AboutVariant; label: string }[] = [
  { value: "split-left", label: "Image Left, Story Right" },
  { value: "split-right", label: "Story Left, Image Right" },
  { value: "centered", label: "Centered Column" },
  { value: "editorial", label: "Tinted Editorial Band" },
];

export const AboutProperties = ({ section }: AboutPropertiesProps) => {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  return (
    <div className="space-y-5">
      <FieldGroup title="Story Content">
        <TextField
          label="Eyebrow"
          value={section.content.eyebrow}
          onChange={(eyebrow) =>
            updateSectionContent<"about">(section.id, { eyebrow }, `about-eyebrow-${section.id}`)
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"about">(section.id, { title }, `about-title-${section.id}`)
          }
        />
        <TextAreaField
          label="Main Biography"
          rows={4}
          value={section.content.description}
          onChange={(description) =>
            updateSectionContent<"about">(section.id, { description }, `about-desc-${section.id}`)
          }
        />
        <TextAreaField
          label="Secondary Paragraph"
          rows={3}
          value={section.content.secondaryDescription}
          onChange={(secondaryDescription) =>
            updateSectionContent<"about">(
              section.id,
              { secondaryDescription },
              `about-desc2-${section.id}`
            )
          }
        />
        <TextField
          label="Signature"
          value={section.content.signature}
          onChange={(signature) =>
            updateSectionContent<"about">(section.id, { signature }, `about-sig-${section.id}`)
          }
        />
      </FieldGroup>

      <FieldGroup title="Portrait Image">
        <ImageFieldControl
          label="Photographer Photo"
          value={section.content.image}
          onChange={(image) => updateSectionContent<"about">(section.id, { image })}
        />
      </FieldGroup>

      <FieldGroup title="Layout">
        <SelectField
          label="Layout Variant"
          value={section.settings.variant}
          options={ABOUT_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"about">(section.id, { variant })
          }
        />
        <ToggleField
          label="Show Signature"
          checked={section.settings.showSignature}
          onChange={(showSignature) =>
            updateSectionSettings<"about">(section.id, { showSignature })
          }
        />
      </FieldGroup>
    </div>
  );
};
