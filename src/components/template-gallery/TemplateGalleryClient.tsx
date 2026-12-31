"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import type { DeviceViewport, TemplateCategory, TemplateDefinition } from "@/types";
import { parseImportedProjectJson } from "@/lib/importExport/projectSerializer";
import { createProjectFromTemplate } from "@/lib/templates/templateFactory";
import { templateRegistry } from "@/lib/templates/templateRegistry";
import { projectRepository } from "@/lib/storage";
import { DeviceSwitcher } from "@/components/editor/DeviceSwitcher";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";

const CATEGORIES: readonly { id: "all" | TemplateCategory; label: string }[] = [
  { id: "all", label: "All Templates" },
  { id: "wedding", label: "Wedding" },
  { id: "travel", label: "Travel & Adventure" },
  { id: "portrait", label: "Portrait & Studio" },
  { id: "fashion", label: "Fashion & Editorial" },
  { id: "lifestyle", label: "Family & Lifestyle" },
];

export function TemplateGalleryClient() {
  const router = useRouter();
  const templates = templateRegistry.getAll();

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | TemplateCategory
  >("all");
  const [previewTemplate, setPreviewTemplate] =
    useState<TemplateDefinition | null>(null);
  const [previewDevice, setPreviewDevice] = useState<DeviceViewport>("desktop");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const importRef = useRef<HTMLInputElement>(null);

  const filtered =
    selectedCategory === "all"
      ? templates
      : templates.filter((t) => t.category === selectedCategory);

  const handleSelectTemplate = (template: TemplateDefinition) => {
    const project = createProjectFromTemplate(template);
    const saved = projectRepository.save(project);
    if (!saved.ok) {
      setErrorMessage(saved.error.message);
      return;
    }
    router.push(`/editor/${saved.data.id}`);
  };

  const handleImportBackup = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedProjectJson(text);
      if (!parsed.ok || !parsed.website) {
        setErrorMessage(parsed.error ?? "Invalid Lumina project file.");
        return;
      }
      const saved = projectRepository.save({
        ...parsed.website,
        updatedAt: Date.now(),
      });
      if (!saved.ok) {
        setErrorMessage(saved.error.message);
        return;
      }
      router.push(`/editor/${saved.data.id}`);
    } catch {
      setErrorMessage("Could not read the selected backup file.");
    }
  };

  const previewWebsite = previewTemplate
    ? createProjectFromTemplate(previewTemplate)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-stone-500 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Five Curated Starting Points
          </p>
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
          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void handleImportBackup(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:border-stone-900 hover:bg-stone-50"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Backup (.json)
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat.id
                ? "bg-stone-900 text-white"
                : "border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => (
          <article
            key={template.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={template.previewImage}
                alt={template.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase backdrop-blur-xs">
                    {template.audience}
                  </span>
                  <h2 className="mt-1.5 font-serif text-2xl font-normal">
                    {template.name}
                  </h2>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
              <p className="text-xs leading-relaxed text-stone-600">
                {template.description}
              </p>

              {/* Palette & Typography Metadata */}
              <div className="flex items-center justify-between border-y border-stone-100 py-3">
                <div className="flex items-center gap-1.5">
                  {[
                    template.theme.backgroundColor,
                    template.theme.surfaceColor,
                    template.theme.primaryColor,
                    template.theme.accentColor,
                  ].map((hex, i) => (
                    <span
                      key={i}
                      className="h-4 w-4 rounded-full border border-black/15"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
                <span className="text-[11px] text-stone-500">
                  {template.theme.headingFont} + {template.theme.bodyFont}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {template.sections.map((sec) => (
                  <span
                    key={sec.id}
                    className="rounded bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600"
                  >
                    {sec.label}
                  </span>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDevice("desktop");
                    setPreviewTemplate(template);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-xs font-semibold text-stone-800 transition hover:border-stone-900 hover:bg-stone-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Live Preview
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTemplate(template)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
                >
                  Use Template
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Live Template Preview Modal */}
      {previewTemplate && previewWebsite && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-stone-900/90 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewTemplate.name}`}
        >
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-stone-800 bg-stone-950 px-5 text-white">
            <div className="flex items-center gap-3">
              <span className="font-serif text-lg">{previewTemplate.name}</span>
              <span className="hidden text-xs text-stone-400 sm:inline">
                {previewTemplate.audience}
              </span>
            </div>

            <DeviceSwitcher value={previewDevice} onChange={setPreviewDevice} />

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectTemplate(previewTemplate)}
                className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-1.5 text-xs font-semibold text-stone-900 transition hover:bg-stone-200"
              >
                Use This Template
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="rounded-md p-1.5 text-stone-400 hover:bg-stone-800 hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-6">
            <div
              className={`mx-auto overflow-hidden rounded-lg bg-white shadow-2xl transition-all duration-300 ${
                previewDevice === "desktop"
                  ? "w-full max-w-[1360px]"
                  : previewDevice === "tablet"
                    ? "w-[768px] max-w-full"
                    : "w-[390px] max-w-full"
              }`}
            >
              <WebsiteRenderer website={previewWebsite} editable={false} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
