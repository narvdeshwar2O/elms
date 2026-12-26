"use client";

import Link from "next/link";
import { ArrowLeft, Award, Building2, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";

export default function AboutPage() {
  const t = useSiteCopy();

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white">
            <ArrowLeft className="size-3.5" /> {t.notices.backHome}
          </Link>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Building2 className="size-4" /> About Us
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.brand.fullName}</h1>
          <p className="text-blue-100 max-w-2xl text-sm sm:text-base">{t.footer.about}</p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm space-y-3">
            <div className="size-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center"><Target className="size-5" /></div>
            <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To deliver compassionate, evidence-based nursing education through modern laboratories, supervised hospital rotations, and strong ethical values—preparing graduates for dedicated service in Goraha, Kasganj and beyond.
            </p>
          </div>
          <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm space-y-3">
            <div className="size-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center"><Award className="size-5" /></div>
            <h2 className="text-xl font-bold text-slate-900">Our Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To be a trusted center of excellence for GNM (60 seats) and B.Sc. Nursing (60 seats), recognized for skilled bedside care, community health outreach, and student success.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-blue-100 bg-white p-7 sm:p-10 shadow-sm space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
            <HeartHandshake className="size-4" /> Principal&apos;s Message
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Care • Compassion • Excellence</h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
            Nursing is a noble profession rooted in empathy, clinical discipline, and lifelong learning. At Kamla Nursing and Paramedical Institute, our dedicated faculty mentors every student through classroom fundamentals, simulation practice, and real-world hospital postings so they graduate confident, capable, and compassionate.
          </p>
          <p className="text-sm font-semibold text-blue-900">— Mrs. Kavita Singh, Principal &amp; Professor</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="size-5 text-blue-700" /> Committees &amp; Disclosures
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            {["Anti-Ragging Committee", "Internal Complaints Committee", "Student Grievance Redressal"].map((c) => (
              <div key={c} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-xs">
                <p className="font-semibold text-slate-900">{c}</p>
                <p className="text-xs text-slate-500 mt-1">Active for Academic Session 2026–27. Official orders available via Notice Board.</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
