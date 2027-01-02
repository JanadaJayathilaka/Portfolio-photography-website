"use client";

import type { ServicesSection as ServicesSectionModel } from "@/types";
import { SectionHeader } from "./SectionHeader";
import { ServiceListItem } from "./services/ServiceListItem";
import { ServiceCard } from "./services/ServiceCard";

interface ServicesSectionProps {
  readonly section: ServicesSectionModel;
}

export const ServicesSection = ({ section }: ServicesSectionProps) => {
  const { content, settings } = section;

  return (
    <section
      id="services"
      className="website-surface px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          subtitle={content.subtitle}
        />

        {settings.variant === "list" ? (
          <div className="divide-y divide-current/10 border-y border-current/10">
            {content.items.map((item) => (
              <ServiceListItem
                key={item.id}
                item={item}
                showPrices={settings.showPrices}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 @md:grid-cols-2 @lg:grid-cols-3">
            {content.items.map((item) => (
              <ServiceCard
                key={item.id}
                item={item}
                showPrices={settings.showPrices}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
