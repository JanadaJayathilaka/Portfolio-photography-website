"use client";

import type { AboutSection as AboutSectionModel } from "@/types";
import { AboutCentered } from "./about/AboutCentered";
import { AboutSplit } from "./about/AboutSplit";

interface AboutSectionProps {
  readonly section: AboutSectionModel;
}

export const AboutSection = ({ section }: AboutSectionProps) => {
  const { content, settings } = section;

  if (settings.variant === "centered") {
    return (
      <AboutCentered
        content={content}
        showSignature={settings.showSignature}
      />
    );
  }

  return <AboutSplit content={content} settings={settings} />;
};
