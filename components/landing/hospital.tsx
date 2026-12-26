"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";

const CARD_STYLES = [
  { bg: "bg-gradient-to-br from-blue-950 to-blue-800 text-white shadow-lg", sub: "text-blue-100" },
  { bg: "bg-gradient-to-br from-sky-50 to-blue-50 text-slate-900 border border-sky-200/80 shadow-xs", sub: "text-slate-600" },
  { bg: "bg-white text-slate-900 border border-blue-100 shadow-sm", sub: "text-slate-600" },
  { bg: "bg-gradient-to-br from-blue-700 to-sky-600 text-white shadow-lg", sub: "text-blue-50" },
];

export function LandingHospital() {
  const t = useSiteCopy();

  return (
    <section id="hospital" className="bg-white border-y border-blue-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            {t.hospital.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {t.hospital.title}
          </h2>
          <p className="text-slate-600 leading-relaxed">{t.hospital.desc}</p>
          <ul className="grid sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-700">
            {t.hospital.bullets.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                <CheckCircle2 className="size-4 text-blue-600 shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3">
            <Link
              href="/erp"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-colors"
            >
              {t.hospital.cta}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {t.hospital.cards.map((card, idx) => (
            <div key={card.title} className={`rounded-3xl p-6 hover:-translate-y-0.5 transition-transform duration-300 ${CARD_STYLES[idx].bg}`}>
              <h3 className="font-bold text-lg tracking-tight">{card.title}</h3>
              <p className={`text-sm mt-2 leading-relaxed ${CARD_STYLES[idx].sub}`}>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
