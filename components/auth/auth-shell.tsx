"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher, TRANSLATIONS, useLanguage } from "@/lib/i18n";

export function AuthShell({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();
  const a = TRANSLATIONS[lang].auth;

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-slate-50">
      {/* Left Branded Panel */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white p-10 xl:p-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(29,78,216,0.35),transparent_50%)]" />
        <div className="relative space-y-6">
          <BrandLogo variant="light" size="lg" href="/" />
          <div className="pt-8 space-y-4">
            <h1 className="text-3xl font-bold tracking-tight leading-snug">{a.sideTitle}</h1>
            <p className="text-sm text-blue-100 leading-relaxed max-w-md">{a.sideDesc}</p>
          </div>
          <ul className="space-y-3 pt-4 text-sm text-blue-50">
            {a.bullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-sky-300 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs font-semibold tracking-wider text-sky-200 uppercase">
          Care • Compassion • Excellence
        </p>
      </aside>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col min-h-screen p-5 sm:p-8 lg:p-12">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="size-4" />
            {a.backHome}
          </Link>
          <LanguageSwitcher variant="light" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-8">
          <div className="lg:hidden mb-6">
            <BrandLogo variant="dark" size="lg" href="/" />
          </div>
          <div className="w-full max-w-md rounded-3xl border border-blue-100 bg-white p-6 sm:p-8 shadow-xl shadow-blue-950/5">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
