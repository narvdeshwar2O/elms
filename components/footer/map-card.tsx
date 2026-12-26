"use client";

import { ExternalLink } from "lucide-react";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Goraha,+Kasganj,+Uttar+Pradesh,+India&t=&z=13&ie=UTF8&iwloc=&output=embed";
const MAP_OPEN_URL =
  "https://www.google.com/maps/search/?api=1&query=Kamla+Nursing+and+Paramedical+Institute+Goraha+Kasganj+Uttar+Pradesh";

export function FooterMapCard() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <div className="lg:col-span-3 space-y-3 min-w-0">
      <h3 className="text-sm font-bold text-white tracking-wide">{t.footer.locationHeading}</h3>
      <div className="relative h-[180px] w-full overflow-hidden rounded-2xl border border-blue-800/60 bg-slate-900 shadow-lg">
        <iframe
          title="Kamla Nursing and Paramedical Institute, Goraha, Kasganj Location"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 block h-full w-full border-0"
        />
      </div>
      <a
        href={MAP_OPEN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200 transition-colors"
      >
        <ExternalLink className="size-3.5" />
        {t.footer.openMap}
      </a>
    </div>
  );
}
