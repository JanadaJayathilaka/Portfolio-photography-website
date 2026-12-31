import type {
  IProjectRepository,
  ProjectSummary,
  StorageError,
  StorageResult,
  Website,
} from "@/types";
import { validateWebsite } from "@/lib/validation/websiteSchemas";

const PROJECT_INDEX_KEY = "lumina:projects:index:v1";
const PROJECT_KEY_PREFIX = "lumina:project:v1:";

function isStorageAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__lumina_storage_probe__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function classifyStorageError(err: unknown, fallbackMessage: string): StorageError {
  if (err instanceof DOMException) {
    if (
      err.name === "QuotaExceededError" ||
      err.name === "NS_ERROR_DOM_QUOTA_REACHED"
    ) {
      return {
        code: "QUOTA_EXCEEDED",
        message:
          "Browser storage is full. Export your project as a backup or delete older projects to free space.",
      };
    }
    if (err.name === "SecurityError") {
      return {
        code: "STORAGE_UNAVAILABLE",
        message:
          "Browser storage is blocked in this browsing mode. Changes cannot be persisted locally.",
      };
    }
  }
  return {
    code: "UNKNOWN_ERROR",
    message: err instanceof Error ? err.message : fallbackMessage,
  };
}

function extractPreviewImage(website: Website): string | null {
  for (const section of website.sections) {
    if (section.type === "hero" && section.content.image?.source === "url") {
      return section.content.image.value;
    }
    if (section.type === "gallery" && section.content.items[0]?.image.source === "url") {
      return section.content.items[0].image.value;
    }
  }
  return null;
}

function readIndexIds(): string[] {
  const raw = window.localStorage.getItem(PROJECT_INDEX_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
    return [];
  } catch {
    return [];
  }
}

function writeIndexIds(ids: string[]): void {
  const unique = Array.from(new Set(ids));
  window.localStorage.setItem(PROJECT_INDEX_KEY, JSON.stringify(unique));
}

export class LocalStorageProjectRepository implements IProjectRepository {
  getById(projectId: string): StorageResult<Website> {
    if (!isStorageAvailable()) {
      return {
        ok: false,
        error: {
          code: "STORAGE_UNAVAILABLE",
          message: "Local browser storage is unavailable.",
        },
      };
    }

    try {
      const raw = window.localStorage.getItem(`${PROJECT_KEY_PREFIX}${projectId}`);
      if (!raw) {
        return {
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: `Project "${projectId}" was not found in this browser's local storage.`,
          },
        };
      }

      const parsed: unknown = JSON.parse(raw);
      const validated = validateWebsite(parsed);
      if (!validated.success || !validated.data) {
        return {
          ok: false,
          error: {
            code: "VALIDATION_ERROR",
            message:
              validated.error ?? "Stored project data is corrupted or incompatible.",
          },
        };
      }

      return { ok: true, data: validated.data };
    } catch (err) {
      return {
        ok: false,
        error: classifyStorageError(err, "Failed to read project from browser storage."),
      };
    }
  }

  listSummaries(): StorageResult<readonly ProjectSummary[]> {
    if (!isStorageAvailable()) {
      return {
        ok: false,
        error: {
          code: "STORAGE_UNAVAILABLE",
          message: "Local browser storage is unavailable.",
        },
      };
    }

    try {
      const ids = readIndexIds();
      const summaries: ProjectSummary[] = [];

      for (const id of ids) {
        const result = this.getById(id);
        if (result.ok) {
          const site = result.data;
          summaries.push({
            id: site.id,
            templateId: site.templateId,
            name: site.name,
            photographerName: site.photographerName,
            createdAt: site.createdAt,
            updatedAt: site.updatedAt,
            previewImage: extractPreviewImage(site),
          });
        }
      }

      summaries.sort((a, b) => b.updatedAt - a.updatedAt);
      return { ok: true, data: summaries };
    } catch (err) {
      return {
        ok: false,
        error: classifyStorageError(err, "Failed to list local projects."),
      };
    }
  }

  save(website: Website): StorageResult<Website> {
    if (!isStorageAvailable()) {
      return {
        ok: false,
        error: {
          code: "STORAGE_UNAVAILABLE",
          message: "Local browser storage is unavailable.",
        },
      };
    }

    const validated = validateWebsite(website);
    if (!validated.success || !validated.data) {
      return {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: validated.error ?? "Cannot save invalid project configuration.",
        },
      };
    }

    try {
      const payload = JSON.stringify(validated.data);
      window.localStorage.setItem(`${PROJECT_KEY_PREFIX}${validated.data.id}`, payload);

      const ids = readIndexIds();
      if (!ids.includes(validated.data.id)) {
        writeIndexIds([validated.data.id, ...ids]);
      }

      return { ok: true, data: validated.data };
    } catch (err) {
      return {
        ok: false,
        error: classifyStorageError(err, "Failed to save project to browser storage."),
      };
    }
  }

  delete(projectId: string): StorageResult<void> {
    if (!isStorageAvailable()) {
      return {
        ok: false,
        error: {
          code: "STORAGE_UNAVAILABLE",
          message: "Local browser storage is unavailable.",
        },
      };
    }

    try {
      window.localStorage.removeItem(`${PROJECT_KEY_PREFIX}${projectId}`);
      const ids = readIndexIds().filter((id) => id !== projectId);
      writeIndexIds(ids);
      return { ok: true, data: undefined };
    } catch (err) {
      return {
        ok: false,
        error: classifyStorageError(err, "Failed to delete project."),
      };
    }
  }
}
