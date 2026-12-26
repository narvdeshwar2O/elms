export { LanguageProvider, useLanguage, type Language } from "./i18n/context";
export { LanguageSwitcher } from "./i18n/switcher";
import { EN_PUBLIC } from "./i18n/en-public";
import { EN_SECTIONS } from "./i18n/en-sections";
import { EN_MEDIA } from "./i18n/en-media";
import { EN_AUTH } from "./i18n/en-auth";
import { EN_ERP } from "./i18n/en-erp";
import { HI_PUBLIC } from "./i18n/hi-public";
import { HI_SECTIONS } from "./i18n/hi-sections";
import { HI_MEDIA } from "./i18n/hi-media";
import { HI_AUTH } from "./i18n/hi-auth";
import { HI_ERP } from "./i18n/hi-erp";

export const TRANSLATIONS = {
  en: { ...EN_PUBLIC, ...EN_SECTIONS, ...EN_MEDIA, auth: EN_AUTH, erp: EN_ERP },
  hi: { ...HI_PUBLIC, ...HI_SECTIONS, ...HI_MEDIA, auth: HI_AUTH, erp: HI_ERP },
} as const;
