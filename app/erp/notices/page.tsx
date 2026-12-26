"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, Megaphone, Pin, Plus, Trash2 } from "lucide-react";
import { AddNoticeModal } from "@/components/erp/notices/add-notice-modal";
import { useErp } from "@/lib/erp-store";

export default function NoticesPage() {
  const { notices, addNotice, togglePinNotice, deleteNotice } = useErp();
  const [showModal, setShowModal] = useState(false);

  const sorted = [...notices].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Megaphone className="size-6 text-blue-700" /> Notice &amp; Circular Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Notices marked <span className="font-semibold text-blue-700">Public</span> sync live to
            the public Notice Board.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link href="/notices" className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50 transition-colors">
            <ExternalLink className="size-4" /> View Board
          </Link>
          <button onClick={() => setShowModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
            <Plus className="size-4" /> Publish Notice
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {sorted.map((notice) => (
          <div key={notice.id} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">{notice.category}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {notice.isPublic ? "Public + ERP" : `Internal: ${notice.audience}`}
                </span>
                {notice.pinned && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    <Pin className="size-3" /> Pinned
                  </span>
                )}
                <span className="text-xs text-slate-500">{notice.date} • {notice.author}</span>
              </div>
              <h3 className="font-bold text-slate-900">{notice.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{notice.body}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => togglePinNotice(notice.id)} className={`rounded-xl border px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1 transition-colors ${notice.pinned ? "border-amber-200 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                <Pin className="size-3.5" /> {notice.pinned ? "Unpin" : "Pin"}
              </button>
              <button onClick={() => deleteNotice(notice.id)} className="rounded-xl border border-red-100 p-1.5 text-red-600 hover:bg-red-50 transition-colors" aria-label="Delete notice">
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && <AddNoticeModal onClose={() => setShowModal(false)} onAdd={addNotice} />}
    </div>
  );
}
