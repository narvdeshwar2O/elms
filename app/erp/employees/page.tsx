"use client";

import React, { useState } from "react";
import { Briefcase, Plus } from "lucide-react";
import { AddEmployeeModal } from "@/components/erp/employees/add-employee-modal";
import { useErp } from "@/lib/erp-store";
import { formatINR } from "@/lib/mock-data";

export default function EmployeesPage() {
  const { employees, addEmployee } = useErp();
  const [showModal, setShowModal] = useState(false);
  const monthlyPayroll = employees.reduce((sum, e) => sum + e.salary, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="size-6 text-blue-700" /> Employee &amp; HR Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Staff, lab assistants, shifts, attendance &amp; monthly payroll summary ({formatINR(monthlyPayroll)}/mo).
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="size-4" /> Add Employee
        </button>
      </div>

      <div className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[740px]">
          <thead className="bg-blue-50/70 text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Employee</th>
              <th className="px-5 py-3.5 font-semibold">Role &amp; Department</th>
              <th className="px-5 py-3.5 font-semibold">Shift</th>
              <th className="px-5 py-3.5 font-semibold">Type</th>
              <th className="px-5 py-3.5 font-semibold">Monthly Salary</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{emp.name}</p>
                  <p className="text-xs text-slate-500">{emp.empId} • {emp.phone}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-800">{emp.role}</p>
                  <p className="text-xs text-slate-500">{emp.department}</p>
                </td>
                <td className="px-5 py-4 text-xs text-slate-700 font-medium">{emp.shift}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">{emp.employmentType}</span>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-900">{formatINR(emp.salary)}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${emp.status === "Present" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`}>
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <AddEmployeeModal onClose={() => setShowModal(false)} onAdd={addEmployee} />}
    </div>
  );
}
