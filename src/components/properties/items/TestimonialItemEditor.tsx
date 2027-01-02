"use client";

import { Trash2 } from "lucide-react";
import type { TestimonialItem } from "@/types";
import { IconButton } from "@/components/ui";
import { TextAreaField, TextField } from "../FieldPrimitives";
import { ImageFieldControl } from "../ImageFieldControl";

interface TestimonialItemEditorProps {
  readonly item: TestimonialItem;
  readonly onUpdate: (updates: Partial<TestimonialItem>) => void;
  readonly onRemove: () => void;
}

export const TestimonialItemEditor = ({
  item,
  onUpdate,
  onRemove,
}: TestimonialItemEditorProps) => {
  return (
    <div className="space-y-2.5 rounded-lg border border-stone-200 bg-stone-50/70 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-stone-700">
          {item.author || "Quote"}
        </span>
        <IconButton
          variant="danger"
          size="xs"
          onClick={onRemove}
          aria-label="Remove testimonial"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </IconButton>
      </div>
      <TextAreaField
        label="Quote"
        rows={3}
        value={item.quote}
        onChange={(quote) => onUpdate({ quote })}
      />
      <TextField
        label="Client Name"
        value={item.author}
        onChange={(author) => onUpdate({ author })}
      />
      <TextField
        label="Event / Role"
        value={item.role}
        onChange={(role) => onUpdate({ role })}
      />
      <ImageFieldControl
        label="Avatar Photo (optional)"
        value={item.avatar}
        onChange={(avatar) => onUpdate({ avatar })}
      />
    </div>
  );
};

