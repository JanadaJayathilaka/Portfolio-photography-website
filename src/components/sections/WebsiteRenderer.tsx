"use client";

import type { Website } from "@/types";
import { buildThemeCssVariables } from "@/lib/theme/themeStyle";
import { SectionRenderer } from "./SectionRenderer";
import { PortfolioHeader } from "./PortfolioHeader";
import { PortfolioFooter } from "./PortfolioFooter";

interface WebsiteRendererProps {
  readonly website: Website;
  readonly editable?: boolean;
  readonly selectedSectionId?: string | null;
  readonly onSelectSection?: (sectionId: string) => void;
}

/**
 * Single shared website rendering engine for both Editor Canvas and Preview Mode.
 * Uses CSS container queries (@container) so responsive layouts adapt naturally
 * to desktop, tablet, and mobile preview viewports.
 */
export const WebsiteRenderer = ({
  website,
  editable = false,
  selectedSectionId = null,
  onSelectSection,
}: WebsiteRendererProps) => {
  const themeStyle = buildThemeCssVariables(website.theme);
  const visibleSections = website.sections.filter((s) => s.visible);
  const navLinks = visibleSections.filter((s) => s.type !== "hero");
  const brandName = website.photographerName || website.name;

  return (
    <div
      className="website-preview @container min-h-full w-full transition-colors duration-200"
      style={themeStyle}
    >
      <PortfolioHeader
        brandName={brandName}
        navLinks={navLinks}
        editable={editable}
        onSelectSection={onSelectSection}
      />

      <main>
        {visibleSections.length === 0 ? (
          <div className="flex min-h-[380px] flex-col items-center justify-center p-12 text-center">
            <p className="website-heading text-2xl">All sections are hidden</p>
            <p className="website-muted mt-2 max-w-sm text-sm">
              Enable or add a section from the sidebar to see your photography
              website take shape.
            </p>
          </div>
        ) : (
          visibleSections.map((section) => (
            <SectionRenderer
              key={section.id}
              section={section}
              theme={website.theme}
              editable={editable}
              isSelected={selectedSectionId === section.id}
              onSelect={onSelectSection}
            />
          ))
        )}
      </main>

      <PortfolioFooter brandName={brandName} />
    </div>
  );
};
