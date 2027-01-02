"use client";

import { Check } from "lucide-react";
import type { ServiceItem } from "@/types";
import { ResolvedImage } from "../ResolvedImage";

interface ServiceCardProps {
  readonly item: ServiceItem;
  readonly showPrices: boolean;
}

export const ServiceCard = ({ item, showPrices }: ServiceCardProps) => {
  return (
    <article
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
          <h3 className="website-heading text-xl font-normal">{item.title}</h3>
          {showPrices && item.price && (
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
  );
};

