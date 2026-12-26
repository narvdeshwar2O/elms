"use client";

import Link from "next/link";
import { ArrowLeft, Megaphone } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";

export function NoticesHeader() {
  const t = useSiteCopy();

  return (
    <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white transition-colors">
          <ArrowLeft className="size-3.5" /> {t.notices.backHome}
        </Link>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
          <Megaphone className="size-4" /> {t.notices.eyebrow}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.notices.title}</h1>
        <p className="text-blue-100 max-w-2xl text-sm sm:text-base">{t.notices.subtitle}</p>
      </div>
    </section>
  );
}
