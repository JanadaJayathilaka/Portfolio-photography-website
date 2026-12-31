"use client";

import { Plus, Trash2 } from "lucide-react";
import type {
  TestimonialItem,
  TestimonialsSection,
  TestimonialsVariant,
} from "@/types";
import { useEditorStore } from "@/store/editorStore";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImageFieldControl } from "./ImageFieldControl";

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

export function TestimonialsProperties({ section }: TestimonialsPropertiesProps) {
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
        <button
          type="button"
          onClick={addItem}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-300 bg-stone-50 py-2 text-xs font-medium text-stone-700 hover:border-stone-900 hover:bg-stone-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Testimonial
        </button>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="space-y-2.5 rounded-lg border border-stone-200 bg-stone-50/70 p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700">
                  {item.author || "Quote"}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove testimonial"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <TextAreaField
                label="Quote"
                rows={3}
                value={item.quote}
                onChange={(quote) => updateItem(item.id, { quote })}
              />
              <TextField
                label="Client Name"
                value={item.author}
                onChange={(author) => updateItem(item.id, { author })}
              />
              <TextField
                label="Event / Role"
                value={item.role}
                onChange={(role) => updateItem(item.id, { role })}
              />
              <ImageFieldControl
                label="Avatar Photo (optional)"
                value={item.avatar}
                onChange={(avatar) => updateItem(item.id, { avatar })}
              />
            </div>
          ))}
        </div>
      </FieldGroup>
    </div>
  );
}
