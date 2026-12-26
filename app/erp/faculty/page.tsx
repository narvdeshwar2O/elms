"use client";

import React, { useState } from "react";
import { Plus, Stethoscope } from "lucide-react";
import { AddFacultyModal } from "@/components/erp/faculty/add-faculty-modal";
import { useErp } from "@/lib/erp-store";

export default function FacultyPage() {
  const { faculty, addFaculty } = useErp();
  const [deptFilter, setDeptFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const departments = ["All", ...Array.from(new Set(faculty.map((f) => f.department)))];
  const filtered = faculty.filter((f) => deptFilter === "All" || f.department === deptFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Stethoscope className="size-6 text-blue-700" /> Faculty &amp; Teacher Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Nursing council registration, department allocation, teaching load, and publications.
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="size-4" /> Add Faculty
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {departments.map((d) => (
          <button key={d} onClick={() => setDeptFilter(d)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${deptFilter === d ? "bg-blue-700 text-white" : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50"}`}>
            {d}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((f) => (
          <div key={f.id} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm hover:border-blue-300 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">{f.department}</p>
                <h3 className="font-bold text-slate-900 mt-0.5">{f.name}</h3>
                <p className="text-xs text-slate-500">{f.designation}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${f.status === "Active" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : f.status === "Clinical Duty" ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`}>
                {f.status}
              </span>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
              <p><span className="font-semibold text-slate-700">Qualification:</span> {f.qualification}</p>
              <p><span className="font-semibold text-slate-700">Reg. No.:</span> {f.regNo}</p>
              <div className="flex items-center justify-between pt-2">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">{f.teachingHours} hrs/wk</span>
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-medium text-blue-800">{f.publications} Publications</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && <AddFacultyModal onClose={() => setShowModal(false)} onAdd={addFaculty} />}
    </div>
  );
}
