"use client";

import React, { useState } from "react";
import { GraduationCap, Plus, Search } from "lucide-react";
import { AddStudentModal } from "@/components/erp/students/add-student-modal";
import { StudentDrawer } from "@/components/erp/students/student-drawer";
import { StudentsTable } from "@/components/erp/students/students-table";
import { useErp } from "@/lib/erp-store";
import { Student } from "@/lib/mock-data";

export default function StudentsPage() {
  const { students, addStudent, deleteStudent } = useErp();
  const [query, setQuery] = useState("");
  const [programFilter, setProgramFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<Student | null>(null);

  const filtered = students.filter((s) => {
    const m =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(query.toLowerCase()) ||
      s.batch.toLowerCase().includes(query.toLowerCase());
    return m && (programFilter === "All" || s.program === programFilter);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="size-6 text-blue-700" /> Student Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">Click any student row to view full profile, attendance, or remove record.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="size-4" /> Enroll Student
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by student name, roll number, or batch..." className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
        </div>
        <select value={programFilter} onChange={(e) => setProgramFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700">
          <option value="All">All Courses</option>
          <option value="B.Sc. Nursing">B.Sc. Nursing (60 Seats)</option>
          <option value="GNM">GNM (60 Seats)</option>
        </select>
      </div>

      <StudentsTable students={filtered} onSelect={setSelected} />
      {showModal && <AddStudentModal onClose={() => setShowModal(false)} onAdd={addStudent} />}
      {selected && <StudentDrawer student={selected} onClose={() => setSelected(null)} onDelete={deleteStudent} />}
    </div>
  );
}
