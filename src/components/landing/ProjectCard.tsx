"use client";

import Link from "next/link";
import { ArrowRight, Clock, ExternalLink, Trash2 } from "lucide-react";
import type { ProjectSummary } from "@/types";
import { IconButton } from "@/components/ui";

interface ProjectCardProps {
  readonly project: ProjectSummary;
  readonly onDelete: (id: string) => void;
}

export const ProjectCard = ({ project, onDelete }: ProjectCardProps) => {
  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-stone-50/70 transition hover:border-stone-400">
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
        <IconButton
          variant="danger"
          size="xs"
          onClick={() => onDelete(project.id)}
          title="Delete local project"
          aria-label={`Delete ${project.name}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </IconButton>
      </div>
    </div>
  );
};
