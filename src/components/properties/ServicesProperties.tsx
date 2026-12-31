"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ServiceItem, ServicesSection, ServicesVariant } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImageFieldControl } from "./ImageFieldControl";

interface ServicesPropertiesProps {
  readonly section: ServicesSection;
}

const SERVICE_VARIANTS: readonly { value: ServicesVariant; label: string }[] = [
  { value: "cards", label: "Package Cards" },
  { value: "list", label: "Editorial Price List" },
  { value: "editorial", label: "Studio Grid" },
];

export function ServicesProperties({ section }: ServicesPropertiesProps) {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  const items = section.content.items;

  const updateItem = (itemId: string, updates: Partial<ServiceItem>) => {
    updateSectionContent<"services">(
      section.id,
      {
        items: items.map((item) =>
          item.id === itemId ? { ...item, ...updates } : item
        ),
      },
      `srv-${itemId}`
    );
  };

  const addItem = () => {
    const newItem: ServiceItem = {
      id: `srv-${Date.now()}`,
      title: "New Photography Package",
      price: "$950",
      description: "Describe what is included in this photography experience.",
      features: ["2-hour coverage", "High-res online gallery"],
      image: null,
    };
    updateSectionContent<"services">(section.id, { items: [...items, newItem] });
  };

  const removeItem = (itemId: string) => {
    updateSectionContent<"services">(section.id, {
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
            updateSectionContent<"services">(section.id, { eyebrow }, `srv-eyebrow-${section.id}`)
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"services">(section.id, { title }, `srv-title-${section.id}`)
          }
        />
        <TextAreaField
          label="Subtitle"
          rows={2}
          value={section.content.subtitle}
          onChange={(subtitle) =>
            updateSectionContent<"services">(section.id, { subtitle }, `srv-sub-${section.id}`)
          }
        />
      </FieldGroup>

      <FieldGroup title="Layout">
        <SelectField
          label="Display Style"
          value={section.settings.variant}
          options={SERVICE_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"services">(section.id, { variant })
          }
        />
        <ToggleField
          label="Show Prices"
          checked={section.settings.showPrices}
          onChange={(showPrices) =>
            updateSectionSettings<"services">(section.id, { showPrices })
          }
        />
      </FieldGroup>

      <FieldGroup title={`Offerings (${items.length})`}>
        <button
          type="button"
          onClick={addItem}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-300 bg-stone-50 py-2 text-xs font-medium text-stone-700 hover:border-stone-900 hover:bg-stone-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Package
        </button>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="space-y-2.5 rounded-lg border border-stone-200 bg-stone-50/70 p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700">
                  {item.title || "Package"}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove service"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <TextField
                label="Title"
                value={item.title}
                onChange={(title) => updateItem(item.id, { title })}
              />
              <TextField
                label="Price"
                value={item.price}
                onChange={(price) => updateItem(item.id, { price })}
              />
              <TextAreaField
                label="Description"
                rows={2}
                value={item.description}
                onChange={(description) => updateItem(item.id, { description })}
              />
              <TextAreaField
                label="Features (one per line)"
                rows={3}
                value={item.features.join("\n")}
                onChange={(raw) =>
                  updateItem(item.id, {
                    features: raw
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean),
                  })
                }
              />
              <ImageFieldControl
                label="Package Photo (optional)"
                value={item.image}
                onChange={(image) => updateItem(item.id, { image })}
              />
            </div>
          ))}
        </div>
      </FieldGroup>
    </div>
  );
}
