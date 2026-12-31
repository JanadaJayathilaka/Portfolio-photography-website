"use client";

import { useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import type { ImageRef } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { ImagePickerModal } from "./ImagePickerModal";

interface ImageFieldControlProps {
  readonly label: string;
  readonly value: ImageRef | null;
  readonly onChange: (image: ImageRef | null) => void;
}

export function ImageFieldControl({
  label,
  value,
  onChange,
}: ImageFieldControlProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-stone-700">{label}</span>
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
        <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200/70">
          <ResolvedImage image={value} fallbackLabel="No photo" />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-stone-200 bg-white px-2.5 py-2">
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded bg-stone-900 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-stone-800"
          >
            <ImageIcon className="h-3 w-3" />
            {value ? "Replace / Crop" : "Choose Image"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-stone-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-3 w-3" />
              Remove
            </button>
          )}
        </div>
      </div>

      <ImagePickerModal
        isOpen={isPickerOpen}
        currentImage={value}
        onClose={() => setIsPickerOpen(false)}
        onApply={(next) => onChange(next)}
      />
    </div>
  );
}
