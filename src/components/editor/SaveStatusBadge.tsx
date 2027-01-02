"use client";

import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";

interface SaveStatusBadgeProps {
  readonly status: "idle" | "saving" | "saved" | "error";
  readonly errorMessage: string | null;
}

export function SaveStatusBadge({
  status,
  errorMessage,
}: SaveStatusBadgeProps) {
  return (
    <div className="hidden items-center gap-1.5 text-xs md:flex">
      {status === "saving" && (
        <span className="inline-flex items-center gap-1 text-stone-500">
          <Loader2 className="h-3 w-3 animate-spin" />
          Saving…
        </span>
      )}
      {status === "saved" && (
        <span className="inline-flex items-center gap-1 text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Saved locally
        </span>
      )}
      {status === "error" && (
        <span
          className="inline-flex items-center gap-1 text-red-600"
          title={errorMessage ?? "Failed to save"}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          Save failed
        </span>
      )}
    </div>
  );
}

