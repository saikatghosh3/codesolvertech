"use client";

import { memo, useState, type ReactNode } from "react";
import { Activity, Globe, Monitor, TrendingUp } from "lucide-react";
import Image from "next/image";
import type { Project } from "./projects-data";
import { getProjectLiveHref } from "./project-url";
import ProjectBrowserBar from "./ProjectBrowserBar";

function ProjectPreviewImage({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={`${alt} preview unavailable`}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-sky-100 via-slate-100 to-blue-100 text-slate-400 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950"
      >
        <Monitor className="h-9 w-9" strokeWidth={1.4} />
        <span className="text-xs font-medium">Preview unavailable</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`${alt} website preview`}
      fill
      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      onError={() => setHasError(true)}
    />
  );
}

/** Consistent, image-led project card presentation. */
const ProjectCardView = memo(function ProjectCardView({
  project,
  isInProgress,
  copied,
  onCopy,
  children,
}: {
  project: Project;
  isInProgress: boolean;
  copied: boolean;
  onCopy: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="overflow-hidden border-b border-slate-200/80 dark:border-white/[0.06]">
        <ProjectBrowserBar
          project={project}
          isInProgress={isInProgress}
          copied={copied}
          onCopy={onCopy}
        />

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
          <ProjectPreviewImage key={project.image} src={project.image} alt={project.title} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />

          <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
            {project.metrics && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 text-xs text-white shadow-sm backdrop-blur-md">
                <TrendingUp className="h-3.5 w-3.5 text-cyan-300" />
                <span className="font-semibold">{project.metrics}</span>
              </div>
            )}
          </div>

          {project.liveUrl?.startsWith("http") && (
            <a
              href={getProjectLiveHref(project)}
              target="_blank"
              rel="noopener noreferrer"
              title="Open live project in a new tab"
              aria-label={`Open the live site for ${project.title}`}
              className="absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white shadow-sm backdrop-blur-md transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Globe className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="truncate text-xs font-semibold text-primary">{project.category}</span>
          {isInProgress && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
              <Activity className="h-3 w-3" />
              In progress
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="mb-2 line-clamp-2 text-xl font-bold tracking-tight text-text-main transition-colors group-hover:text-primary sm:text-2xl">
            {project.title}
          </h3>
          <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-text-muted">
            {project.description}
          </p>

          {isInProgress && project.progress !== undefined && (
            <div className="mb-5 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.03]">
              <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                <span className="truncate font-medium text-text-muted">{project.stage || "Active build"}</span>
                <span className="shrink-0 font-semibold text-text-main">{project.progress}%</span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
                role="progressbar"
                aria-label={`${project.title} progress`}
                aria-valuenow={project.progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 transition-[width] duration-700"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 5 && (
                <span className="px-1 py-1 text-[11px] text-text-muted">+{project.tags.length - 5}</span>
              )}
            </div>
          )}
        </div>

        <div className="mt-auto pt-5">{children}</div>
      </div>
    </div>
  );
});

export default ProjectCardView;
