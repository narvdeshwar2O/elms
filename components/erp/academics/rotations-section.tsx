"use client";

import { useErp } from "@/lib/erp-store";

export function RotationsSection() {
  const { rotations } = useErp();

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900">Hospital Posting &amp; Rotation Roster</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {rotations.map((rot) => (
          <div key={rot.id} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-blue-700">{rot.batch}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  rot.status === "Ongoing"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-blue-50 text-blue-700 border border-blue-200"
                }`}
              >
                {rot.status}
              </span>
            </div>
            <h3 className="font-bold text-slate-900">{rot.department}</h3>
            <p className="text-xs text-slate-600">{rot.unit}</p>
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 space-y-1">
              <p>Supervisor: {rot.supervisor}</p>
              <p>{rot.period} • {rot.studentsCount} Students</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
