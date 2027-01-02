"use client";

import type { DeviceViewport } from "@/types";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";
import { useEditorStore } from "@/store/editorStore";

function getCanvasMaxWidth(device: DeviceViewport): string {
  switch (device) {
    case "desktop":
      return "max-w-[1360px]";
    case "tablet":
      return "max-w-[768px]";
    case "mobile":
      return "max-w-[390px]";
  }
}

export const EditorCanvas = () => {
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
        className={`mx-auto w-full overflow-hidden bg-white transition-[max-width,border-radius,box-shadow,border-color] duration-300 ease-out will-change-[max-width] ${getCanvasMaxWidth(device)} ${
          isFramed
            ? "rounded-2xl border border-stone-800 shadow-2xl ring-3 ring-stone-800"
            : "rounded-lg border border-stone-300 shadow-lg ring-0 ring-transparent"
        }`}
      >
        <div
          aria-hidden={!isFramed}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isFramed
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-stone-200 bg-stone-900 px-4 py-1.5 text-[10px] font-medium tracking-wider text-stone-300 uppercase">
              <span>{isFramed ? `${device} preview` : "desktop preview"}</span>
              <span>{device === "mobile" ? "390px" : "768px"}</span>
            </div>
          </div>
        </div>

        <WebsiteRenderer
          website={website}
          editable
          selectedSectionId={selectedSectionId}
          onSelectSection={(id) => selectSection(id)}
        />
      </div>
    </div>
  );
};
