"use client";

import Link from "next/link";
import { ArrowLeft, GraduationCap } from "lucide-react";
import { LandingPrograms } from "@/components/landing/programs";
import { useSiteCopy } from "@/lib/cms-store";

export default function ProgramsPage() {
  const t = useSiteCopy();

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white">
            <ArrowLeft className="size-3.5" /> {t.notices.backHome}
          </Link>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <GraduationCap className="size-4" /> {t.programs.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.programs.title}</h1>
          <p className="text-blue-100 max-w-2xl text-sm sm:text-base">{t.programs.subtitle}</p>
        </div>
      </section>
      <main className="flex-1">
        <LandingPrograms />
      </main>
    </>
  );
}
