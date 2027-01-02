"use client";

import { useState, useSyncExternalStore } from "react";
import type { DeviceViewport, StorageResult, Website } from "@/types";
import { projectRepository } from "@/lib/storage";
import { WebsiteRenderer } from "@/components/sections/WebsiteRenderer";
import { PreviewErrorState } from "./PreviewErrorState";
import { PreviewToolbar } from "./PreviewToolbar";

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
    return <PreviewErrorState message={projectResult.error.message} />;
  }

  const website = projectResult.data;
  const isFramed = device !== "desktop";
  const frameClasses =
    device === "desktop"
      ? "w-full"
      : device === "tablet"
        ? "w-[768px] max-w-full overflow-hidden rounded-2xl border-4 border-stone-900 shadow-2xl"
        : "w-[390px] max-w-full overflow-hidden rounded-2xl border-4 border-stone-900 shadow-2xl";

  return (
    <div
      className={`min-h-screen ${
        isFramed ? "bg-stone-200 p-4 sm:p-8" : "bg-white"
      }`}
    >
      <div className={`mx-auto transition-all duration-300 ${frameClasses}`}>
        <WebsiteRenderer website={website} editable={false} />
      </div>

      <PreviewToolbar
        projectId={website.id}
        device={device}
        visible={toolbarVisible}
        onDeviceChange={setDevice}
        onToggleVisible={setToolbarVisible}
      />
    </div>
  );
}
