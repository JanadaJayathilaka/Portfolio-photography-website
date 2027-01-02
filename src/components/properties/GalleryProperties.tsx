"use client";

import { useState } from "react";
import type {
  GalleryItem,
  GallerySection,
  GalleryVariant,
  ImageRef,
} from "@/types";
import { useEditorStore } from "@/store/editorStore";
import { DashedAddButton } from "@/components/ui";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImagePickerModal } from "./ImagePickerModal";
import { GalleryItemEditor } from "./items/GalleryItemEditor";

interface GalleryPropertiesProps {
  readonly section: GallerySection;
}

const GALLERY_VARIANTS: readonly { value: GalleryVariant; label: string }[] = [
  { value: "grid", label: "Structured Grid" },
  { value: "editorial", label: "Staggered Editorial" },
  { value: "masonry", label: "Masonry Columns" },
  { value: "strip", label: "Horizontal Strip" },
];

export const GalleryProperties = ({ section }: GalleryPropertiesProps) => {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  const [pickerTargetId, setPickerTargetId] = useState<string | "NEW" | null>(
    null
  );

  const items = section.content.items;

  const updateItem = (itemId: string, updates: Partial<GalleryItem>) => {
    const nextItems = items.map((item) =>
      item.id === itemId ? { ...item, ...updates } : item
    );
    updateSectionContent<"gallery">(
      section.id,
      { items: nextItems },
      `gallery-item-${itemId}`
    );
  };

  const removeItem = (itemId: string) => {
    updateSectionContent<"gallery">(section.id, {
      items: items.filter((item) => item.id !== itemId),
    });
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    updateSectionContent<"gallery">(section.id, { items: copy });
  };

  const addImages = (newImages: readonly ImageRef[]) => {
    const added: GalleryItem[] = newImages.map((img, i) => ({
      id: `gal-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      image: img,
      caption: img.alt || "Untitled Photograph",
      category: "Portfolio",
    }));
    updateSectionContent<"gallery">(section.id, {
      items: [...items, ...added],
    });
  };

  const currentPickerImage =
    pickerTargetId && pickerTargetId !== "NEW"
      ? items.find((i) => i.id === pickerTargetId)?.image ?? null
      : null;

  return (
    <div className="space-y-5">
      <FieldGroup title="Header">
        <TextField
          label="Eyebrow"
          value={section.content.eyebrow}
          onChange={(eyebrow) =>
            updateSectionContent<"gallery">(
              section.id,
              { eyebrow },
              `gal-eyebrow-${section.id}`
            )
          }
        />
        <TextField
          label="Section Title"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"gallery">(
              section.id,
              { title },
              `gal-title-${section.id}`
            )
          }
        />
        <TextAreaField
          label="Subtitle"
          rows={2}
          value={section.content.subtitle}
          onChange={(subtitle) =>
            updateSectionContent<"gallery">(
              section.id,
              { subtitle },
              `gal-sub-${section.id}`
            )
          }
        />
      </FieldGroup>

      <FieldGroup title="Layout & Grid">
        <SelectField
          label="Gallery Style"
          value={section.settings.variant}
          options={GALLERY_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"gallery">(section.id, { variant })
          }
        />
        <SelectField
          label="Columns (Desktop)"
          value={String(section.settings.columns) as "2" | "3" | "4"}
          options={[
            { value: "2", label: "2 Columns" },
            { value: "3", label: "3 Columns" },
            { value: "4", label: "4 Columns" },
          ]}
          onChange={(val) =>
            updateSectionSettings<"gallery">(section.id, {
              columns: Number(val) as 2 | 3 | 4,
            })
          }
        />
        <SelectField
          label="Image Aspect Ratio"
          value={section.settings.aspectRatio}
          options={[
            { value: "portrait", label: "Portrait (3:4)" },
            { value: "square", label: "Square (1:1)" },
            { value: "landscape", label: "Landscape (4:3)" },
            { value: "natural", label: "Editorial (4:5)" },
          ]}
          onChange={(aspectRatio) =>
            updateSectionSettings<"gallery">(section.id, { aspectRatio })
          }
        />
        <ToggleField
          label="Show Captions"
          checked={section.settings.showCaptions}
          onChange={(showCaptions) =>
            updateSectionSettings<"gallery">(section.id, { showCaptions })
          }
        />
      </FieldGroup>

      <FieldGroup title={`Photographs (${items.length})`}>
        <DashedAddButton
          label="Add Photo(s) to Gallery"
          onClick={() => setPickerTargetId("NEW")}
        />

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <GalleryItemEditor
              key={item.id}
              item={item}
              isFirst={idx === 0}
              isLast={idx === items.length - 1}
              onReplaceImage={() => setPickerTargetId(item.id)}
              onUpdate={(updates) => updateItem(item.id, updates)}
              onMoveUp={() => moveItem(idx, -1)}
              onMoveDown={() => moveItem(idx, 1)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>
      </FieldGroup>

      <ImagePickerModal
        isOpen={pickerTargetId !== null}
        currentImage={currentPickerImage}
        allowMultiple={pickerTargetId === "NEW"}
        onClose={() => setPickerTargetId(null)}
        onApply={(image) => {
          if (pickerTargetId === "NEW") {
            addImages([image]);
          } else if (pickerTargetId) {
            updateItem(pickerTargetId, { image });
          }
        }}
        onApplyMultiple={addImages}
      />
    </div>
  );
};
