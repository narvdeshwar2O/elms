import { Language } from "./i18n";

export type CmsRouteKey =
  | "home"
  | "programs"
  | "clinical"
  | "gallery"
  | "notices"
  | "admissions"
  | "footer";

export interface CmsHomeData {
  announcementBadge: string;
  announcementText: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroDesc: string;
  snapshotTitle: string;
}

export interface CmsProgramsData {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface CmsClinicalData {
  eyebrow: string;
  title: string;
  desc: string;
}

export interface CmsGalleryData {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface CmsNoticesData {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface CmsAdmissionsData {
  eyebrow: string;
  title: string;
  desc: string;
  address: string;
  phone: string;
}

export interface CmsFooterData {
  brandName: string;
  brandSub: string;
  about: string;
  officeHours: string;
  copyright: string;
}

export interface CmsLocaleData {
  home?: Partial<CmsHomeData>;
  programs?: Partial<CmsProgramsData>;
  clinical?: Partial<CmsClinicalData>;
  gallery?: Partial<CmsGalleryData>;
  notices?: Partial<CmsNoticesData>;
  admissions?: Partial<CmsAdmissionsData>;
  footer?: Partial<CmsFooterData>;
}

export type CmsState = Record<Language, CmsLocaleData>;
export const CMS_STORAGE_KEY = "knpi_cms_v1";
export const EMPTY_CMS: CmsState = { en: {}, hi: {} };
