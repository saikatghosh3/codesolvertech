import { prisma } from "@/src/lib/prisma";
import { Shield, KeyRound, Database, HardDrive } from "lucide-react";
import type { Metadata } from "next";
import {
  ACCESS_TOKEN_COOKIE,
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_TTL_SECONDS,
  readAccessToken,
  verifyAccessToken,
} from "@/src/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Settings • CodeSolverTech",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardSettingsPage() {
  const session = await verifyAccessToken(await readAccessToken());

  const account = session
    ? await prisma.user.findUnique({
        where: { id: session.userId },
        select: { email: true, name: true, role: true, lastLoginAt: true },
      })
    : null;

  const mediaHost = process.env.R2_PUBLIC_BASE_URL || "not configured";

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
          Admin Settings &amp; Security
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Manage private administration parameters, cryptographic sessions, and environment keys.
        </p>
      </div>

      {/* Security Profile Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100 dark:border-white/[0.06]">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <Shield size={22} />
          </div>
          <div>
            <h2 className="text-base font-bold text-text-main">Private Authentication Configuration</h2>
            <p className="text-xs text-text-muted">Accounts are stored in the database, not in environment variables</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Signed-In Account
            </span>
            <span className="text-sm font-bold text-text-main font-mono break-all">
              {account?.email ?? "unknown"}
            </span>
            {account?.name && (
              <span className="block text-[11px] text-text-muted font-mono mt-0.5">{account.name}</span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Role
            </span>
            <span className="text-sm font-bold text-text-main font-mono">
              {account?.role ?? "UNKNOWN"}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Session Cookie Storage
            </span>
            <span className="text-sm font-bold text-text-main font-mono break-all">
              {ACCESS_TOKEN_COOKIE} + {REFRESH_TOKEN_COOKIE} (HTTP-Only)
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Cryptographic Algorithm
            </span>
            <span className="text-sm font-bold text-text-main font-mono">HS256 (jose) + Argon2id</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Access Token Lifetime
            </span>
            <span className="text-sm font-bold text-text-main font-mono">
              {ACCESS_TOKEN_TTL_SECONDS / 60} Minutes
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Refresh Token Lifetime
            </span>
            <span className="text-sm font-bold text-text-main font-mono">
              {REFRESH_TOKEN_TTL_SECONDS / 86400} Days (rotated on every use)
            </span>
          </div>
        </div>

        {/* How to update credentials guide */}
        <div className="p-5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs sm:text-sm space-y-2.5">
          <div className="font-bold text-text-main flex items-center gap-2">
            <KeyRound size={16} className="text-primary" />
            <span>How to Update Your Password or Add Trusted Admins</span>
          </div>
          <p className="text-text-muted leading-relaxed">
            Passwords are hashed with Argon2id before they are stored, so this page can never
            display or recover one. To change your own password, or to add a trusted partner, set
            the values below in your <code>.env</code> file on the server and run:
          </p>
          <pre className="p-3.5 rounded-lg bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto">
            {`ADMIN_EMAIL=admin@codesolvertech.com
ADMIN_PASSWORD=your_new_ultra_secure_password
npx prisma db seed`}
          </pre>
          <p className="text-text-muted leading-relaxed">
            Re-running the seed leaves an existing password untouched. To deliberately rotate it,
            add <code>SEED_RESET_PASSWORD=&quot;true&quot;</code> first — that also revokes every
            active session for that account. To create an additional operator instead, set{' '}
            <code>AUTH_ALLOW_REGISTRATION=&quot;true&quot;</code> and sign up once, then turn it back
            off.
          </p>
          <p className="text-[11px] text-slate-400">
            * <code>AUTH_SECRET</code> signs access tokens and must stay at least 32 characters.
            Changing it invalidates every issued access token.
          </p>
        </div>
      </div>

      {/* Media storage card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100 dark:border-white/[0.06]">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
            <HardDrive size={22} />
          </div>
          <div>
            <h2 className="text-base font-bold text-text-main">Media Storage</h2>
            <p className="text-xs text-text-muted">Project imagery is served from Cloudflare R2</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Public Base URL
            </span>
            <span className="text-sm font-bold text-text-main font-mono break-all">{mediaHost}</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5">
            <span className="text-[11px] font-mono text-slate-400 block uppercase mb-1">
              Object Prefix
            </span>
            <span className="text-sm font-bold text-text-main font-mono">codesolver/</span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm space-y-2.5">
          <div className="font-bold text-text-main flex items-center gap-2">
            <Database size={16} className="text-amber-500" />
            <span>Legacy Cloudinary assets</span>
          </div>
          <p className="text-text-muted leading-relaxed">
            Projects uploaded before the R2 migration still reference Cloudinary URLs. They keep
            rendering, but their image keys are no longer tracked by R2, so replacing or deleting
            one will not free the original Cloudinary asset. Re-upload those images to release the
            space.
          </p>
        </div>
      </div>
    </div>
  );
}
