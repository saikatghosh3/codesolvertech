export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse p-2">
      <div className="h-32 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04]" />
        ))}
      </div>
      <div className="h-64 rounded-2xl bg-slate-200/70 dark:bg-white/[0.04]" />
    </div>
  );
}
