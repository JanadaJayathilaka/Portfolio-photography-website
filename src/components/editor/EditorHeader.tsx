"use client";

import { useState } from "react";
import { ArrowLeft, ExternalLink, RotateCcw } from "lucide-react";
import {
  downloadProjectJson,
  parseImportedProjectJson,
} from "@/lib/importExport/projectSerializer";
import { useEditorStore } from "@/store/editorStore";
import { FeedbackBanner } from "@/components/common/FeedbackBanner";
import { BrandLogo, Button, ButtonLink } from "@/components/ui";
import { DeviceSwitcher } from "./DeviceSwitcher";
import { SaveStatusBadge } from "./SaveStatusBadge";
import { HistoryControls } from "./HistoryControls";
import { ProjectBackupControls } from "./ProjectBackupControls";
import { ResetConfirmModal } from "./ResetConfirmModal";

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

  const bannerMessage =
    importFeedback?.message ?? (saveStatus === "error" ? saveError : null);

  return (
    <>
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-stone-200 bg-white px-4">
        <div className="flex min-w-0 items-center gap-3">
          <ButtonLink
            href="/templates"
            variant="ghost"
            size="sm"
            className="px-2"
            onClick={() => flushSave()}
            title="Back to templates"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Templates</span>
          </ButtonLink>

          <span className="h-4 w-px bg-stone-200" />

          <BrandLogo size="sm" />

          <input
            type="text"
            aria-label="Project name"
            value={website.name}
            onChange={(e) => updateProjectMeta({ name: e.target.value })}
            className="w-36 truncate rounded px-2 py-1 text-sm font-semibold text-stone-900 transition hover:bg-stone-100 focus:bg-stone-100 focus:outline-none sm:w-52"
          />

          <SaveStatusBadge status={saveStatus} errorMessage={saveError} />
        </div>

        <div className="flex items-center">
          <DeviceSwitcher value={device} onChange={setDevice} />
        </div>

        <div className="flex items-center gap-1.5">
          <HistoryControls
            canUndo={canUndo}
            canRedo={canRedo}
            onUndo={undo}
            onRedo={redo}
          />

          <ProjectBackupControls
            onExport={() => downloadProjectJson(website)}
            onImportFile={(file) => void handleImportFile(file)}
          />

          <Button
            variant="dangerOutline"
            size="sm"
            className="px-2.5"
            onClick={() => setConfirmResetOpen(true)}
            title="Reset project to original template defaults"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </Button>

          <ButtonLink
            href={`/preview/${website.id}`}
            variant="primary"
            size="sm"
            className="px-3.5 font-semibold"
            onClick={() => flushSave()}
          >
            <span>Preview</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>
      </header>

      {bannerMessage && (
        <FeedbackBanner
          message={bannerMessage}
          variant={importFeedback?.type ?? "error"}
          onDismiss={importFeedback ? () => setImportFeedback(null) : undefined}
        />
      )}

      <ResetConfirmModal
        isOpen={confirmResetOpen}
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetWebsite();
          setConfirmResetOpen(false);
        }}
      />
    </>
  );
}
