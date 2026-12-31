"use client";

import type { DeviceViewport } from "@/types";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";
import { useEditorStore } from "@/store/editorStore";

function getCanvasWidthStyle(device: DeviceViewport): string {
  switch (device) {
    case "desktop":
      return "w-full max-w-[1360px]";
    case "tablet":
      return "w-[768px] max-w-full";
    case "mobile":
      return "w-[390px] max-w-full";
  }
}

export function EditorCanvas() {
  const website = useEditorStore((s) => s.website);
  const device = useEditorStore((s) => s.device);
  const selectedSectionId = useEditorStore((s) => s.selectedSectionId);
  const selectSection = useEditorStore((s) => s.selectSection);

  if (!website) return null;

  const isFramed = device !== "desktop";

  return (
    <div
      className="editor-scroll relative flex-1 overflow-auto bg-stone-200/80 p-4 md:p-6"
      onClick={() => selectSection(null)}
    >
      <div
        className={`mx-auto transition-all duration-300 ${getCanvasWidthStyle(device)} ${
          isFramed
            ? "overflow-hidden rounded-2xl border-4 border-stone-800 bg-white shadow-2xl"
            : "overflow-hidden rounded-lg border border-stone-300 bg-white shadow-lg"
        }`}
      >
        {isFramed && (
          <div className="flex items-center justify-between border-b border-stone-200 bg-stone-900 px-4 py-1.5 text-[10px] font-medium tracking-wider text-stone-300 uppercase">
            <span>{device} preview</span>
            <span>{device === "tablet" ? "768px" : "390px"}</span>
          </div>
        )}

        <WebsiteRenderer
          website={website}
          editable
          selectedSectionId={selectedSectionId}
          onSelectSection={(id) => selectSection(id)}
        />
      </div>
    </div>
  );
}
