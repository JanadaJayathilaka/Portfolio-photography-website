"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ContactSection, ContactVariant, SocialLink } from "@/types";
import { useEditorStore } from "@/store/editorStore";
import {
  FieldGroup,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./FieldPrimitives";

interface ContactPropertiesProps {
  readonly section: ContactSection;
}

const CONTACT_VARIANTS: readonly { value: ContactVariant; label: string }[] = [
  { value: "split", label: "Split Info & Inquiry Form" },
  { value: "centered", label: "Centered Form" },
  { value: "minimal", label: "Minimal Direct Contact" },
];

export function ContactProperties({ section }: ContactPropertiesProps) {
  const updateSectionContent = useEditorStore((s) => s.updateSectionContent);
  const updateSectionSettings = useEditorStore((s) => s.updateSectionSettings);

  const socialLinks = section.content.socialLinks;

  const updateLink = (index: number, updates: Partial<SocialLink>) => {
    const next = socialLinks.map((link, idx) =>
      idx === index ? { ...link, ...updates } : link
    );
    updateSectionContent<"contact">(
      section.id,
      { socialLinks: next },
      `contact-social-${index}`
    );
  };

  const addLink = () => {
    updateSectionContent<"contact">(section.id, {
      socialLinks: [
        ...socialLinks,
        { platform: "instagram", label: "Instagram", url: "https://instagram.com" },
      ],
    });
  };

  const removeLink = (index: number) => {
    updateSectionContent<"contact">(section.id, {
      socialLinks: socialLinks.filter((_, idx) => idx !== index),
    });
  };

  return (
    <div className="space-y-5">
      <FieldGroup title="Copy">
        <TextField
          label="Eyebrow"
          value={section.content.eyebrow}
          onChange={(eyebrow) =>
            updateSectionContent<"contact">(section.id, { eyebrow }, `contact-eyebrow-${section.id}`)
          }
        />
        <TextField
          label="Heading"
          value={section.content.title}
          onChange={(title) =>
            updateSectionContent<"contact">(section.id, { title }, `contact-title-${section.id}`)
          }
        />
        <TextAreaField
          label="Description"
          rows={3}
          value={section.content.description}
          onChange={(description) =>
            updateSectionContent<"contact">(section.id, { description }, `contact-desc-${section.id}`)
          }
        />
      </FieldGroup>

      <FieldGroup title="Contact Details">
        <TextField
          label="Email"
          type="email"
          value={section.content.email}
          onChange={(email) =>
            updateSectionContent<"contact">(section.id, { email }, `contact-email-${section.id}`)
          }
        />
        <TextField
          label="Phone"
          value={section.content.phone}
          onChange={(phone) =>
            updateSectionContent<"contact">(section.id, { phone }, `contact-phone-${section.id}`)
          }
        />
        <TextField
          label="Location"
          value={section.content.location}
          onChange={(location) =>
            updateSectionContent<"contact">(section.id, { location }, `contact-loc-${section.id}`)
          }
        />
        <TextField
          label="Availability Note"
          value={section.content.availabilityNote}
          onChange={(availabilityNote) =>
            updateSectionContent<"contact">(
              section.id,
              { availabilityNote },
              `contact-avail-${section.id}`
            )
          }
        />
      </FieldGroup>

      <FieldGroup title="Social Links">
        <div className="space-y-2.5">
          {socialLinks.map((link, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-lg border border-stone-200 bg-stone-50/70 p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLink(idx, { label: e.target.value })}
                  placeholder="Label (e.g. Instagram)"
                  className="flex-1 rounded border border-stone-200 bg-white px-2 py-1 text-xs"
                />
                <button
                  type="button"
                  onClick={() => removeLink(idx)}
                  className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Remove social link"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="url"
                value={link.url}
                onChange={(e) => updateLink(idx, { url: e.target.value })}
                placeholder="https://..."
                className="w-full rounded border border-stone-200 bg-white px-2 py-1 text-xs text-stone-600"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addLink}
            className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-300 bg-stone-50 py-1.5 text-xs font-medium text-stone-700 hover:border-stone-900"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Social Link
          </button>
        </div>
      </FieldGroup>

      <FieldGroup title="Layout">
        <SelectField
          label="Layout Variant"
          value={section.settings.variant}
          options={CONTACT_VARIANTS}
          onChange={(variant) =>
            updateSectionSettings<"contact">(section.id, { variant })
          }
        />
        <ToggleField
          label="Show Availability Badge"
          checked={section.settings.showAvailability}
          onChange={(showAvailability) =>
            updateSectionSettings<"contact">(section.id, { showAvailability })
          }
        />
        <ToggleField
          label="Show Social Links"
          checked={section.settings.showSocialLinks}
          onChange={(showSocialLinks) =>
            updateSectionSettings<"contact">(section.id, { showSocialLinks })
          }
        />
      </FieldGroup>
    </div>
  );
}
