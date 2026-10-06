import Link from "next/link";
import { FolderKanban, Star, Eye, Edit, Plus, ExternalLink } from "lucide-react";
import { ProjectStatus } from "@prisma/client";

export interface DashboardRecentProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  metrics: string | null;
  createdAt: Date;
}

interface RecentProjectsTableProps {
  projects: DashboardRecentProject[];
}

export default function RecentProjectsTable({ projects }: RecentProjectsTableProps) {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-text-main">Recent Projects Directory</h2>
          <p className="text-xs text-text-muted mt-0.5">
            Live records from your MySQL database.
          </p>
        </div>

        <Link
          href="/dashboard/projects"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>Manage All Projects</span>
          <ExternalLink size={12} className="hidden sm:inline-block" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        {projects.length === 0 ? (
          <div className="p-8 text-center">
            <FolderKanban size={36} className="mx-auto text-slate-400 mb-2 opacity-50" />
            <p className="text-sm font-semibold text-text-main">No projects created yet</p>
            <p className="text-xs text-text-muted mt-1 mb-4">
              Get started by adding your first portfolio case study.
            </p>
            <Link
              href="/dashboard/projects/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-all"
            >
              <Plus size={14} className="hidden sm:inline-block" />
              <span>Create First Project</span>
            </Link>
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 dark:bg-white/[0.02] border-b border-slate-100 dark:border-white/[0.06] text-slate-500 dark:text-slate-400 font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3 px-6">Project Name</th>
                <th className="py-3 px-6">Category</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Featured</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04]">
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-6 font-bold text-text-main">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <FolderKanban size={14} />
                      </div>
                      <span className="truncate max-w-[220px]">{project.title}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400 font-mono">
                    {project.category}
                  </td>
                  <td className="py-4 px-6">
                    {project.status === "PUBLISHED" ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Published
                      </span>
                    ) : project.status === "ARCHIVED" ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20">
                        Archived
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold font-mono text-[11px]">
                        <Star size={12} className="fill-cyan-500 text-cyan-500" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-slate-400 font-mono text-[11px]">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] text-slate-500 hover:text-text-main"
                        title="View Details"
                      >
                        <Eye size={14} />
                      </Link>
                      <Link
                        href={`/dashboard/projects/${project.id}/edit`}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] text-primary hover:text-primary-dark"
                        title="Edit Project"
                      >
                        <Edit size={14} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
