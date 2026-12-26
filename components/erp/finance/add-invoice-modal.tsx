"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { FinanceRecord } from "@/lib/mock-data";

const EMPTY = {
  studentName: "",
  rollNo: "",
  feeHead: "Tuition Fee" as FinanceRecord["feeHead"],
  amount: "72000",
  paidAmount: "0",
  dueDate: "2027-01-15",
  mode: "Online" as FinanceRecord["mode"],
};

export function AddInvoiceModal({ onClose, onAdd }: { onClose: () => void; onAdd: (r: Omit<FinanceRecord, "id">) => void }) {
  const [form, setForm] = useState(EMPTY);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim()) return;
    const amount = Number(form.amount) || 0;
    const paidAmount = Math.min(amount, Number(form.paidAmount) || 0);
    const status: FinanceRecord["status"] = paidAmount >= amount ? "Paid" : paidAmount > 0 ? "Partial" : "Overdue";
    onAdd({
      receiptNo: `KNPI-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      studentName: form.studentName.trim(),
      rollNo: form.rollNo.trim() || "KNPI-26-NEW",
      feeHead: form.feeHead,
      amount,
      paidAmount,
      dueDate: form.dueDate,
      mode: paidAmount === 0 ? "Pending" : form.mode,
      status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Create Fee Invoice</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 pt-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name</label>
            <input required value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Roll No.</label>
            <input value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} placeholder="KNPI-BSN-24-XXX" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Fee Head</label>
            <select value={form.feeHead} onChange={(e) => setForm({ ...form, feeHead: e.target.value as FinanceRecord["feeHead"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option>Tuition Fee</option>
              <option>Hostel &amp; Mess</option>
              <option>Exam Fee</option>
              <option>Clinical Lab Fee</option>
              <option>Uniform &amp; Books</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Amount (INR)</label>
            <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Paid Now (INR)</label>
            <input type="number" value={form.paidAmount} onChange={(e) => setForm({ ...form, paidAmount: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Due Date</label>
            <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Mode</label>
            <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value as FinanceRecord["mode"] })} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
              <option>Online</option>
              <option>Bank Transfer</option>
              <option>Cheque</option>
              <option>Cash</option>
            </select>
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">Create Invoice</button>
          </div>
        </form>
      </div>
    </div>
  );
}
