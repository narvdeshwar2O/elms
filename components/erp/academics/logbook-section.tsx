"use client";

import { CheckCircle2, ClipboardList } from "lucide-react";
import { useErp } from "@/lib/erp-store";

export function LogbookSection() {
  const { logbooks, toggleVerifyLogbook } = useErp();

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
        <ClipboardList className="size-5 text-blue-700" />
        Clinical Competency Logbook Sign-offs
      </h2>
      <div className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[700px]">
          <thead className="bg-blue-50/70 text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Student</th>
              <th className="px-5 py-3.5 font-semibold">Code</th>
              <th className="px-5 py-3.5 font-semibold">Competency / Procedure</th>
              <th className="px-5 py-3.5 font-semibold">Level</th>
              <th className="px-5 py-3.5 font-semibold text-right">Faculty Sign-off</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logbooks.map((entry) => (
              <tr key={entry.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{entry.studentName}</p>
                  <p className="text-xs text-slate-500">{entry.date}</p>
                </td>
                <td className="px-5 py-4 font-mono text-xs font-semibold text-blue-700">{entry.competencyCode}</td>
                <td className="px-5 py-4">
                  <p className="text-sm text-slate-800">{entry.procedure}</p>
                  <p className="text-xs text-slate-500">{entry.department}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">{entry.level}</span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => toggleVerifyLogbook(entry.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      entry.verified
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`}
                  >
                    <CheckCircle2 className="size-3.5" />
                    {entry.verified ? "Verified" : "Verify Entry"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
