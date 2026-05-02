"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Inicio", href: "/", icon: "home" },
  { label: "Servicios", href: "#servicios", icon: "school" },
  { label: "Sedes", href: "#sedes", icon: "location_on" },
  { label: "Info", href: "#info", icon: "info" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] flex justify-around items-center px-4 pb-8 pt-4 md:hidden rounded-t-xl">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center active:scale-90 transition-all ${
              isActive
                ? "text-primary bg-primary/10 rounded-full px-5 py-2"
                : "text-on-surface-variant hover:text-primary px-5 py-2"
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-bold mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
