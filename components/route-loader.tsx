"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickler = useRef<number | null>(null);
  const hideTimer = useRef<number | null>(null);

  const clearTimers = () => {
    if (trickler.current) window.clearInterval(trickler.current);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    trickler.current = null;
    hideTimer.current = null;
  };

  useEffect(() => {
    const start = () => {
      clearTimers();
      setVisible(true);
      setProgress(18);
      trickler.current = window.setInterval(() => {
        setProgress((p) => (p >= 86 ? p : p + (90 - p) * 0.14));
      }, 180);
    };

    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      start();
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    clearTimers();
    const finish = window.setTimeout(() => setProgress(100), 0);
    hideTimer.current = window.setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 240);
    return () => {
      window.clearTimeout(finish);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <div
        style={{ width: `${progress}%` }}
        className="h-full bg-gradient-to-r from-blue-700 via-sky-400 to-blue-600 shadow-[0_0_10px_rgba(2,132,199,0.65)] transition-[width] duration-200 ease-out motion-reduce:transition-none"
      />
    </div>
  );
}
