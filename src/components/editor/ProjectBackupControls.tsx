"use client";

import { Download, Upload } from "lucide-react";
import { Button, FileTriggerButton } from "@/components/ui";

interface ProjectBackupControlsProps {
  readonly onExport: () => void;
  readonly onImportFile: (file: File | undefined) => void;
}

export function ProjectBackupControls({
  onExport,
  onImportFile,
}: ProjectBackupControlsProps) {
  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        onClick={onExport}
        title="Export project JSON backup"
        className="hidden px-2.5 lg:inline-flex"
      >
        <Download className="h-3.5 w-3.5" />
        Export
      </Button>

      <FileTriggerButton
        accept="application/json,.json"
        variant="secondary"
        size="sm"
        title="Import project JSON backup"
        className="hidden px-2.5 lg:inline-flex"
        onFilesSelected={(files) => onImportFile(files?.[0])}
      >
        <Upload className="h-3.5 w-3.5" />
        Import
      </FileTriggerButton>
    </>
  );
}
