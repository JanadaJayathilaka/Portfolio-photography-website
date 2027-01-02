"use client";

import { AlertCircle } from "lucide-react";

interface FeedbackBannerProps {
  readonly message: string;
  readonly variant?: "error" | "success";
  readonly onDismiss?: () => void;
  readonly className?: string;
}

export const FeedbackBanner = ({
  message,
  variant = "error",
  onDismiss,
  className = "",
}: FeedbackBannerProps) => {
  const toneClasses =
    variant === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : "border-red-200 bg-red-50 text-red-700";

  return (
    <div
      className={`flex items-center justify-between gap-3 px-4 py-2.5 text-xs ${toneClasses} ${className}`}
    >
      <div className="flex items-center gap-2">
        {variant === "error" && <AlertCircle className="h-4 w-4 shrink-0" />}
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 font-semibold underline"
        >
          Dismiss
        </button>
      )}
    </div>
  );
};

