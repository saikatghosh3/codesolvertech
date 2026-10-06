"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  LayoutDashboard,
  FolderKanban,
  Settings,
  LogOut,
  ExternalLink,
  X,
  Layers,
} from "lucide-react";

export const DASHBOARD_NAV_ITEMS = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Projects & Builds", href: "/dashboard/projects", icon: FolderKanban },
  { name: "Settings & Security", href: "/dashboard/settings", icon: Settings },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  isLoggingOut: boolean;
}

export default function DashboardSidebar({
  isOpen,
  onClose,
  onLogout,
  isLoggingOut,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 h-screen bg-white dark:bg-[#080c17] border-r border-slate-200 dark:border-white/[0.08] flex flex-col justify-between transition-transform duration-300 md:sticky md:top-0 md:h-screen md:shrink-0 md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex-1 overflow-y-auto">
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 group"
            onClick={onClose}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-cyan-500 text-white flex items-center justify-center shadow-md shadow-primary/20">
              <Code2 size={20} />
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight block leading-tight">
                CodeSolver<span className="text-primary">Tech</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Admin Panel
              </span>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-md text-slate-400 hover:text-text-main cursor-pointer"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5">
          <span className="px-3 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-2 font-semibold">
            Management
          </span>
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25 font-bold"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.04] hover:text-text-main"
                }`}
              >
                <Icon
                  size={18}
                  className={isActive ? "text-white" : "text-slate-400 dark:text-slate-500"}
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-white/[0.06] space-y-2 shrink-0">
        {/* Live Website Link */}
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.04] hover:text-primary transition-colors"
        >
          <span className="flex items-center gap-2">
            <Layers size={15} />
            <span>Live Website</span>
          </span>
          <ExternalLink size={14} />
        </Link>

        {/* Admin Profile & Logout */}
        <div className="pt-2 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2 truncate">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
              AD
            </div>
            <div className="truncate">
              <span className="text-xs font-bold block truncate">Super Admin</span>
              <span className="text-[10px] font-mono text-emerald-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            disabled={isLoggingOut}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
