"use client";

import { Layers, Palette } from "lucide-react";
import { SelectablePill } from "@/components/ui";

interface InspectorModeTabsProps {
  readonly mode: "section" | "theme";
  readonly onChange: (mode: "section" | "theme") => void;
}

export const InspectorModeTabs = ({ mode, onChange }: InspectorModeTabsProps) => {
  return (
    <div className="grid grid-cols-2 gap-1 border-b border-stone-200 bg-white p-2.5">
      <SelectablePill
        variant="tab"
        active={mode === "section"}
        onClick={() => onChange("section")}
      >
        <Layers className="h-3.5 w-3.5" />
        Sections
      </SelectablePill>
      <SelectablePill
        variant="tab"
        active={mode === "theme"}
        onClick={() => onChange("theme")}
      >
        <Palette className="h-3.5 w-3.5" />
        Theme
      </SelectablePill>
    </div>
  );
};
