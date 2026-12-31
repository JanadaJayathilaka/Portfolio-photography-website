import { WEBSITE_SCHEMA_VERSION, type Website } from "@/types";
import { validateWebsite } from "@/lib/validation/websiteSchemas";

interface ExportEnvelope {
  readonly exportedAt: string;
  readonly app: "lumina-photography-builder";
  readonly schemaVersion: number;
  readonly project: Website;
}

export function serializeProjectForExport(website: Website): string {
  const envelope: ExportEnvelope = {
    exportedAt: new Date().toISOString(),
    app: "lumina-photography-builder",
    schemaVersion: WEBSITE_SCHEMA_VERSION,
    project: website,
  };
  return JSON.stringify(envelope, null, 2);
}

export function downloadProjectJson(website: Website): void {
  const json = serializeProjectForExport(website);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const safeName = website.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${safeName || "lumina-project"}.lumina.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export interface ImportParseResult {
  readonly ok: boolean;
  readonly website?: Website;
  readonly error?: string;
}

export function parseImportedProjectJson(rawJson: string): ImportParseResult {
  if (!rawJson.trim()) {
    return { ok: false, error: "The selected file is empty." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return {
      ok: false,
      error: "File is not valid JSON. Please select a Lumina project backup file.",
    };
  }

  const candidate =
    typeof parsed === "object" &&
    parsed !== null &&
    "project" in parsed &&
    typeof (parsed as { project: unknown }).project === "object"
      ? (parsed as { project: unknown }).project
      : parsed;

  const validated = validateWebsite(candidate);
  if (!validated.success || !validated.data) {
    return {
      ok: false,
      error:
        validated.error ??
        "This file does not match a valid Lumina website configuration.",
    };
  }

  return { ok: true, website: validated.data };
}
