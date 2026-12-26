"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Notice } from "@/lib/mock-data";

const EMPTY = {
  title: "",
  body: "",
  category: "Academic" as Notice["category"],
  audience: "Public" as Notice["audience"],
  author: "Principal's Office",
  pinned: false,
  isPublic: true,
  attachmentUrl: "",
};

export function AddNoticeModal({ onClose, onAdd }: { onClose: () => void; onAdd: (n: Omit<Notice, "id" | "date">) => void }) {
  const [form, setForm] = useState(EMPTY);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    onAdd({
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      audience: form.audience,
      author: form.author.trim() || "Admin Office",
      pinned: form.pinned,
      isPublic: form.isPublic,
      attachmentUrl: form.attachmentUrl.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Publish New Notice</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="space-y-4 pt-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Circular title..." className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
            <textarea required rows={3} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Write the full circular or announcement..." className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Notice["category"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
                <option>Academic</option><option>Exam</option><option>Clinical</option><option>Finance</option><option>HR</option><option>Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Audience</label>
              <select value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value as Notice["audience"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
                <option>Public</option><option>All ERP</option><option>Students</option><option>Faculty</option><option>Staff</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">PDF Attachment URL (Optional)</label>
            <input type="url" value={form.attachmentUrl} onChange={(e) => setForm({ ...form, attachmentUrl: e.target.value })} placeholder="https://example.com/circular.pdf" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="flex flex-wrap gap-6 pt-1 text-xs font-medium text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isPublic} onChange={(e) => setForm({ ...form, isPublic: e.target.checked })} className="rounded border-slate-300 text-blue-700" />
              Show on Public Notice Board
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} className="rounded border-slate-300 text-blue-700" />
              Pin to Top
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Publish</button>
          </div>
        </form>
      </div>
    </div>
  );
}
