import type { TemplateDefinition } from "@/types";

interface HeroCollageProps {
  readonly templates: readonly TemplateDefinition[];
}

export const HeroCollage = ({ templates }: HeroCollageProps) => {
  return (
    <div className="lg:col-span-6">
      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        <div className="col-span-7 overflow-hidden rounded-2xl bg-stone-200 shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={templates[0].previewImage}
            alt="Elegant Wedding photography template"
            className="aspect-[4/5] h-full w-full object-cover"
          />
        </div>
        <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
          <div className="overflow-hidden rounded-2xl bg-stone-900 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={templates[1].previewImage}
              alt="Cinematic Portfolio photography template"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-2xl bg-stone-200 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={templates[3].previewImage}
              alt="Luxury Editorial photography template"
              className="aspect-[4/4] h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

