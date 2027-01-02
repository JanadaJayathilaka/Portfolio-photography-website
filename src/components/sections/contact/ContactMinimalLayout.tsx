"use client";

import type { ContactSection as ContactSectionModel } from "@/types";
import { Eyebrow } from "@/components/ui";

interface ContactMinimalLayoutProps {
  readonly content: ContactSectionModel["content"];
  readonly settings: ContactSectionModel["settings"];
  readonly editable: boolean;
}

export const ContactMinimalLayout = ({
  content,
  settings,
  editable,
}: ContactMinimalLayoutProps) => {
  return (
    <section id="contact" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
      <div className="mx-auto max-w-6xl border-t border-current/15 pt-12">
        <div className="grid grid-cols-1 gap-10 @lg:grid-cols-12">
          <div className="space-y-4 @lg:col-span-6">
            {content.eyebrow && <Eyebrow themed>{content.eyebrow}</Eyebrow>}
            <h2 className="website-heading text-3xl font-normal @md:text-4xl">
              {content.title}
            </h2>
            <p className="website-muted max-w-md text-sm leading-relaxed">
              {content.description}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 @lg:col-span-6 @lg:items-end @lg:text-right">
            <div className="space-y-2">
              {content.email && (
                <a
                  href={editable ? undefined : `mailto:${content.email}`}
                  className="website-heading block text-2xl underline-offset-4 hover:underline"
                >
                  {content.email}
                </a>
              )}
              {content.phone && (
                <p className="website-muted text-sm">{content.phone}</p>
              )}
              {content.location && (
                <p className="website-muted text-sm">{content.location}</p>
              )}
            </div>

            <div className="space-y-3">
              {settings.showAvailability && content.availabilityNote && (
                <p className="text-xs tracking-widest uppercase opacity-75">
                  {content.availabilityNote}
                </p>
              )}
              {settings.showSocialLinks && content.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-5 @lg:justify-end">
                  {content.socialLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={editable ? undefined : link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold tracking-[0.16em] uppercase underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

