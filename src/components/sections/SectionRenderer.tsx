"use client";

import type { WebsiteSection, WebsiteTheme } from "@/types";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { GallerySection } from "./GallerySection";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { TestimonialsSection } from "./TestimonialsSection";

interface SectionRendererProps {
  readonly section: WebsiteSection;
  readonly theme: WebsiteTheme;
  readonly editable: boolean;
  readonly isSelected?: boolean;
  readonly onSelect?: (sectionId: string) => void;
}

/**
 * Shared section dispatcher used identically by the visual editor and preview mode.
 * Handles keyboard-accessible section selection in edit mode and graceful fallback
 * for any unknown section types.
 */
export const SectionRenderer = ({
  section,
  theme,
  editable,
  isSelected = false,
  onSelect,
}: SectionRendererProps) => {
  const renderContent = () => {
    switch (section.type) {
      case "hero":
        return (
          <HeroSection section={section} theme={theme} editable={editable} />
        );
      case "about":
        return <AboutSection section={section} />;
      case "gallery":
        return <GallerySection section={section} editable={editable} />;
      case "services":
        return <ServicesSection section={section} />;
      case "testimonials":
        return <TestimonialsSection section={section} />;
      case "contact":
        return (
          <ContactSection section={section} theme={theme} editable={editable} />
        );
      default: {
        const exhaustive: never = section;
        void exhaustive;
        return (
          <div className="p-8 text-center text-sm opacity-60">
            Unsupported section type.
          </div>
        );
      }
    }
  };

  if (!editable) {
    return <div>{renderContent()}</div>;
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Select ${section.label} section`}
      aria-pressed={isSelected}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(section.id);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(section.id);
        }
      }}
      className={`group relative cursor-pointer transition-all outline-none ${
        isSelected
          ? "ring-2 ring-blue-500 ring-inset"
          : "hover:ring-2 hover:ring-blue-400/50 hover:ring-inset focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset"
      }`}
    >
      <div
        className={`pointer-events-none absolute top-3 left-3 z-20 rounded px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase shadow-sm transition-opacity ${
          isSelected
            ? "bg-blue-600 text-white opacity-100"
            : "bg-stone-900/85 text-white opacity-0 group-hover:opacity-100"
        }`}
      >
        {section.label}
      </div>
      <div className="pointer-events-none select-none">{renderContent()}</div>
    </div>
  );
};
