"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import type { ContactSection as ContactSectionModel, WebsiteTheme } from "@/types";
import { getContrastTextColor } from "@/lib/theme/themeStyle";

interface ContactSectionProps {
  readonly section: ContactSectionModel;
  readonly theme: WebsiteTheme;
  readonly editable: boolean;
}

export function ContactSection({ section, theme, editable }: ContactSectionProps) {
  const { content, settings } = section;
  const [submitted, setSubmitted] = useState(false);
  const buttonTextColor = getContrastTextColor(theme.primaryColor);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editable) return;
    setSubmitted(true);
  };

  if (settings.variant === "minimal") {
    return (
      <section id="contact" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
        <div className="mx-auto max-w-6xl border-t border-current/15 pt-12">
          <div className="grid grid-cols-1 gap-10 @lg:grid-cols-12">
            <div className="space-y-4 @lg:col-span-6">
              {content.eyebrow && (
                <p
                  className="text-[11px] font-semibold tracking-[0.24em] uppercase"
                  style={{ color: "var(--theme-accent)" }}
                >
                  {content.eyebrow}
                </p>
              )}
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
  }

  const isCentered = settings.variant === "centered";

  return (
    <section id="contact" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
      <div
        className={`mx-auto max-w-6xl ${
          isCentered
            ? "flex max-w-2xl flex-col items-center gap-10 text-center"
            : "grid grid-cols-1 gap-12 @lg:grid-cols-12"
        }`}
      >
        <div
          className={`space-y-5 ${isCentered ? "w-full" : "@lg:col-span-5"}`}
        >
          {content.eyebrow && (
            <p
              className="text-[11px] font-semibold tracking-[0.24em] uppercase"
              style={{ color: "var(--theme-accent)" }}
            >
              {content.eyebrow}
            </p>
          )}
          <h2 className="website-heading text-3xl leading-tight font-normal @md:text-4xl">
            {content.title}
          </h2>
          <p className="website-muted text-sm leading-relaxed @md:text-base">
            {content.description}
          </p>

          <div
            className={`space-y-3 pt-2 text-sm ${
              isCentered ? "flex flex-col items-center" : ""
            }`}
          >
            {content.email && (
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 opacity-60" />
                <span>{content.email}</span>
              </div>
            )}
            {content.phone && (
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 opacity-60" />
                <span>{content.phone}</span>
              </div>
            )}
            {content.location && (
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 opacity-60" />
                <span>{content.location}</span>
              </div>
            )}
          </div>

          {settings.showAvailability && content.availabilityNote && (
            <p
              className="inline-block border px-3.5 py-1.5 text-xs"
              style={{
                borderColor: "var(--theme-accent)",
                color: "var(--theme-accent)",
                borderRadius: "var(--theme-radius-sm)",
              }}
            >
              {content.availabilityNote}
            </p>
          )}

          {settings.showSocialLinks && content.socialLinks.length > 0 && (
            <div
              className={`flex flex-wrap gap-5 pt-2 ${
                isCentered ? "justify-center" : ""
              }`}
            >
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

        <div
          className={`website-card w-full p-7 @md:p-9 ${
            isCentered ? "text-left" : "@lg:col-span-7"
          }`}
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2
                className="h-9 w-9"
                style={{ color: "var(--theme-primary)" }}
              />
              <h3 className="website-heading text-2xl">Inquiry Preview Sent</h3>
              <p className="website-muted max-w-sm text-sm">
                This is a live preview of your contact form. Visitors will see a
                confirmation like this after reaching out.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-semibold tracking-wider uppercase underline"
              >
                Reset form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2">
                <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
                  <span>Your Name</span>
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    disabled={editable}
                    className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
                    style={{ borderRadius: "var(--theme-radius-sm)" }}
                  />
                </label>
                <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
                  <span>Email Address</span>
                  <input
                    type="email"
                    placeholder="alex@example.com"
                    disabled={editable}
                    className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
                    style={{ borderRadius: "var(--theme-radius-sm)" }}
                  />
                </label>
              </div>
              <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
                <span>Tell Me About Your Shoot</span>
                <textarea
                  rows={4}
                  placeholder="Preferred dates, location, and vision..."
                  disabled={editable}
                  className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
                  style={{ borderRadius: "var(--theme-radius-sm)" }}
                />
              </label>
              <button
                type="submit"
                disabled={editable}
                className="website-button w-full px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-90 disabled:cursor-default"
                style={{ color: buttonTextColor }}
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
