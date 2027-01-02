"use client";

import type { WebsiteSection } from "@/types";

interface PortfolioHeaderProps {
  readonly brandName: string;
  readonly navLinks: readonly WebsiteSection[];
  readonly editable: boolean;
  readonly onSelectSection?: (sectionId: string) => void;
}

export const PortfolioHeader = ({
  brandName,
  navLinks,
  editable,
  onSelectSection,
}: PortfolioHeaderProps) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: WebsiteSection
  ) => {
    e.preventDefault();
    if (editable) {
      onSelectSection?.(section.id);
      return;
    }

    const previewRoot = e.currentTarget.closest(".website-preview");
    const target =
      previewRoot?.querySelector<HTMLElement>(`#${section.type}`) ??
      document.getElementById(section.type);

    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="border-b border-current/10 px-6 py-5 @md:px-12 @lg:px-16">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <span className="website-heading text-lg font-medium tracking-wide @md:text-xl">
          {brandName}
        </span>
        <nav
          aria-label="Portfolio sections"
          className="hidden items-center gap-6 @md:flex"
        >
          {navLinks.map((sec) => (
            <a
              key={sec.id}
              href={editable ? undefined : `#${sec.type}`}
              onClick={(e) => handleLinkClick(e, sec)}
              className="website-muted text-xs font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-100"
            >
              {sec.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
