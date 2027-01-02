"use client";

import type { TestimonialsSection as TestimonialsSectionModel } from "@/types";
import { SectionHeader } from "./SectionHeader";
import { TestimonialCard } from "./testimonials/TestimonialCard";

interface TestimonialsSectionProps {
  readonly section: TestimonialsSectionModel;
}

export const TestimonialsSection = ({ section }: TestimonialsSectionProps) => {
  const { content, settings } = section;

  const gridClassName =
    settings.variant === "featured"
      ? "mx-auto grid max-w-4xl grid-cols-1 gap-10 @md:grid-cols-2"
      : settings.variant === "minimal"
        ? "grid grid-cols-1 gap-10 border-t border-current/15 pt-10 @md:grid-cols-2"
        : "grid grid-cols-1 gap-6 @md:grid-cols-2 @lg:grid-cols-3";

  return (
    <section
      id="testimonials"
      className="website-surface px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          centered={settings.variant === "featured"}
        />

        <div className={gridClassName}>
          {content.items.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
              variant={settings.variant}
              showAvatars={settings.showAvatars}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
