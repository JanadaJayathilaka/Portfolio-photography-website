"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DeviceViewport, TemplateDefinition } from "@/types";
import { createProjectFromTemplate } from "@/lib/templates/templateFactory";
import { templateRegistry } from "@/lib/templates/templateRegistry";
import { projectRepository } from "@/lib/storage";
import { FeedbackBanner } from "@/components/common/FeedbackBanner";
import { TemplateGalleryHeader } from "./TemplateGalleryHeader";
import { CategoryFilterBar, type CategoryFilter } from "./CategoryFilterBar";
import { TemplateCard } from "./TemplateCard";
import { TemplatePreviewModal } from "./TemplatePreviewModal";

export const TemplateGalleryClient = () => {
  const router = useRouter();
  const templates = templateRegistry.getAll();

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [previewTemplate, setPreviewTemplate] =
    useState<TemplateDefinition | null>(null);
  const [previewDevice, setPreviewDevice] = useState<DeviceViewport>("desktop");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  const previewWebsite = previewTemplate
    ? createProjectFromTemplate(previewTemplate)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <TemplateGalleryHeader />

      {errorMessage && (
        <FeedbackBanner
          message={errorMessage}
          variant="error"
          onDismiss={() => setErrorMessage(null)}
          className="mt-6 rounded-lg border"
        />
      )}

      <CategoryFilterBar
        value={selectedCategory}
        onChange={setSelectedCategory}
      />

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onPreview={(tpl) => {
              setPreviewDevice("desktop");
              setPreviewTemplate(tpl);
            }}
            onSelect={handleSelectTemplate}
          />
        ))}
      </div>

      {previewTemplate && previewWebsite && (
        <TemplatePreviewModal
          template={previewTemplate}
          website={previewWebsite}
          device={previewDevice}
          onDeviceChange={setPreviewDevice}
          onSelect={handleSelectTemplate}
          onClose={() => setPreviewTemplate(null)}
        />
      )}
    </div>
  );
};
