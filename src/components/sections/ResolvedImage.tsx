"use client";

import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";
import type { ImageRef } from "@/types";
import { mediaRepository } from "@/lib/storage";

interface ResolvedImageProps {
  readonly image: ImageRef | null;
  readonly className?: string;
  readonly fallbackLabel?: string;
}

/**
 * Resolves either an external URL or an IndexedDB media asset ID.
 * Properly creates and revokes temporary object URLs to prevent memory leaks.
 */
export const ResolvedImage = ({
  image,
  className = "h-full w-full object-cover",
  fallbackLabel = "No image selected",
}: ResolvedImageProps) => {
  const [mediaEntry, setMediaEntry] = useState<{
    readonly id: string;
    readonly url: string | null;
    readonly failed: boolean;
  } | null>(null);
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null);

  const mediaId = image?.source === "media" ? image.value : null;

  useEffect(() => {
    if (!mediaId) return;

    let active = true;
    let createdUrl: string | null = null;

    mediaRepository.getAsset(mediaId).then((result) => {
      if (!active) return;
      if (result.ok) {
        createdUrl = URL.createObjectURL(result.data.blob);
        setMediaEntry({ id: mediaId, url: createdUrl, failed: false });
      } else {
        setMediaEntry({ id: mediaId, url: null, failed: true });
      }
    });

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [mediaId]);

  const resolvedUrl = !image
    ? null
    : image.source === "url"
      ? image.value
      : mediaEntry?.id === image.value
        ? mediaEntry.url
        : null;

  const isFailed =
    !image ||
    !resolvedUrl ||
    brokenUrl === resolvedUrl ||
    (image.source === "media" &&
      mediaEntry?.id === image.value &&
      mediaEntry.failed);

  if (isFailed || !resolvedUrl || !image) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-black/5 p-6 text-center ${className}`}
        style={{ color: "var(--theme-muted)" }}
      >
        <ImageOff className="h-6 w-6 opacity-50" />
        <span className="text-xs tracking-wide uppercase opacity-70">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedUrl}
      alt={image.alt || "Portfolio photograph"}
      className={className}
      style={{
        objectPosition: image.objectPosition || "50% 50%",
      }}
      loading="lazy"
      onError={() => setBrokenUrl(resolvedUrl)}
    />
  );
};
