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

export const PreviewClient = ({ projectId }: PreviewClientProps) => {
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
      ? "max-w-[1600px] rounded-none ring-0 ring-transparent shadow-none"
      : device === "tablet"
        ? "max-w-[768px] overflow-hidden rounded-2xl ring-4 ring-stone-900 shadow-2xl"
        : "max-w-[390px] overflow-hidden rounded-2xl ring-4 ring-stone-900 shadow-2xl";

  return (
    <div
      className={`min-h-screen transition-[background-color,padding] duration-300 ease-out ${
        isFramed ? "bg-stone-200 p-4 sm:p-8" : "bg-white p-0"
      }`}
    >
      <div
        className={`mx-auto w-full transition-[max-width,border-radius,box-shadow] duration-300 ease-out will-change-[max-width] ${frameClasses}`}
      >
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
};
