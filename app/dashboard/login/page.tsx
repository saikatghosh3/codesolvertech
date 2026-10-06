"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail, KeyRound, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";
import { useToast } from "@/src/components/shared/ToastProvider";
import Link from "next/link";

// useSearchParams reads the redirect target, so the form is rendered inside a
// Suspense boundary to keep the route prerenderable.
export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const toast = useToast();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const isRecovering = useRef(false);

  // Arriving here from the proxy with reason=expired means the access token
  // lapsed but the refresh cookie may still be valid. Try once, silently.
  useEffect(() => {
    if (searchParams.get("reason") !== "expired" || isRecovering.current) return;
    isRecovering.current = true;

    const next = searchParams.get("next");

    fetch("/api/auth/refresh", { method: "POST" })
      .then((res) => {
        if (!res.ok) throw new Error("refresh failed");
        window.location.href = next && next.startsWith("/dashboard") ? next : "/dashboard";
      })
      .catch(() => {
        // No usable refresh session: fall through to the sign-in form.
        setErrorMsg("Your session expired. Please sign in again.");
      });
  }, [searchParams, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      toast.error("Please enter both admin email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("✨ Welcome back, Admin! Redirecting to Dashboard...");
        // Short delay to let the toast show smoothly
        setTimeout(() => {
          const next = searchParams.get("next");
          window.location.href = next && next.startsWith("/dashboard") ? next : "/dashboard";
        }, 800);
      } else {
        const message = data.error || "Authentication failed. Access denied.";
        setErrorMsg(message);
        toast.error(message);
        setIsLoading(false);
      }
    } catch {
      const message = "Could not connect to authentication service.";
      setErrorMsg(message);
      toast.error(message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Background Cybernetic Glow */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0284c7_1px,transparent_1px)] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] bg-size-[32px_32px]" />
      <div className="absolute w-96 h-96 bg-primary/10 rounded-full blur-[140px] -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] -bottom-20 -right-20 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Security Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-3 shadow-xs">
            <ShieldCheck size={14} className="text-primary" />
            <span>PRIVATE ACCESS ONLY</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
            Admin Management Portal
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-2">
            Sign in with authorized agency credentials to manage portfolio content.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/8 shadow-2xl p-6 sm:p-8 backdrop-blur-xl">
          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-medium flex items-center gap-2">
              <Lock size={15} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@codesolvertech.com"
                  required
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/4 border border-slate-200 dark:border-white/10 text-sm text-text-main placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-bold text-text-main uppercase tracking-wider mb-1.5">
                Security Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound size={16} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-white/4 border border-slate-200 dark:border-white/10 text-sm text-text-main placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-text-main transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-linear-to-r from-primary via-cyan-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Session...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight size={16} className="hidden sm:inline-block" />
                </>
              )}
            </button>
          </form>

          {/* Footer inside Card */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/6 flex items-center justify-between text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Lock size={12} className="text-emerald-500" />
              <span>Encrypted Session</span>
            </span>
            <Link
              href="/"
              className="text-slate-500 hover:text-primary transition-colors hover:underline"
            >
              Return to Website ↗
            </Link>
          </div>
        </div>

        {/* Agency Security Caption */}
        <p className="text-center text-[11px] font-mono text-slate-400 dark:text-slate-600 mt-6">
          CodeSolverTech Proprietary Administration Engine • v1.0
        </p>
      </div>
    </div>
  );
}
