"use client";

import { Trash2 } from "lucide-react";
import type { SocialLink } from "@/types";
import { IconButton } from "@/components/ui";

interface SocialLinkItemEditorProps {
  readonly link: SocialLink;
  readonly onUpdate: (updates: Partial<SocialLink>) => void;
  readonly onRemove: () => void;
}

export const SocialLinkItemEditor = ({
  link,
  onUpdate,
  onRemove,
}: SocialLinkItemEditorProps) => {
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50/70 p-2.5">
      <div className="flex items-center justify-between gap-2">
        <input
          type="text"
          value={link.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          placeholder="Label (e.g. Instagram)"
          className="flex-1 rounded border border-stone-200 bg-white px-2 py-1 text-xs"
        />
        <IconButton
          variant="danger"
          size="xs"
          onClick={onRemove}
          aria-label="Remove social link"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </IconButton>
      </div>
      <input
        type="url"
        value={link.url}
        onChange={(e) => onUpdate({ url: e.target.value })}
        placeholder="https://..."
        className="w-full rounded border border-stone-200 bg-white px-2 py-1 text-xs text-stone-600"
      />
    </div>
  );
};

