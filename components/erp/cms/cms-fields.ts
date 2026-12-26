import { CmsRouteKey } from "@/lib/cms-types";

export interface CmsFieldDef {
  key: string;
  label: string;
  multiline?: boolean;
}

export interface CmsTabDef {
  key: CmsRouteKey;
  label: string;
  href: string;
  fields: CmsFieldDef[];
}

export const CMS_TABS: CmsTabDef[] = [
  {
    key: "home",
    label: "Home (/)",
    href: "/",
    fields: [
      { key: "announcementBadge", label: "Top Bar Badge" },
      { key: "announcementText", label: "Top Bar Announcement", multiline: true },
      { key: "heroBadge", label: "Hero Tagline Badge" },
      { key: "heroTitleStart", label: "Hero Headline Start" },
      { key: "heroTitleHighlight", label: "Hero Highlight Text" },
      { key: "heroDesc", label: "Hero Description", multiline: true },
      { key: "snapshotTitle", label: "Snapshot Card Title" },
    ],
  },
  {
    key: "programs",
    label: "Programs",
    href: "/programs",
    fields: [
      { key: "eyebrow", label: "Section Eyebrow" },
      { key: "title", label: "Page Title" },
      { key: "subtitle", label: "Page Subtitle", multiline: true },
    ],
  },
  {
    key: "clinical",
    label: "Clinical",
    href: "/clinical",
    fields: [
      { key: "eyebrow", label: "Section Eyebrow" },
      { key: "title", label: "Page Title" },
      { key: "desc", label: "Description", multiline: true },
    ],
  },
  {
    key: "gallery",
    label: "Gallery",
    href: "/gallery",
    fields: [
      { key: "eyebrow", label: "Section Eyebrow" },
      { key: "title", label: "Page Title" },
      { key: "subtitle", label: "Subtitle", multiline: true },
    ],
  },
  {
    key: "notices",
    label: "Notices",
    href: "/notices",
    fields: [
      { key: "eyebrow", label: "Section Eyebrow" },
      { key: "title", label: "Page Title" },
      { key: "subtitle", label: "Subtitle", multiline: true },
    ],
  },
  {
    key: "admissions",
    label: "Admissions",
    href: "/admissions",
    fields: [
      { key: "eyebrow", label: "Section Eyebrow" },
      { key: "title", label: "Page Title" },
      { key: "desc", label: "Description", multiline: true },
      { key: "address", label: "Campus Address" },
      { key: "phone", label: "Admissions Phone / Timing" },
    ],
  },
  {
    key: "footer",
    label: "Brand & Footer",
    href: "/",
    fields: [
      { key: "brandName", label: "Institute Short Name" },
      { key: "brandSub", label: "Header Subtitle" },
      { key: "about", label: "Footer About Text", multiline: true },
      { key: "officeHours", label: "Office Hours" },
      { key: "copyright", label: "Copyright Line" },
    ],
  },
];
