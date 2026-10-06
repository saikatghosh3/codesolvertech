import { prisma } from "@/src/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { readAccessToken, verifyAccessToken } from "@/src/lib/auth";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Edit,
  ExternalLink,
  Globe,
  Clock,
  Star,
  CheckCircle2,
  Archive,
} from "lucide-react";
import GithubIcon from "@/src/components/shared/GithubIcon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Details • CodeSolverTech Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminViewProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await verifyAccessToken(await readAccessToken());

  if (!session) {
    redirect("/dashboard/login?reason=expired");
  }

  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
  });

  if (!project) {
    notFound();
  }

  const technologies = Array.isArray(project.technologies)
    ? (project.technologies as string[])
    : [];
  const keyFeatures = Array.isArray(project.keyFeatures)
    ? (project.keyFeatures as string[])
    : [];
  const gallery = Array.isArray(project.additionalImages)
    ? (project.additionalImages as Array<{ id: string; url: string; name?: string }>)
    : [];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Top Header & Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-slate-500 hover:text-text-main transition-colors"
        >
          <ArrowLeft size={16} className="hidden sm:inline-block" />
          <span>Back to Projects</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={`/projects/${project.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <span>Public View</span>
            <ExternalLink size={13} className="hidden sm:inline-block" />
          </Link>

          <Link
            href={`/dashboard/projects/${project.id}/edit`}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold shadow-md shadow-primary/25 transition-all"
          >
            <Edit size={14} className="hidden sm:inline-block" />
            <span>Edit Project</span>
          </Link>
        </div>
      </div>

      {/* Main Showcase Hero Frame */}
      <div className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm overflow-hidden">
        <div className="relative h-72 sm:h-96 w-full bg-slate-100 dark:bg-black/60">
          <Image
            src={project.mainImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />

          {/* Floating Pill Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-950/80 text-white backdrop-blur-md">
              {project.category}
            </span>
            {project.status === "PUBLISHED" ? (
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/90 text-white backdrop-blur-md flex items-center gap-1.5">
                <CheckCircle2 size={12} />
                Published
              </span>
            ) : project.status === "ARCHIVED" ? (
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-600/90 text-white backdrop-blur-md flex items-center gap-1.5">
                <Archive size={12} />
                Archived
              </span>
            ) : (
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/90 text-white backdrop-blur-md flex items-center gap-1.5">
                <Clock size={12} />
                Draft
              </span>
            )}

            {project.featured && (
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-500/90 text-white backdrop-blur-md flex items-center gap-1.5">
                <Star size={12} className="fill-white" />
                Featured
              </span>
            )}
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {project.title}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-2xl font-mono">
              Slug: /projects/{project.slug}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-100 dark:border-white/6 text-xs">
          <div>
            <span className="font-mono text-slate-400 block mb-1">CLIENT</span>
            <span className="font-bold text-text-main">{project.clientName || "Proprietary / Agency"}</span>
          </div>
          <div>
            <span className="font-mono text-slate-400 block mb-1">DURATION</span>
            <span className="font-bold text-text-main">{project.duration || "N/A"}</span>
          </div>
          <div>
            <span className="font-mono text-slate-400 block mb-1">KEY METRIC</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {project.metrics || "N/A"}
            </span>
          </div>
          <div>
            <span className="font-mono text-slate-400 block mb-1">COMPLETION</span>
            <span className="font-bold text-text-main">
              {project.completionDate
                ? new Date(project.completionDate).toLocaleDateString()
                : "Active Sprint"}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8 space-y-6">
          {project.shortDescription && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-bold">
                Short Summary
              </h3>
              <p className="text-sm text-text-main leading-relaxed">
                {project.shortDescription}
              </p>
            </div>
          )}

          {project.description && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-bold">
                Full Description / Case Study
              </h3>
              <p className="text-sm text-text-muted leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>
          )}

          {/* Tech Stack */}
          {technologies.length > 0 && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 font-bold">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/5 text-text-main border border-slate-200 dark:border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key Features */}
          {keyFeatures.length > 0 && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 font-bold">
                Key Features
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-text-main">
                {keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-white/6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors"
              >
                <Globe size={14} className="hidden sm:inline-block" />
                <span>Visit Live Application</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 text-text-main text-xs font-semibold hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              >
                <GithubIcon size={14} className="hidden sm:inline-block" />
                <span>Source Repository</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      {gallery.length > 0 && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-text-main">Gallery & Deliverables</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((img) => (
              <div
                key={img.id}
                className="relative h-44 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10"
              >
                <Image
                  src={img.url}
                  alt={img.name || "Gallery image"}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
