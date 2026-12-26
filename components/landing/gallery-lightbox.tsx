"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface GalleryLightboxProps {
  src: string;
  title: string;
  category: string;
  closeLabel: string;
  onClose: () => void;
}

export function GalleryLightbox({ src, title, category, closeLabel, onClose }: GalleryLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      {...({ closedby: "any" } as Record<string, string>)}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={title}
      className="m-auto w-[min(92vw,56rem)] rounded-3xl overflow-hidden bg-slate-900 p-0 text-white shadow-2xl ring-1 ring-white/15 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-4 right-4 z-10 size-10 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <X className="size-5" />
        </button>
        <div className="relative aspect-[16/10] w-full bg-slate-950">
          <Image src={src} alt={title} fill sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
        </div>
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <h3 className="font-semibold text-base sm:text-lg">{title}</h3>
          <span className="rounded-full bg-sky-500/20 border border-sky-400/30 px-3 py-0.5 text-xs font-semibold text-sky-200 shrink-0">
            {category}
          </span>
        </div>
      </div>
    </dialog>
  );
}
