"use client";

import type { Website } from "@/types";
import { buildThemeCssVariables } from "@/lib/theme/themeStyle";
import { SectionRenderer } from "./SectionRenderer";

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
export function WebsiteRenderer({
  website,
  editable = false,
  selectedSectionId = null,
  onSelectSection,
}: WebsiteRendererProps) {
  const themeStyle = buildThemeCssVariables(website.theme);
  const visibleSections = website.sections.filter((s) => s.visible);

  const navLinks = visibleSections.filter((s) => s.type !== "hero");

  return (
    <div
      className="website-preview @container min-h-full w-full transition-colors duration-200"
      style={themeStyle}
    >
      {/* Top Portfolio Navigation Bar */}
      <header className="border-b border-current/10 px-6 py-5 @md:px-12 @lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span className="website-heading text-lg font-medium tracking-wide @md:text-xl">
            {website.photographerName || website.name}
          </span>
          <nav
            aria-label="Portfolio sections"
            className="hidden items-center gap-6 @md:flex"
          >
            {navLinks.map((sec) => (
              <a
                key={sec.id}
                href={editable ? undefined : `#${sec.type}`}
                onClick={(e) => {
                  if (editable) {
                    e.preventDefault();
                    onSelectSection?.(sec.id);
                  }
                }}
                className="website-muted text-xs font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-100"
              >
                {sec.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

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

      {/* Portfolio Footer */}
      <footer className="border-t border-current/10 px-6 py-10 @md:px-12 @lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center @sm:flex-row @sm:text-left">
          <span className="website-heading text-sm">
            {website.photographerName || website.name}
          </span>
          <span className="website-muted text-xs">
            © {new Date().getFullYear()} All rights reserved · Built with Lumina
          </span>
        </div>
      </footer>
    </div>
  );
}
