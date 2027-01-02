"use client";

import type {
  TestimonialItem,
  TestimonialsSection,
  TestimonialsVariant,
} from "@/types";
import { useEditorStore } from "@/store/editorStore";
import { DashedAddButton } from "@/components/ui";
import {
  FieldGroup,
  SelectField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { TestimonialItemEditor } from "./items/TestimonialItemEditor";

interface TestimonialsPropertiesProps {
  readonly section: TestimonialsSection;
}

const TESTIMONIAL_VARIANTS: readonly {
  value: TestimonialsVariant;
  label: string;
}[] = [
  { value: "cards", label: "Card Grid" },
  { value: "featured", label: "Centered Featured Quotes" },
  { value: "minimal", label: "Minimal Editorial Lines" },
];

export const TestimonialsProperties = ({
  section,
}: TestimonialsPropertiesProps) => {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  const items = section.content.items;

  const updateItem = (itemId: string, updates: Partial<TestimonialItem>) => {
    updateSectionContent<"testimonials">(
      section.id,
      {
        items: items.map((item) =>
          item.id === itemId ? { ...item, ...updates } : item
        ),
      },
      `test-${itemId}`
    );
  };

  const addItem = () => {
    const newItem: TestimonialItem = {
      id: `test-${Date.now()}`,
      quote:
        "Working together felt completely effortless, and the photographs exceeded every expectation.",
      author: "Client Name",
      role: "Session Location",
      avatar: null,
    };
    updateSectionContent<"testimonials">(section.id, {
      items: [...items, newItem],
    });
  };

  const removeItem = (itemId: string) => {
    updateSectionContent<"testimonials">(section.id, {
      items: items.filter((item) => item.id !== itemId),
    });
  };

  return (
    <div className="space-y-5">
      <FieldGroup title="Header">
        <TextField
          label="Eyebrow"
          value={section.content.eyebrow}
          onChange={(eyebrow) =>
            updateSectionContent<"testimonials">(
              section.id,
              { eyebrow },
              `test-eyebrow-${section.id}`
            )
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"testimonials">(
              section.id,
              { title },
              `test-title-${section.id}`
            )
          }
        />
      </FieldGroup>

      <FieldGroup title="Layout">
        <SelectField
          label="Display Style"
          value={section.settings.variant}
          options={TESTIMONIAL_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"testimonials">(section.id, { variant })
          }
        />
        <ToggleField
          label="Show Client Photos"
          checked={section.settings.showAvatars}
          onChange={(showAvatars) =>
            updateSectionSettings<"testimonials">(section.id, { showAvatars })
          }
        />
      </FieldGroup>

      <FieldGroup title={`Testimonials (${items.length})`}>
        <DashedAddButton label="Add Testimonial" onClick={addItem} />

        <div className="space-y-4">
          {items.map((item) => (
            <TestimonialItemEditor
              key={item.id}
              item={item}
              onUpdate={(updates) => updateItem(item.id, updates)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>
      </FieldGroup>
    </div>
  );
};
