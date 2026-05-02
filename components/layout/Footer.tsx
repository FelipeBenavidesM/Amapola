import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-container text-on-surface-variant font-sans border-t border-outline-variant/30 flex flex-col items-center gap-6 py-16 px-8 mb-20 md:mb-0 text-center">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-2">
        <div className="h-10 w-10 rounded-full bg-primary-fixed flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-xl">
            local_florist
          </span>
        </div>
        <div className="text-xl font-bold text-primary font-display">
          {siteConfig.name}
        </div>
      </div>

      {/* Links */}
      <div className="flex gap-8">
        <a
          href={siteConfig.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          Facebook
        </a>
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          Instagram
        </a>
        <Link href="/privacidad" className="hover:text-primary transition-colors">
          Privacidad
        </Link>
      </div>

      {/* Copyright */}
      <p className="text-on-surface-variant/60 text-sm mt-4 max-w-md">
        © {currentYear} {siteConfig.name}. Comprometidos con la educación
        inclusiva y de calidad en la Región de Los Lagos.
      </p>
    </footer>
  );
}
