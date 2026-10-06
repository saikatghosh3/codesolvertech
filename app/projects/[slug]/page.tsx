import { prisma } from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import GithubIcon from "@/src/components/shared/GithubIcon";
import type { Metadata } from "next";
import { ProjectStatus } from "@prisma/client";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const project = await prisma.project.findFirst({
      where: {
        slug,
        status: ProjectStatus.PUBLISHED,
      },
      select: {
        title: true,
        shortDescription: true,
        description: true,
        mainImage: true,
        category: true,
      },
    });

    if (!project) {
      return {
        title: "Project Not Found | CodeSolverTech",
        description: "The requested portfolio project could not be found.",
      };
    }

    const title = `${project.title} — Case Study | CodeSolverTech`;
    const description =
      project.shortDescription ||
      project.description?.slice(0, 160) ||
      "Explore this custom engineering case study by CodeSolverTech.";

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        images: [
          {
            url: project.mainImage,
            width: 1200,
            height: 630,
            alt: project.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [project.mainImage],
      },
    };
  } catch {
    return {
      title: "Portfolio Project | CodeSolverTech",
      description: "Explore our software engineering and design case studies.",
    };
  }
}

export default async function PublicProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let project = null;

  try {
    project = await prisma.project.findFirst({
      where: {
        slug,
        status: ProjectStatus.PUBLISHED, // Only published projects accessible to public
      },
    });
  } catch (error) {
    console.error("[Project Detail DB Error]", error);
  }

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
    <article className="min-h-screen pt-28 sm:pt-36 pb-24 bg-background relative overflow-hidden transition-colors duration-300">
      {/* Subtle Cybernetic Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.03] pointer-events-none bg-[radial-gradient(#0284c7_1px,transparent_1px)] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] bg-size-[32px_32px]" />

      {/* Ambient Lighting Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-180 h-120 bg-primary/10 dark:bg-cyan-500/10 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-140 h-100 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Breadcrumbs Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/#projects" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <ChevronRight size={12} />
          <span className="text-text-main font-semibold truncate max-w-xs">{project.title}</span>
        </nav>

        {/* Hero Header */}
        <div className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 border border-primary/25 text-primary">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5">
              {project.projectType}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25">
                Featured Case Study
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-text-main tracking-tight leading-[1.1]">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-3xl">
              {project.shortDescription}
            </p>
          )}

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105"
              >
                <span>Live Project Experience</span>
                <ArrowUpRight size={16} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-text-main text-xs sm:text-sm font-semibold hover:border-primary transition-all"
              >
                <GithubIcon size={16} />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Featured Main Image Browser Mockup */}
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-2xl">
          {/* Browser Header Bar */}
          <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#060a13] border-b border-slate-200 dark:border-white/6 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="px-4 py-1 rounded-md bg-white/90 dark:bg-white/4 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-500 max-w-sm truncate">
              codesolvertech.com/projects/{project.slug}
            </div>
            <div className="text-[11px] font-mono text-emerald-500 flex items-center gap-1">
              <CheckCircle2 size={13} />
              <span>Production</span>
            </div>
          </div>

          {/* Main Image Viewport */}
          <div className="relative h-80 sm:h-125 lg:h-155 w-full bg-slate-900/10 dark:bg-black/60">
            <Image
              src={project.mainImage}
              alt={project.title}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
        </div>

        {/* Project Meta Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm">
          <div>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
              Client / Organization
            </span>
            <span className="text-sm font-bold text-text-main">
              {project.clientName || "Confidential Client"}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
              Timeline Duration
            </span>
            <span className="text-sm font-bold text-text-main">
              {project.duration || "Agile Sprints"}
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
              Key Metric / Impact
            </span>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <TrendingUp size={14} />
              <span>{project.metrics || "Delivered on Schedule"}</span>
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
              Completion Date
            </span>
            <span className="text-sm font-bold text-text-main">
              {project.completionDate
                ? new Date(project.completionDate).toLocaleDateString(undefined, {
                    month: "short",
                    year: "numeric",
                  })
                : "Continuous Deployment"}
            </span>
          </div>
        </div>

        {/* Case Study Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
          {/* Main Narrative (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-text-main tracking-tight mb-4">
                About the Project & Scope
              </h2>
              <div className="prose dark:prose-invert max-w-none text-text-muted text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
                {project.description}
              </div>
            </div>

            {/* Key Features */}
            {keyFeatures.length > 0 && (
              <div className="pt-4">
                <h3 className="text-lg font-bold text-text-main tracking-tight mb-4">
                  Key Technical Features & Architecture
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-text-main leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Tech Stack & Meta (1 col) */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-text-main uppercase tracking-wider font-mono">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/5 text-text-main font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Ready to build CTA */}
            <div className="p-6 rounded-2xl bg-linear-to-br from-primary/10 via-cyan-500/10 to-transparent border border-primary/20 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-md shadow-primary/25">
                <Sparkles size={20} />
              </div>
              <h4 className="text-base font-bold text-text-main">
                Have a Similar Vision?
              </h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Let&apos;s build high-performance software for your company with precision architecture.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-1"
              >
                <span>Schedule a Consultation</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Gallery Showcase Grid */}
        {gallery.length > 0 && (
          <div className="pt-8 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-text-main tracking-tight">
                Project Gallery & Visual Assets
              </h2>
              <p className="text-xs sm:text-sm text-text-muted mt-1">
                High-resolution mockups and product snapshots served through high-performance edge CDN delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gallery.map((img) => (
                <div
                  key={img.id}
                  className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-md group"
                >
                  <Image
                    src={img.url}
                    alt={img.name || project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
