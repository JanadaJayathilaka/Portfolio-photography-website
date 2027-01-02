"use client";

import { EyeOff, Pencil } from "lucide-react";
import type { DeviceViewport } from "@/types";
import { DeviceSwitcher } from "@/components/editor/DeviceSwitcher";
import { Button, ButtonLink, IconButton } from "@/components/ui";

interface PreviewToolbarProps {
  readonly projectId: string;
  readonly device: DeviceViewport;
  readonly visible: boolean;
  readonly onDeviceChange: (device: DeviceViewport) => void;
  readonly onToggleVisible: (visible: boolean) => void;
}

export const PreviewToolbar = ({
  projectId,
  device,
  visible,
  onDeviceChange,
  onToggleVisible,
}: PreviewToolbarProps) => {
  if (!visible) {
    return (
      <Button
        variant="darkOverlay"
        size="sm"
        radius="full"
        onClick={() => onToggleVisible(true)}
        className="fixed right-5 bottom-5 z-40 px-3.5 py-2"
      >
        Show Controls
      </Button>
    );
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-stone-200 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md">
      <DeviceSwitcher value={device} onChange={onDeviceChange} />
      <ButtonLink
        href={`/editor/${projectId}`}
        variant="primary"
        size="sm"
        radius="full"
        className="px-4 font-semibold"
      >
        <Pencil className="h-3.5 w-3.5" />
        Return to Editor
      </ButtonLink>
      <IconButton
        variant="ghost"
        size="sm"
        className="rounded-full text-stone-400"
        onClick={() => onToggleVisible(false)}
        title="Hide preview toolbar"
        aria-label="Hide preview toolbar"
      >
        <EyeOff className="h-3.5 w-3.5" />
      </IconButton>
    </div>
  );
};
