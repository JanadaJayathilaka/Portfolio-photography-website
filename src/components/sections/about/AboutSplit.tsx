"use client";

import type { AboutSection as AboutSectionModel } from "@/types";
import { Eyebrow } from "@/components/ui";
import { ResolvedImage } from "../ResolvedImage";

interface AboutSplitProps {
  readonly content: AboutSectionModel["content"];
  readonly settings: AboutSectionModel["settings"];
}

export const AboutSplit = ({ content, settings }: AboutSplitProps) => {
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
          <div className="website-image-frame aspect-4/5 w-full overflow-hidden">
            <ResolvedImage
              image={content.image}
              fallbackLabel="Portrait photo"
            />
          </div>
        </div>

        <div
          className={`flex flex-col gap-5 @lg:col-span-7 ${
            imageFirst ? "@lg:order-2" : "@lg:order-1"
          }`}
        >
          {content.eyebrow && <Eyebrow themed>{content.eyebrow}</Eyebrow>}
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
};

