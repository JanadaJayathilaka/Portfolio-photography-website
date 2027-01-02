"use client";

import type { GalleryItem } from "@/types";
import { ResolvedImage } from "../ResolvedImage";

interface GalleryFigureProps {
  readonly item: GalleryItem;
  readonly aspectClass: string;
  readonly showCaptions: boolean;
  readonly editable: boolean;
  readonly onSelect: (item: GalleryItem) => void;
  readonly className?: string;
  readonly captionClassName?: string;
  readonly categoryClassName?: string;
  readonly figcaptionClassName?: string;
}

export const GalleryFigure = ({
  item,
  aspectClass,
  showCaptions,
  editable,
  onSelect,
  className = "",
  captionClassName = "text-sm font-medium",
  categoryClassName = "website-muted text-[10px] tracking-[0.18em] uppercase",
  figcaptionClassName = "mt-3 flex items-baseline justify-between gap-2",
}: GalleryFigureProps) => {
  return (
    <figure className={className} onClick={() => onSelect(item)}>
      <div
        className={`website-image-frame overflow-hidden ${aspectClass} ${
          !editable ? "cursor-zoom-in" : ""
        }`}
      >
        <ResolvedImage
          image={item.image}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      {showCaptions && (item.caption || item.category) && (
        <figcaption className={figcaptionClassName}>
          <span className={captionClassName}>{item.caption}</span>
          {item.category && (
            <span className={categoryClassName}>{item.category}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
};

