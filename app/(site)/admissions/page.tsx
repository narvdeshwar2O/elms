"use client";

import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { LandingAdmissions } from "@/components/landing/admissions-form";
import { useSiteCopy } from "@/lib/cms-store";

export default function AdmissionsPage() {
  const t = useSiteCopy();

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-blue-900">
        <div className="max-w-7xl mx-auto space-y-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white">
            <ArrowLeft className="size-3.5" /> {t.notices.backHome}
          </Link>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <FileText className="size-4" /> {t.admissions.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.admissions.title}</h1>
        </div>
      </section>
      <main className="flex-1">
        <LandingAdmissions />
      </main>
    </>
  );
}
