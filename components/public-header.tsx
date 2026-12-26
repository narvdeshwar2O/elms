"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { DesktopNav } from "@/components/desktop-nav";
import { useSiteCopy } from "@/lib/cms-store";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";

export function PublicSiteHeader() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = useSiteCopy();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/programs", label: t.nav.programs },
    { href: "/clinical", label: t.nav.hospital },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/notices", label: t.nav.notices },
    { href: "/admissions", label: t.nav.admissions },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="bg-blue-950 text-blue-100 text-[10px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 min-w-0">
          <span className="shrink-0 inline-flex items-center rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-medium text-sky-200 border border-sky-400/30 whitespace-nowrap">
            {t.announcement.badge}
          </span>
          <span className="truncate hidden sm:inline flex-1 px-2">{t.announcement.text}</span>
          <div className="flex items-center gap-3 text-blue-200 shrink-0 whitespace-nowrap">
            <span className="inline-flex items-center gap-1"><Phone className="size-3" /> +91 22 4090 1200</span>
            <span className="hidden md:inline-flex items-center gap-1"><Mail className="size-3" /> admissions@kamlanursing.edu</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-blue-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-24 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0 flex-1 xl:flex-none overflow-hidden">
            <BrandLogo variant="dark" size="lg" href="/" />
          </div>

          <DesktopNav links={links} lang={lang} />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher variant="light" className="hidden sm:inline-flex shrink-0 whitespace-nowrap" />
            <Link href="/admissions" className="hidden md:inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-sm font-medium text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0">
              {t.nav.applyNow}
            </Link>
            <Link href="/login" className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0">
              {t.nav.erpPortal} <ArrowRight className="size-4 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="xl:hidden relative z-50 flex items-center justify-center size-10 rounded-xl border border-blue-200 bg-blue-50/70 text-blue-900 active:bg-blue-100 cursor-pointer touch-manipulation shrink-0"
            >
              {open ? <X className="size-5 pointer-events-none" /> : <Menu className="size-5 pointer-events-none" />}
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label="Mobile navigation" className="xl:hidden border-t border-blue-100 bg-white px-4 py-3 flex flex-col gap-1 shadow-xl">
            <div className="pb-2 mb-1 border-b border-slate-100 flex items-center justify-between sm:hidden">
              <span className="text-xs font-semibold text-slate-500">Language / भाषा</span>
              <LanguageSwitcher variant="light" />
            </div>
            {links.map((item) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors ${active ? "border-l-4 border-blue-700 bg-blue-50 text-blue-800 font-semibold" : "text-slate-700 font-medium active:bg-slate-100"}`}>
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2 sm:hidden">
              <Link href="/admissions" onClick={() => setOpen(false)} className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-800">
                {t.nav.applyNow}
              </Link>
              <Link href="/login" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-1 rounded-xl bg-blue-700 px-3 py-2.5 text-xs font-semibold text-white">
                {t.nav.erpPortal} <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
