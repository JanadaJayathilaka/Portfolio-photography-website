"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import type { ContactSection as ContactSectionModel } from "@/types";
import { Eyebrow } from "@/components/ui";

interface ContactDetailsListProps {
  readonly content: ContactSectionModel["content"];
  readonly settings: ContactSectionModel["settings"];
  readonly editable: boolean;
  readonly isCentered: boolean;
}

export const ContactDetailsList = ({
  content,
  settings,
  editable,
  isCentered,
}: ContactDetailsListProps) => {
  return (
    <div className={`space-y-5 ${isCentered ? "w-full" : "@lg:col-span-5"}`}>
      {content.eyebrow && <Eyebrow themed>{content.eyebrow}</Eyebrow>}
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
  );
};

