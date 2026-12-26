"use client";

import { Hospital } from "lucide-react";
import { LmsSection } from "@/components/erp/academics/lms-section";
import { LogbookSection } from "@/components/erp/academics/logbook-section";
import { RotationsSection } from "@/components/erp/academics/rotations-section";

export default function AcademicsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Hospital className="size-6 text-blue-700" />
          Clinical Rotations, Competency Logbook &amp; LMS
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Hospital postings, practical competency sign-offs, and nursing LMS courses.
        </p>
      </div>

      <RotationsSection />
      <LogbookSection />
      <LmsSection />
    </div>
  );
}
