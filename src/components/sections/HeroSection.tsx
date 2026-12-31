"use client";

import { ArrowRight } from "lucide-react";
import type { HeroSection as HeroSectionModel, WebsiteTheme } from "@/types";
import { getContrastTextColor } from "@/lib/theme/themeStyle";
import { ResolvedImage } from "./ResolvedImage";

interface HeroSectionProps {
  readonly section: HeroSectionModel;
  readonly theme: WebsiteTheme;
  readonly editable: boolean;
}

export function HeroSection({ section, theme, editable }: HeroSectionProps) {
  const { content, settings } = section;
  const buttonTextColor = getContrastTextColor(theme.primaryColor);

  const alignmentClass =
    settings.alignment === "left"
      ? "items-start text-left"
      : settings.alignment === "right"
        ? "items-end text-right"
        : "items-center text-center";

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (editable) {
      e.preventDefault();
    }
  };

  if (settings.variant === "split") {
    return (
      <section className="px-6 py-12 @md:px-12 @lg:px-16 @lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 @lg:grid-cols-12 @lg:gap-14">
          <div className="flex flex-col items-start gap-5 @lg:col-span-6">
            {content.eyebrow && (
              <p
                className="text-[11px] font-semibold tracking-[0.22em] uppercase"
                style={{ color: "var(--theme-accent)" }}
              >
                {content.eyebrow}
              </p>
            )}
            <h1 className="website-heading text-4xl leading-[1.1] font-normal tracking-tight @md:text-5xl @lg:text-6xl">
              {content.title}
            </h1>
            {content.subtitle && (
              <p className="website-muted max-w-lg text-base leading-relaxed @md:text-lg">
                {content.subtitle}
              </p>
            )}
            {content.buttonText && (
              <a
                href={content.buttonHref || "#gallery"}
                onClick={handleCtaClick}
                className="website-button mt-2 inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
                style={{ color: buttonTextColor }}
              >
                {content.buttonText}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <div className="@lg:col-span-6">
            <div className="website-image-frame aspect-[4/5] w-full overflow-hidden shadow-lg">
              <ResolvedImage image={content.image} fallbackLabel="Hero photo" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (settings.variant === "minimal") {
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
              {content.buttonText && (
                <a
                  href={content.buttonHref || "#gallery"}
                  onClick={handleCtaClick}
                  className="inline-flex items-center gap-2 border-b pb-1 text-xs font-semibold tracking-[0.16em] uppercase transition-opacity hover:opacity-70"
                  style={{ borderColor: "var(--theme-text)" }}
                >
                  {content.buttonText}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
          <div className="website-image-frame aspect-[16/9] w-full overflow-hidden">
            <ResolvedImage image={content.image} fallbackLabel="Hero photo" />
          </div>
        </div>
      </section>
    );
  }

  if (settings.variant === "editorial") {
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
              {content.buttonText && (
                <a
                  href={content.buttonHref || "#gallery"}
                  onClick={handleCtaClick}
                  className="website-button inline-flex items-center gap-3 px-8 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-opacity hover:opacity-85"
                  style={{ color: buttonTextColor }}
                >
                  {content.buttonText}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            <div className="order-1 @lg:order-2 @lg:col-span-7">
              <div className="website-image-frame relative aspect-[4/5] w-full overflow-hidden @md:aspect-[5/6]">
                <ResolvedImage image={content.image} fallbackLabel="Editorial hero" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // "centered" and "cinematic" full-bleed cover variants
  const isCinematic = settings.variant === "cinematic";
  const minHeightClass = settings.fullHeight
    ? "min-h-[540px] @md:min-h-[640px] @lg:min-h-[760px]"
    : "min-h-[420px] @md:min-h-[500px]";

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
        {content.buttonText && (
          <a
            href={content.buttonHref || "#gallery"}
            onClick={handleCtaClick}
            className="website-button mt-3 inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-90"
            style={{ color: buttonTextColor }}
          >
            {content.buttonText}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </section>
  );
}
