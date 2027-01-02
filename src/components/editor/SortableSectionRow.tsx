"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Eye, EyeOff, GripVertical, Trash2 } from "lucide-react";
import type { WebsiteSection } from "@/types";
import { IconButton } from "@/components/ui";

interface SortableSectionRowProps {
  readonly section: WebsiteSection;
  readonly isSelected: boolean;
  readonly canDelete: boolean;
  readonly onSelect: () => void;
  readonly onToggleVisibility: () => void;
  readonly onRemove: () => void;
}

export const SortableSectionRow = ({
  section,
  isSelected,
  canDelete,
  onSelect,
  onToggleVisibility,
  onRemove,
}: SortableSectionRowProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-1.5 rounded-lg border px-2 py-2 transition ${
        isDragging ? "z-20 opacity-90 shadow-lg" : ""
      } ${
        isSelected
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-200 bg-white text-stone-800 hover:border-stone-300"
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${section.label}`}
        className={`cursor-grab rounded p-0.5 active:cursor-grabbing ${
          isSelected
            ? "text-white/60 hover:text-white"
            : "text-stone-400 hover:text-stone-700"
        }`}
      >
        <GripVertical className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={onSelect}
        className="min-w-0 flex-1 text-left"
      >
        <div
          className={`truncate text-xs font-medium ${
            !section.visible ? "line-through opacity-50" : ""
          }`}
        >
          {section.label}
        </div>
        <div
          className={`text-[10px] tracking-wider uppercase ${
            isSelected ? "text-white/60" : "text-stone-400"
          }`}
        >
          {section.type}
        </div>
      </button>

      <div className="flex items-center gap-0.5">
        <IconButton
          variant={isSelected ? "selected" : "ghost"}
          size="xs"
          onClick={onToggleVisibility}
          title={section.visible ? "Hide section" : "Show section"}
          aria-label={section.visible ? "Hide section" : "Show section"}
        >
          {section.visible ? (
            <Eye className="h-3.5 w-3.5" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" />
          )}
        </IconButton>

        {canDelete && (
          <IconButton
            variant={isSelected ? "selectedDanger" : "danger"}
            size="xs"
            className="opacity-0 group-hover:opacity-100"
            onClick={onRemove}
            title="Remove section"
            aria-label={`Remove ${section.label}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </IconButton>
        )}
      </div>
    </div>
  );
};
