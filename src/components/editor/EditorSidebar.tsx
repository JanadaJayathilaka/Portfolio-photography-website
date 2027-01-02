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
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { useEditorStore } from "@/store/editorStore";
import { Button } from "@/components/ui";
import { InspectorModeTabs } from "./InspectorModeTabs";
import { AddSectionPopover } from "./AddSectionPopover";
import { SortableSectionRow } from "./SortableSectionRow";
import { LocalStorageNotice } from "./LocalStorageNotice";

export const EditorSidebar = () => {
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

    reorderSections(arrayMove(sectionIds, oldIndex, newIndex));
  };

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-stone-200 bg-stone-50">
      <InspectorModeTabs mode={inspectorMode} onChange={setInspectorMode} />

      <div className="editor-scroll flex-1 overflow-y-auto p-3">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
            Page Sections ({website.sections.length})
          </span>
          <Button
            variant="primary"
            size="xs"
            radius="sm"
            onClick={() => setAddMenuOpen((prev) => !prev)}
          >
            <Plus className="h-3 w-3" />
            Add
          </Button>
        </div>

        {addMenuOpen && (
          <AddSectionPopover
            onAdd={(type) => {
              addSection(type);
              setAddMenuOpen(false);
            }}
          />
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

      <LocalStorageNotice />
    </aside>
  );
};
