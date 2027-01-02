"use client";

import type {
  ContactSection as ContactSectionModel,
  WebsiteTheme,
} from "@/types";
import { getContrastTextColor } from "@/lib/theme/themeStyle";
import { ContactMinimalLayout } from "./contact/ContactMinimalLayout";
import { ContactDetailsList } from "./contact/ContactDetailsList";
import { ContactInquiryForm } from "./contact/ContactInquiryForm";

interface ContactSectionProps {
  readonly section: ContactSectionModel;
  readonly theme: WebsiteTheme;
  readonly editable: boolean;
}

export const ContactSection = ({
  section,
  theme,
  editable,
}: ContactSectionProps) => {
  const { content, settings } = section;
  const buttonTextColor = getContrastTextColor(theme.primaryColor);

  if (settings.variant === "minimal") {
    return (
      <ContactMinimalLayout
        content={content}
        settings={settings}
        editable={editable}
      />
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
        <ContactDetailsList
          content={content}
          settings={settings}
          editable={editable}
          isCentered={isCentered}
        />
        <ContactInquiryForm
          editable={editable}
          buttonTextColor={buttonTextColor}
          isCentered={isCentered}
        />
      </div>
    </section>
  );
};
