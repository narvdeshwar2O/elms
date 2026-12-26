"use client";

import { Printer, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { FinanceRecord, formatINR } from "@/lib/mock-data";

export function ReceiptModal({ record, onClose }: { record: FinanceRecord; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <BrandLogo variant="dark" size="md" href="" />
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 print:hidden" aria-label="Close receipt">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div>
            <p className="font-bold text-slate-900 uppercase tracking-wide">Official Fee Receipt</p>
            <p className="text-slate-500">Receipt No: {record.receiptNo}</p>
          </div>
          <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-0.5 font-semibold text-blue-800">{record.status}</span>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-slate-500">Student Name</span><span className="font-semibold text-slate-900">{record.studentName}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Roll No.</span><span className="font-mono text-xs font-semibold text-slate-800">{record.rollNo}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Fee Head</span><span className="font-medium text-slate-800">{record.feeHead}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Payment Mode</span><span className="font-medium text-slate-800">{record.mode}</span></div>
          <div className="flex justify-between pt-2 border-t border-slate-200"><span className="text-slate-600 font-semibold">Total Billed</span><span className="font-bold text-slate-900">{formatINR(record.amount)}</span></div>
          <div className="flex justify-between"><span className="text-emerald-700 font-semibold">Amount Paid</span><span className="font-bold text-emerald-700">{formatINR(record.paidAmount)}</span></div>
          <div className="flex justify-between"><span className="text-amber-700 font-semibold">Balance Due</span><span className="font-bold text-amber-700">{formatINR(record.amount - record.paidAmount)}</span></div>
        </div>

        <div className="flex items-center justify-between pt-4 text-xs text-slate-500">
          <span>Due Date: {record.dueDate}</span>
          <span className="border-t border-slate-400 pt-1 px-4">Authorized Signatory</span>
        </div>

        <div className="flex justify-end gap-2 print:hidden">
          <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">Close</button>
          <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800">
            <Printer className="size-3.5" /> Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
