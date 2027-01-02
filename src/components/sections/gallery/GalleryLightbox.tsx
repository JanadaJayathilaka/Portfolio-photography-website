"use client";

import { X } from "lucide-react";
import type { GalleryItem } from "@/types";
import { IconButton } from "@/components/ui";
import { ResolvedImage } from "../ResolvedImage";

interface GalleryLightboxProps {
  readonly item: GalleryItem;
  readonly onClose: () => void;
}

export const GalleryLightbox = ({ item, onClose }: GalleryLightboxProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || "Photo lightbox"}
    >
      <IconButton
        variant="overlay"
        size="md"
        onClick={onClose}
        className="absolute top-5 right-5"
        aria-label="Close lightbox"
      >
        <X className="h-5 w-5" />
      </IconButton>
      <div
        className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-h-[78vh] overflow-hidden rounded">
          <ResolvedImage
            image={item.image}
            className="max-h-[78vh] w-auto object-contain"
          />
        </div>
        {(item.caption || item.category) && (
          <div className="text-center text-white">
            <p className="text-sm font-medium">{item.caption}</p>
            {item.category && (
              <p className="text-xs tracking-widest text-white/60 uppercase">
                {item.category}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

