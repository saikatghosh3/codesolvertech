"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // This client-only flag keeps the server placeholder until next-themes can read the saved theme.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-xl border border-sky-500/25 dark:border-cyan-400/25 bg-sky-500/10 dark:bg-cyan-400/10 animate-pulse" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2 rounded-xl border border-sky-500/25 dark:border-cyan-400/25 bg-sky-500/10 dark:bg-cyan-400/10 hover:bg-sky-500/20 dark:hover:bg-cyan-400/20 text-text-main transition-colors flex items-center justify-center group cursor-pointer"
      aria-label="Toggle theme"
      title={isDark ? "Switch to White / Light Theme" : "Switch to Dark Theme"}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Moon size={18} className="text-primary group-hover:text-primary-dark transition-colors" />
        ) : (
          <Sun size={18} className="text-primary group-hover:text-primary-dark transition-colors" />
        )}
      </motion.div>
    </button>
  );
}
