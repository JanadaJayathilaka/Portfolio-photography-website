import { Sparkles } from "lucide-react";
import { Eyebrow } from "@/components/ui";

export const TemplateGalleryHeader = () => {
  return (
    <div className="border-b border-stone-200 pb-8">
      <div className="max-w-2xl space-y-3">
        <Eyebrow className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Five Curated Starting Points
        </Eyebrow>
        <h1 className="font-sans text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          Choose a Photography Template
        </h1>
        <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
          Every template is powered by our shared responsive engine. Select a
          design to clone it into your browser&apos;s local workspace and
          customize every section, font, color, and photograph.
        </p>
      </div>
    </div>
  );
};
