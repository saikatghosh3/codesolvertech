"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * Keeps the dashboard signed in.
 *
 * The access token is a short-lived JWT that cannot be revoked, so it is
 * renewed from the rotating refresh cookie before it lapses. When renewal is no
 * longer possible (refresh token expired, revoked, or replayed) the operator is
 * sent to the login page instead of being met with a 401 on every action.
 */

/** Check more often than the token lifetime so a lapse is never observed. */
const CHECK_INTERVAL_MS = 4 * 60 * 1000;

/** Renew once the token is this far into its life. */
const RENEW_AFTER_MS = 5 * 60 * 1000;

export default function SessionRefresh() {
  const router = useRouter();
  const isRenewing = useRef(false);

  const renew = useCallback(async (): Promise<boolean> => {
    if (isRenewing.current) return false;
    isRenewing.current = true;

    try {
      const res = await fetch("/api/auth/refresh", { method: "POST" });

      if (!res.ok) return false;

      // Pick up the new cookies in the server components.
      router.refresh();
      return true;
    } catch {
      return false;
    } finally {
      isRenewing.current = false;
    }
  }, [router]);

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });

        if (cancelled) return;

        if (res.ok) {
          const data = await res.json();
          const remaining = Number(data?.accessTokenExpiresIn ?? 0);

          // Comfortably ahead of expiry: renew now.
          if (remaining * 1000 <= RENEW_AFTER_MS) {
            await renew();
          }

          return;
        }

        if (res.status === 401) {
          const renewed = await renew();

          if (!renewed && !cancelled) {
            router.replace("/dashboard/login?reason=expired");
          }
        }
      } catch {
        // Transient network failure: retry on the next tick.
      }
    };

    check();
    const interval = setInterval(check, CHECK_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [renew, router]);

  return null;
}
