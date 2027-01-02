"use client";

import { Trash2 } from "lucide-react";
import type { ServiceItem } from "@/types";
import { IconButton } from "@/components/ui";
import { TextAreaField, TextField } from "../FieldPrimitives";
import { ImageFieldControl } from "../ImageFieldControl";

interface ServiceItemEditorProps {
  readonly item: ServiceItem;
  readonly onUpdate: (updates: Partial<ServiceItem>) => void;
  readonly onRemove: () => void;
}

export const ServiceItemEditor = ({
  item,
  onUpdate,
  onRemove,
}: ServiceItemEditorProps) => {
  return (
    <div className="space-y-2.5 rounded-lg border border-stone-200 bg-stone-50/70 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-700">
          {item.title || "Package"}
        </span>
        <IconButton
          variant="danger"
          size="xs"
          onClick={onRemove}
          aria-label="Remove service"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </IconButton>
      </div>
      <TextField
        label="Title"
        value={item.title}
        onChange={(title) => onUpdate({ title })}
      />
      <TextField
        label="Price"
        value={item.price}
        onChange={(price) => onUpdate({ price })}
      />
      <TextAreaField
        label="Description"
        rows={2}
        value={item.description}
        onChange={(description) => onUpdate({ description })}
      />
      <TextAreaField
        label="Features (one per line)"
        rows={3}
        value={item.features.join("\n")}
        onChange={(raw) =>
          onUpdate({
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
        onChange={(image) => onUpdate({ image })}
      />
    </div>
  );
};

