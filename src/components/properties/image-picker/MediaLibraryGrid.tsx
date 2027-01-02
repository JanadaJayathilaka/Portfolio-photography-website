"use client";

import { Trash2, Upload } from "lucide-react";
import type { ImageRef, MediaAssetMetadata } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { Button, IconButton } from "@/components/ui";
import { formatBytes } from "./imagePickerConstants";

interface MediaLibraryGridProps {
  readonly assets: readonly MediaAssetMetadata[];
  readonly selectedImage: ImageRef | null;
  readonly onSelect: (image: ImageRef) => void;
  readonly onDelete: (assetId: string) => void;
  readonly onUploadClick: () => void;
}

export const MediaLibraryGrid = ({
  assets,
  selectedImage,
  onSelect,
  onDelete,
  onUploadClick,
}: MediaLibraryGridProps) => {
  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-200 px-6 py-14 text-center">
        <Upload className="h-8 w-8 text-stone-400" />
        <p className="mt-3 text-sm font-medium text-stone-800">
          Upload your photography
        </p>
        <p className="mt-1 max-w-xs text-xs text-stone-500">
          JPG, PNG, WebP, or AVIF up to 10 MB. Stored locally in IndexedDB so
          you can reuse photos across sections.
        </p>
        <Button
          variant="primary"
          size="md"
          className="mt-4 font-medium"
          onClick={onUploadClick}
        >
          Choose Files
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {assets.map((asset) => {
        const isSelected =
          selectedImage?.source === "media" && selectedImage.value === asset.id;

        return (
          <div
            key={asset.id}
            className={`group relative overflow-hidden rounded-lg border-2 transition ${
              isSelected
                ? "border-stone-900 ring-2 ring-stone-900/20"
                : "border-stone-200 hover:border-stone-400"
            }`}
          >
            <button
              type="button"
              onClick={() =>
                onSelect({
                  source: "media",
                  value: asset.id,
                  alt: asset.name.replace(/\.[^/.]+$/, ""),
                  objectPosition: selectedImage?.objectPosition ?? "50% 50%",
                })
              }
              className="block aspect-square w-full overflow-hidden bg-stone-100"
            >
              <ResolvedImage
                image={{
                  source: "media",
                  value: asset.id,
                  alt: asset.name,
                }}
              />
            </button>
            <div className="flex items-center justify-between gap-1 bg-white px-2 py-1.5 text-[11px] text-stone-600">
              <span className="truncate">{asset.name}</span>
              <span className="shrink-0 text-[10px] text-stone-400">
                {formatBytes(asset.size)}
              </span>
            </div>
            <IconButton
              variant="overlayDanger"
              size="xs"
              onClick={() => onDelete(asset.id)}
              className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100"
              title="Delete from browser library"
            >
              <Trash2 className="h-3 w-3" />
            </IconButton>
          </div>
        );
      })}
    </div>
  );
};
