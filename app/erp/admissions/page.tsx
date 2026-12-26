"use client";

import React, { useState } from "react";
import { CheckCircle2, UserPlus } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { AdmissionInquiry } from "@/lib/mock-data";

const STATUSES = ["All", "New", "Contacted", "Shortlisted", "Enrolled"] as const;

export default function ErpAdmissionsPage() {
  const { inquiries, updateInquiryStatus, convertInquiryToStudent } = useErp();
  const [filter, setFilter] = useState<string>("All");
  const filtered = inquiries.filter((q) => filter === "All" || q.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <UserPlus className="size-6 text-blue-700" /> Admissions Inquiries
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Review leads submitted from the public Admissions form, update status, and enroll directly.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((st) => (
          <button key={st} onClick={() => setFilter(st)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${filter === st ? "bg-blue-700 text-white" : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50"}`}>
            {st}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[740px]">
          <thead className="bg-blue-50/70 text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Applicant</th>
              <th className="px-5 py-3.5 font-semibold">Course</th>
              <th className="px-5 py-3.5 font-semibold">Score</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((q) => (
              <tr key={q.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{q.name}</p>
                  <p className="text-xs text-slate-500">{q.email} • {q.phone}</p>
                </td>
                <td className="px-5 py-4 text-xs font-medium text-slate-800">{q.program}</td>
                <td className="px-5 py-4 text-xs text-slate-600">{q.neetScore}</td>
                <td className="px-5 py-4">
                  <select
                    value={q.status}
                    disabled={q.status === "Enrolled"}
                    onChange={(e) => updateInquiryStatus(q.id, e.target.value as AdmissionInquiry["status"])}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900 disabled:opacity-70"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Enrolled">Enrolled</option>
                  </select>
                </td>
                <td className="px-5 py-4 text-right">
                  {q.status === "Enrolled" ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="size-3.5" /> Enrolled
                    </span>
                  ) : (
                    <button onClick={() => convertInquiryToStudent(q.id)} className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors">
                      Convert to Student
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="py-10 text-center text-sm text-slate-500">No inquiries in this status.</p>}
      </div>
    </div>
  );
}
