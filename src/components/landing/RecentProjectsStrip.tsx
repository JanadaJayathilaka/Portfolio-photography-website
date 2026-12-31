"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ExternalLink, Trash2 } from "lucide-react";
import type { ProjectSummary } from "@/types";
import { projectRepository } from "@/lib/storage";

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

export function RecentProjectsStrip() {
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
            <p className="text-[11px] font-semibold tracking-[0.2em] text-stone-500 uppercase">
              Continue Working
            </p>
            <h2 className="mt-1 font-serif text-2xl text-stone-900">
              Your Local Browser Projects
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
            <div
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-stone-50/70 transition hover:border-stone-400"
            >
              <div className="flex items-center gap-4 p-4">
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-stone-200">
                  {project.previewImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.previewImage}
                      alt={project.name}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-stone-900">
                    {project.name}
                  </h3>
                  <p className="truncate text-xs text-stone-500">
                    {project.photographerName}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-stone-400">
                    <Clock className="h-3 w-3" />
                    Updated {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-stone-200/80 bg-white px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/editor/${project.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-stone-900 hover:underline"
                  >
                    Open Editor
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href={`/preview/${project.id}`}
                    className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900"
                  >
                    Preview
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(project.id)}
                  className="rounded p-1 text-stone-400 transition hover:bg-red-50 hover:text-red-600"
                  title="Delete local project"
                  aria-label={`Delete ${project.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
