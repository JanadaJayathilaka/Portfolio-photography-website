"use client";

import type { ServiceItem, ServicesSection, ServicesVariant } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import { DashedAddButton } from "@/components/ui";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ServiceItemEditor } from "./items/ServiceItemEditor";

interface ServicesPropertiesProps {
  readonly section: ServicesSection;
}

const SERVICE_VARIANTS: readonly { value: ServicesVariant; label: string }[] = [
  { value: "cards", label: "Package Cards" },
  { value: "list", label: "Editorial Price List" },
  { value: "editorial", label: "Studio Grid" },
];

export const ServicesProperties = ({ section }: ServicesPropertiesProps) => {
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
            updateSectionContent<"services">(
              section.id,
              { eyebrow },
              `srv-eyebrow-${section.id}`
            )
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"services">(
              section.id,
              { title },
              `srv-title-${section.id}`
            )
          }
        />
        <TextAreaField
          label="Subtitle"
          rows={2}
          value={section.content.subtitle}
          onChange={(subtitle) =>
            updateSectionContent<"services">(
              section.id,
              { subtitle },
              `srv-sub-${section.id}`
            )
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
        <DashedAddButton label="Add Package" onClick={addItem} />

        <div className="space-y-4">
          {items.map((item) => (
            <ServiceItemEditor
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
