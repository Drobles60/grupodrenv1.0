"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-data";
import { fadeIn } from "@/lib/animations";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top contact bar */}
      <div className="hidden border-b border-border/30 bg-foreground/95 text-background md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="flex items-center gap-2 text-xs text-background/80 transition-colors hover:text-background"
            >
              <Mail className="h-3.5 w-3.5" />
              {siteConfig.contactEmail}
            </a>
            <a
              href={`tel:${siteConfig.contactPhone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-xs text-background/80 transition-colors hover:text-background"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.contactPhone}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-xs font-medium text-background/80 transition-colors hover:text-background"
            >
              Area de clientes
            </a>
            <a
              href="#"
              className="rounded-md bg-[#4ecdc4] px-3 py-1 text-xs font-semibold text-[#0f172a] transition-colors hover:bg-[#4ecdc4]/90"
            >
              Escuela
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.header
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="border-b border-border/40 bg-background/80 backdrop-blur-xl"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <Image
              src="/images/logo-grupo-odren.jpeg"
              alt="Grupo Odren logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight tracking-tight text-foreground font-mono">
                {siteConfig.product}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                {siteConfig.productTagline}
              </span>
            </div>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary"
            >
              Prueba gratis
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#6366f1] px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 hover:shadow-lg hover:shadow-[#3b82f6]/25"
            >
              Empezar a probar
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-foreground lg:hidden"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-border/40 bg-background lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-6 py-4">
                {/* Mobile contact info */}
                <li className="mb-3 flex flex-col gap-2 border-b border-border pb-3">
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {siteConfig.contactEmail}
                  </a>
                  <a
                    href={`tel:${siteConfig.contactPhone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {siteConfig.contactPhone}
                  </a>
                </li>

                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="mt-2 flex flex-col gap-2">
                  <a
                    href="#contacto"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg border border-border px-3 py-2.5 text-center text-sm font-medium text-foreground"
                  >
                    Prueba gratis
                  </a>
                  <a
                    href="#contacto"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#6366f1] px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
                  >
                    Empezar a probar
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}
