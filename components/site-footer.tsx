"use client";

import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { FooterMapCard } from "@/components/footer/map-card";
import { FooterSocialLinks } from "@/components/footer/social-links";
import { useSiteCopy } from "@/lib/cms-store";

export function SiteFooter() {
  const t = useSiteCopy();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-4">
          <BrandLogo variant="light" size="lg" href="/" />
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">{t.footer.about}</p>
          <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
            Care • Compassion • Excellence
          </p>
          <FooterSocialLinks />
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-white tracking-wide">{t.footer.quickLinks}</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/" className="hover:text-sky-300 transition-colors">{t.nav.home}</Link></li>
            <li><Link href="/about" className="hover:text-sky-300 transition-colors">About Us</Link></li>
            <li><Link href="/programs" className="hover:text-sky-300 transition-colors">{t.nav.programs}</Link></li>
            <li><Link href="/clinical" className="hover:text-sky-300 transition-colors">{t.nav.hospital}</Link></li>
            <li><Link href="/gallery" className="hover:text-sky-300 transition-colors">{t.nav.gallery}</Link></li>
            <li><Link href="/notices" className="hover:text-sky-300 transition-colors">{t.nav.notices}</Link></li>
            <li><Link href="/admissions" className="hover:text-sky-300 transition-colors">{t.nav.admissions}</Link></li>
            <li><Link href="/erp" className="hover:text-sky-300 transition-colors">{t.nav.erpPortal}</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-white tracking-wide">{t.footer.contactHeading}</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="size-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{t.admissions.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-sky-400 shrink-0" />
              <span>+91 22 4090 1200</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-sky-400 shrink-0" />
              <span>admissions@kamlanursing.edu</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 text-sky-400 shrink-0" />
              <span>{t.footer.officeHours}</span>
            </li>
          </ul>
        </div>

        <FooterMapCard />
      </div>

      <div className="border-t border-white/10 bg-slate-950/90 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 text-center sm:text-left">
          <p>{t.footer.copyright}</p>
          <p className="text-slate-500">{t.footer.links}</p>
        </div>
      </div>
    </footer>
  );
}
