import { Check } from "lucide-react";
import type { ServiceItem } from "@/types";

interface ServiceListItemProps {
  readonly item: ServiceItem;
  readonly showPrices: boolean;
}

export const ServiceListItem = ({ item, showPrices }: ServiceListItemProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 py-8 @md:grid-cols-12 @md:items-baseline">
      <div className="@md:col-span-4">
        <h3 className="website-heading text-2xl font-normal">{item.title}</h3>
        {showPrices && item.price && (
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
  );
};

