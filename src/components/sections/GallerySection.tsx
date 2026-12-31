"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { GalleryItem, GallerySection as GallerySectionModel } from "@/types";
import { ResolvedImage } from "./ResolvedImage";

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

export function GallerySection({ section, editable }: GallerySectionProps) {
  const { content, settings } = section;
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const openLightbox = (item: GalleryItem) => {
    if (!editable) {
      setLightboxItem(item);
    }
  };

  return (
    <section id="gallery" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
          {content.eyebrow && (
            <p
              className="text-[11px] font-semibold tracking-[0.24em] uppercase"
              style={{ color: "var(--theme-accent)" }}
            >
              {content.eyebrow}
            </p>
          )}
          <h2 className="website-heading text-3xl leading-tight font-normal @md:text-4xl @lg:text-5xl">
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="website-muted text-sm leading-relaxed @md:text-base">
              {content.subtitle}
            </p>
          )}
        </div>

        {content.items.length === 0 ? (
          <div className="website-surface rounded-lg border border-dashed border-current/15 p-12 text-center">
            <p className="website-muted text-sm">
              No gallery photos yet. Add images from the properties panel.
            </p>
          </div>
        ) : settings.variant === "strip" ? (
          <div className="flex gap-5 overflow-x-auto pb-4">
            {content.items.map((item) => (
              <figure
                key={item.id}
                className="w-72 shrink-0 @md:w-96"
                onClick={() => openLightbox(item)}
              >
                <div
                  className={`website-image-frame overflow-hidden ${getAspectClass(settings.aspectRatio)} ${
                    !editable ? "cursor-zoom-in" : ""
                  }`}
                >
                  <ResolvedImage
                    image={item.image}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                {settings.showCaptions && (item.caption || item.category) && (
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium">{item.caption}</span>
                    {item.category && (
                      <span className="website-muted text-[11px] tracking-widest uppercase">
                        {item.category}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : settings.variant === "editorial" ? (
          <div className={`grid gap-8 ${getColumnClasses(settings.columns)}`}>
            {content.items.map((item, idx) => (
              <figure
                key={item.id}
                className={idx % 2 === 1 ? "@md:mt-10" : ""}
                onClick={() => openLightbox(item)}
              >
                <div
                  className={`website-image-frame overflow-hidden ${getAspectClass(settings.aspectRatio)} ${
                    !editable ? "cursor-zoom-in" : ""
                  }`}
                >
                  <ResolvedImage
                    image={item.image}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                {settings.showCaptions && (item.caption || item.category) && (
                  <figcaption className="mt-3.5 flex items-baseline justify-between gap-2">
                    <span className="website-heading text-base">{item.caption}</span>
                    {item.category && (
                      <span className="website-muted text-[10px] tracking-[0.2em] uppercase">
                        {item.category}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : settings.variant === "masonry" ? (
          <div className="columns-1 gap-6 space-y-6 @sm:columns-2 @lg:columns-3">
            {content.items.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid"
                onClick={() => openLightbox(item)}
              >
                <div
                  className={`website-image-frame overflow-hidden ${
                    idx % 3 === 0
                      ? "aspect-[4/5]"
                      : idx % 3 === 1
                        ? "aspect-[4/3]"
                        : "aspect-square"
                  } ${!editable ? "cursor-zoom-in" : ""}`}
                >
                  <ResolvedImage
                    image={item.image}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                {settings.showCaptions && (item.caption || item.category) && (
                  <figcaption className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium">{item.caption}</span>
                    {item.category && (
                      <span className="website-muted text-[10px] tracking-widest uppercase">
                        {item.category}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className={`grid gap-6 ${getColumnClasses(settings.columns)}`}>
            {content.items.map((item) => (
              <figure key={item.id} onClick={() => openLightbox(item)}>
                <div
                  className={`website-image-frame overflow-hidden ${getAspectClass(settings.aspectRatio)} ${
                    !editable ? "cursor-zoom-in" : ""
                  }`}
                >
                  <ResolvedImage
                    image={item.image}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                {settings.showCaptions && (item.caption || item.category) && (
                  <figcaption className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium">{item.caption}</span>
                    {item.category && (
                      <span className="website-muted text-[10px] tracking-[0.18em] uppercase">
                        {item.category}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </div>

      {lightboxItem && !editable && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption || "Photo lightbox"}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[78vh] overflow-hidden rounded">
              <ResolvedImage
                image={lightboxItem.image}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
            {(lightboxItem.caption || lightboxItem.category) && (
              <div className="text-center text-white">
                <p className="text-sm font-medium">{lightboxItem.caption}</p>
                {lightboxItem.category && (
                  <p className="text-xs tracking-widest text-white/60 uppercase">
                    {lightboxItem.category}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
