"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import type { GalleryItem, GallerySection, GalleryVariant, ImageRef } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";
import { ImagePickerModal } from "./ImagePickerModal";

interface GalleryPropertiesProps {
  readonly section: GallerySection;
}

const GALLERY_VARIANTS: readonly { value: GalleryVariant; label: string }[] = [
  { value: "grid", label: "Structured Grid" },
  { value: "editorial", label: "Staggered Editorial" },
  { value: "masonry", label: "Masonry Columns" },
  { value: "strip", label: "Horizontal Strip" },
];

export function GalleryProperties({ section }: GalleryPropertiesProps) {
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
            updateSectionContent<"gallery">(section.id, { eyebrow }, `gal-eyebrow-${section.id}`)
          }
        />
        <TextField
          label="Section Title"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"gallery">(section.id, { title }, `gal-title-${section.id}`)
          }
        />
        <TextAreaField
          label="Subtitle"
          rows={2}
          value={section.content.subtitle}
          onChange={(subtitle) =>
            updateSectionContent<"gallery">(section.id, { subtitle }, `gal-sub-${section.id}`)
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
        <button
          type="button"
          onClick={() => setPickerTargetId("NEW")}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-300 bg-stone-50 py-2 text-xs font-medium text-stone-700 transition hover:border-stone-900 hover:bg-stone-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Photo(s) to Gallery
        </button>

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-lg border border-stone-200 bg-white p-2.5 shadow-2xs"
            >
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setPickerTargetId(item.id)}
                  className="group relative h-16 w-16 shrink-0 overflow-hidden rounded bg-stone-100"
                  title="Replace photo"
                >
                  <ResolvedImage image={item.image} />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
                    <ImageIcon className="h-4 w-4" />
                  </span>
                </button>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <input
                    type="text"
                    value={item.caption}
                    onChange={(e) =>
                      updateItem(item.id, { caption: e.target.value })
                    }
                    placeholder="Caption"
                    className="w-full rounded border border-stone-200 px-2 py-1 text-xs focus:border-stone-900 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.category}
                    onChange={(e) =>
                      updateItem(item.id, { category: e.target.value })
                    }
                    placeholder="Category"
                    className="w-full rounded border border-stone-200 px-2 py-1 text-[11px] text-stone-600 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-stone-100 pt-1.5">
                <div className="flex gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    className="rounded p-1 text-stone-500 hover:bg-stone-100 disabled:opacity-30"
                    aria-label="Move photo up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    className="rounded p-1 text-stone-500 hover:bg-stone-100 disabled:opacity-30"
                    aria-label="Move photo down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-stone-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Remove
                </button>
              </div>
            </div>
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
        onApplyMultiple={(images) => {
          addImages(images);
        }}
      />
    </div>
  );
}
