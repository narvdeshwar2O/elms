export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 py-20"
    >
      <div className="relative size-12">
        <span className="absolute inset-0 rounded-full border-4 border-blue-100" />
        <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-700 border-r-sky-500 animate-spin" />
      </div>
      <div className="text-center space-y-1">
        <p className="text-sm font-semibold text-blue-950">Loading page…</p>
        <p className="text-xs text-slate-500">Kamla Nursing &amp; Paramedical Institute</p>
      </div>
    </div>
  );
}
