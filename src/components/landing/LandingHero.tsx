import { ArrowRight, Sparkles } from "lucide-react";
import type { TemplateDefinition } from "@/types";
import { ButtonLink, Chip } from "@/components/ui";
import { HeroCollage } from "./HeroCollage";

interface LandingHeroProps {
  readonly templates: readonly TemplateDefinition[];
}

export function LandingHero({ templates }: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-20 lg:px-10 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Chip variant="outline">
              <Sparkles className="h-3.5 w-3.5 text-amber-700" />
              Guest-Based · Zero Sign-Up Required
            </Chip>
            <h1 className="font-sans text-5xl leading-[1.08] font-semibold tracking-tight text-stone-900 sm:text-6xl">
              Photography Websites Crafted for Visual Storytellers
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Choose from five distinct photography templates, customize every
              gallery, font, and color visually, and preview your portfolio live
              across desktop, tablet, and mobile.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink
                href="/templates"
                variant="primary"
                size="lg"
                radius="full"
                className="shadow-md"
              >
                Browse Five Templates
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href="#how-it-works"
                variant="outline"
                size="lg"
                radius="full"
                className="px-6 tracking-[0.14em]"
              >
                How It Works
              </ButtonLink>
            </div>
          </div>

          <HeroCollage templates={templates} />
        </div>
      </div>
    </section>
  );
}
