"use client";

import type { ImageRef } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { CURATED_STOCK } from "./imagePickerConstants";

interface CuratedStockGridProps {
  readonly selectedImage: ImageRef | null;
  readonly onSelect: (image: ImageRef) => void;
}

export const CuratedStockGrid = ({
  selectedImage,
  onSelect,
}: CuratedStockGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {CURATED_STOCK.map((item) => {
        const isSelected =
          selectedImage?.source === "url" && selectedImage.value === item.url;

        return (
          <button
            key={item.url}
            type="button"
            onClick={() =>
              onSelect({
                source: "url",
                value: item.url,
                alt: item.alt,
                objectPosition: selectedImage?.objectPosition ?? "50% 50%",
              })
            }
            className={`overflow-hidden rounded-lg border-2 text-left transition ${
              isSelected
                ? "border-stone-900 ring-2 ring-stone-900/20"
                : "border-stone-200 hover:border-stone-400"
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
              <ResolvedImage
                image={{ source: "url", value: item.url, alt: item.alt }}
              />
            </div>
            <p className="truncate bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700">
              {item.label}
            </p>
          </button>
        );
      })}
    </div>
  );
};

