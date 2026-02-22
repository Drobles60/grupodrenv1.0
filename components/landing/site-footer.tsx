"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, Globe } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { siteConfig, footerLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <motion.footer
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="border-t border-border bg-card px-6 py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <motion.div variants={fadeInUp} className="lg:col-span-1">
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
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contactEmail}
              </a>
              <a
                href={`tel:${siteConfig.contactPhone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5" />
                {siteConfig.contactPhone}
              </a>
              <a
                href={`https://${siteConfig.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <Globe className="h-3.5 w-3.5" />
                {siteConfig.website}
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="text-sm font-semibold text-foreground">Producto</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.producto.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="text-sm font-semibold text-foreground">Empresa</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          variants={fadeInUp}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row"
        >
          <p className="text-sm text-muted-foreground">
            {"2026 Grupo Odren \u00B7 +Control Sistema de Facturacion. Todos los derechos reservados."}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Facebook
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Instagram
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              YouTube
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
