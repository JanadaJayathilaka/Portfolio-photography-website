"use client";

import { Check } from "lucide-react";
import type { ServicesSection as ServicesSectionModel } from "@/types";
import { ResolvedImage } from "./ResolvedImage";

interface ServicesSectionProps {
  readonly section: ServicesSectionModel;
}

export function ServicesSection({ section }: ServicesSectionProps) {
  const { content, settings } = section;

  return (
    <section
      id="services"
      className="website-surface px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-3">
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
          {content.subtitle && (
            <p className="website-muted text-sm leading-relaxed @md:text-base">
              {content.subtitle}
            </p>
          )}
        </div>

        {settings.variant === "list" ? (
          <div className="divide-y divide-current/10 border-y border-current/10">
            {content.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-4 py-8 @md:grid-cols-12 @md:items-baseline"
              >
                <div className="@md:col-span-4">
                  <h3 className="website-heading text-2xl font-normal">
                    {item.title}
                  </h3>
                  {settings.showPrices && item.price && (
                    <p
                      className="mt-1 text-sm font-semibold"
                      style={{ color: "var(--theme-primary)" }}
                    >
                      {item.price}
                    </p>
                  )}
                </div>
                <div className="space-y-3 @md:col-span-8">
                  <p className="website-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                  {item.features.length > 0 && (
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="inline-flex items-center gap-1.5">
                          <Check
                            className="h-3.5 w-3.5"
                            style={{ color: "var(--theme-accent)" }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 @md:grid-cols-2 @lg:grid-cols-3">
            {content.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden border border-current/10"
                style={{
                  backgroundColor: "var(--theme-background)",
                  borderRadius: "var(--theme-radius-md)",
                }}
              >
                {item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResolvedImage image={item.image} />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="website-heading text-xl font-normal">
                      {item.title}
                    </h3>
                    {settings.showPrices && item.price && (
                      <span
                        className="shrink-0 text-sm font-semibold"
                        style={{ color: "var(--theme-primary)" }}
                      >
                        {item.price}
                      </span>
                    )}
                  </div>
                  <p className="website-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                  {item.features.length > 0 && (
                    <ul className="mt-auto space-y-2 border-t border-current/10 pt-4 text-xs">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--theme-accent)" }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
