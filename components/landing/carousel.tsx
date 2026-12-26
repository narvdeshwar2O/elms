"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

const SLIDE_IMAGES = [
  "/images/campus.jpg",
  "/images/lab.jpg",
  "/images/clinical.jpg",
  "/images/library.jpg",
];

export function LandingCarousel() {
  const { lang } = useLanguage();
  const c = TRANSLATIONS[lang].carousel;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = c.slides.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={c.title}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6 w-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            {c.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">{c.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={prev} aria-label="Previous slide" className="size-10 rounded-full border border-blue-200 bg-white text-blue-900 flex items-center justify-center shadow-xs hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={next} aria-label="Next slide" className="size-10 rounded-full border border-blue-200 bg-white text-blue-900 flex items-center justify-center shadow-xs hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        className="relative h-[320px] sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden shadow-xl ring-1 ring-blue-100 bg-blue-950"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-live={paused ? "polite" : "off"}
      >
        {c.slides.map((slide, idx) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${count}`}
            aria-hidden={idx !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${idx === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"}`}
          >
            <Image src={SLIDE_IMAGES[idx]} alt={slide.title} fill sizes="(max-width: 1280px) 100vw, 1280px" className={`object-cover transition-transform duration-[5000ms] ease-out ${idx === index ? "scale-[1.05]" : "scale-100"}`} priority={idx === 0} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-blue-950/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 pb-11 sm:p-10 text-white max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-sky-500/30 border border-sky-300/40 backdrop-blur-md px-3 py-1 text-[11px] sm:text-xs font-semibold text-sky-100">
                {slide.tag}
              </span>
              <h3 className="text-lg sm:text-3xl font-bold mt-2 sm:mt-3 tracking-tight">{slide.title}</h3>
              <p className="text-xs sm:text-base text-blue-100 mt-1 sm:mt-1.5 leading-relaxed line-clamp-2 sm:line-clamp-none">{slide.desc}</p>
            </div>
          </div>
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-5 sm:right-6 z-20 flex items-center gap-2">
          {c.slides.map((slide, idx) => (
            <button key={slide.title} type="button" onClick={() => setIndex(idx)} aria-label={`Go to slide ${idx + 1}`} aria-current={idx === index ? "true" : undefined} className={`h-2 rounded-full transition-all ${idx === index ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
