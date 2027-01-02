"use client";

import { Plus } from "lucide-react";

interface DashedAddButtonProps {
  readonly label: string;
  readonly onClick: () => void;
  readonly className?: string;
}

export const DashedAddButton = ({
  label,
  onClick,
  className = "",
}: DashedAddButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-300 bg-stone-50 py-2 text-xs font-medium text-stone-700 transition hover:border-stone-900 hover:bg-stone-100 ${className}`}
    >
      <Plus className="h-3.5 w-3.5" />
      {label}
    </button>
  );
};

