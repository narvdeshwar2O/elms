"use client";

import { Mail, Phone, Trash2, X } from "lucide-react";
import { Student } from "@/lib/mock-data";

export function StudentDrawer({
  student,
  onClose,
  onDelete,
}: {
  student: Student;
  onClose: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs" onClick={onClose}>
      <aside className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col gap-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-mono font-semibold text-blue-700">{student.rollNo}</span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">{student.name}</h2>
            <p className="text-xs text-slate-500">{student.program} • {student.phase} ({student.batch})</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Close profile">
            <X className="size-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
            <p className="text-xs text-blue-700 font-medium">Theory Attendance</p>
            <p className="text-2xl font-bold text-blue-950 mt-1">{student.attendance}%</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
            <p className="text-xs text-emerald-700 font-medium">Clinical Attendance</p>
            <p className="text-2xl font-bold text-emerald-900 mt-1">{student.clinicalAttendance}%</p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-700">
          <p className="flex items-center gap-2.5"><Mail className="size-4 text-blue-600" /> {student.email}</p>
          <p className="flex items-center gap-2.5"><Phone className="size-4 text-blue-600" /> {student.phone}</p>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2 text-xs">
            <p><strong className="text-slate-800">Quota:</strong> {student.quota}</p>
            <p><strong className="text-slate-800">Hostel:</strong> {student.hostel}</p>
            <p><strong className="text-slate-800">Fee Status:</strong> {student.feeStatus}</p>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onDelete(student.id);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors"
          >
            <Trash2 className="size-3.5" /> Remove Student
          </button>
          <button onClick={onClose} className="rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800">
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
