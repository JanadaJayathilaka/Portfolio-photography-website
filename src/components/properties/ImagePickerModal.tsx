"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import type { ImageRef } from "@/types";
import { useMediaLibrary } from "@/hooks/useMediaLibrary";
import { FeedbackBanner } from "@/components/common/FeedbackBanner";
import { ModalShell } from "@/components/common/ModalShell";
import { IconButton } from "@/components/ui";
import type { ImagePickerTab } from "./image-picker/imagePickerConstants";
import { ImagePickerTabs } from "./image-picker/ImagePickerTabs";
import { MediaLibraryGrid } from "./image-picker/MediaLibraryGrid";
import { CuratedStockGrid } from "./image-picker/CuratedStockGrid";
import { ImageUrlTab } from "./image-picker/ImageUrlTab";
import { ImagePreviewSidebar } from "./image-picker/ImagePreviewSidebar";

interface ImagePickerModalProps {
  readonly isOpen: boolean;
  readonly currentImage: ImageRef | null;
  readonly onClose: () => void;
  readonly onApply: (image: ImageRef) => void;
  readonly allowMultiple?: boolean;
  readonly onApplyMultiple?: (images: readonly ImageRef[]) => void;
}

export const ImagePickerModal = ({
  isOpen,
  currentImage,
  onClose,
  onApply,
  allowMultiple = false,
  onApplyMultiple,
}: ImagePickerModalProps) => {
  const { assets, isUploading, error, clearError, uploadFiles, deleteAsset } =
    useMediaLibrary();
  const [tab, setTab] = useState<ImagePickerTab>("library");
  const [draft, setDraft] = useState<ImageRef | null>(currentImage);
  const [urlInput, setUrlInput] = useState(
    currentImage?.source === "url" ? currentImage.value : ""
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const uploaded = await uploadFiles(files);
    if (uploaded.length === 0) return;

    if (allowMultiple && onApplyMultiple && uploaded.length > 1) {
      onApplyMultiple(
        uploaded.map((item) => ({
          source: "media" as const,
          value: item.id,
          alt: item.name.replace(/\.[^/.]+$/, ""),
          objectPosition: "50% 50%",
        }))
      );
      onClose();
      return;
    }

    const first = uploaded[0];
    setDraft({
      source: "media",
      value: first.id,
      alt: first.name.replace(/\.[^/.]+$/, ""),
      objectPosition: draft?.objectPosition ?? "50% 50%",
    });
  };

  const handleApply = () => {
    if (!draft) return;
    onApply(draft);
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Image library"
      backdropClassName="bg-black/60 p-4"
      panelClassName="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <ImageIcon className="h-4 w-4 text-stone-600" />
          <h3 className="text-sm font-semibold text-stone-900">
            {allowMultiple ? "Add Photography" : "Select & Position Image"}
          </h3>
        </div>
        <IconButton
          variant="ghost"
          size="xs"
          className="rounded-md"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </IconButton>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        className="hidden"
        onChange={(e) => {
          void handleFileChange(e.target.files);
          e.target.value = "";
        }}
      />

      <ImagePickerTabs
        activeTab={tab}
        assetCount={assets.length}
        isUploading={isUploading}
        onTabChange={setTab}
        onUploadClick={() => fileInputRef.current?.click()}
      />

      {error && (
        <FeedbackBanner
          message={error}
          variant="error"
          onDismiss={clearError}
          className="px-5 py-2"
        />
      )}

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-12">
        <div className="editor-scroll overflow-y-auto p-5 md:col-span-8">
          {tab === "library" && (
            <MediaLibraryGrid
              assets={assets}
              selectedImage={draft}
              onSelect={setDraft}
              onDelete={(id) => void deleteAsset(id)}
              onUploadClick={() => fileInputRef.current?.click()}
            />
          )}

          {tab === "curated" && (
            <CuratedStockGrid selectedImage={draft} onSelect={setDraft} />
          )}

          {tab === "url" && (
            <ImageUrlTab
              urlInput={urlInput}
              onUrlChange={setUrlInput}
              onPreview={() => {
                if (!urlInput.trim()) return;
                setDraft({
                  source: "url",
                  value: urlInput.trim(),
                  alt: draft?.alt || "Custom photograph",
                  objectPosition: draft?.objectPosition ?? "50% 50%",
                });
              }}
            />
          )}
        </div>

        <ImagePreviewSidebar
          draft={draft}
          onUpdateDraft={setDraft}
          onClose={onClose}
          onApply={handleApply}
        />
      </div>
    </ModalShell>
  );
};
