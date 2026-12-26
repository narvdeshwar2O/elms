"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useLanguage } from "@/lib/i18n";

const OFFER_KEY = "knpi_offer_seen_v1";

export function OfferModal() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const isHi = lang === "hi";

  useEffect(() => {
    try {
      if (window.localStorage.getItem(OFFER_KEY)) return;
    } catch {
      return;
    }
    const timer = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(OFFER_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  if (!open) return null;

  return (
    <dialog
      ref={ref}
      {...({ closedby: "any" } as Record<string, string>)}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
      aria-label={isHi ? "प्रवेश ऑफर" : "Early Enrollment Offer"}
      className="m-auto w-[min(92vw,28rem)] overflow-hidden rounded-3xl bg-white p-0 shadow-2xl ring-1 ring-blue-100 backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm animate-scale-in"
    >
      <div className="relative bg-gradient-to-br from-blue-950 via-blue-800 to-sky-700 px-6 py-7 text-white text-center">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close offer"
          className="absolute top-3.5 right-3.5 size-8 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
        >
          <X className="size-4" />
        </button>
        <div className="flex justify-center mb-4">
          <BrandLogo variant="light" size="md" href="" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-bold text-amber-200">
          <Sparkles className="size-3.5" />
          {isHi ? "विशेष प्रवेश ऑफर" : "Early Enrollment Offer"}
        </span>
        <p className="text-4xl font-extrabold tracking-tight mt-3">
          {isHi ? "10% छूट" : "10% OFF"}
        </p>
        <p className="text-sm text-blue-100 mt-1">
          {isHi ? "GNM और B.Sc. नर्सिंग में नामांकन पर" : "On course enrollment for GNM & B.Sc. Nursing"}
        </p>
      </div>

      <div className="p-6 text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-2 text-xs font-semibold text-blue-900">
          <Calendar className="size-4 text-blue-700" />
          {isHi ? "मान्य अवधि: 1 जनवरी – 31 जनवरी 2027" : "Valid: Jan 1 – Jan 31, 2027"}
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {isHi
            ? "अपनी सीट सुरक्षित करें और नए सत्र 2026–27 के लिए 10% ट्यूशन छूट का लाभ उठाएँ।"
            : "Reserve your seat early at Kamla Nursing & Paramedical Institute and claim a 10% discount on enrollment."}
        </p>
        <div className="flex flex-col gap-2 pt-1">
          <Link href="/admissions" onClick={dismiss} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-colors">
            {isHi ? "अभी आवेदन करें" : "Claim 10% Discount"} <ArrowRight className="size-4" />
          </Link>
          <button type="button" onClick={dismiss} className="w-full rounded-xl py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors">
            {isHi ? "बाद में देखें" : "Maybe Later"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
