import Link from "next/link";
import { siteConfig } from "@/lib/site-data";

const footerLinks = [
  { label: "Soluciones", href: "#soluciones-panel" },
  { label: "Tecnologia", href: "#technology" },
  { label: "Contacto", href: "#contacto" },
  { label: "Email", href: `mailto:${siteConfig.contactEmail}` },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#090d1a] px-6 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Top row: Brand + Nav links */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Brand */}
          <span className="text-xl font-extrabold tracking-tight font-mono">
            <span className="text-white">Grupo</span>
            <span className="text-[#4ecdc4]">Odren</span>
          </span>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="my-6 h-px bg-white/8" />

        {/* Copyright */}
        <p className="text-center text-xs text-white/30">
          © {year} Grupo Odren. Todos los derechos reservados. | grupoodren.com
        </p>
      </div>
    </footer>
  );
}
