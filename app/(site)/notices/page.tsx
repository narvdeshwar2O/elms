"use client";

import React, { useState } from "react";
import { Calendar, FileDown, Pin, Search, User } from "lucide-react";
import { NoticesHeader } from "@/components/notices/notices-header";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

const CATEGORIES = ["All", "Academic", "Exam", "Clinical", "Finance", "HR", "Urgent"] as const;

export default function NoticeBoardPage() {
  const { notices } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const publicNotices = notices
    .filter((n) => n.isPublic && (category === "All" || n.category === category))
    .filter((n) => [n.title, n.body, n.author].some((s) => s.toLowerCase().includes(query.toLowerCase())))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));

  return (
    <>
      <NoticesHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.notices.searchPlaceholder}
              className="w-full rounded-xl border border-blue-100 bg-white pl-10 pr-4 py-2.5 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat ? "bg-blue-700 text-white shadow-xs" : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50"
                }`}
              >
                {cat === "All" ? t.notices.allCategories : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {publicNotices.map((notice) => (
            <article
              key={notice.id}
              className={`rounded-2xl border bg-white p-6 shadow-sm transition-all ${
                notice.pinned ? "border-amber-300 ring-1 ring-amber-100" : "border-blue-100 hover:border-blue-300"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-0.5 text-xs font-semibold text-blue-700">
                  {notice.category}
                </span>
                {notice.pinned && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-semibold text-amber-700">
                    <Pin className="size-3" /> {t.notices.pinned}
                  </span>
                )}
                <span className="text-xs text-slate-500 inline-flex items-center gap-1 ml-auto">
                  <Calendar className="size-3.5" /> {notice.date}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{notice.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{notice.body}</p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <User className="size-3.5 text-blue-600" />
                  {t.notices.issuedBy}: <strong className="text-slate-700">{notice.author}</strong>
                </span>
                <div className="flex items-center gap-3">
                  {notice.attachmentUrl && (
                    <a href={notice.attachmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1 font-semibold text-blue-700 hover:bg-blue-700 hover:text-white transition-colors">
                      <FileDown className="size-3.5" /> Download PDF
                    </a>
                  )}
                  <span className="font-medium text-blue-700">{notice.audience}</span>
                </div>
              </div>
            </article>
          ))}
          {publicNotices.length === 0 && (
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white py-14 text-center text-sm text-slate-500">
              {t.notices.empty}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
