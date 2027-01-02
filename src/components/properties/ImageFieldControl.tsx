"use client";

import { useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import type { ImageRef } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { Button } from "@/components/ui";
import { ImagePickerModal } from "./ImagePickerModal";

interface ImageFieldControlProps {
  readonly label: string;
  readonly value: ImageRef | null;
  readonly onChange: (image: ImageRef | null) => void;
}

export const ImageFieldControl = ({
  label,
  value,
  onChange,
}: ImageFieldControlProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-stone-700">{label}</span>
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
        <div className="aspect-[16/10] w-full overflow-hidden bg-stone-200/70">
          <ResolvedImage image={value} fallbackLabel="No photo" />
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-stone-200 bg-white px-2.5 py-2">
          <Button
            variant="primary"
            size="xs"
            radius="sm"
            className="gap-1.5 px-2.5"
            onClick={() => setIsPickerOpen(true)}
          >
            <ImageIcon className="h-3 w-3" />
            {value ? "Replace / Crop" : "Choose Image"}
          </Button>
          {value && (
            <Button
              variant="dangerGhost"
              size="xs"
              radius="sm"
              onClick={() => onChange(null)}
            >
              <Trash2 className="h-3 w-3" />
              Remove
            </Button>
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
};
