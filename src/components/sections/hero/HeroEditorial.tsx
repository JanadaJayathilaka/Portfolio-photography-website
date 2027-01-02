"use client";

import type { HeroSection as HeroSectionModel } from "@/types";
import { ResolvedImage } from "../ResolvedImage";
import { HeroCtaLink } from "./HeroCtaLink";

interface HeroEditorialProps {
  readonly content: HeroSectionModel["content"];
  readonly buttonTextColor: string;
  readonly editable: boolean;
}

export const HeroEditorial = ({
  content,
  buttonTextColor,
  editable,
}: HeroEditorialProps) => {
  return (
    <section className="px-6 py-10 @md:px-12 @lg:px-16 @lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-center">
          <div className="order-2 flex flex-col items-start gap-6 @lg:order-1 @lg:col-span-5">
            {content.eyebrow && (
              <span
                className="border-t pt-3 text-[11px] font-medium tracking-[0.26em] uppercase"
                style={{
                  borderColor: "var(--theme-accent)",
                  color: "var(--theme-accent)",
                }}
              >
                {content.eyebrow}
              </span>
            )}
            <h1 className="website-heading text-5xl leading-[1.02] font-normal tracking-tight @md:text-6xl">
              {content.title}
            </h1>
            {content.subtitle && (
              <p className="website-muted text-sm leading-relaxed @md:text-base">
                {content.subtitle}
              </p>
            )}
            <HeroCtaLink
              text={content.buttonText}
              href={content.buttonHref}
              editable={editable}
              textColor={buttonTextColor}
              className="gap-3 px-8 text-[11px] tracking-[0.2em] hover:opacity-85"
            />
          </div>
          <div className="order-1 @lg:order-2 @lg:col-span-7">
            <div className="website-image-frame relative aspect-[4/5] w-full overflow-hidden @md:aspect-[5/6]">
              <ResolvedImage
                image={content.image}
                fallbackLabel="Editorial hero"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

