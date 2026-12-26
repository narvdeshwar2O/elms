"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { useSiteCopy } from "@/lib/cms-store";

const INITIAL_FORM = { name: "", email: "", phone: "", program: "B.Sc. Nursing", neetScore: "" };

export function LandingAdmissions() {
  const { addInquiry } = useErp();
  const t = useSiteCopy();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || "Not provided",
      program: form.program,
      neetScore: form.neetScore.trim() || "Pending",
    });
    setForm(INITIAL_FORM);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="admissions" className="bg-blue-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">{t.admissions.eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight">{t.admissions.title}</h2>
          <p className="text-blue-200 leading-relaxed">{t.admissions.desc}</p>
          <div className="space-y-2.5 pt-4 text-sm text-blue-100">
            <p className="flex items-center gap-2.5"><MapPin className="size-4 text-sky-300" /> {t.admissions.address}</p>
            <p className="flex items-center gap-2.5"><Phone className="size-4 text-sky-300" /> {t.admissions.phone}</p>
            <p className="flex items-center gap-2.5"><Mail className="size-4 text-sky-300" /> admissions@kamlanursing.edu</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="rounded-2xl sm:rounded-3xl bg-white text-slate-900 p-4 sm:p-8 shadow-2xl grid sm:grid-cols-2 gap-4">
            <h3 className="sm:col-span-2 text-lg font-bold text-slate-900">{t.admissions.formTitle}</h3>
            {submitted && (
              <div className="sm:col-span-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0" />
                {t.admissions.success}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{t.admissions.fullName}</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.admissions.fullNamePlaceholder} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{t.admissions.email}</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@example.com" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{t.admissions.phoneLabel}</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98XXX XXXXX" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{t.admissions.program}</label>
              <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600">
                <option value="B.Sc. Nursing">B.Sc. Nursing (60 Seats)</option>
                <option value="GNM">GNM — General Nursing &amp; Midwifery (60 Seats)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">{t.admissions.score}</label>
              <input value={form.neetScore} onChange={(e) => setForm({ ...form, neetScore: e.target.value })} placeholder={t.admissions.scorePlaceholder} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div className="sm:col-span-2 pt-2">
              <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors">
                {t.admissions.submit} <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
