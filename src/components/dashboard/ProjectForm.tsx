"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UploadCloud,
  X,
  Sparkles,
  RefreshCw,
  Globe,
  CheckCircle2,
  Image as ImageIcon,
  FileText,
  Folder,
  Layers,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useToast } from "@/src/components/shared/ToastProvider";
import { slugify } from "@/src/lib/utils/slugify";

interface ProjectFormProps {
  mode: "create" | "edit";
  projectId?: string;
}

const CATEGORIES = [
  "SaaS",
  "E-Commerce",
  "Web Application",
  "Mobile App",
  "Portfolio",
  "Landing Page",
  "Dashboard",
  "AI & Automation",
  "Full-Stack Solution",
  "Other",
];

export default function ProjectForm({ mode, projectId }: ProjectFormProps) {
  const router = useRouter();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isLoadingProject, setIsLoadingProject] = useState(mode === "edit");

  // Core Form Fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("SaaS");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [projectStage, setProjectStage] = useState<"Active Build" | "Completed">("Active Build");

  // Mandatory Image Upload State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [imageKey, setImageKey] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Form Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load project details in edit mode
  useEffect(() => {
    if (mode !== "edit" || !projectId) return;

    async function loadProject() {
      try {
        const res = await fetch(`/api/admin/projects/${projectId}`);
        const data = await res.json();
        if (res.ok && data.success) {
          const p = data.project;
          setTitle(p.title || "");
          setSlug(p.slug || "");
          setCategory(p.category || "SaaS");
          if (p.stage === "Active Build" || (p.progress && p.progress < 100)) {
            setProjectStage("Active Build");
          } else {
            setProjectStage("Completed");
          }
          setShortDescription(p.shortDescription || "");
          setDescription(p.description || "");
          setLiveUrl(p.liveUrl || "");
          if (p.mainImage) {
            setImageUrl(p.mainImage);
            setImagePreview(p.mainImage);
          }
          if (p.mainImageKey) {
            setImageKey(p.mainImageKey);
          }
        } else {
          toast.error(data.error || "Project not found.");
          router.push("/dashboard/projects");
        }
      } catch {
        toast.error("Failed to load project details.");
      } finally {
        setIsLoadingProject(false);
      }
    }

    loadProject();
  }, [mode, projectId, router, toast]);

  // Title change -> automatically generate SEO slug
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (mode === "create") {
      setSlug(slugify(val));
    }
  };

  // Image Upload Handler
  const uploadImage = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp", "image/jpg"].includes(file.type)) {
      toast.error("Unsupported file format. Please upload JPG, PNG, or WEBP.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image file exceeds the 10MB limit.");
      return;
    }

    // Set immediate client-side preview
    setImageFile(file);
    const objectUrl = URL.createObjectURL(file);
    setImagePreview(objectUrl);

    // Upload through the authenticated API route
    setIsUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("projectId", slug || projectId || "project");
      formData.append("folder", "projects");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setImageUrl(data.file.url);
        setImageKey(data.file.key);
        toast.success(
          mode === "edit"
            ? "New cover image uploaded. Save changes to update."
            : "Project cover image uploaded."
        );
      } else {
        toast.error(data.error || "Failed to upload image.");
        // Revert preview if upload failed and there was no previous image
        if (!imageUrl) {
          setImagePreview(null);
          setImageFile(null);
        }
      }
    } catch {
      toast.error("Network error while uploading image.");
      if (!imageUrl) {
        setImagePreview(null);
        setImageFile(null);
      }
    } finally {
      setIsUploadingImage(false);
    }
  };

  // File input change
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadImage(file);
    }
  };

  // Drag-and-drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadImage(file);
    }
  };

  // Remove current image
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setImageUrl("");
    setImageKey("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Submit Handler
  const handleSubmit = async () => {
    const finalTitle = title.trim();
    if (!finalTitle) {
      toast.error("Project title is required.");
      return;
    }

    if (isUploadingImage) {
      toast.error("Please wait for the image upload to complete.");
      return;
    }

    // MANDATORY Image check
    const finalMainImage = imageUrl.trim() || imagePreview?.trim();
    if (!finalMainImage) {
      toast.error("Project cover image is required. Please upload an image.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        title: finalTitle,
        slug: slug || slugify(finalTitle),
        category: category.trim(),
        status: "PUBLISHED", // Always published live so it shows on the site
        stage: projectStage, // "Active Build" or "Completed"
        progress: projectStage === "Active Build" ? 85 : 100,
        projectType: projectStage,
        shortDescription: shortDescription.trim() || null,
        description: description.trim() || "",
        liveUrl: liveUrl.trim() || null,
        mainImage: finalMainImage,
        mainImageKey: imageKey || null,
      };

      const url = mode === "edit" ? `/api/admin/projects/${projectId}` : "/api/admin/projects";
      const method = mode === "edit" ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(
          mode === "edit"
            ? `Project updated successfully (${projectStage})!`
            : `Project created successfully (${projectStage})!`
        );
        router.push("/dashboard/projects");
        router.refresh();
      } else {
        toast.error(data.error || `Failed to ${mode === "edit" ? "update" : "create"} project.`);
        setIsSubmitting(false);
      }
    } catch {
      toast.error(`Project ${mode === "edit" ? "update" : "creation"} request failed.`);
      setIsSubmitting(false);
    }
  };

  if (isLoadingProject) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <RefreshCw size={24} className="animate-spin text-primary" />
        <span className="text-xs font-mono text-text-muted">Loading project details...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Top Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/dashboard/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-text-main transition-colors w-fit"
        >
          <ArrowLeft size={16} className="hidden sm:inline-block" />
          <span>Back to Projects</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={isSubmitting || isUploadingImage}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold shadow-md shadow-primary/25 transition-all disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw size={13} className="animate-spin hidden sm:inline-block" />
                <span>{mode === "edit" ? "Saving Changes..." : "Saving Project..."}</span>
              </>
            ) : (
              <>
                <Sparkles size={14} className="hidden sm:inline-block" />
                <span>{mode === "edit" ? "Update Project" : "Save & Publish"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Page Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
          {mode === "edit" ? `Edit Project: ${title || "Case Study"}` : "Create New Project"}
        </h1>
        <p className="text-xs sm:text-sm text-text-muted">
          Fill in the details below to showcase your work with edge-delivered media.
        </p>
      </div>

      {/* Form Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols): Text Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card: Primary Details */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm space-y-5">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-white/5">
              <FileText size={16} className="text-primary" />
              <h2 className="text-xs font-bold text-text-main uppercase tracking-wider font-mono">
                Project Information
              </h2>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Project Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Aura Headless E-Commerce Platform"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-text-main focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Category Dropdown */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Category <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-text-main focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-white dark:bg-[#080c17] text-text-main">
                      {cat}
                    </option>
                  ))}
                </select>
                <Folder size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Short Summary (Card Teaser) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-text-main uppercase tracking-wider">
                  Short Summary (Card Teaser)
                </label>
                <span className="text-[11px] font-mono text-slate-400">
                  {shortDescription.length} characters
                </span>
              </div>
              <textarea
                rows={3}
                placeholder="A concise, high-impact summary displayed on portfolio cards and search results..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-text-main focus:outline-none focus:border-primary transition-colors resize-y leading-relaxed"
              />
            </div>

            {/* Full Case Study Description */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Full Case Study Description
              </label>
              <textarea
                rows={8}
                placeholder="In-depth breakdown of the project: the problem statement, engineering architecture, challenges overcome, and business impact..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-text-main focus:outline-none focus:border-primary transition-colors resize-y leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Cover Image & Settings */}
        <div className="space-y-6">
          {/* Card: Mandatory Cover Image */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon size={16} className="text-primary" />
                <h2 className="text-xs font-bold text-text-main uppercase tracking-wider font-mono">
                  Cover Image <span className="text-rose-500">*</span>
                </h2>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-500 border border-rose-500/20">
                Required
              </span>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/jpg"
              onChange={handleFileInputChange}
              className="hidden"
            />

            {/* Active Image Preview Card */}
            {imagePreview ? (
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 group shadow-sm bg-slate-950/5">
                  <div className="relative aspect-[16/10] w-full bg-slate-900/10 dark:bg-black/60">
                    <Image
                      src={imagePreview}
                      alt="Project Cover Preview"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />

                    {/* Uploading Overlay */}
                    {isUploadingImage && (
                      <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center text-white gap-2 z-20">
                        <RefreshCw size={24} className="animate-spin text-cyan-400" />
                        <span className="text-xs font-semibold">Uploading to Cloudflare R2...</span>
                      </div>
                    )}
                  </div>

                  {/* Image Details Bar */}
                  <div className="p-3 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] truncate max-w-[170px]">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span className="truncate">{imageFile ? imageFile.name : "R2 Ready"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploadingImage}
                        className="text-xs font-semibold text-primary hover:underline cursor-pointer disabled:opacity-50"
                      >
                        Change
                      </button>
                      <span className="text-slate-300 dark:text-white/20">|</span>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        disabled={isUploadingImage}
                        className="text-xs font-semibold text-rose-500 hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <X size={12} className="hidden sm:inline-block" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Drag-and-Drop Upload Area */
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 text-center ${isDragging
                    ? "border-primary bg-primary/10 scale-[0.99]"
                    : "border-slate-300 dark:border-white/15 hover:border-primary/60 bg-slate-50/60 dark:bg-white/[0.01] hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                  }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
                  <UploadCloud size={24} />
                </div>

                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-text-main">
                    Click to browse or drag & drop cover image
                  </p>
                  <p className="text-[11px] text-text-muted">
                    Supports JPG, PNG, WEBP (Max 10 MB)
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20 mt-1">
                  <Sparkles size={11} />
                  <span>Streams to Cloudflare R2</span>
                </span>
              </div>
            )}
          </div>

          {/* Card: Live URL & Publication Status */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm space-y-5">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-white/5">
              <Layers size={16} className="text-primary" />
              <h2 className="text-xs font-bold text-text-main uppercase tracking-wider font-mono">
                Visibility & Links
              </h2>
            </div>

            {/* Live URL */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Live URL
              </label>
              <div className="relative">
                <Globe size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-text-main focus:outline-none focus:border-primary transition-colors font-mono"
                />
              </div>
            </div>

            {/* Project Work Status (Active Build vs Completed) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-text-main uppercase tracking-wider">
                  Project Work Status
                </label>
                <span className="text-[10px] font-mono text-primary font-semibold">
                  {projectStage === "Active Build" ? "à¦•à¦¾à¦œ à¦šà¦²à¦®à¦¾à¦¨" : "à¦•à¦¾à¦œ à¦¸à¦®à§à¦ªà¦¨à§à¦¨"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Active Build Button */}
                <button
                  type="button"
                  onClick={() => setProjectStage("Active Build")}
                  className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    projectStage === "Active Build"
                      ? "border-amber-500 bg-amber-500/10 text-amber-500 shadow-sm ring-1 ring-amber-500/30"
                      : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                      Active Build
                    </span>
                    {projectStage === "Active Build" && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-text-muted leading-tight">
                    à¦•à¦¾à¦œ à¦šà¦²à¦¤à§‡à¦›à§‡ (In Progress)
                  </p>
                </button>

                {/* Completed Button */}
                <button
                  type="button"
                  onClick={() => setProjectStage("Completed")}
                  className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    projectStage === "Completed"
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-sm ring-1 ring-emerald-500/30"
                      : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      Completed
                    </span>
                    {projectStage === "Completed" && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-text-muted leading-tight">
                    à¦•à¦¾à¦œ à¦¹à¦¯à¦¼à§‡ à¦—à§‡à¦›à§‡ (Finished)
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Submit Button Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/5 via-cyan-500/5 to-transparent border border-primary/20 space-y-3">
            {/* Submit Button with 4-sided Rotating Border Beam ("site diye ghurbe") */}
            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={isSubmitting || isUploadingImage}
              className="group/btn-submit relative w-full p-[1.5px] rounded-xl overflow-hidden block transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-md shadow-primary/25 disabled:opacity-50 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed select-none"
            >
              <div
                className="absolute -inset-[300%] animate-border-beam-fast pointer-events-none opacity-90 group-hover/btn-submit:opacity-100 transition-opacity"
                style={{
                  background:
                    "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 240deg, #00e5ff 280deg, #ffffff 320deg, #10b981 360deg)",
                }}
              />
              <div
                className="absolute -inset-[300%] animate-border-beam-fast blur-md opacity-40 group-hover/btn-submit:opacity-75 transition-opacity pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 240deg, #00e5ff 280deg, #ffffff 320deg, #10b981 360deg)",
                }}
              />
              <div className="relative z-10 w-full py-3 px-4 rounded-[10.5px] bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-colors flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <RefreshCw size={14} className="animate-spin hidden sm:inline-block" />
                    <span>{mode === "edit" ? "Saving Changes..." : "Creating Project..."}</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="hidden sm:inline-block" />
                    <span>{mode === "edit" ? "Update Project" : "Create & Publish"}</span>
                  </>
                )}
              </div>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-text-muted">
              <AlertCircle size={12} className="text-slate-400" />
              <span>Cover image is required before submitting.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
