"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  ExternalLink,
  Search,
  Trash2,
  Edit,
  Eye,
  Star,
  CheckCircle2,
  RefreshCw,
  Layers,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useToast } from "@/src/components/shared/ToastProvider";

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  stage?: string | null;
  progress?: number | null;
  featured: boolean;
  shortDescription?: string;
  mainImage: string;
  liveUrl?: string;
  metrics?: string;
  createdAt: string;
}

export default function DashboardProjectsPage() {
  const toast = useToast();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT" | "ARCHIVED">("ALL");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  // Delete modal state
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteTitle, setDeleteTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (categoryFilter !== "All") params.set("category", categoryFilter);
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (featuredOnly) params.set("featured", "true");

      const res = await fetch(`/api/admin/projects?${params.toString()}`);
      const data = await res.json();

      if (res.ok && data.success) {
        setProjects(data.projects || []);
      } else {
        toast.error(data.error || "Failed to load projects.");
      }
    } catch {
      toast.error("Could not connect to projects API.");
    } finally {
      setIsLoading(false);
    }
  }, [search, categoryFilter, statusFilter, featuredOnly, toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProjects();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchProjects]);

  // Toggle Publish / Unpublish
  const handleToggleStatus = async (project: ProjectItem) => {
    const newStatus = project.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const res = await fetch(`/api/admin/projects/${project.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Project ${newStatus === "PUBLISHED" ? "published live" : "moved to drafts"}.`);
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? { ...p, status: newStatus } : p))
        );
      } else {
        toast.error(data.error || "Failed to update status.");
      }
    } catch {
      toast.error("Status update request failed.");
    }
  };

  // Toggle Featured status
  const handleToggleFeatured = async (project: ProjectItem) => {
    const newFeatured = !project.featured;
    try {
      const res = await fetch(`/api/admin/projects/${project.id}/featured`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: newFeatured }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(newFeatured ? "Marked as featured on showcase." : "Removed from featured list.");
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? { ...p, featured: newFeatured } : p))
        );
      } else {
        toast.error(data.error || "Failed to update featured state.");
      }
    } catch {
      toast.error("Featured update request failed.");
    }
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/projects/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Project and associated R2 images deleted safely.");
        setProjects((prev) => prev.filter((p) => p.id !== deleteId));
        setDeleteId(null);
      } else {
        toast.error(data.error || "Failed to delete project.");
      }
    } catch {
      toast.error("Delete request failed.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
            Manage Projects
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Create, edit, publish, and manage case studies and client deployments.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="group/btn-addproj relative p-[1.5px] rounded-xl overflow-hidden inline-block transition-transform duration-300 hover:scale-105 active:scale-95 shadow-md shadow-primary/25 select-none w-max"
        >
          <div
            className="absolute inset-[-300%] animate-border-beam-fast pointer-events-none opacity-90 group-hover/btn-addproj:opacity-100 transition-opacity"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, #3b82f6 290deg, #ffffff 330deg, #00e5ff 360deg)",
            }}
          />
          <div
            className="absolute inset-[-300%] animate-border-beam-fast blur-md opacity-40 group-hover/btn-addproj:opacity-75 transition-opacity pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, #3b82f6 290deg, #ffffff 330deg, #00e5ff 360deg)",
            }}
          />
          <div className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[10.5px] bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-bold transition-colors">
            <Plus size={16} className="hidden sm:inline-block" />
            <span>Add New Project</span>
          </div>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects by title or client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-text-main placeholder:text-slate-400 focus:outline-none focus:border-primary"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Tabs */}
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-white/5 p-1 border border-slate-200/60 dark:border-white/5">
            {(["ALL", "PUBLISHED", "DRAFT", "ARCHIVED"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-white dark:bg-[#0c1222] text-primary shadow-xs font-bold"
                    : "text-slate-500 hover:text-text-main"
                }`}
              >
                {st === "ALL" ? "All" : st === "PUBLISHED" ? "Published" : st === "DRAFT" ? "Drafts" : "Archived"}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter projects by category"
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-white/10 text-xs font-semibold text-text-main focus:outline-none focus:border-primary"
          >
            <option value="All">All Categories</option>
            <option value="SaaS">SaaS</option>
            <option value="E-Commerce">E-Commerce</option>
            <option value="Portfolio">Portfolio</option>
            <option value="Landing Page">Landing Page</option>
            <option value="Dashboard">Dashboard</option>
            <option value="Other">Other</option>
          </select>

          {/* Featured Filter */}
          <button
            onClick={() => setFeaturedOnly(!featuredOnly)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              featuredOnly
                ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-bold"
                : "bg-slate-50 dark:bg-white/3 border-slate-200 dark:border-white/10 text-slate-500 hover:text-text-main"
            }`}
          >
            <Star size={13} className={`hidden sm:inline-block ${featuredOnly ? "fill-cyan-500" : ""}`} />
            <span>Featured</span>
          </button>

          {/* Refresh */}
          <button
            onClick={fetchProjects}
            className="p-2 rounded-xl bg-slate-50 dark:bg-white/3 border border-slate-200 dark:border-white/10 text-slate-500 hover:text-text-main transition-colors cursor-pointer"
            title="Refresh List"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 p-5 space-y-4 animate-pulse"
            >
              <div className="h-44 rounded-xl bg-slate-200 dark:bg-white/10" />
              <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
              <div className="h-3.5 w-full rounded bg-slate-100 dark:bg-white/5" />
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 p-12 text-center">
          <Layers size={40} className="mx-auto text-slate-400 mb-3 opacity-60" />
          <h3 className="text-base font-bold text-text-main">No projects match your filter</h3>
          <p className="text-xs text-text-muted mt-1 max-w-sm mx-auto">
            {search || categoryFilter !== "All" || statusFilter !== "ALL" || featuredOnly
              ? "Try resetting your search or filter options to see all projects."
              : "You have not added any projects yet. Create your first project to make it live!"}
          </p>
          <div className="mt-5">
            <Link
              href="/dashboard/projects/new"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold shadow-md shadow-primary/25 transition-all"
            >
              <Plus size={15} />
              <span>Create Project</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-sm overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-all duration-200"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative h-44 w-full bg-slate-100 dark:bg-black/50 overflow-hidden">
                  <Image
                    src={project.mainImage}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Top floating pills */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-900/80 text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.stage === "Active Build" || (project.progress && project.progress < 100) ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/90 text-white backdrop-blur-md flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        Active Build
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/90 text-white backdrop-blur-md flex items-center gap-1">
                        <CheckCircle2 size={10} />
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Featured star button */}
                  <button
                    onClick={() => handleToggleFeatured(project)}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md text-white transition-transform hover:scale-110 cursor-pointer"
                    title={project.featured ? "Remove featured" : "Mark as featured"}
                  >
                    <Star
                      size={14}
                      className={project.featured ? "fill-amber-400 text-amber-400" : "text-white/60"}
                    />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="font-bold text-base text-text-main line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-1.5 line-clamp-2 leading-relaxed">
                    {project.shortDescription || "No short description provided."}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-white/4">
                    <span>Slug: /{project.slug}</span>
                    {project.metrics && (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {project.metrics}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Bar Footer */}
              <div className="p-4 bg-slate-50/70 dark:bg-white/2 border-t border-slate-100 dark:border-white/6 flex items-center justify-between">
                {/* Status Toggle Button */}
                <button
                  onClick={() => handleToggleStatus(project)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition-colors cursor-pointer ${
                    project.status === "PUBLISHED"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20"
                      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20"
                  }`}
                >
                  {project.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                </button>

                {/* Management Action Buttons */}
                <div className="flex items-center gap-1.5">
                  {/* Public Preview */}
                  <Link
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/8 text-slate-500 hover:text-text-main transition-colors"
                    title="Public View"
                  >
                    <ExternalLink size={14} />
                  </Link>

                  {/* Admin Details */}
                  <Link
                    href={`/dashboard/projects/${project.id}`}
                    className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/8 text-slate-500 hover:text-text-main transition-colors"
                    title="View Full Info"
                  >
                    <Eye size={14} />
                  </Link>

                  {/* Edit */}
                  <Link
                    href={`/dashboard/projects/${project.id}/edit`}
                    className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/8 text-primary hover:text-primary-dark transition-colors"
                    title="Edit Project"
                  >
                    <Edit size={14} />
                  </Link>

                  {/* Delete */}
                  <button
                    onClick={() => {
                      setDeleteId(project.id);
                      setDeleteTitle(project.title);
                    }}
                    className="p-1.5 rounded-lg hover:bg-rose-500/15 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    title="Delete Project"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0a0f1d] border border-slate-200 dark:border-white/10 shadow-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-text-main">Delete Project</h3>
              <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
                Are you sure you want to delete <strong className="text-text-main">{deleteTitle}</strong>?
                This will permanently remove the database record and safely delete its associated Cloudflare R2 images.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/25 transition-all flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <>
                    <RefreshCw size={13} className="animate-spin hidden sm:inline-block" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={13} className="hidden sm:inline-block" />
                    <span>Confirm Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
