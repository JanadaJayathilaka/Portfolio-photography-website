"use client";

import { Upload } from "lucide-react";
import { Button, SelectablePill } from "@/components/ui";
import type { ImagePickerTab } from "./imagePickerConstants";

interface ImagePickerTabsProps {
  readonly activeTab: ImagePickerTab;
  readonly assetCount: number;
  readonly isUploading: boolean;
  readonly onTabChange: (tab: ImagePickerTab) => void;
  readonly onUploadClick: () => void;
}

export const ImagePickerTabs = ({
  activeTab,
  assetCount,
  isUploading,
  onTabChange,
  onUploadClick,
}: ImagePickerTabsProps) => {
  const tabs: readonly { id: ImagePickerTab; label: string }[] = [
    { id: "library", label: `My Uploads (${assetCount})` },
    { id: "curated", label: "Curated Stock" },
    { id: "url", label: "Image URL" },
  ];

  return (
    <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-2">
      <div className="flex gap-1">
        {tabs.map((item) => (
          <SelectablePill
            key={item.id}
            variant="subtle"
            active={activeTab === item.id}
            className="px-3"
            onClick={() => onTabChange(item.id)}
          >
            {item.label}
          </SelectablePill>
        ))}
      </div>

      <Button
        variant="primary"
        size="sm"
        disabled={isUploading}
        onClick={onUploadClick}
      >
        <Upload className="h-3.5 w-3.5" />
        {isUploading ? "Uploading..." : "Upload Photos"}
      </Button>
    </div>
  );
};
