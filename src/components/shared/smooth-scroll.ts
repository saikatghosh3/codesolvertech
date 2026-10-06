const SCROLL_SETTLE_DELAY = 180;
const MAX_ALIGNMENT_ATTEMPTS = 3;

let activeScrollTarget: HTMLElement | null = null;
let scrollSettleTimer: number | null = null;
let alignmentAttempts = 0;

function clearScrollAlignment() {
  if (scrollSettleTimer !== null) {
    window.clearTimeout(scrollSettleTimer);
    scrollSettleTimer = null;
  }

  window.removeEventListener("scroll", scheduleScrollAlignment);
  activeScrollTarget = null;
}

function alignScrollTarget() {
  scrollSettleTimer = null;
  const target = activeScrollTarget;
  if (!target) return;

  const scrollPaddingTop =
    Number.parseFloat(
      window.getComputedStyle(document.documentElement).scrollPaddingTop
    ) || 0;
  const offset = target.getBoundingClientRect().top - scrollPaddingTop;

  if (Math.abs(offset) <= 2 || alignmentAttempts >= MAX_ALIGNMENT_ATTEMPTS) {
    clearScrollAlignment();
    return;
  }

  alignmentAttempts += 1;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  scheduleScrollAlignment();
}

function scheduleScrollAlignment() {
  if (scrollSettleTimer !== null) {
    window.clearTimeout(scrollSettleTimer);
  }

  scrollSettleTimer = window.setTimeout(alignScrollTarget, SCROLL_SETTLE_DELAY);
}

export function cancelActiveScroll() {
  clearScrollAlignment();
  window.scrollTo({ top: window.scrollY, behavior: "instant" });
}

export function scrollToDestination(hash: string) {
  clearScrollAlignment();
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
  const targetId = hash ? decodeURIComponent(hash.slice(1)) : "";
  const target = targetId ? document.getElementById(targetId) : null;

  if (target) {
    if (behavior === "smooth") {
      activeScrollTarget = target;
      alignmentAttempts = 0;
      window.addEventListener("scroll", scheduleScrollAlignment, { passive: true });
    }
    target.scrollIntoView({ behavior, block: "start" });
    if (behavior === "smooth") scheduleScrollAlignment();
    return;
  }

  window.scrollTo({ top: 0, behavior });
}