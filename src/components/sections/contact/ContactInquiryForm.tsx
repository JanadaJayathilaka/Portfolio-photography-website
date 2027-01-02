"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ContactInquiryFormProps {
  readonly editable: boolean;
  readonly buttonTextColor: string;
  readonly isCentered: boolean;
}

export const ContactInquiryForm = ({
  editable,
  buttonTextColor,
  isCentered,
}: ContactInquiryFormProps) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editable) return;
    setSubmitted(true);
  };

  return (
    <div
      className={`website-card w-full p-7 @md:p-9 ${
        isCentered ? "text-left" : "@lg:col-span-7"
      }`}
    >
      {submitted ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CheckCircle2
            className="h-9 w-9"
            style={{ color: "var(--theme-primary)" }}
          />
          <h3 className="website-heading text-2xl">Inquiry Preview Sent</h3>
          <p className="website-muted max-w-sm text-sm">
            This is a live preview of your contact form. Visitors will see a
            confirmation like this after reaching out.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 text-xs font-semibold tracking-wider uppercase underline"
          >
            Reset form
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2">
            <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
              <span>Your Name</span>
              <input
                type="text"
                placeholder="Alex Morgan"
                disabled={editable}
                className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
                style={{ borderRadius: "var(--theme-radius-sm)" }}
              />
            </label>
            <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
              <span>Email Address</span>
              <input
                type="email"
                placeholder="alex@example.com"
                disabled={editable}
                className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
                style={{ borderRadius: "var(--theme-radius-sm)" }}
              />
            </label>
          </div>
          <label className="block space-y-1.5 text-xs font-medium tracking-wider uppercase">
            <span>Tell Me About Your Shoot</span>
            <textarea
              rows={4}
              placeholder="Preferred dates, location, and vision..."
              disabled={editable}
              className="w-full border border-current/15 bg-transparent px-3.5 py-2.5 text-sm normal-case focus:outline-none"
              style={{ borderRadius: "var(--theme-radius-sm)" }}
            />
          </label>
          <button
            type="submit"
            disabled={editable}
            className="website-button w-full px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-90 disabled:cursor-default"
            style={{ color: buttonTextColor }}
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
};

