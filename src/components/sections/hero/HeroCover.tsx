"use client";

import type { HeroSection as HeroSectionModel } from "@/types";
import { ResolvedImage } from "../ResolvedImage";
import { HeroCtaLink } from "./HeroCtaLink";

interface HeroCoverProps {
  readonly content: HeroSectionModel["content"];
  readonly settings: HeroSectionModel["settings"];
  readonly buttonTextColor: string;
  readonly editable: boolean;
}

export const HeroCover = ({
  content,
  settings,
  buttonTextColor,
  editable,
}: HeroCoverProps) => {
  const isCinematic = settings.variant === "cinematic";
  const minHeightClass = settings.fullHeight
    ? "min-h-[540px] @md:min-h-[640px] @lg:min-h-[760px]"
    : "min-h-[420px] @md:min-h-[500px]";

  const alignmentClass =
    settings.alignment === "left"
      ? "items-start text-left"
      : settings.alignment === "right"
        ? "items-end text-right"
        : "items-center text-center";

  return (
    <section
      className={`relative flex w-full overflow-hidden ${minHeightClass} ${
        isCinematic ? "items-end" : "items-center"
      }`}
    >
      <div className="absolute inset-0">
        <ResolvedImage image={content.image} fallbackLabel="Cover photograph" />
        <div
          className="absolute inset-0"
          style={{
            background: isCinematic
              ? `linear-gradient(to top, rgba(0,0,0,${Math.min(0.88, settings.overlayOpacity + 0.35)}) 0%, rgba(0,0,0,${settings.overlayOpacity}) 55%, rgba(0,0,0,0.2) 100%)`
              : `rgba(0, 0, 0, ${settings.overlayOpacity})`,
          }}
        />
      </div>

      <div
        className={`relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-5 px-6 py-16 text-white @md:px-12 @lg:px-16 ${
          isCinematic ? "pb-16 @lg:pb-24" : ""
        } ${alignmentClass}`}
      >
        {content.eyebrow && (
          <p className="text-[11px] font-medium tracking-[0.28em] text-white/85 uppercase">
            {content.eyebrow}
          </p>
        )}
        <h1 className="website-heading max-w-3xl text-4xl leading-[1.08] font-normal tracking-tight text-white @md:text-5xl @lg:text-6xl">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="max-w-xl text-sm leading-relaxed text-white/85 @md:text-base">
            {content.subtitle}
          </p>
        )}
        <HeroCtaLink
          text={content.buttonText}
          href={content.buttonHref}
          editable={editable}
          textColor={buttonTextColor}
          className="mt-3 tracking-[0.18em]"
        />
      </div>
    </section>
  );
};

