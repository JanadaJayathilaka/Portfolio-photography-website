"use client";

import { Quote } from "lucide-react";
import type { TestimonialItem, TestimonialsVariant } from "@/types";
import { ResolvedImage } from "../ResolvedImage";

interface TestimonialCardProps {
  readonly item: TestimonialItem;
  readonly variant: TestimonialsVariant;
  readonly showAvatars: boolean;
}

export const TestimonialCard = ({
  item,
  variant,
  showAvatars,
}: TestimonialCardProps) => {
  if (variant === "featured") {
    return (
      <blockquote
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
          {showAvatars && item.avatar && (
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
    );
  }

  if (variant === "minimal") {
    return (
      <blockquote className="space-y-4">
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
    );
  }

  return (
    <blockquote
      className="flex flex-col gap-5 p-7"
      style={{
        backgroundColor: "var(--theme-background)",
        borderRadius: "var(--theme-radius-md)",
      }}
    >
      <p className="text-sm leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
      <footer className="mt-auto flex items-center gap-3 pt-2">
        {showAvatars && item.avatar && (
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
  );
};

