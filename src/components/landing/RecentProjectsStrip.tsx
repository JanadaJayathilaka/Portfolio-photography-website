"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { ProjectSummary } from "@/types";
import { projectRepository } from "@/lib/storage";
import { Eyebrow } from "@/components/ui";
import { ProjectCard } from "./ProjectCard";

const EMPTY_LIST: readonly ProjectSummary[] = [];

function subscribeStorage(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

let cachedSignature = "";
let cachedSummaries: readonly ProjectSummary[] = EMPTY_LIST;

function getClientProjectsSnapshot(): readonly ProjectSummary[] {
  const result = projectRepository.listSummaries();
  if (!result.ok) return EMPTY_LIST;

  const signature = result.data
    .map((p) => `${p.id}:${p.updatedAt}:${p.name}`)
    .join("|");
  if (signature !== cachedSignature) {
    cachedSignature = signature;
    cachedSummaries = result.data;
  }
  return cachedSummaries;
}

function getServerProjectsSnapshot(): readonly ProjectSummary[] {
  return EMPTY_LIST;
}

export const RecentProjectsStrip = () => {
  const storedProjects = useSyncExternalStore(
    subscribeStorage,
    getClientProjectsSnapshot,
    getServerProjectsSnapshot
  );
  const [deletedIds, setDeletedIds] = useState<readonly string[]>([]);

  const handleDelete = useCallback((id: string) => {
    const res = projectRepository.delete(id);
    if (res.ok) {
      cachedSignature = "";
      setDeletedIds((prev) => [...prev, id]);
    }
  }, []);

  const projects = storedProjects.filter((p) => !deletedIds.includes(p.id));

  if (projects.length === 0) return null;

  return (
    <section className="border-y border-stone-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <Eyebrow className="tracking-[0.2em]">Continue Working</Eyebrow>
            <h2 className="mt-1 font-sans text-2xl font-semibold tracking-tight text-stone-900">
              Portfolio Your Projects
            </h2>
          </div>
          <Link
            href="/templates"
            className="text-xs font-semibold text-stone-700 underline-offset-4 hover:underline"
          >
            + New from template
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
