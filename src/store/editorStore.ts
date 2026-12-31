"use client";

import { create } from "zustand";
import type {
  DeviceViewport,
  SaveStatus,
  SectionContentMap,
  SectionSettingsMap,
  SectionType,
  Website,
  WebsiteSection,
  WebsiteTheme,
} from "@/types";
import {
  INITIAL_HISTORY_STATE,
  performRedo,
  performUndo,
  recordHistorySnapshot,
  type HistoryState,
} from "@/lib/history/historyManager";
import { projectRepository } from "@/lib/storage";
import {
  createDefaultSection,
  createProjectFromTemplate,
  resetProjectToTemplate,
} from "@/lib/templates/templateFactory";
import { templateRegistry } from "@/lib/templates/templateRegistry";

export type InspectorMode = "section" | "theme";

interface EditorStoreState {
  readonly website: Website | null;
  readonly selectedSectionId: string | null;
  readonly inspectorMode: InspectorMode;
  readonly device: DeviceViewport;
  readonly saveStatus: SaveStatus;
  readonly saveError: string | null;
  readonly loadError: string | null;
  readonly isLoading: boolean;
  readonly history: HistoryState;

  // Lifecycle actions
  loadProject: (projectId: string) => void;
  createProject: (templateId: string, customName?: string) => Website | null;
  importProject: (imported: Website) => Website | null;

  // UI selection actions
  selectSection: (sectionId: string | null) => void;
  setInspectorMode: (mode: InspectorMode) => void;
  setDevice: (device: DeviceViewport) => void;

  // Granular website mutation actions
  updateProjectMeta: (
    updates: Partial<Pick<Website, "name" | "photographerName">>
  ) => void;
  updateSectionContent: <T extends SectionType>(
    sectionId: string,
    updates: Partial<SectionContentMap[T]>,
    groupKey?: string
  ) => void;
  updateSectionSettings: <T extends SectionType>(
    sectionId: string,
    updates: Partial<SectionSettingsMap[T]>
  ) => void;
  updateSectionLabel: (sectionId: string, label: string) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  reorderSections: (orderedIds: readonly string[]) => void;
  addSection: (type: SectionType) => void;
  removeSection: (sectionId: string) => void;
  updateTheme: (updates: Partial<WebsiteTheme>) => void;
  resetWebsite: () => void;

  // History actions
  undo: () => void;
  redo: () => void;
  flushSave: () => void;
}

const AUTOSAVE_DEBOUNCE_MS = 450;
let autosaveTimer: ReturnType<typeof setTimeout> | null = null;

function persistWebsiteNow(
  website: Website,
  set: (partial: Partial<EditorStoreState>) => void
): boolean {
  const result = projectRepository.save(website);
  if (result.ok) {
    set({ saveStatus: "saved", saveError: null });
    return true;
  }
  set({ saveStatus: "error", saveError: result.error.message });
  return false;
}

function scheduleAutosave(
  get: () => EditorStoreState,
  set: (partial: Partial<EditorStoreState>) => void
): void {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
  }
  set({ saveStatus: "saving", saveError: null });
  autosaveTimer = setTimeout(() => {
    autosaveTimer = null;
    const current = get().website;
    if (!current) return;
    persistWebsiteNow(current, set);
  }, AUTOSAVE_DEBOUNCE_MS);
}

export const useEditorStore = create<EditorStoreState>((set, get) => {
  const commitWebsiteChange = (
    updater: (current: Website) => Website,
    groupKey?: string
  ) => {
    const current = get().website;
    if (!current) return;

    const updated: Website = {
      ...updater(current),
      updatedAt: Date.now(),
    };

    const nextHistory = recordHistorySnapshot(get().history, current, groupKey);
    set({ website: updated, history: nextHistory });
    scheduleAutosave(get, set);
  };

  return {
    website: null,
    selectedSectionId: null,
    inspectorMode: "section",
    device: "desktop",
    saveStatus: "idle",
    saveError: null,
    loadError: null,
    isLoading: true,
    history: INITIAL_HISTORY_STATE,

    loadProject: (projectId) => {
      if (autosaveTimer) {
        clearTimeout(autosaveTimer);
        autosaveTimer = null;
      }

      set({ isLoading: true, loadError: null });
      const result = projectRepository.getById(projectId);

      if (!result.ok) {
        set({
          website: null,
          selectedSectionId: null,
          isLoading: false,
          loadError: result.error.message,
          saveStatus: "idle",
          saveError: null,
          history: INITIAL_HISTORY_STATE,
        });
        return;
      }

      const site = result.data;
      set({
        website: site,
        selectedSectionId: site.sections[0]?.id ?? null,
        inspectorMode: "section",
        isLoading: false,
        loadError: null,
        saveStatus: "saved",
        saveError: null,
        history: INITIAL_HISTORY_STATE,
      });
    },

    createProject: (templateId, customName) => {
      const template = templateRegistry.getById(templateId);
      if (!template) return null;

      const project = createProjectFromTemplate(template, customName);
      const saved = projectRepository.save(project);
      if (!saved.ok) {
        set({ saveStatus: "error", saveError: saved.error.message });
        return null;
      }

      set({
        website: saved.data,
        selectedSectionId: saved.data.sections[0]?.id ?? null,
        inspectorMode: "section",
        isLoading: false,
        loadError: null,
        saveStatus: "saved",
        saveError: null,
        history: INITIAL_HISTORY_STATE,
      });

      return saved.data;
    },

    importProject: (imported) => {
      const current = get().website;
      const projectToSave: Website = {
        ...imported,
        id: current?.id ?? imported.id,
        updatedAt: Date.now(),
      };

      const saved = projectRepository.save(projectToSave);
      if (!saved.ok) {
        set({ saveStatus: "error", saveError: saved.error.message });
        return null;
      }

      const nextHistory = current
        ? recordHistorySnapshot(get().history, current)
        : INITIAL_HISTORY_STATE;

      set({
        website: saved.data,
        selectedSectionId: saved.data.sections[0]?.id ?? null,
        inspectorMode: "section",
        saveStatus: "saved",
        saveError: null,
        history: nextHistory,
      });

      return saved.data;
    },

    selectSection: (sectionId) => {
      set({
        selectedSectionId: sectionId,
        inspectorMode: sectionId ? "section" : "theme",
      });
    },

    setInspectorMode: (mode) => set({ inspectorMode: mode }),

    setDevice: (device) => set({ device }),

    updateProjectMeta: (updates) => {
      commitWebsiteChange(
        (site) => ({
          ...site,
          ...updates,
        }),
        "project-meta"
      );
    },

    updateSectionContent: (sectionId, updates, groupKey) => {
      commitWebsiteChange(
        (site) => ({
          ...site,
          sections: site.sections.map((section) => {
            if (section.id !== sectionId) return section;
            return {
              ...section,
              content: {
                ...section.content,
                ...updates,
              },
            } as WebsiteSection;
          }),
        }),
        groupKey ?? `content:${sectionId}`
      );
    },

    updateSectionSettings: (sectionId, updates) => {
      commitWebsiteChange((site) => ({
        ...site,
        sections: site.sections.map((section) => {
          if (section.id !== sectionId) return section;
          return {
            ...section,
            settings: {
              ...section.settings,
              ...updates,
            },
          } as WebsiteSection;
        }),
      }));
    },

    updateSectionLabel: (sectionId, label) => {
      commitWebsiteChange(
        (site) => ({
          ...site,
          sections: site.sections.map((section) =>
            section.id === sectionId ? { ...section, label } : section
          ),
        }),
        `label:${sectionId}`
      );
    },

    toggleSectionVisibility: (sectionId) => {
      commitWebsiteChange((site) => ({
        ...site,
        sections: site.sections.map((section) =>
          section.id === sectionId
            ? { ...section, visible: !section.visible }
            : section
        ),
      }));
    },

    reorderSections: (orderedIds) => {
      commitWebsiteChange((site) => {
        const lookup = new Map(site.sections.map((s) => [s.id, s]));
        const reordered: WebsiteSection[] = [];
        for (const id of orderedIds) {
          const found = lookup.get(id);
          if (found) reordered.push(found);
        }
        // Preserve any sections not present in orderedIds as a safeguard
        for (const sec of site.sections) {
          if (!orderedIds.includes(sec.id)) {
            reordered.push(sec);
          }
        }
        return { ...site, sections: reordered };
      });
    },

    addSection: (type) => {
      const newSection = createDefaultSection(type);
      commitWebsiteChange((site) => ({
        ...site,
        sections: [...site.sections, newSection],
      }));
      set({
        selectedSectionId: newSection.id,
        inspectorMode: "section",
      });
    },

    removeSection: (sectionId) => {
      const current = get().website;
      if (!current || current.sections.length <= 1) return;

      commitWebsiteChange((site) => ({
        ...site,
        sections: site.sections.filter((s) => s.id !== sectionId),
      }));

      const nextWebsite = get().website;
      if (get().selectedSectionId === sectionId) {
        set({
          selectedSectionId: nextWebsite?.sections[0]?.id ?? null,
        });
      }
    },

    updateTheme: (updates) => {
      commitWebsiteChange(
        (site) => ({
          ...site,
          theme: {
            ...site.theme,
            ...updates,
          },
        }),
        "theme-update"
      );
    },

    resetWebsite: () => {
      const current = get().website;
      if (!current) return;
      const reset = resetProjectToTemplate(current);
      if (!reset) return;

      const nextHistory = recordHistorySnapshot(get().history, current);
      set({
        website: reset,
        selectedSectionId: reset.sections[0]?.id ?? null,
        history: nextHistory,
      });
      persistWebsiteNow(reset, set);
    },

    undo: () => {
      const current = get().website;
      if (!current) return;
      const result = performUndo(get().history, current);
      if (!result) return;

      set({
        website: result.website,
        history: result.history,
      });
      scheduleAutosave(get, set);
    },

    redo: () => {
      const current = get().website;
      if (!current) return;
      const result = performRedo(get().history, current);
      if (!result) return;

      set({
        website: result.website,
        history: result.history,
      });
      scheduleAutosave(get, set);
    },

    flushSave: () => {
      if (autosaveTimer) {
        clearTimeout(autosaveTimer);
        autosaveTimer = null;
      }
      const current = get().website;
      if (!current) return;
      persistWebsiteNow(current, set);
    },
  };
});
