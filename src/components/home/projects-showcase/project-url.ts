import type { Project } from "./projects-data";

const FALLBACK_ORIGIN = "https://codesolvertech.com";

/**
 * Derives a stable slug for projects that never got one persisted.
 * Mirrors the card's own fallback so the address bar and the copied
 * URL can never disagree.
 */
export function getProjectSlug(project: Pick<Project, "slug" | "title">): string {
  return project.slug || project.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
}

/** The canonical in-site path for a project's case study page. */
export function getProjectPath(project: Pick<Project, "slug" | "title">): string {
  return `/projects/${getProjectSlug(project)}`;
}

/**
 * Render-safe href for a project's "live" link, so anchors get a real
 * `href` (middle-click, new tab, crawlers) without touching `window`.
 * Projects with no published live URL fall back to their case study page.
 */
export function getProjectLiveHref(project: Pick<Project, "slug" | "title" | "liveUrl">): string {
  if (project.liveUrl?.startsWith("http")) return project.liveUrl;

  return getProjectPath(project);
}

/**
 * Resolved only inside a click handler, never during render, so reading
 * `window` stays out of the server render path entirely.
 */
export function getProjectTargetUrl(project: Project): string {
  if (project.liveUrl?.startsWith("http")) return project.liveUrl;

  if (typeof window !== "undefined") {
    return `${window.location.origin}${getProjectPath(project)}`;
  }

  return `${FALLBACK_ORIGIN}${getProjectPath(project)}`;
}
