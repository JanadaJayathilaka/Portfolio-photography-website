"use client";

import { Check } from "lucide-react";
import type { ImageRef } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { Button, SelectablePill } from "@/components/ui";
import { FOCAL_PRESETS } from "./imagePickerConstants";

interface ImagePreviewSidebarProps {
  readonly draft: ImageRef | null;
  readonly onUpdateDraft: (next: ImageRef) => void;
  readonly onClose: () => void;
  readonly onApply: () => void;
}

export const ImagePreviewSidebar = ({
  draft,
  onUpdateDraft,
  onClose,
  onApply,
}: ImagePreviewSidebarProps) => {
  return (
    <div className="flex flex-col justify-between border-t border-stone-200 bg-stone-50 p-5 md:col-span-4 md:border-t-0 md:border-l">
      <div className="space-y-4">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
          Preview & Framing
        </p>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-200">
          <ResolvedImage
            image={draft}
            fallbackLabel="Select an image to preview"
          />
        </div>

        {draft && (
          <>
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-stone-700">
                Focal Position
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FOCAL_PRESETS.map((preset) => (
                  <SelectablePill
                    key={preset.value}
                    variant="compact"
                    active={(draft.objectPosition || "50% 50%") === preset.value}
                    onClick={() =>
                      onUpdateDraft({ ...draft, objectPosition: preset.value })
                    }
                  >
                    {preset.label}
                  </SelectablePill>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-stone-700">
                Alt Description
              </span>
              <input
                type="text"
                value={draft.alt}
                onChange={(e) =>
                  onUpdateDraft({ ...draft, alt: e.target.value })
                }
                placeholder="Describe this photograph"
                className="w-full rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs focus:border-stone-900 focus:outline-none"
              />
            </label>
          </>
        )}
      </div>

      <div className="mt-6 flex items-center justify-end gap-2 border-t border-stone-200 pt-4">
        <Button
          variant="secondary"
          size="md"
          className="px-3.5 font-medium"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          size="md"
          className="font-medium"
          disabled={!draft}
          onClick={onApply}
        >
          <Check className="h-3.5 w-3.5" />
          Apply Image
        </Button>
      </div>
    </div>
  );
};
