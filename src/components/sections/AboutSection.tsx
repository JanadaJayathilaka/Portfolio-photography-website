"use client";

import type { AboutSection as AboutSectionModel } from "@/types";
import { ResolvedImage } from "./ResolvedImage";

interface AboutSectionProps {
  readonly section: AboutSectionModel;
}

export function AboutSection({ section }: AboutSectionProps) {
  const { content, settings } = section;

  if (settings.variant === "centered") {
    return (
      <section id="about" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          {content.eyebrow && (
            <p
              className="text-[11px] font-semibold tracking-[0.24em] uppercase"
              style={{ color: "var(--theme-accent)" }}
            >
              {content.eyebrow}
            </p>
          )}
          <h2 className="website-heading text-3xl leading-tight font-normal @md:text-4xl">
            {content.title}
          </h2>
          {content.image && (
            <div className="website-image-frame my-4 aspect-[4/3] w-full max-w-xl overflow-hidden">
              <ResolvedImage image={content.image} fallbackLabel="About photo" />
            </div>
          )}
          <p className="website-muted text-base leading-relaxed">
            {content.description}
          </p>
          {content.secondaryDescription && (
            <p className="website-muted text-sm leading-relaxed opacity-90">
              {content.secondaryDescription}
            </p>
          )}
          {settings.showSignature && content.signature && (
            <p className="website-heading mt-2 text-2xl italic opacity-80">
              {content.signature}
            </p>
          )}
        </div>
      </section>
    );
  }

  const imageFirst = settings.variant === "split-left";
  const isEditorial = settings.variant === "editorial";

  return (
    <section
      id="about"
      className={`px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24 ${
        isEditorial ? "website-surface" : ""
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 @lg:grid-cols-12 @lg:gap-16">
        <div
          className={`@lg:col-span-5 ${
            imageFirst ? "@lg:order-1" : "@lg:order-2"
          }`}
        >
          <div className="website-image-frame aspect-[4/5] w-full overflow-hidden">
            <ResolvedImage image={content.image} fallbackLabel="Portrait photo" />
          </div>
        </div>

        <div
          className={`flex flex-col gap-5 @lg:col-span-7 ${
            imageFirst ? "@lg:order-2" : "@lg:order-1"
          }`}
        >
          {content.eyebrow && (
            <p
              className="text-[11px] font-semibold tracking-[0.24em] uppercase"
              style={{ color: "var(--theme-accent)" }}
            >
              {content.eyebrow}
            </p>
          )}
          <h2 className="website-heading text-3xl leading-[1.15] font-normal @md:text-4xl @lg:text-5xl">
            {content.title}
          </h2>
          <p className="website-muted text-base leading-relaxed">
            {content.description}
          </p>
          {content.secondaryDescription && (
            <p className="website-muted text-sm leading-relaxed">
              {content.secondaryDescription}
            </p>
          )}
          {settings.showSignature && content.signature && (
            <p
              className="website-heading mt-3 text-2xl italic"
              style={{ color: "var(--theme-primary)" }}
            >
              — {content.signature}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
