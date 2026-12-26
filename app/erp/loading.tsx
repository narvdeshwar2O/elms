export default function ErpLoading() {
  return (
    <div role="status" aria-live="polite" className="space-y-6 animate-pulse">
      <div className="h-32 rounded-3xl bg-blue-100/80" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-white border border-blue-100 p-5 space-y-3">
            <div className="h-3 w-24 rounded bg-slate-200" />
            <div className="h-7 w-16 rounded bg-blue-100" />
            <div className="h-3 w-32 rounded bg-slate-100" />
          </div>
        ))}
      </div>
      <div className="h-64 rounded-2xl bg-white border border-blue-100" />
      <span className="sr-only">Loading ERP module…</span>
    </div>
  );
}
