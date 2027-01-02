"use client";

import type { AboutSection as AboutSectionModel } from "@/types";
import { Eyebrow } from "@/components/ui";
import { ResolvedImage } from "../ResolvedImage";

interface AboutCenteredProps {
  readonly content: AboutSectionModel["content"];
  readonly showSignature: boolean;
}

export const AboutCentered = ({ content, showSignature }: AboutCenteredProps) => {
  return (
    <section id="about" className="px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        {content.eyebrow && <Eyebrow themed>{content.eyebrow}</Eyebrow>}
        <h2 className="website-heading text-3xl leading-tight font-normal @md:text-4xl">
          {content.title}
        </h2>
        {content.image && (
          <div className="website-image-frame my-4 aspect-4/3 w-full max-w-xl overflow-hidden">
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
        {showSignature && content.signature && (
          <p className="website-heading mt-2 text-2xl italic opacity-80">
            {content.signature}
          </p>
        )}
      </div>
    </section>
  );
};

