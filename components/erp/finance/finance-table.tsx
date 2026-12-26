"use client";

import { CheckCircle2, Printer } from "lucide-react";
import { FinanceRecord, formatINR } from "@/lib/mock-data";

export function FinanceTable({
  records,
  onMarkPaid,
  onReceipt,
}: {
  records: FinanceRecord[];
  onMarkPaid: (id: string) => void;
  onReceipt: (r: FinanceRecord) => void;
}) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-x-auto">
      <table className="w-full text-left text-sm min-w-[780px]">
        <thead className="bg-blue-50/70 text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100">
          <tr>
            <th className="px-5 py-3.5 font-semibold">Receipt / Student</th>
            <th className="px-5 py-3.5 font-semibold">Fee Head</th>
            <th className="px-5 py-3.5 font-semibold">Billed</th>
            <th className="px-5 py-3.5 font-semibold">Paid</th>
            <th className="px-5 py-3.5 font-semibold">Status</th>
            <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {records.map((item) => (
            <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
              <td className="px-5 py-4">
                <p className="font-semibold text-slate-900">{item.studentName}</p>
                <p className="text-xs text-slate-500">{item.receiptNo} • {item.rollNo}</p>
              </td>
              <td className="px-5 py-4 text-xs font-medium text-slate-700">{item.feeHead}</td>
              <td className="px-5 py-4 font-semibold text-slate-900">{formatINR(item.amount)}</td>
              <td className="px-5 py-4 text-emerald-700 font-semibold">{formatINR(item.paidAmount)}</td>
              <td className="px-5 py-4">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.status === "Paid" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : item.status === "Partial" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {item.status}
                </span>
              </td>
              <td className="px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button onClick={() => onReceipt(item)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                    <Printer className="size-3.5" /> Receipt
                  </button>
                  {item.status !== "Paid" && (
                    <button onClick={() => onMarkPaid(item.id)} className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-700 hover:text-white transition-colors">
                      <CheckCircle2 className="size-3.5" /> Mark Paid
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
