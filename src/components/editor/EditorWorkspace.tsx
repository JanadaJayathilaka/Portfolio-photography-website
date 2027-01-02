"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useEditorStore } from "@/store/editorStore";
import { EditorCanvas } from "./EditorCanvas";
import { EditorHeader } from "./EditorHeader";
import { EditorSidebar } from "./EditorSidebar";
import { PropertiesPanel } from "./PropertiesPanel";

interface EditorWorkspaceProps {
  readonly projectId: string;
}

export const EditorWorkspace = ({ projectId }: EditorWorkspaceProps) => {
  const website = useEditorStore((s) => s.website);
  const isLoading = useEditorStore((s) => s.isLoading);
  const loadError = useEditorStore((s) => s.loadError);
  const loadProject = useEditorStore((s) => s.loadProject);
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);
  const flushSave = useEditorStore((s) => s.flushSave);

  useEffect(() => {
    loadProject(projectId);
  }, [projectId, loadProject]);

  // Global keyboard shortcuts for Undo, Redo, and Save
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isModifier = e.metaKey || e.ctrlKey;
      if (!isModifier) return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";

      if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        flushSave();
        return;
      }

      if (isTyping) return;

      if (e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (
        (e.key.toLowerCase() === "z" && e.shiftKey) ||
        e.key.toLowerCase() === "y"
      ) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, flushSave]);

  if (isLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3 bg-stone-50">
        <Loader2 className="h-6 w-6 animate-spin text-stone-600" />
        <p className="text-sm text-stone-600">Loading your photography studio…</p>
      </div>
    );
  }

  if (loadError || !website) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 p-6 text-center">
        <div className="max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-sans text-2xl font-semibold tracking-tight text-stone-900">
            Project Not Found Locally
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {loadError ??
              "This project could not be loaded from your browser's local storage. Because Lumina works without accounts, projects are saved on the browser and device where they were created."}
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              href="/templates"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Browse Templates
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-stone-200 px-5 py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-stone-100">
      <EditorHeader />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <EditorSidebar />
        <EditorCanvas />
        <PropertiesPanel />
      </div>
    </div>
  );
};
