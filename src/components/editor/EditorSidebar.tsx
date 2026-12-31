"use client";

import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Eye,
  EyeOff,
  GripVertical,
  Info,
  Layers,
  Palette,
  Plus,
  Trash2,
} from "lucide-react";
import type { SectionType, WebsiteSection } from "@/types";
import { useEditorStore } from "@/store/editorStore";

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

interface SortableSectionRowProps {
  readonly section: WebsiteSection;
  readonly isSelected: boolean;
  readonly canDelete: boolean;
  readonly onSelect: () => void;
  readonly onToggleVisibility: () => void;
  readonly onRemove: () => void;
}

function SortableSectionRow({
  section,
  isSelected,
  canDelete,
  onSelect,
  onToggleVisibility,
  onRemove,
}: SortableSectionRowProps) {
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
        isDragging ? "z-20 shadow-lg opacity-90" : ""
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
          className={`text-[10px] uppercase tracking-wider ${
            isSelected ? "text-white/60" : "text-stone-400"
          }`}
        >
          {section.type}
        </div>
      </button>

      <div className="flex items-center gap-0.5">
        <button
          type="button"
          onClick={onToggleVisibility}
          title={section.visible ? "Hide section" : "Show section"}
          aria-label={section.visible ? "Hide section" : "Show section"}
          className={`rounded p-1 transition ${
            isSelected
              ? "text-white/70 hover:bg-white/15 hover:text-white"
              : "text-stone-400 hover:bg-stone-100 hover:text-stone-700"
          }`}
        >
          {section.visible ? (
            <Eye className="h-3.5 w-3.5" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" />
          )}
        </button>

        {canDelete && (
          <button
            type="button"
            onClick={onRemove}
            title="Remove section"
            aria-label={`Remove ${section.label}`}
            className={`rounded p-1 opacity-0 transition group-hover:opacity-100 ${
              isSelected
                ? "text-white/70 hover:bg-red-500/80 hover:text-white"
                : "text-stone-400 hover:bg-red-50 hover:text-red-600"
            }`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export function EditorSidebar() {
  const website = useEditorStore((s) => s.website);
  const selectedSectionId = useEditorStore((s) => s.selectedSectionId);
  const inspectorMode = useEditorStore((s) => s.inspectorMode);

  const selectSection = useEditorStore((s) => s.selectSection);
  const setInspectorMode = useEditorStore((s) => s.setInspectorMode);
  const toggleSectionVisibility = useEditorStore(
    (s) => s.toggleSectionVisibility
  );
  const reorderSections = useEditorStore((s) => s.reorderSections);
  const addSection = useEditorStore((s) => s.addSection);
  const removeSection = useEditorStore((s) => s.removeSection);

  const [addMenuOpen, setAddMenuOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  if (!website) return null;

  const sectionIds = website.sections.map((s) => s.id);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sectionIds.indexOf(String(active.id));
    const newIndex = sectionIds.indexOf(String(over.id));
    if (oldIndex === -1 || newIndex === -1) return;

    const nextIds = arrayMove(sectionIds, oldIndex, newIndex);
    reorderSections(nextIds);
  };

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-stone-200 bg-stone-50">
      {/* Top Mode Switcher: Sections vs Theme */}
      <div className="grid grid-cols-2 gap-1 border-b border-stone-200 bg-white p-2.5">
        <button
          type="button"
          onClick={() => setInspectorMode("section")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium transition ${
            inspectorMode === "section"
              ? "bg-stone-900 text-white"
              : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          Sections
        </button>
        <button
          type="button"
          onClick={() => setInspectorMode("theme")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium transition ${
            inspectorMode === "theme"
              ? "bg-stone-900 text-white"
              : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          <Palette className="h-3.5 w-3.5" />
          Theme
        </button>
      </div>

      {/* Sections List */}
      <div className="editor-scroll flex-1 overflow-y-auto p-3">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
            Page Sections ({website.sections.length})
          </span>
          <button
            type="button"
            onClick={() => setAddMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded bg-stone-900 px-2 py-1 text-[11px] font-medium text-white transition hover:bg-stone-800"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>

        {addMenuOpen && (
          <div className="mb-3 space-y-1 rounded-lg border border-stone-200 bg-white p-2 shadow-sm">
            <p className="px-1.5 pb-1 text-[10px] font-semibold tracking-wider text-stone-400 uppercase">
              Choose section type
            </p>
            {ADDABLE_SECTIONS.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => {
                  addSection(item.type);
                  setAddMenuOpen(false);
                }}
                className="flex w-full flex-col rounded-md px-2 py-1.5 text-left transition hover:bg-stone-100"
              >
                <span className="text-xs font-medium text-stone-800">
                  {item.label}
                </span>
                <span className="text-[10px] text-stone-500">
                  {item.description}
                </span>
              </button>
            ))}
          </div>
        )}

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sectionIds}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-1.5">
              {website.sections.map((section) => (
                <SortableSectionRow
                  key={section.id}
                  section={section}
                  isSelected={
                    inspectorMode === "section" &&
                    selectedSectionId === section.id
                  }
                  canDelete={website.sections.length > 1}
                  onSelect={() => selectSection(section.id)}
                  onToggleVisibility={() => toggleSectionVisibility(section.id)}
                  onRemove={() => removeSection(section.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {/* Local Storage Notice */}
      <div className="border-t border-stone-200 bg-white p-3">
        <div className="flex items-start gap-2 rounded-lg bg-stone-50 p-2.5 text-[11px] leading-relaxed text-stone-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" />
          <span>
            Projects are stored locally in this browser. Use{" "}
            <strong className="font-medium text-stone-700">Export</strong> to
            back up your work.
          </span>
        </div>
      </div>
    </aside>
  );
}
