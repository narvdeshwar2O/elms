"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { setSession, verifyAccount } from "@/lib/auth-store";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";
import { UserRole } from "@/lib/mock-data";

const QUICK_ROLES: UserRole[] = ["Admin", "Faculty", "Student"];

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].auth.login;
  const s = TRANSLATIONS[lang].auth;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 4) {
      setError(t.error);
      return;
    }
    const existing = verifyAccount(email.trim(), password);
    const role: UserRole = existing?.role ?? "Admin";
    if (!existing) {
      setSession({ name: email.split("@")[0], email: email.trim(), role });
    }
    setRole(role);
    router.push("/erp");
  };

  const quickEnter = (role: UserRole) => {
    setSession({ name: role, email: `${role.toLowerCase()}@kamlanursing.edu`, role });
    setRole(role);
    router.push("/erp");
  };

  return (
    <AuthShell>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t.title}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.subtitle}</p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700 mb-1.5">{t.email}</label>
            <div className="relative">
              <Mail className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input id="login-email" type="email" required autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="name@kamlanursing.edu" className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
          </div>
          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700 mb-1.5">{t.password}</label>
            <div className="relative">
              <Lock className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input id="login-password" type={showPwd ? "text" : "password"} required autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} placeholder="••••••••" className="w-full rounded-xl border border-slate-200 pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <button type="button" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-700" />
              {t.remember}
            </label>
            <Link href="/admissions" className="font-semibold text-blue-700 hover:underline">{t.forgot}</Link>
          </div>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-colors">
            {t.submit} <ArrowRight className="size-4" />
          </button>
        </form>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-center">{t.quickAccess}</p>
          <div className="grid grid-cols-3 gap-2">
            {QUICK_ROLES.map((r) => (
              <button key={r} type="button" onClick={() => quickEnter(r)} className="rounded-xl border border-blue-200 bg-blue-50/70 px-2 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-700 hover:text-white transition-colors">
                {r}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-600">
          {t.noAccount}{" "}
          <Link href="/signup" className="font-semibold text-blue-700 hover:underline">{t.signupLink}</Link>
        </p>
        <p className="sr-only">{s.sideTitle}</p>
      </div>
    </AuthShell>
  );
}
