"use client";

import { memo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./projects-data";
import { getProjectPath, getProjectTargetUrl } from "./project-url";
import { useCopyUrl } from "./useCopyUrl";
import ProjectCardView from "./ProjectCardView";

/**
 * Interactive card shell. Keeps only the copy affordance as state so the
 * heavy preview subtree below stays memoized and does not re-render when
 * a sibling card's `copied` flag flips.
 */
const ProjectCard = memo(function ProjectCard({ project }: { project: Project }) {
  const { copied, copyUrl } = useCopyUrl();
  const isInProgress = project.status === "in-progress";

  const handleCopy = () => copyUrl(getProjectTargetUrl(project));

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-xl dark:border-white/[0.08] dark:bg-[#080c17]">
      <ProjectCardView
        project={project}
        isInProgress={isInProgress}
        copied={copied}
        onCopy={handleCopy}
      >
        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06]">
          <Link
            href={project.slug ? `/projects/${project.slug}` : getProjectPath(project)}
            className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark transition-colors tracking-wide"
          >
            <span>{isInProgress ? "View build details" : "Read case study"}</span>
            <ArrowUpRight
              size={14}
              className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>
      </ProjectCardView>
    </article>
  );
});

export default ProjectCard;
