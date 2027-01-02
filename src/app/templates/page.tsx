import type { Metadata } from "next";
import { SiteNavbar } from "@/components/common/SiteNavbar";
import { TemplateGalleryClient } from "@/components/template-gallery/TemplateGalleryClient";

export const metadata: Metadata = {
  title: "Templates — Lumina Photography Website Builder",
  description:
    "Browse five original photography website templates: Elegant Wedding, Cinematic Portfolio, Minimal Studio, Luxury Editorial, and Warm Lifestyle.",
};

const TemplatesPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <SiteNavbar />
      <main className="flex-1">
        <TemplateGalleryClient />
      </main>
    </div>
  );
};

export default TemplatesPage;
