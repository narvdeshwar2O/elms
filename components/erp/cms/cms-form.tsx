"use client";

import { Language, TRANSLATIONS } from "@/lib/i18n";
import { CmsLocaleData, CmsRouteKey } from "@/lib/cms-types";
import { CmsFieldDef } from "./cms-fields";

export function getCmsDefaults(lang: Language, key: CmsRouteKey): Record<string, string> {
  const b = TRANSLATIONS[lang];
  if (key === "home") {
    return {
      announcementBadge: b.announcement.badge,
      announcementText: b.announcement.text,
      heroBadge: b.hero.badge,
      heroTitleStart: b.hero.titleStart,
      heroTitleHighlight: b.hero.titleHighlight,
      heroDesc: b.hero.desc,
      snapshotTitle: b.hero.snapshotTitle,
    };
  }
  if (key === "programs") return { eyebrow: b.programs.eyebrow, title: b.programs.title, subtitle: b.programs.subtitle };
  if (key === "clinical") return { eyebrow: b.hospital.eyebrow, title: b.hospital.title, desc: b.hospital.desc };
  if (key === "gallery") return { eyebrow: b.gallery.eyebrow, title: b.gallery.title, subtitle: b.gallery.subtitle };
  if (key === "notices") return { eyebrow: b.notices.eyebrow, title: b.notices.title, subtitle: b.notices.subtitle };
  if (key === "admissions") {
    return { eyebrow: b.admissions.eyebrow, title: b.admissions.title, desc: b.admissions.desc, address: b.admissions.address, phone: b.admissions.phone };
  }
  return { brandName: b.brand.name, brandSub: b.brand.sub, about: b.footer.about, officeHours: b.footer.officeHours, copyright: b.footer.copyright };
}

interface CmsFormProps {
  tabKey: CmsRouteKey;
  lang: Language;
  fields: CmsFieldDef[];
  overrides: CmsLocaleData;
  onChange: (field: string, value: string) => void;
}

export function CmsSectionForm({ tabKey, lang, fields, overrides, onChange }: CmsFormProps) {
  const defaults = getCmsDefaults(lang, tabKey);
  const sectionOverrides = (overrides[tabKey] ?? {}) as Record<string, string | undefined>;

  return (
    <div className="grid gap-4">
      {fields.map((field) => {
        const value = sectionOverrides[field.key] ?? defaults[field.key] ?? "";
        return (
          <div key={`${lang}-${tabKey}-${field.key}`}>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">{field.label}</label>
            {field.multiline ? (
              <textarea
                rows={3}
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            ) : (
              <input
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
