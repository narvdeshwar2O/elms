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
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link key={kpi.label} href={kpi.href} className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{kpi.label}</p>
                <span className="size-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors">
                  <Icon className="size-4" />
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-3">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-1">{kpi.sub}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="size-5 text-amber-600 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-900">{lowAttendance} {d.attendanceAlertTitle}</p>
              <p className="text-xs text-slate-600">{d.attendanceAlertSub}</p>
            </div>
          </div>
          <Link href="/erp/students" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">{d.review}</Link>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="size-5 text-blue-700 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-900">{pendingLogbooks} {d.logbookAlertTitle}</p>
              <p className="text-xs text-slate-600">{d.logbookAlertSub}</p>
            </div>
          </div>
          <Link href="/erp/academics" className="text-xs font-semibold text-blue-700 hover:underline shrink-0">{d.verify}</Link>
        </div>
      </div>
    </div>
  );
}
