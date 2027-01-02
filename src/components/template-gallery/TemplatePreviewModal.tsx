"use client";

import { ArrowRight, X } from "lucide-react";
import type { DeviceViewport, TemplateDefinition, Website } from "@/types";
import { DeviceSwitcher } from "@/components/editor/DeviceSwitcher";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";
import { Button, IconButton } from "@/components/ui";

interface TemplatePreviewModalProps {
  readonly template: TemplateDefinition;
  readonly website: Website;
  readonly device: DeviceViewport;
  readonly onDeviceChange: (device: DeviceViewport) => void;
  readonly onSelect: (template: TemplateDefinition) => void;
  readonly onClose: () => void;
}

export const TemplatePreviewModal = ({
  template,
  website,
  device,
  onDeviceChange,
  onSelect,
  onClose,
}: TemplatePreviewModalProps) => {
  const frameWidthClass =
    device === "desktop"
      ? "max-w-[1360px]"
      : device === "tablet"
        ? "max-w-[768px]"
        : "max-w-[390px]";

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-stone-900/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${template.name}`}
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-stone-800 bg-stone-950 px-5 text-white">
        <div className="flex items-center gap-3">
          <span className="font-sans text-lg font-semibold">
            {template.name}
          </span>
          <span className="hidden text-xs text-stone-400 sm:inline">
            {template.audience}
          </span>
        </div>

        <DeviceSwitcher value={device} onChange={onDeviceChange} />

        <div className="flex items-center gap-2.5">
          <Button
            variant="inverted"
            size="sm"
            radius="md"
            className="px-4 font-semibold"
            onClick={() => onSelect(template)}
          >
            Use This Template
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <IconButton
            variant="dark"
            size="sm"
            onClick={onClose}
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </IconButton>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div
          className={`mx-auto w-full overflow-hidden rounded-lg bg-white shadow-2xl transition-[max-width] duration-300 ease-out will-change-[max-width] ${frameWidthClass}`}
        >
          <WebsiteRenderer website={website} editable={false} />
        </div>
      </div>
    </div>
  );
};
