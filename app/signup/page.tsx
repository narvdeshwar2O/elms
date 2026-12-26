"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { registerAccount } from "@/lib/auth-store";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";
import { UserRole } from "@/lib/mock-data";

export default function SignupPage() {
  const router = useRouter();
  const { setRole } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].auth.signup;
  const [form, setForm] = useState({ name: "", email: "", role: "Student" as UserRole, course: "B.Sc. Nursing", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError(t.mismatch);
    const res = registerAccount({ name: form.name.trim(), email: form.email.trim(), role: form.role, course: form.role === "Student" ? form.course : undefined, password: form.password });
    if (!res.ok) return setError(res.error ?? "Could not create account.");
    setRole(form.role);
    router.push("/erp");
  };

  return (
    <AuthShell>
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t.title}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.subtitle}</p>
        </div>
        {error && <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="su-name" className="block text-xs font-semibold text-slate-700 mb-1">{t.name}</label>
            <div className="relative">
              <User className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input id="su-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Anjali Verma" className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
          </div>
          <div>
            <label htmlFor="su-email" className="block text-xs font-semibold text-slate-700 mb-1">{t.email}</label>
            <div className="relative">
              <Mail className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input id="su-email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@kamlanursing.edu" className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="su-role" className="block text-xs font-semibold text-slate-700 mb-1">{t.role}</label>
              <select id="su-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white">
                <option value="Student">Student</option>
                <option value="Faculty">Faculty</option>
                <option value="Finance">Finance</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            {form.role === "Student" && (
              <div>
                <label htmlFor="su-course" className="block text-xs font-semibold text-slate-700 mb-1">{t.course}</label>
                <select id="su-course" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white">
                  <option value="B.Sc. Nursing">B.Sc. Nursing</option>
                  <option value="GNM">GNM</option>
                </select>
              </div>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="su-pwd" className="block text-xs font-semibold text-slate-700 mb-1">{t.password}</label>
              <div className="relative">
                <Lock className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input id="su-pwd" type="password" required minLength={4} autoComplete="new-password" value={form.password} onChange={(e) => { setForm({ ...form, password: e.target.value }); setError(""); }} className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="su-confirm" className="block text-xs font-semibold text-slate-700 mb-1">{t.confirm}</label>
              <input id="su-confirm" type="password" required minLength={4} autoComplete="new-password" value={form.confirm} onChange={(e) => { setForm({ ...form, confirm: e.target.value }); setError(""); }} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" />
            </div>
          </div>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-colors">
            {t.submit} <ArrowRight className="size-4" />
          </button>
        </form>
        <p className="text-center text-xs text-slate-600">
          {t.hasAccount} <Link href="/login" className="font-semibold text-blue-700 hover:underline">{t.loginLink}</Link>
        </p>
      </div>
    </AuthShell>
  );
}
