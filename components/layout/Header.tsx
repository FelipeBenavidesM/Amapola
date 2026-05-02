"use client";

import Link from "next/link";
import Image from "next/image";
import { navLinks, siteConfig } from "@/lib/config";

export default function Header() {
  return (
    <header className="bg-surface-bright/80 backdrop-blur-md text-primary font-display docked full-width top-0 border-b border-outline-variant/30 shadow-sm flex justify-between items-center px-6 py-3 w-full sticky z-50">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full shadow-sm bg-primary-fixed flex items-center justify-center overflow-hidden">
          <span className="material-symbols-outlined text-primary text-2xl">
            local_florist
          </span>
        </div>
        <span className="text-xl font-bold text-primary uppercase tracking-tight">
          {siteConfig.shortName}
        </span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`transition-colors px-2 py-1 rounded-full ${
              link.href === "/"
                ? "text-primary font-bold"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* CTA Button */}
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-primary text-on-primary px-6 py-2 rounded-full text-label-md font-semibold tracking-wider active:scale-95 transition-all shadow-md hover:bg-primary/90"
      >
        Contacto
      </a>
    </header>
  );
}
