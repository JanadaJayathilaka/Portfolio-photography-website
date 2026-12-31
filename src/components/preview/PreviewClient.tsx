"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, EyeOff, Pencil } from "lucide-react";
import type { DeviceViewport, StorageResult, Website } from "@/types";
import { projectRepository } from "@/lib/storage";
import { DeviceSwitcher } from "@/components/editor/DeviceSwitcher";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";

interface PreviewClientProps {
  readonly projectId: string;
}

function subscribeNoop(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

const snapshotCache = new Map<
  string,
  { rawKey: string; result: StorageResult<Website> }
>();

function readCachedProject(projectId: string): StorageResult<Website> {
  const result = projectRepository.getById(projectId);
  const rawKey = result.ok
    ? `ok:${result.data.updatedAt}:${result.data.sections.length}`
    : `err:${result.error.code}:${result.error.message}`;

  const existing = snapshotCache.get(projectId);
  if (existing && existing.rawKey === rawKey) {
    return existing.result;
  }
  snapshotCache.set(projectId, { rawKey, result });
  return result;
}

function getServerSnapshot(): StorageResult<Website> | null {
  return null;
}

export function PreviewClient({ projectId }: PreviewClientProps) {
  const projectResult = useSyncExternalStore(
    subscribeNoop,
    () => readCachedProject(projectId),
    getServerSnapshot
  );

  const [device, setDevice] = useState<DeviceViewport>("desktop");
  const [toolbarVisible, setToolbarVisible] = useState(true);

  if (projectResult === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 text-sm text-stone-500">
        Loading preview…
      </div>
    );
  }

  if (!projectResult.ok) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 p-6 text-center">
        <div className="max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-medium text-stone-900">
            Preview Unavailable
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {projectResult.error.message}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Browse Templates
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const website = projectResult.data;
  const isFramed = device !== "desktop";

  return (
    <div
      className={`min-h-screen ${
        isFramed ? "bg-stone-200 p-4 sm:p-8" : "bg-white"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          device === "desktop"
            ? "w-full"
            : device === "tablet"
              ? "w-[768px] max-w-full overflow-hidden rounded-2xl border-4 border-stone-900 shadow-2xl"
              : "w-[390px] max-w-full overflow-hidden rounded-2xl border-4 border-stone-900 shadow-2xl"
        }`}
      >
        <WebsiteRenderer website={website} editable={false} />
      </div>

      {/* Subtle Floating Preview Controls */}
      {toolbarVisible ? (
        <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-stone-200 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md">
          <DeviceSwitcher value={device} onChange={setDevice} />
          <Link
            href={`/editor/${website.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-800"
          >
            <Pencil className="h-3.5 w-3.5" />
            Return to Editor
          </Link>
          <button
            type="button"
            onClick={() => setToolbarVisible(false)}
            title="Hide preview toolbar"
            aria-label="Hide preview toolbar"
            className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setToolbarVisible(true)}
          className="fixed right-5 bottom-5 z-40 rounded-full bg-stone-900/80 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-xs transition hover:bg-stone-900"
        >
          Show Controls
        </button>
      )}
    </div>
  );
}
