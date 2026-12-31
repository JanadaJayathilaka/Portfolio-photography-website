"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Image as ImageIcon,
  Link as LinkIcon,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ImageRef } from "@/types";
import { useMediaLibrary } from "@/hooks/useMediaLibrary";
import { ResolvedImage } from "@/components/sections/ResolvedImage";

interface ImagePickerModalProps {
  readonly isOpen: boolean;
  readonly currentImage: ImageRef | null;
  readonly onClose: () => void;
  readonly onApply: (image: ImageRef) => void;
  readonly allowMultiple?: boolean;
  readonly onApplyMultiple?: (images: readonly ImageRef[]) => void;
}

const FOCAL_PRESETS: readonly { label: string; value: string }[] = [
  { label: "Top", value: "50% 15%" },
  { label: "Center", value: "50% 50%" },
  { label: "Bottom", value: "50% 85%" },
  { label: "Left", value: "20% 50%" },
  { label: "Right", value: "80% 50%" },
];

const CURATED_STOCK: readonly { label: string; url: string; alt: string }[] = [
  {
    label: "Vineyard Wedding",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    alt: "Wedding couple in vineyard",
  },
  {
    label: "Alpine Peaks",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    alt: "Dramatic alpine mountain peaks",
  },
  {
    label: "Studio Portrait",
    url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1400&q=85",
    alt: "Minimalist studio portrait",
  },
  {
    label: "Editorial Fashion",
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85",
    alt: "Editorial fashion lookbook",
  },
  {
    label: "Golden Family",
    url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",
    alt: "Sunlit family lifestyle portrait",
  },
  {
    label: "Mirror Lake",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
    alt: "Reflection lake in mountains",
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ImagePickerModal({
  isOpen,
  currentImage,
  onClose,
  onApply,
  allowMultiple = false,
  onApplyMultiple,
}: ImagePickerModalProps) {
  const { assets, isUploading, error, clearError, uploadFiles, deleteAsset } =
    useMediaLibrary();
  const [tab, setTab] = useState<"library" | "curated" | "url">("library");
  const [draft, setDraft] = useState<ImageRef | null>(currentImage);
  const [urlInput, setUrlInput] = useState(
    currentImage?.source === "url" ? currentImage.value : ""
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const uploaded = await uploadFiles(files);
    if (uploaded.length > 0) {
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
    }
  };

  const handleApply = () => {
    if (!draft) return;
    onApply(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Image library"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="h-4 w-4 text-stone-600" />
            <h3 className="text-sm font-semibold text-stone-900">
              {allowMultiple ? "Add Photography" : "Select & Position Image"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-2">
          <div className="flex gap-1">
            {(
              [
                { id: "library", label: `My Uploads (${assets.length})` },
                { id: "curated", label: "Curated Stock" },
                { id: "url", label: "Image URL" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  tab === item.id
                    ? "bg-white text-stone-900 shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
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
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-stone-800 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              {isUploading ? "Uploading..." : "Upload Photos"}
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center justify-between gap-2 bg-red-50 px-5 py-2 text-xs text-red-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={clearError}
              className="font-medium underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Body */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-12">
          {/* Left: Asset selector */}
          <div className="editor-scroll overflow-y-auto p-5 md:col-span-8">
            {tab === "library" && (
              <>
                {assets.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-200 px-6 py-14 text-center">
                    <Upload className="h-8 w-8 text-stone-400" />
                    <p className="mt-3 text-sm font-medium text-stone-800">
                      Upload your photography
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-stone-500">
                      JPG, PNG, WebP, or AVIF up to 10 MB. Stored locally in
                      IndexedDB so you can reuse photos across sections.
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-4 rounded-md bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800"
                    >
                      Choose Files
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {assets.map((asset) => {
                      const isSelected =
                        draft?.source === "media" && draft.value === asset.id;
                      return (
                        <div
                          key={asset.id}
                          className={`group relative overflow-hidden rounded-lg border-2 transition ${
                            isSelected
                              ? "border-stone-900 ring-2 ring-stone-900/20"
                              : "border-stone-200 hover:border-stone-400"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                source: "media",
                                value: asset.id,
                                alt: asset.name.replace(/\.[^/.]+$/, ""),
                                objectPosition: draft?.objectPosition ?? "50% 50%",
                              })
                            }
                            className="block aspect-square w-full overflow-hidden bg-stone-100"
                          >
                            <ResolvedImage
                              image={{
                                source: "media",
                                value: asset.id,
                                alt: asset.name,
                              }}
                            />
                          </button>
                          <div className="flex items-center justify-between gap-1 bg-white px-2 py-1.5 text-[11px] text-stone-600">
                            <span className="truncate">{asset.name}</span>
                            <span className="shrink-0 text-[10px] text-stone-400">
                              {formatBytes(asset.size)}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => void deleteAsset(asset.id)}
                            className="absolute top-1.5 right-1.5 rounded bg-black/70 p-1 text-white opacity-0 transition group-hover:opacity-100 hover:bg-red-600"
                            title="Delete from browser library"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {tab === "curated" && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CURATED_STOCK.map((item) => {
                  const isSelected =
                    draft?.source === "url" && draft.value === item.url;
                  return (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() =>
                        setDraft({
                          source: "url",
                          value: item.url,
                          alt: item.alt,
                          objectPosition: draft?.objectPosition ?? "50% 50%",
                        })
                      }
                      className={`overflow-hidden rounded-lg border-2 text-left transition ${
                        isSelected
                          ? "border-stone-900 ring-2 ring-stone-900/20"
                          : "border-stone-200 hover:border-stone-400"
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                        <ResolvedImage
                          image={{ source: "url", value: item.url, alt: item.alt }}
                        />
                      </div>
                      <p className="truncate bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700">
                        {item.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {tab === "url" && (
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
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full rounded-md border border-stone-200 py-2 pr-3 pl-9 text-sm focus:border-stone-900 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!urlInput.trim()) return;
                        setDraft({
                          source: "url",
                          value: urlInput.trim(),
                          alt: draft?.alt || "Custom photograph",
                          objectPosition: draft?.objectPosition ?? "50% 50%",
                        });
                      }}
                      className="rounded-md bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800"
                    >
                      Preview
                    </button>
                  </div>
                </label>
                <p className="text-xs text-stone-500">
                  Use any direct HTTPS image link. Uploaded files in &ldquo;My
                  Uploads&rdquo; are stored offline in your browser&apos;s
                  IndexedDB.
                </p>
              </div>
            )}
          </div>

          {/* Right: Preview & focal positioning */}
          <div className="flex flex-col justify-between border-t border-stone-200 bg-stone-50 p-5 md:col-span-4 md:border-t-0 md:border-l">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                Preview & Framing
              </p>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-200">
                <ResolvedImage
                  image={draft}
                  fallbackLabel="Select an image to preview"
                />
              </div>

              {draft && (
                <>
                  <div className="space-y-1.5">
                    <span className="text-xs font-medium text-stone-700">
                      Focal Position
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {FOCAL_PRESETS.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, objectPosition: preset.value })
                          }
                          className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                            (draft.objectPosition || "50% 50%") === preset.value
                              ? "bg-stone-900 text-white"
                              : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-stone-700">
                      Alt Description
                    </span>
                    <input
                      type="text"
                      value={draft.alt}
                      onChange={(e) =>
                        setDraft({ ...draft, alt: e.target.value })
                      }
                      placeholder="Describe this photograph"
                      className="w-full rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs focus:border-stone-900 focus:outline-none"
                    />
                  </label>
                </>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2 border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!draft}
                onClick={handleApply}
                className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 disabled:opacity-40"
              >
                <Check className="h-3.5 w-3.5" />
                Apply Image
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
