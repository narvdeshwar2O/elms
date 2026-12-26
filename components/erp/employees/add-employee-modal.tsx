"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Employee } from "@/lib/mock-data";

const EMPTY = {
  name: "",
  role: "",
  department: "Administration",
  shift: "General" as Employee["shift"],
  employmentType: "Permanent" as Employee["employmentType"],
  salary: "30000",
  phone: "",
};

export function AddEmployeeModal({ onClose, onAdd }: { onClose: () => void; onAdd: (e: Omit<Employee, "id">) => void }) {
  const [form, setForm] = useState(EMPTY);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim()) return;
    onAdd({
      empId: `STF-${Math.floor(210 + Math.random() * 780)}`,
      name: form.name.trim(),
      role: form.role.trim(),
      department: form.department,
      shift: form.shift,
      employmentType: form.employmentType,
      salary: Number(form.salary) || 25000,
      status: "Present",
      phone: form.phone.trim() || "+91 98200 00000",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Add Staff Employee</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 pt-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
            <input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Lab Assistant" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
            <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Shift</label>
            <select value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value as Employee["shift"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option>Morning</option>
              <option>Evening</option>
              <option>Night</option>
              <option>General</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Salary (INR)</label>
            <input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Save Employee</button>
          </div>
        </form>
      </div>
    </div>
  );
}
