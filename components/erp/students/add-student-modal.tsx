"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Student } from "@/lib/mock-data";

const EMPTY = {
  name: "",
  rollNo: "",
  program: "B.Sc. Nursing" as Student["program"],
  batch: "2026-2030",
  phase: "Year 1",
  quota: "Merit" as Student["quota"],
  email: "",
  phone: "",
  hostel: "Girls Hostel - 101",
};

export function AddStudentModal({ onClose, onAdd }: { onClose: () => void; onAdd: (s: Omit<Student, "id">) => void }) {
  const [form, setForm] = useState(EMPTY);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAdd({
      rollNo: form.rollNo.trim() || `KNPI-26-${Math.floor(100 + Math.random() * 899)}`,
      name: form.name.trim(),
      program: form.program,
      batch: form.batch,
      phase: form.phase,
      quota: form.quota,
      attendance: 92,
      clinicalAttendance: 95,
      feeStatus: "Pending",
      email: form.email.trim() || "student@kamlanursing.edu",
      phone: form.phone.trim() || "+91 98200 00000",
      hostel: form.hostel.trim() || "Day Scholar",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Enroll New Student</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 pt-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Anjali Verma" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Roll No.</label>
            <input value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} placeholder="Auto-generated if blank" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
            <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value as Student["program"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option value="B.Sc. Nursing">B.Sc. Nursing (60 Seats)</option>
              <option value="GNM">GNM (60 Seats)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Quota</label>
            <select value={form.quota} onChange={(e) => setForm({ ...form, quota: e.target.value as Student["quota"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option>Merit</option>
              <option>State</option>
              <option>Management</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Batch</label>
            <input value={form.batch} onChange={(e) => setForm({ ...form, batch: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@kamlanursing.edu" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Hostel</label>
            <input value={form.hostel} onChange={(e) => setForm({ ...form, hostel: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Save Student</button>
          </div>
        </form>
      </div>
    </div>
  );
}
