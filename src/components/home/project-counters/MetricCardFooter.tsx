/* "Verified Metric" caption with the accent dot. Presentation only. */
export default function MetricCardFooter({ color }: { color: string }) {
  return (
    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-text-muted">
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        <span>Verified Metric</span>
      </span>
    </div>
  );
}
