import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-lg space-y-5">
        <div className="mx-auto size-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
          <Compass className="size-8" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Error 404</p>
          <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
          <p className="text-sm text-slate-500">
            The page you are looking for doesn&apos;t exist on Kamla Nursing &amp; Paramedical Institute.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
            <ArrowLeft className="size-4" /> Back to Home
          </Link>
          <Link href="/notices" className="inline-flex items-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-100 transition-colors">
            Notice Board
          </Link>
        </div>
      </div>
    </div>
  );
}
