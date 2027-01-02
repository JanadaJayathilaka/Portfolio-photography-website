"use client";

import type { HeroSection as HeroSectionModel } from "@/types";
import { ResolvedImage } from "../ResolvedImage";
import { HeroCtaLink } from "./HeroCtaLink";

interface HeroMinimalProps {
  readonly content: HeroSectionModel["content"];
  readonly editable: boolean;
}

export const HeroMinimal = ({ content, editable }: HeroMinimalProps) => {
  return (
    <section className="px-6 pt-12 pb-16 @md:px-12 @lg:px-16 @lg:pt-16 @lg:pb-24">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="grid grid-cols-1 items-end gap-6 @lg:grid-cols-12">
          <div className="space-y-3 @lg:col-span-8">
            {content.eyebrow && (
              <p className="website-muted text-[11px] font-medium tracking-[0.22em] uppercase">
                {content.eyebrow}
              </p>
            )}
            <h1 className="website-heading text-4xl leading-[1.06] font-medium tracking-tight @md:text-5xl @lg:text-6xl">
              {content.title}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-5 @lg:col-span-4 @lg:items-end @lg:text-right">
            {content.subtitle && (
              <p className="website-muted text-sm leading-relaxed">
                {content.subtitle}
              </p>
            )}
            <HeroCtaLink
              text={content.buttonText}
              href={content.buttonHref}
              editable={editable}
              variant="underline"
            />
          </div>
        </div>
        <div className="website-image-frame aspect-[16/9] w-full overflow-hidden">
          <ResolvedImage image={content.image} fallbackLabel="Hero photo" />
        </div>
      </div>
    </section>
  );
};

