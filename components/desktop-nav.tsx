"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
}

interface Indicator {
  left: number;
  width: number;
  ready: boolean;
}

let lastIndicator: { left: number; width: number } | null = null;

export function DesktopNav({ links, lang }: { links: NavItem[]; lang: string }) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname]
  );

  const [indicator, setIndicator] = useState<Indicator>(() =>
    lastIndicator ? { ...lastIndicator, ready: true } : { left: 0, width: 0, ready: false }
  );

  const measure = useCallback(() => {
    const active = links.find((l) => isActive(l.href));
    const el = active ? linkRefs.current[active.href] : null;
    if (!el) return;
    const next = { left: el.offsetLeft, width: el.offsetWidth };
    lastIndicator = next;
    setIndicator({ ...next, ready: true });
  }, [links, isActive]);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(frame);
  }, [measure, lang]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="relative hidden xl:flex items-center gap-1 rounded-2xl bg-slate-50/90 p-1.5 ring-1 ring-slate-200/70 shrink-0"
    >
      <span
        aria-hidden="true"
        style={{
          transform: `translate3d(${indicator.left}px, 0, 0)`,
          width: `${indicator.width}px`,
        }}
        className={`pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-blue-700 shadow-sm shadow-blue-700/25 transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          indicator.ready ? "opacity-100" : "opacity-0"
        }`}
      />
      {links.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            ref={(node) => {
              linkRefs.current[item.href] = node;
            }}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative z-10 whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-sm transition-colors duration-300 ease-out ${
              active
                ? "text-white font-semibold"
                : "text-slate-700 font-medium hover:text-blue-700"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
