"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Globe, RotateCcw } from "lucide-react";
import { CMS_TABS } from "@/components/erp/cms/cms-fields";
import { CmsSectionForm } from "@/components/erp/cms/cms-form";
import { useCms } from "@/lib/cms-store";
import { CmsRouteKey } from "@/lib/cms-types";
import { Language } from "@/lib/i18n";

export default function CmsPage() {
  const { cms, updateSection, resetCms } = useCms();
  const [activeKey, setActiveKey] = useState<CmsRouteKey>("home");
  const [editLang, setEditLang] = useState<Language>("en");
  const [savedMsg, setSavedMsg] = useState(false);

  const tab = CMS_TABS.find((t) => t.key === activeKey) ?? CMS_TABS[0];

  const handleChange = (field: string, value: string) => {
    updateSection(editLang, activeKey, { [field]: value });
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Globe className="size-6 text-blue-700" /> Website CMS Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Edit live English &amp; Hindi content for every public page. Changes reflect immediately.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetCms}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="size-3.5" /> Reset Defaults
          </button>
          <Link
            href={tab.href}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <ExternalLink className="size-3.5" /> View Live Page
          </Link>
        </div>
      </div>

      {/* Route Tabs */}
      <div className="flex flex-wrap gap-2">
        {CMS_TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActiveKey(item.key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              activeKey === item.key ? "bg-blue-700 text-white shadow-xs" : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Editor Card */}
      <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900">{tab.label} Content</h2>
            <p className="text-xs text-slate-500">Route: {tab.href}</p>
          </div>
          <div className="flex items-center gap-3">
            {savedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="size-3.5" /> Saved live
              </span>
            )}
            <div className="inline-flex rounded-xl border border-blue-200 bg-blue-50 p-0.5 text-xs font-semibold">
              {(["en", "hi"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setEditLang(code)}
                  className={`rounded-lg px-3 py-1 transition-colors ${editLang === code ? "bg-blue-700 text-white" : "text-blue-800 hover:bg-blue-100"}`}
                >
                  {code === "en" ? "English" : "हिंदी"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <CmsSectionForm
          tabKey={activeKey}
          lang={editLang}
          fields={tab.fields}
          overrides={cms[editLang]}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
