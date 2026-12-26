"use client";

import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, GraduationCap, Megaphone, Pin } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

export function LandingNoticesFaculty() {
  const { notices, faculty } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const publicNotices = notices
    .filter((n) => n.isPublic)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <section id="notices" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-7 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                <Megaphone className="size-3.5" /> {t.notices.eyebrow}
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">{t.notices.title}</h2>
            </div>
            <Link
              href="/notices"
              className="text-sm font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1"
            >
              {t.notices.viewAll} <ChevronRight className="size-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {publicNotices.map((notice) => (
              <article
                key={notice.id}
                className="rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 shadow-sm hover:border-blue-300 transition-colors min-w-0"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 border border-blue-100">
                    {notice.category}
                  </span>
                  {notice.pinned && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200">
                      <Pin className="size-3" /> {t.notices.pinned}
                    </span>
                  )}
                  <span className="text-xs text-slate-500 inline-flex items-center gap-1 sm:ml-auto whitespace-nowrap">
                    <Calendar className="size-3" /> {notice.date}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 break-words">{notice.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed break-words">{notice.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-4">
            <Link
              href="/notices"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-50 transition-colors"
            >
              <Megaphone className="size-3.5" />
              {t.notices.viewAll}
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div id="faculty" className="lg:col-span-5 min-w-0">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
              <GraduationCap className="size-3.5" /> {t.faculty.eyebrow}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">{t.faculty.title}</h2>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-white divide-y divide-slate-100 shadow-sm">
            {faculty.slice(0, 4).map((member) => (
              <div key={member.id} className="p-4 flex items-center gap-4">
                <div className="size-11 rounded-full bg-gradient-to-br from-blue-700 to-sky-500 text-white font-semibold flex items-center justify-center shrink-0 text-sm">
                  {member.name.replace(/^(Dr|Mrs|Mr|Ms)\.\s+/, "").split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900 truncate">{member.name}</p>
                  <p className="text-xs text-blue-700 font-medium">{member.designation}</p>
                  <p className="text-xs text-slate-500 truncate">{member.department} • {member.qualification}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
