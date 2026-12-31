"use client";

import { Quote } from "lucide-react";
import type { TestimonialsSection as TestimonialsSectionModel } from "@/types";
import { ResolvedImage } from "./ResolvedImage";

interface TestimonialsSectionProps {
  readonly section: TestimonialsSectionModel;
}

export function TestimonialsSection({ section }: TestimonialsSectionProps) {
  const { content, settings } = section;

  return (
    <section
      id="testimonials"
      className="website-surface px-6 py-16 @md:px-12 @lg:px-16 @lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div
          className={`space-y-3 ${
            settings.variant === "featured" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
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
          <h2 className="website-heading text-3xl leading-tight font-normal @md:text-4xl">
            {content.title}
          </h2>
        </div>

        {settings.variant === "featured" ? (
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 @md:grid-cols-2">
            {content.items.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col items-center gap-5 border border-current/10 p-8 text-center"
                style={{
                  backgroundColor: "var(--theme-background)",
                  borderRadius: "var(--theme-radius-md)",
                }}
              >
                <Quote
                  className="h-6 w-6 opacity-40"
                  style={{ color: "var(--theme-accent)" }}
                />
                <p className="website-heading text-lg leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-auto flex flex-col items-center gap-2 pt-3">
                  {settings.showAvatars && item.avatar && (
                    <div className="h-11 w-11 overflow-hidden rounded-full">
                      <ResolvedImage image={item.avatar} />
                    </div>
                  )}
                  <div className="text-xs font-semibold tracking-[0.16em] uppercase">
                    {item.author}
                  </div>
                  {item.role && (
                    <div className="website-muted text-xs">{item.role}</div>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : settings.variant === "minimal" ? (
          <div className="grid grid-cols-1 gap-10 border-t border-current/15 pt-10 @md:grid-cols-2">
            {content.items.map((item) => (
              <blockquote key={item.id} className="space-y-4">
                <p className="website-heading text-xl leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <span
                    className="h-px w-8"
                    style={{ backgroundColor: "var(--theme-accent)" }}
                  />
                  <div>
                    <div className="text-xs font-semibold tracking-[0.15em] uppercase">
                      {item.author}
                    </div>
                    {item.role && (
                      <div className="website-muted text-xs">{item.role}</div>
                    )}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 @md:grid-cols-2 @lg:grid-cols-3">
            {content.items.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col gap-5 p-7"
                style={{
                  backgroundColor: "var(--theme-background)",
                  borderRadius: "var(--theme-radius-md)",
                }}
              >
                <p className="text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-auto flex items-center gap-3 pt-2">
                  {settings.showAvatars && item.avatar && (
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <ResolvedImage image={item.avatar} />
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-semibold">{item.author}</div>
                    {item.role && (
                      <div className="website-muted text-xs">{item.role}</div>
                    )}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
