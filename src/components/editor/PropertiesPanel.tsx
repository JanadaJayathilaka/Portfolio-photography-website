"use client";

import { Palette, SlidersHorizontal } from "lucide-react";
import type { WebsiteSection } from "@/types";
import { AboutProperties } from "@/components/properties/AboutProperties";
import { ContactProperties } from "@/components/properties/ContactProperties";
import { TextField } from "@/components/properties/FieldPrimitives";
import { GalleryProperties } from "@/components/properties/GalleryProperties";
import { HeroProperties } from "@/components/properties/HeroProperties";
import { ServicesProperties } from "@/components/properties/ServicesProperties";
import { TestimonialsProperties } from "@/components/properties/TestimonialsProperties";
import { ThemeProperties } from "@/components/properties/ThemeProperties";
import { useEditorStore } from "@/store/editorStore";

function renderSectionInspector(section: WebsiteSection) {
  switch (section.type) {
    case "hero":
      return <HeroProperties section={section} />;
    case "about":
      return <AboutProperties section={section} />;
    case "gallery":
      return <GalleryProperties section={section} />;
    case "services":
      return <ServicesProperties section={section} />;
    case "testimonials":
      return <TestimonialsProperties section={section} />;
    case "contact":
      return <ContactProperties section={section} />;
    default: {
      const exhaustive: never = section;
      void exhaustive;
      return null;
    }
  }
}

export const PropertiesPanel = () => {
  const website = useEditorStore((s) => s.website);
  const selectedSectionId = useEditorStore((s) => s.selectedSectionId);
  const inspectorMode = useEditorStore((s) => s.inspectorMode);
  const updateSectionLabel = useEditorStore((s) => s.updateSectionLabel);

  if (!website) return null;

  const selectedSection =
    website.sections.find((s) => s.id === selectedSectionId) ?? null;

  const showTheme = inspectorMode === "theme" || !selectedSection;

  return (
    <aside className="flex h-full w-80 shrink-0 flex-col border-l border-stone-200 bg-white">
      <div className="flex items-center gap-2 border-b border-stone-200 px-4 py-3.5">
        {showTheme ? (
          <>
            <Palette className="h-4 w-4 text-stone-600" />
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-stone-900 uppercase">
                Theme & Brand
              </h3>
              <p className="text-[11px] text-stone-500">
                Colors, typography, and studio identity
              </p>
            </div>
          </>
        ) : (
          <>
            <SlidersHorizontal className="h-4 w-4 text-stone-600" />
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-stone-900 uppercase">
                {selectedSection.label} Settings
              </h3>
              <p className="text-[11px] text-stone-500">
                Editing {selectedSection.type} section
              </p>
            </div>
          </>
        )}
      </div>

      <div className="editor-scroll flex-1 overflow-y-auto p-4">
        {showTheme ? (
          <ThemeProperties />
        ) : (
          <div className="space-y-5">
            <div className="border-b border-stone-200 pb-4">
              <TextField
                label="Section Navigation Label"
                value={selectedSection.label}
                onChange={(label) =>
                  updateSectionLabel(selectedSection.id, label)
                }
              />
            </div>
            {renderSectionInspector(selectedSection)}
          </div>
        )}
      </div>
    </aside>
  );
};
