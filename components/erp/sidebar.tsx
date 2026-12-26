"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Briefcase, ExternalLink, Globe, GraduationCap, LayoutDashboard, LogOut, Megaphone, RotateCcw, Stethoscope, UserPlus, Users, Wallet, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { setSession } from "@/lib/auth-store";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";
import { UserRole } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ALL_ROLES: UserRole[] = ["Admin", "Dean", "Faculty", "Finance", "Student"];

export function ErpSidebar({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, resetDemoData } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const handleLogout = () => {
    setSession(null);
    router.push("/login");
  };

  const navItems = [
    { href: "/erp", label: t.erp.nav.dashboard, icon: LayoutDashboard, roles: ALL_ROLES },
    { href: "/erp/admissions", label: "Admissions", icon: UserPlus, roles: ["Admin", "Dean", "Finance"] },
    { href: "/erp/students", label: t.erp.nav.students, icon: GraduationCap, roles: ["Admin", "Dean", "Faculty", "Finance"] },
    { href: "/erp/faculty", label: t.erp.nav.faculty, icon: Stethoscope, roles: ["Admin", "Dean"] },
    { href: "/erp/employees", label: t.erp.nav.employees, icon: Briefcase, roles: ["Admin", "Dean", "Finance"] },
    { href: "/erp/finance", label: t.erp.nav.finance, icon: Wallet, roles: ["Admin", "Dean", "Finance"] },
    { href: "/erp/notices", label: t.erp.nav.notices, icon: Megaphone, roles: ALL_ROLES },
    { href: "/erp/cms", label: "Website CMS", icon: Globe, roles: ["Admin", "Dean"] },
    { href: "/erp/academics", label: t.erp.nav.academics, icon: Users, roles: ["Admin", "Dean", "Faculty", "Student"] },
  ].filter((item) => item.roles.includes(role));

  return (
    <div className="flex h-full flex-col bg-blue-950 text-blue-50">
      <div className="flex h-20 items-center justify-between px-4 border-b border-white/10">
        <BrandLogo variant="light" size="md" href="/erp" compact />
        <button onClick={onClose} className="lg:hidden rounded-lg p-1.5 text-blue-200 hover:bg-white/10" aria-label="Close navigation">
          <X className="size-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pt-4 pb-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/erp" ? pathname === "/erp" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-blue-600 text-white shadow-sm" : "text-blue-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link href="/" className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-blue-100 hover:bg-white/10 transition-colors">
          <ExternalLink className="size-3.5" /> {t.erp.viewSite}
        </Link>
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-red-600/80 transition-colors">
          <LogOut className="size-3.5" /> {t.auth.logout}
        </button>
        <button onClick={resetDemoData} className="w-full flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-blue-300 hover:bg-white/10 hover:text-white transition-colors">
          <RotateCcw className="size-3.5" /> {t.erp.resetDemo}
        </button>
      </div>
    </div>
  );
}
