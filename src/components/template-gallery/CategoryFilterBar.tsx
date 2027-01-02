"use client";

import type { TemplateCategory } from "@/types";
import { SelectablePill } from "@/components/ui";

export type CategoryFilter = "all" | TemplateCategory;

const CATEGORIES: readonly { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Templates" },
  { id: "wedding", label: "Wedding" },
  { id: "travel", label: "Travel & Adventure" },
  { id: "portrait", label: "Portrait & Studio" },
  { id: "fashion", label: "Fashion & Editorial" },
  { id: "lifestyle", label: "Family & Lifestyle" },
];

interface CategoryFilterBarProps {
  readonly value: CategoryFilter;
  readonly onChange: (category: CategoryFilter) => void;
}

export const CategoryFilterBar = ({ value, onChange }: CategoryFilterBarProps) => {
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <SelectablePill
          key={cat.id}
          variant="pill"
          active={value === cat.id}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </SelectablePill>
      ))}
    </div>
  );
};
