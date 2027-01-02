"use client";

import { ArrowRight, Eye } from "lucide-react";
import type { TemplateDefinition } from "@/types";
import { ColorSwatchGroup } from "@/components/common/ColorSwatchGroup";
import { Button, Chip } from "@/components/ui";

interface TemplateCardProps {
  readonly template: TemplateDefinition;
  readonly onPreview: (template: TemplateDefinition) => void;
  readonly onSelect: (template: TemplateDefinition) => void;
}

export const TemplateCard = ({
  template,
  onPreview,
  onSelect,
}: TemplateCardProps) => {
  const paletteColors = [
    template.theme.backgroundColor,
    template.theme.surfaceColor,
    template.theme.primaryColor,
    template.theme.accentColor,
  ];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.previewImage}
          alt={template.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute right-4 bottom-3.5 left-4 flex items-end justify-between text-white">
          <div>
            <Chip variant="glass">{template.audience}</Chip>
            <h2 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight">
              {template.name}
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-xs leading-relaxed text-stone-600">
          {template.description}
        </p>

        <div className="flex items-center justify-between border-y border-stone-100 py-3">
          <ColorSwatchGroup colors={paletteColors} />
          <span className="text-[11px] text-stone-500">
            {template.theme.headingFont} + {template.theme.bodyFont}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {template.sections.map((sec) => (
            <Chip key={sec.id}>{sec.label}</Chip>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-2">
          <Button
            variant="outline"
            size="md"
            radius="lg"
            className="border-stone-200 px-3 py-2.5"
            onClick={() => onPreview(template)}
          >
            <Eye className="h-3.5 w-3.5" />
            Live Preview
          </Button>
          <Button
            variant="primary"
            size="md"
            radius="lg"
            className="px-3 py-2.5"
            onClick={() => onSelect(template)}
          >
            Use Template
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
};
