"use client";

import Link from "next/link";
import { ChevronRight, HeartPulse, Microscope, Stethoscope, Users } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";

const PROGRAM_ICONS = [Stethoscope, HeartPulse, Users, Microscope];

export function LandingPrograms() {
  const t = useSiteCopy();

  return (
    <section id="programs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
          {t.programs.eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-3">
          {t.programs.title}
        </h2>
        <p className="text-slate-600 mt-3 leading-relaxed">{t.programs.subtitle}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mt-10 max-w-5xl">
        {t.programs.items.map((prog, idx) => {
          const Icon = PROGRAM_ICONS[idx] ?? Stethoscope;
          return (
            <div
              key={prog.code}
              className="group relative rounded-3xl border border-blue-100 bg-white p-5 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-sky-500 to-blue-600 opacity-80 group-hover:opacity-100" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="size-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors shadow-xs">
                  <Icon className="size-6" />
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  {prog.seats}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-5">{prog.code}</h3>
              <p className="text-xs font-semibold text-blue-700 mt-1">{prog.duration}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">{prog.desc}</p>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="text-xs font-medium text-slate-500">Full-Time • Session 2026–27</span>
                <Link
                  href="/admissions"
                  className="font-semibold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1"
                >
                  {t.programs.inquire} <ChevronRight className="size-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
