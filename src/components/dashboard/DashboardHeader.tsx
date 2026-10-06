"use client";

import Link from "next/link";
import { Shield, ExternalLink, LogOut, Code2, Menu, X } from "lucide-react";
import ThemeToggle from "@/src/components/shared/ThemeToggle";

interface DashboardHeaderProps {
  onToggleMobileSidebar: () => void;
  isMobileSidebarOpen: boolean;
  onLogout: () => void;
  isLoggingOut: boolean;
}

export default function DashboardHeader({
  onToggleMobileSidebar,
  isMobileSidebarOpen,
  onLogout,
  isLoggingOut,
}: DashboardHeaderProps) {
  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3.5 bg-white dark:bg-[#080c17] border-b border-slate-200 dark:border-white/10 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Code2 size={18} />
          </div>
          <span className="font-bold text-sm tracking-tight">CodeSolver Admin</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onToggleMobileSidebar}
            className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-text-main hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Desktop Topbar */}
      <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white/70 dark:bg-[#080c17]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08] sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Shield size={12} className="text-emerald-500" />
            <span>Private Admin Environment</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-text-main transition-colors"
          >
            <span>View Site</span>
            <ExternalLink size={13} className="hidden sm:inline-block" />
          </Link>

          <ThemeToggle />

          <button
            onClick={onLogout}
            disabled={isLoggingOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <LogOut size={14} className="hidden sm:inline-block" />
            <span>Logout</span>
          </button>
        </div>
      </header>
    </>
  );
}
