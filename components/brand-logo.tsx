"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSiteCopy } from "@/lib/cms-store";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  compact?: boolean;
  href?: string;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  compact = false,
  href = "/",
  className,
}: BrandLogoProps) {
  const t = useSiteCopy().brand;

  const boxSize =
    size === "lg"
      ? "h-12 w-12 sm:h-[72px] sm:w-[72px]"
      : size === "md"
        ? "h-11 w-11 sm:h-14 sm:w-14"
        : "h-10 w-10";

  const imgPx = size === "lg" ? 72 : size === "md" ? 56 : 40;

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3.5 select-none min-w-0", className)}>
      <span
        className={cn(
          "relative shrink-0 flex items-center justify-center rounded-xl sm:rounded-2xl bg-white p-1 sm:p-1.5 shadow-sm ring-1",
          boxSize,
          variant === "light" ? "ring-white/40" : "ring-blue-200/80"
        )}
      >
        <Image
          src="/logo.jpg"
          alt="Kamla Nursing and Paramedical Institute logo"
          width={imgPx}
          height={imgPx}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-tight min-w-0">
        <span
          className={cn(
            "font-bold tracking-tight whitespace-nowrap truncate",
            size === "lg" ? "text-sm sm:text-xl" : size === "md" ? "text-sm sm:text-base" : "text-sm",
            variant === "light" ? "text-white" : "text-blue-950"
          )}
        >
          {t.name}
        </span>
        {!compact && (
          <span
            className={cn(
              "font-semibold tracking-[0.04em] sm:tracking-[0.05em] uppercase whitespace-nowrap truncate",
              size === "lg" ? "text-[9px] sm:text-[11px] mt-0.5" : "text-[9px] sm:text-[10px]",
              variant === "light" ? "text-sky-200" : "text-blue-700"
            )}
          >
            {t.sub}
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none min-w-0">
      {content}
    </Link>
  );
}
