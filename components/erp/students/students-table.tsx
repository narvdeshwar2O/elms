"use client";

import { Student } from "@/lib/mock-data";

export function StudentsTable({ students, onSelect }: { students: Student[]; onSelect: (s: Student) => void }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-x-auto">
      <table className="w-full text-left text-sm min-w-[780px]">
        <thead className="bg-blue-50/70 text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100">
          <tr>
            <th className="px-5 py-3.5 font-semibold">Student</th>
            <th className="px-5 py-3.5 font-semibold">Course &amp; Year</th>
            <th className="px-5 py-3.5 font-semibold">Quota</th>
            <th className="px-5 py-3.5 font-semibold">Theory / Clinical</th>
            <th className="px-5 py-3.5 font-semibold">Hostel</th>
            <th className="px-5 py-3.5 font-semibold">Fee Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((s) => (
            <tr key={s.id} onClick={() => onSelect(s)} className="cursor-pointer hover:bg-blue-50/40 transition-colors">
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">{s.name}</p>
                <p className="text-xs text-slate-500">{s.rollNo} • {s.email}</p>
              </td>
              <td className="px-5 py-4">
                <p className="font-medium text-slate-800">{s.program}</p>
                <p className="text-xs text-slate-500">{s.phase} ({s.batch})</p>
              </td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">{s.quota}</span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className={s.attendance < 75 ? "rounded-full bg-red-50 text-red-700 border border-red-200 px-2 py-0.5" : "rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5"}>
                    {s.attendance}% Th
                  </span>
                  <span className="rounded-full bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5">
                    {s.clinicalAttendance}% Cl
                  </span>
                </div>
              </td>
              <td className="px-5 py-4 text-xs text-slate-600">{s.hostel}</td>
              <td className="px-5 py-4">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.feeStatus === "Paid" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : s.feeStatus === "Partial" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {s.feeStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {students.length === 0 && <p className="text-center text-sm text-slate-500 py-10">No students match your search.</p>}
    </div>
  );
}
