"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

export function DashboardRecentPanels() {
  const { notices, inquiries, rotations } = useErp();
  const { lang } = useLanguage();
  const d = TRANSLATIONS[lang].erp.dashboard;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
      <div className="min-w-0 lg:col-span-6 rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-bold text-slate-900 text-sm sm:text-base">{d.recentInquiries}</h2>
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shrink-0">
            {inquiries.length} {d.total}
          </span>
        </div>
        <div className="divide-y divide-slate-100">
          {inquiries.slice(0, 4).map((inq) => (
            <div key={inq.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{inq.name}</p>
                <p className="text-xs text-slate-500 break-words">{inq.program} • {inq.neetScore} • {inq.date}</p>
              </div>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 shrink-0">
                {inq.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-6 rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-bold text-slate-900 text-sm sm:text-base">{d.activeRotations}</h2>
          <Link href="/erp/academics" className="text-xs font-semibold text-blue-700 inline-flex items-center gap-1 hover:underline shrink-0">
            {d.viewAll} <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="divide-y divide-slate-100">
          {rotations.map((rot) => (
            <div key={rot.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 break-words">{rot.department} — {rot.unit}</p>
                <p className="text-xs text-slate-500 break-words">{rot.batch} • {rot.supervisor} • {rot.period}</p>
              </div>
              <span className="rounded-full bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 shrink-0">
                {rot.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-12 rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-bold text-slate-900 text-sm sm:text-base">{d.recentNotices}</h2>
          <Link href="/erp/notices" className="text-xs font-semibold text-blue-700 inline-flex items-center gap-1 hover:underline shrink-0">
            {d.manageNotices} <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {notices.slice(0, 3).map((n) => (
            <div key={n.id} className="min-w-0 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-blue-700">{n.category}</span>
                <span className="text-slate-500 whitespace-nowrap">{n.date}</span>
              </div>
              <p className="text-sm font-semibold text-slate-900 mt-1.5 line-clamp-2 break-words">{n.title}</p>
              <p className="text-xs text-slate-500 mt-1">{d.audience} {n.isPublic ? "Public + ERP" : n.audience}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
