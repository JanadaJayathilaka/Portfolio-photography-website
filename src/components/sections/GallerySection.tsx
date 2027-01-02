"use client";

import { useState } from "react";
import type {
  GalleryItem,
  GallerySection as GallerySectionModel,
} from "@/types";
import { SectionHeader } from "./SectionHeader";
import { GalleryFigure } from "./gallery/GalleryFigure";
import { GalleryLightbox } from "./gallery/GalleryLightbox";

interface GallerySectionProps {
  readonly section: GallerySectionModel;
  readonly editable: boolean;
}

function getColumnClasses(columns: 2 | 3 | 4): string {
  switch (columns) {
    case 2:
      return "grid-cols-1 @md:grid-cols-2";
    case 3:
      return "grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-3";
    case 4:
      return "grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-4";
  }
}

function getAspectClass(
  aspectRatio: GallerySectionModel["settings"]["aspectRatio"]
): string {
  switch (aspectRatio) {
    case "square":
      return "aspect-square";
    case "portrait":
      return "aspect-[3/4]";
    case "landscape":
      return "aspect-[4/3]";
    case "natural":
      return "aspect-[4/5]";
  }
}

export const GallerySection = ({ section, editable }: GallerySectionProps) => {
  const { content, settings } = section;
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const openLightbox = (item: GalleryItem) => {
    if (!editable) {
      setLightboxItem(item);
    }
  };

  const aspectClass = getAspectClass(settings.aspectRatio);

  return (
    <section id="gallery" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
          titleClassName="text-3xl leading-tight font-normal @md:text-4xl @lg:text-5xl"
        />

        {content.items.length === 0 ? (
          <div className="website-surface rounded-lg border border-dashed border-current/15 p-12 text-center">
            <p className="website-muted text-sm">
              No gallery photos yet. Add images from the properties panel.
            </p>
          </div>
        ) : settings.variant === "strip" ? (
          <div className="flex gap-5 overflow-x-auto pb-4">
            {content.items.map((item) => (
              <GalleryFigure
                key={item.id}
                item={item}
                aspectClass={aspectClass}
                showCaptions={settings.showCaptions}
                editable={editable}
                onSelect={openLightbox}
                className="w-72 shrink-0 @md:w-96"
                figcaptionClassName="mt-3 flex items-baseline justify-between gap-3"
                categoryClassName="website-muted text-[11px] tracking-widest uppercase"
              />
            ))}
          </div>
        ) : settings.variant === "editorial" ? (
          <div className={`grid gap-8 ${getColumnClasses(settings.columns)}`}>
            {content.items.map((item, idx) => (
              <GalleryFigure
                key={item.id}
                item={item}
                aspectClass={aspectClass}
                showCaptions={settings.showCaptions}
                editable={editable}
                onSelect={openLightbox}
                className={idx % 2 === 1 ? "@md:mt-10" : ""}
                figcaptionClassName="mt-3.5 flex items-baseline justify-between gap-2"
                captionClassName="website-heading text-base"
                categoryClassName="website-muted text-[10px] tracking-[0.2em] uppercase"
              />
            ))}
          </div>
        ) : settings.variant === "masonry" ? (
          <div className="columns-1 gap-6 space-y-6 @sm:columns-2 @lg:columns-3">
            {content.items.map((item, idx) => (
              <GalleryFigure
                key={item.id}
                item={item}
                aspectClass={
                  idx % 3 === 0
                    ? "aspect-[4/5]"
                    : idx % 3 === 1
                      ? "aspect-[4/3]"
                      : "aspect-square"
                }
                showCaptions={settings.showCaptions}
                editable={editable}
                onSelect={openLightbox}
                className="break-inside-avoid"
                figcaptionClassName="mt-2.5 flex items-center justify-between gap-2"
                captionClassName="text-xs font-medium"
                categoryClassName="website-muted text-[10px] tracking-widest uppercase"
              />
            ))}
          </div>
        ) : (
          <div className={`grid gap-6 ${getColumnClasses(settings.columns)}`}>
            {content.items.map((item) => (
              <GalleryFigure
                key={item.id}
                item={item}
                aspectClass={aspectClass}
                showCaptions={settings.showCaptions}
                editable={editable}
                onSelect={openLightbox}
              />
            ))}
          </div>
        )}
      </div>

      {lightboxItem && !editable && (
        <GalleryLightbox
          item={lightboxItem}
          onClose={() => setLightboxItem(null)}
        />
      )}
    </section>
  );
};
