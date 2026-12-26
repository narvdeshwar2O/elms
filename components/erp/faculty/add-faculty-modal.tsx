"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Faculty } from "@/lib/mock-data";

const EMPTY = {
  name: "",
  designation: "Assistant Professor" as Faculty["designation"],
  department: "Medical-Surgical Nursing",
  qualification: "M.Sc. Nursing",
  regNo: "",
  email: "",
};

export function AddFacultyModal({ onClose, onAdd }: { onClose: () => void; onAdd: (f: Omit<Faculty, "id">) => void }) {
  const [form, setForm] = useState(EMPTY);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAdd({
      empId: `FAC-${Math.floor(110 + Math.random() * 880)}`,
      name: form.name.trim(),
      designation: form.designation,
      department: form.department,
      qualification: form.qualification.trim() || "M.Sc. Nursing",
      regNo: form.regNo.trim() || `UPNMC-${Math.floor(10000 + Math.random() * 89999)}`,
      teachingHours: 16,
      publications: 4,
      status: "Active",
      email: form.email.trim() || "faculty@kamlanursing.edu",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Add Faculty Member</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 pt-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Mrs. / Mr. / Ms. Full Name" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Designation</label>
            <select value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value as Faculty["designation"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option>Principal &amp; Professor</option>
              <option>Professor &amp; HOD</option>
              <option>Associate Professor</option>
              <option>Assistant Professor</option>
              <option>Nursing Tutor</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
            <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Qualification</label>
            <input value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Council Reg. No.</label>
            <input value={form.regNo} onChange={(e) => setForm({ ...form, regNo: e.target.value })} placeholder="UPNMC-XXXXX" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Save Faculty</button>
          </div>
        </form>
      </div>
    </div>
  );
}
