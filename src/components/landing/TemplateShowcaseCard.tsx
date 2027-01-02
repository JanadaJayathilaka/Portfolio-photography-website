import Link from "next/link";
import type { TemplateDefinition } from "@/types";

interface TemplateShowcaseCardProps {
  readonly template: TemplateDefinition;
}

export const TemplateShowcaseCard = ({ template }: TemplateShowcaseCardProps) => {
  return (
    <Link
      href="/templates"
      className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-stone-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.previewImage}
          alt={template.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-sans text-base font-semibold text-stone-900">
            {template.name}
          </h3>
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: template.badgeColor }}
          />
        </div>
        <p className="mt-0.5 text-[11px] text-stone-500">{template.audience}</p>
      </div>
    </Link>
  );
};

