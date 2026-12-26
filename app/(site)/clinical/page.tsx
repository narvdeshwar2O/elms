"use client";

import Link from "next/link";
import { ArrowLeft, Stethoscope } from "lucide-react";
import { LandingHospital } from "@/components/landing/hospital";
import { LandingNoticesFaculty } from "@/components/landing/notices-faculty";
import { useSiteCopy } from "@/lib/cms-store";

export default function ClinicalPage() {
  const t = useSiteCopy();

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white">
            <ArrowLeft className="size-3.5" /> {t.notices.backHome}
          </Link>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Stethoscope className="size-4" /> {t.hospital.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.hospital.title}</h1>
          <p className="text-blue-100 max-w-2xl text-sm sm:text-base">{t.hospital.desc}</p>
        </div>
      </section>
      <main className="flex-1">
        <LandingHospital />
        <LandingNoticesFaculty />
      </main>
    </>
  );
}
