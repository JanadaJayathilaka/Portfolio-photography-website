"use client";

import type { HeroSection as HeroSectionModel } from "@/types";
import { Eyebrow } from "@/components/ui";
import { ResolvedImage } from "../ResolvedImage";
import { HeroCtaLink } from "./HeroCtaLink";

interface HeroSplitProps {
  readonly content: HeroSectionModel["content"];
  readonly buttonTextColor: string;
  readonly editable: boolean;
}

export const HeroSplit = ({
  content,
  buttonTextColor,
  editable,
}: HeroSplitProps) => {
  return (
    <section className="px-6 py-12 @md:px-12 @lg:px-16 @lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 @lg:grid-cols-12 @lg:gap-14">
        <div className="flex flex-col items-start gap-5 @lg:col-span-6">
          {content.eyebrow && (
            <Eyebrow themed className="tracking-[0.22em]">
              {content.eyebrow}
            </Eyebrow>
          )}
          <h1 className="website-heading text-4xl leading-[1.1] font-normal tracking-tight @md:text-5xl @lg:text-6xl">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="website-muted max-w-lg text-base leading-relaxed @md:text-lg">
              {content.subtitle}
            </p>
          )}
          <HeroCtaLink
            text={content.buttonText}
            href={content.buttonHref}
            editable={editable}
            textColor={buttonTextColor}
            className="mt-2"
          />
        </div>
        <div className="@lg:col-span-6">
          <div className="website-image-frame aspect-[4/5] w-full overflow-hidden shadow-lg">
            <ResolvedImage image={content.image} fallbackLabel="Hero photo" />
          </div>
        </div>
      </div>
    </section>
  );
};

