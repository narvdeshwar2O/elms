"use client";

import Link from "next/link";
import { ArrowRight, Award, BookOpen, Building2, ChevronRight, ShieldCheck } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";

export function LandingHero() {
  const t = useSiteCopy();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white">
      <div className="pointer-events-none absolute -top-24 right-10 size-80 rounded-full bg-sky-400/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-24 left-8 size-96 rounded-full bg-blue-500/25 blur-3xl animate-float-slow delay-3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28 grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-sky-100">
            <ShieldCheck className="size-3.5 text-sky-300 shrink-0" />
            <span>{t.hero.badge}</span>
          </div>
          <h1 className="animate-fade-up delay-1 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12]">
            {t.hero.titleStart}{" "}
            <span className="text-sky-300">{t.hero.titleHighlight}</span>
          </h1>
          <p className="animate-fade-up delay-2 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            {t.hero.desc}
          </p>
          <div className="animate-fade-up delay-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-900 shadow-lg hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
            >
              {t.hero.ctaErp}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-0.5 transition-all"
            >
              {t.hero.ctaPrograms}
            </Link>
          </div>
          <div className="animate-fade-up delay-4 flex flex-wrap items-center gap-6 pt-4 text-xs text-blue-200">
            <span className="inline-flex items-center gap-1.5"><Award className="size-4 text-sky-300" /> {t.hero.accred1}</span>
            <span className="inline-flex items-center gap-1.5"><BookOpen className="size-4 text-sky-300" /> {t.hero.accred2}</span>
            <span className="inline-flex items-center gap-1.5"><Building2 className="size-4 text-sky-300" /> {t.hero.accred3}</span>
          </div>
        </div>

        <div className="lg:col-span-5 animate-scale-in delay-2">
          <div className="rounded-2xl sm:rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-4 sm:p-6 shadow-2xl hover:border-sky-300/40 transition-colors">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <div>
                <p className="text-xs uppercase tracking-wider text-sky-200 font-medium">
                  {t.hero.snapshotEyebrow}
                </p>
                <h2 className="text-lg font-semibold mt-0.5">{t.hero.snapshotTitle}</h2>
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-medium text-emerald-200 border border-emerald-300/30">
                {t.hero.liveBadge}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 py-4 sm:py-5">
              {t.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-blue-950/45 border border-white/10 p-3 sm:p-4 hover:bg-blue-950/65 transition-colors">
                  <p className="text-xl sm:text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-[11px] sm:text-xs text-blue-200 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-sky-500/20 border border-sky-300/30 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{t.hero.portalCardTitle}</p>
                <p className="text-xs text-blue-100 mt-0.5">{t.hero.portalCardSub}</p>
              </div>
              <Link
                href="/login"
                className="shrink-0 size-9 rounded-xl bg-white text-blue-900 flex items-center justify-center hover:bg-blue-50 hover:scale-105 transition-all"
                aria-label={t.nav.erpPortal}
              >
                <ChevronRight className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
