"use client";

import { ArrowDown, ArrowUp, Image as ImageIcon, Trash2 } from "lucide-react";
import type { GalleryItem } from "@/types";
import { ResolvedImage } from "@/components/sections/ResolvedImage";
import { Button, IconButton } from "@/components/ui";

interface GalleryItemEditorProps {
  readonly item: GalleryItem;
  readonly isFirst: boolean;
  readonly isLast: boolean;
  readonly onReplaceImage: () => void;
  readonly onUpdate: (updates: Partial<GalleryItem>) => void;
  readonly onMoveUp: () => void;
  readonly onMoveDown: () => void;
  readonly onRemove: () => void;
}

export const GalleryItemEditor = ({
  item,
  isFirst,
  isLast,
  onReplaceImage,
  onUpdate,
  onMoveUp,
  onMoveDown,
  onRemove,
}: GalleryItemEditorProps) => {
  return (
    <div className="rounded-lg border border-stone-200 bg-white p-2.5 shadow-2xs">
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onReplaceImage}
          className="group relative h-16 w-16 shrink-0 overflow-hidden rounded bg-stone-100"
          title="Replace photo"
        >
          <ResolvedImage image={item.image} />
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
            <ImageIcon className="h-4 w-4" />
          </span>
        </button>
        <div className="min-w-0 flex-1 space-y-1.5">
          <input
            type="text"
            value={item.caption}
            onChange={(e) => onUpdate({ caption: e.target.value })}
            placeholder="Caption"
            className="w-full rounded border border-stone-200 px-2 py-1 text-xs focus:border-stone-900 focus:outline-none"
          />
          <input
            type="text"
            value={item.category}
            onChange={(e) => onUpdate({ category: e.target.value })}
            placeholder="Category"
            className="w-full rounded border border-stone-200 px-2 py-1 text-[11px] text-stone-600 focus:border-stone-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-stone-100 pt-1.5">
        <div className="flex gap-1">
          <IconButton
            variant="ghost"
            size="xs"
            disabled={isFirst}
            onClick={onMoveUp}
            aria-label="Move photo up"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </IconButton>
          <IconButton
            variant="ghost"
            size="xs"
            disabled={isLast}
            onClick={onMoveDown}
            aria-label="Move photo down"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </IconButton>
        </div>
        <Button
          variant="dangerGhost"
          size="xs"
          radius="sm"
          className="px-1.5 py-0.5"
          onClick={onRemove}
        >
          <Trash2 className="h-3 w-3" />
          Remove
        </Button>
      </div>
    </div>
  );
};
