"use client";

import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./context";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LanguageSwitcher({ variant = "light", className }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border p-0.5 text-xs font-semibold",
        variant === "light"
          ? "border-blue-200 bg-blue-50/80 text-blue-900"
          : "border-white/20 bg-white/10 text-white",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <Globe
        className={cn(
          "size-3.5 ml-1.5 mr-1 shrink-0",
          variant === "light" ? "text-blue-700" : "text-sky-200"
        )}
      />
      {(["en", "hi"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={cn(
            "rounded-lg px-2 py-1 transition-colors",
            lang === code
              ? variant === "light"
                ? "bg-blue-700 text-white shadow-xs"
                : "bg-white text-blue-900 shadow-xs"
              : variant === "light"
                ? "text-blue-800 hover:bg-blue-100"
                : "text-blue-100 hover:bg-white/15"
          )}
        >
          {code === "en" ? "EN" : "हिं"}
        </button>
      ))}
    </div>
  );
}
