"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { useSiteCopy } from "@/lib/cms-store";
import { GalleryLightbox } from "./gallery-lightbox";

const GALLERY_IMAGES = [
  "/images/campus.jpg",
  "/images/lab.jpg",
  "/images/clinical.jpg",
  "/images/library.jpg",
];
const CATEGORIES = ["All", "Campus", "Labs", "Clinical", "Library"] as const;

export function LandingGallery() {
  const g = useSiteCopy().gallery;
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<{ src: string; title: string; category: string } | null>(null);

  const items = g.items
    .map((item, idx) => ({ ...item, src: GALLERY_IMAGES[idx] }))
    .filter((item) => filter === "All" || item.category === filter);

  return (
    <section id="gallery" className="bg-gradient-to-b from-slate-50 to-blue-50/40 py-20 border-t border-blue-100/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">{g.eyebrow}</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mt-1.5">{g.title}</h2>
            <p className="text-slate-600 mt-2">{g.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  filter === cat
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-white border border-blue-100 text-slate-600 hover:bg-blue-50 hover:text-blue-800"
                }`}
              >
                {cat === "All" ? g.all : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActive(item)}
              className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-blue-950 shadow-sm ring-1 ring-blue-100 hover:shadow-xl hover:ring-blue-300 transition-all text-left"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
              <span className="absolute top-3 right-3 size-8 rounded-full bg-white/90 text-blue-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                <Expand className="size-4" />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-sky-300">
                  {item.category}
                </span>
                <p className="font-semibold text-sm mt-0.5 leading-snug">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <GalleryLightbox
          src={active.src}
          title={active.title}
          category={active.category}
          closeLabel={g.close}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}
