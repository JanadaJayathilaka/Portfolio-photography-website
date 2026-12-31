"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  Redo2,
  RotateCcw,
  Undo2,
  Upload,
} from "lucide-react";
import {
  downloadProjectJson,
  parseImportedProjectJson,
} from "@/lib/importExport/projectSerializer";
import { useEditorStore } from "@/store/editorStore";
import { DeviceSwitcher } from "./DeviceSwitcher";

export function EditorHeader() {
  const website = useEditorStore((s) => s.website);
  const device = useEditorStore((s) => s.device);
  const saveStatus = useEditorStore((s) => s.saveStatus);
  const saveError = useEditorStore((s) => s.saveError);
  const canUndo = useEditorStore((s) => s.history.past.length > 0);
  const canRedo = useEditorStore((s) => s.history.future.length > 0);

  const setDevice = useEditorStore((s) => s.setDevice);
  const updateProjectMeta = useEditorStore((s) => s.updateProjectMeta);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);
  const resetWebsite = useEditorStore((s) => s.resetWebsite);
  const importProject = useEditorStore((s) => s.importProject);
  const flushSave = useEditorStore((s) => s.flushSave);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const importInputRef = useRef<HTMLInputElement>(null);

  if (!website) return null;

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedProjectJson(text);
      if (!parsed.ok || !parsed.website) {
        setImportFeedback({
          type: "error",
          message: parsed.error ?? "Invalid project JSON file.",
        });
        return;
      }
      const imported = importProject(parsed.website);
      if (imported) {
        setImportFeedback({
          type: "success",
          message: `Imported "${imported.name}" successfully.`,
        });
        setTimeout(() => setImportFeedback(null), 3500);
      }
    } catch {
      setImportFeedback({
        type: "error",
        message: "Could not read the selected file.",
      });
    }
  };

  return (
    <>
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-stone-200 bg-white px-4">
        {/* Left: Navigation & Project Title */}
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/templates"
            onClick={() => flushSave()}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
            title="Back to templates"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Templates</span>
          </Link>

          <span className="h-4 w-px bg-stone-200" />

          <input
            type="text"
            aria-label="Project name"
            value={website.name}
            onChange={(e) => updateProjectMeta({ name: e.target.value })}
            className="w-36 truncate rounded px-2 py-1 text-sm font-semibold text-stone-900 transition hover:bg-stone-100 focus:bg-stone-100 focus:outline-none sm:w-52"
          />

          {/* Save Status Indicator */}
          <div className="hidden items-center gap-1.5 text-xs md:flex">
            {saveStatus === "saving" && (
              <span className="inline-flex items-center gap-1 text-stone-500">
                <Loader2 className="h-3 w-3 animate-spin" />
                Saving…
              </span>
            )}
            {saveStatus === "saved" && (
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Saved locally
              </span>
            )}
            {saveStatus === "error" && (
              <span
                className="inline-flex items-center gap-1 text-red-600"
                title={saveError ?? "Failed to save"}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                Save failed
              </span>
            )}
          </div>
        </div>

        {/* Center: Device Switcher */}
        <div className="flex items-center">
          <DeviceSwitcher value={device} onChange={setDevice} />
        </div>

        {/* Right: History, Backup, Reset, Preview */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center rounded-md border border-stone-200 bg-stone-50 p-0.5">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="rounded p-1.5 text-stone-700 transition hover:bg-white disabled:opacity-35"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
              aria-label="Redo"
              className="rounded p-1.5 text-stone-700 transition hover:bg-white disabled:opacity-35"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => downloadProjectJson(website)}
            title="Export project JSON backup"
            className="hidden items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 lg:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void handleImportFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            title="Import project JSON backup"
            className="hidden items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 lg:inline-flex"
          >
            <Upload className="h-3.5 w-3.5" />
            Import
          </button>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            title="Reset project to original template defaults"
            className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <Link
            href={`/preview/${website.id}`}
            onClick={() => flushSave()}
            className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-800"
          >
            <span>Preview</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Storage or Import Feedback Banner */}
      {(saveStatus === "error" && saveError) || importFeedback ? (
        <div
          className={`flex items-center justify-between px-4 py-2 text-xs ${
            importFeedback?.type === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          <span>{importFeedback?.message ?? saveError}</span>
          {importFeedback && (
            <button
              type="button"
              onClick={() => setImportFeedback(null)}
              className="font-semibold underline"
            >
              Dismiss
            </button>
          )}
        </div>
      ) : null}

      {/* Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-stone-900">
              Reset to template defaults?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              This will restore all sections, text, and theme colors back to the
              original template configuration. You can still press Undo
              immediately afterward if you change your mind.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-md border border-stone-200 px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetWebsite();
                  setConfirmResetOpen(false);
                }}
                className="rounded-md bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Reset Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
