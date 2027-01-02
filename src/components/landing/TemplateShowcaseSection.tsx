import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TemplateDefinition } from "@/types";
import { Eyebrow } from "@/components/ui";
import { TemplateShowcaseCard } from "./TemplateShowcaseCard";

interface TemplateShowcaseSectionProps {
  readonly templates: readonly TemplateDefinition[];
}

export const TemplateShowcaseSection = ({
  templates,
}: TemplateShowcaseSectionProps) => {
  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Curated Collection</Eyebrow>
            <h2 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Five Distinct Photography Aesthetics
            </h2>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-900 uppercase hover:underline"
          >
            Explore All Templates
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {templates.map((tpl) => (
            <TemplateShowcaseCard key={tpl.id} template={tpl} />
          ))}
        </div>
      </div>
    </section>
  );
};
