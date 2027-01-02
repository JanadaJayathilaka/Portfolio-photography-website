"use client";

import { Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui";

interface ImageUrlTabProps {
  readonly urlInput: string;
  readonly onUrlChange: (url: string) => void;
  readonly onPreview: () => void;
}

export const ImageUrlTab = ({
  urlInput,
  onUrlChange,
  onPreview,
}: ImageUrlTabProps) => {
  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-stone-700">
          External Image URL
        </span>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <LinkIcon className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-stone-400" />
            <input
              type="url"
              value={urlInput}
              onChange={(e) => onUrlChange(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-md border border-stone-200 py-2 pr-3 pl-9 text-sm focus:border-stone-900 focus:outline-none"
            />
          </div>
          <Button
            variant="primary"
            size="md"
            className="font-medium"
            onClick={onPreview}
          >
            Preview
          </Button>
        </div>
      </label>
      <p className="text-xs text-stone-500">
        Use any direct HTTPS image link. Uploaded files in &ldquo;My
        Uploads&rdquo; are stored offline in your browser&apos;s IndexedDB.
      </p>
    </div>
  );
};
