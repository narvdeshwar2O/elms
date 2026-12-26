"use client";

import Link from "next/link";
import { AlertTriangle, Briefcase, ClipboardCheck, GraduationCap, Stethoscope, Wallet } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";
import { formatINR } from "@/lib/mock-data";

export function DashboardKpis() {
  const { students, faculty, employees, finance, logbooks } = useErp();
  const { lang } = useLanguage();
  const d = TRANSLATIONS[lang].erp.dashboard;

  const totalBilled = finance.reduce((sum, f) => sum + f.amount, 0);
  const totalCollected = finance.reduce((sum, f) => sum + f.paidAmount, 0);
  const lowAttendance = students.filter((s) => s.attendance < 75).length;
  const pendingLogbooks = logbooks.filter((l) => !l.verified).length;

  const kpis = [
    { label: d.kpiStudents, value: students.length, sub: `${lowAttendance} ${d.belowThreshold}`, icon: GraduationCap, href: "/erp/students" },
    { label: d.kpiFaculty, value: faculty.length, sub: `${faculty.filter((f) => f.status === "Clinical Duty").length} ${d.onClinicalDuty}`, icon: Stethoscope, href: "/erp/faculty" },
    { label: d.kpiStaff, value: employees.length, sub: `${employees.filter((e) => e.status === "Present").length} ${d.presentToday}`, icon: Briefcase, href: "/erp/employees" },
    { label: d.kpiFees, value: formatINR(totalCollected), sub: `${formatINR(totalBilled - totalCollected)} ${d.pendingDues}`, icon: Wallet, href: "/erp/finance" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link key={kpi.label} href={kpi.href} className="group min-w-0 rounded-2xl border border-blue-100 bg-white p-4 sm:p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide truncate">{kpi.label}</p>
                <span className="size-8 sm:size-9 shrink-0 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors">
                  <Icon className="size-4" />
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-2.5 sm:mt-3 break-words">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-1 break-words">{kpi.sub}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <div className="min-w-0 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <AlertTriangle className="size-5 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 break-words">{lowAttendance} {d.attendanceAlertTitle}</p>
              <p className="text-xs text-slate-600 break-words">{d.attendanceAlertSub}</p>
            </div>
          </div>
          <Link href="/erp/students" className="text-xs font-semibold text-blue-700 hover:underline shrink-0 self-start sm:self-center">{d.review}</Link>
        </div>

        <div className="min-w-0 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <ClipboardCheck className="size-5 text-blue-700 shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 break-words">{pendingLogbooks} {d.logbookAlertTitle}</p>
              <p className="text-xs text-slate-600 break-words">{d.logbookAlertSub}</p>
            </div>
          </div>
          <Link href="/erp/academics" className="text-xs font-semibold text-blue-700 hover:underline shrink-0 self-start sm:self-center">{d.verify}</Link>
        </div>
      </div>
    </div>
  );
}
