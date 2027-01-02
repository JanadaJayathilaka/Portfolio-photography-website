"use client";

import { Sparkles, Upload } from "lucide-react";
import { Eyebrow, FileTriggerButton } from "@/components/ui";

interface TemplateGalleryHeaderProps {
  readonly onImportBackup: (file: File | undefined) => void;
}

export function TemplateGalleryHeader({
  onImportBackup,
}: TemplateGalleryHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-8 md:flex-row md:items-end">
      <div className="max-w-2xl space-y-3">
        <Eyebrow className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Five Curated Starting Points
        </Eyebrow>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-stone-900 sm:text-5xl">
          Choose a Photography Template
        </h1>
        <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
          Every template is powered by our shared responsive engine. Select a
          design to clone it into your browser&apos;s local workspace and
          customize every section, font, color, and photograph.
        </p>
      </div>

      <div className="shrink-0">
        <FileTriggerButton
          accept="application/json,.json"
          variant="outline"
          size="md"
          radius="lg"
          className="gap-2 py-2.5"
          onFilesSelected={(files) => onImportBackup(files?.[0])}
        >
          <Upload className="h-3.5 w-3.5" />
          Import Backup (.json)
        </FileTriggerButton>
      </div>
    </div>
  );
}
