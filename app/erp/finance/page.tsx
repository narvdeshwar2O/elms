"use client";

import React, { useState } from "react";
import { Plus, Wallet } from "lucide-react";
import { AddInvoiceModal } from "@/components/erp/finance/add-invoice-modal";
import { FinanceTable } from "@/components/erp/finance/finance-table";
import { ReceiptModal } from "@/components/erp/finance/receipt-modal";
import { useErp } from "@/lib/erp-store";
import { FinanceRecord, formatINR } from "@/lib/mock-data";

export default function FinancePage() {
  const { finance, addFinanceRecord, markFinancePaid } = useErp();
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [receipt, setReceipt] = useState<FinanceRecord | null>(null);

  const totalBilled = finance.reduce((s, r) => s + r.amount, 0);
  const totalCollected = finance.reduce((s, r) => s + r.paidAmount, 0);
  const filtered = finance.filter((r) => statusFilter === "All" || r.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Wallet className="size-6 text-blue-700" /> Financial &amp; Fee Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">Tuition, hostel, lab, exam invoices, printable receipts &amp; dues tracking.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
          <Plus className="size-4" /> New Invoice
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Billed</p><p className="text-2xl font-bold text-slate-900 mt-2">{formatINR(totalBilled)}</p></div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Total Collected</p><p className="text-2xl font-bold text-emerald-800 mt-2">{formatINR(totalCollected)}</p></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Pending Dues</p><p className="text-2xl font-bold text-amber-800 mt-2">{formatINR(totalBilled - totalCollected)}</p></div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Paid", "Partial", "Overdue"].map((st) => (
          <button key={st} onClick={() => setStatusFilter(st)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${statusFilter === st ? "bg-blue-700 text-white" : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50"}`}>{st}</button>
        ))}
      </div>

      <FinanceTable records={filtered} onMarkPaid={markFinancePaid} onReceipt={setReceipt} />
      {showModal && <AddInvoiceModal onClose={() => setShowModal(false)} onAdd={addFinanceRecord} />}
      {receipt && <ReceiptModal record={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}
