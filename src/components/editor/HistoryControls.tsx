"use client";

import { Redo2, Undo2 } from "lucide-react";
import { IconButton } from "@/components/ui";

interface HistoryControlsProps {
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
}

export const HistoryControls = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: HistoryControlsProps) => {
  return (
    <div className="flex items-center rounded-md border border-stone-200 bg-stone-50 p-0.5">
      <IconButton
        variant="ghost"
        size="sm"
        className="rounded text-stone-700 hover:bg-white"
        onClick={onUndo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
        aria-label="Undo"
      >
        <Undo2 className="h-3.5 w-3.5" />
      </IconButton>
      <IconButton
        variant="ghost"
        size="sm"
        className="rounded text-stone-700 hover:bg-white"
        onClick={onRedo}
        disabled={!canRedo}
        title="Redo (Ctrl+Y)"
        aria-label="Redo"
      >
        <Redo2 className="h-3.5 w-3.5" />
      </IconButton>
    </div>
  );
};
