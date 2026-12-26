"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Language, TRANSLATIONS, useLanguage } from "./i18n";
import { CMS_STORAGE_KEY, CmsLocaleData, CmsState, EMPTY_CMS } from "./cms-types";

interface CmsContextValue {
  cms: CmsState;
  updateSection: <K extends keyof CmsLocaleData>(
    lang: Language,
    section: K,
    patch: NonNullable<CmsLocaleData[K]>
  ) => void;
  resetCms: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [cms, setCms] = useState<CmsState>(EMPTY_CMS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(CMS_STORAGE_KEY);
        if (saved) setCms({ ...EMPTY_CMS, ...(JSON.parse(saved) as Partial<CmsState>) });
      } catch {
        // Ignore storage errors
      } finally {
        setReady(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms));
    } catch {
      // Ignore quota errors
    }
  }, [cms, ready]);

  const updateSection = <K extends keyof CmsLocaleData>(
    lang: Language,
    section: K,
    patch: NonNullable<CmsLocaleData[K]>
  ) => {
    setCms((prev) => ({
      ...prev,
      [lang]: { ...prev[lang], [section]: { ...(prev[lang][section] ?? {}), ...patch } },
    }));
  };

  const resetCms = () => {
    setCms(EMPTY_CMS);
    try {
      window.localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return <CmsContext.Provider value={{ cms, updateSection, resetCms }}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error("useCms must be used within CmsProvider");
  return ctx;
}

export function useSiteCopy() {
  const { lang } = useLanguage();
  const { cms } = useCms();
  const b = TRANSLATIONS[lang];
  const o = cms[lang];

  return {
    ...b,
    brand: { ...b.brand, name: o.footer?.brandName ?? b.brand.name, sub: o.footer?.brandSub ?? b.brand.sub },
    announcement: {
      badge: o.home?.announcementBadge ?? b.announcement.badge,
      text: o.home?.announcementText ?? b.announcement.text,
    },
    hero: {
      ...b.hero,
      badge: o.home?.heroBadge ?? b.hero.badge,
      titleStart: o.home?.heroTitleStart ?? b.hero.titleStart,
      titleHighlight: o.home?.heroTitleHighlight ?? b.hero.titleHighlight,
      desc: o.home?.heroDesc ?? b.hero.desc,
      snapshotTitle: o.home?.snapshotTitle ?? b.hero.snapshotTitle,
    },
    programs: { ...b.programs, ...o.programs },
    hospital: { ...b.hospital, ...o.clinical },
    gallery: { ...b.gallery, ...o.gallery },
    notices: { ...b.notices, ...o.notices },
    admissions: { ...b.admissions, ...o.admissions },
    footer: { ...b.footer, ...o.footer },
  };
}
