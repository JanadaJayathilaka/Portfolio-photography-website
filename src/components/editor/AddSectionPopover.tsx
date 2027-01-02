"use client";

import type { SectionType } from "@/types";

const ADDABLE_SECTIONS: readonly {
  readonly type: SectionType;
  readonly label: string;
  readonly description: string;
}[] = [
  { type: "hero", label: "Hero Banner", description: "Cover image & headline" },
  { type: "about", label: "About / Bio", description: "Your story & portrait" },
  { type: "gallery", label: "Photo Gallery", description: "Grid, masonry, or strip" },
  { type: "services", label: "Services", description: "Packages & pricing" },
  { type: "testimonials", label: "Testimonials", description: "Client praise" },
  { type: "contact", label: "Contact", description: "Inquiry form & links" },
];

interface AddSectionPopoverProps {
  readonly onAdd: (type: SectionType) => void;
}

export const AddSectionPopover = ({ onAdd }: AddSectionPopoverProps) => {
  return (
    <div className="mb-3 space-y-1 rounded-lg border border-stone-200 bg-white p-2 shadow-sm">
      <p className="px-1.5 pb-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
        Choose section type
      </p>
      {ADDABLE_SECTIONS.map((item) => (
        <button
          key={item.type}
          type="button"
          onClick={() => onAdd(item.type)}
          className="flex w-full flex-col rounded-md px-2 py-1.5 text-left transition hover:bg-stone-100"
        >
          <span className="text-xs font-medium text-stone-800">
            {item.label}
          </span>
          <span className="text-[10px] text-stone-500">{item.description}</span>
        </button>
      ))}
    </div>
  );
};

