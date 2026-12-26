"use client";

import Link from "next/link";
import { Megaphone } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

export function LandingHeader() {
  const { notices } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const publicNotices = notices
    .filter((n) => n.isPublic)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <div className="bg-sky-50 border-b border-blue-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 h-10">
        <Link
          href="/notices"
          className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white hover:bg-blue-800 transition-colors"
        >
          <Megaphone className="size-3 shrink-0" />
          {t.nav.notices}
        </Link>
        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xs font-medium text-blue-950">
            {[...publicNotices, ...publicNotices].map((notice, idx) => (
              <Link
                key={`${notice.id}-${idx}`}
                href="/notices"
                className="inline-flex items-center gap-2 hover:text-blue-700 transition-colors"
              >
                <span className="size-1.5 rounded-full bg-blue-600" />
                <span>{notice.title}</span>
                <span className="text-[11px] text-slate-500">({notice.date})</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
