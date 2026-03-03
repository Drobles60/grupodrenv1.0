"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section id="cta" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#0f172a] via-[#1e3a5f] to-[#164e63] px-8 py-16 text-center md:px-16 md:py-24"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#4ecdc4]/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#6366f1]/15 blur-3xl" />
          </div>

          <div className="relative z-10">
            <motion.h2
              variants={fadeInUp}
              className="text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl md:text-5xl font-mono"
            >
              Lleva tu empresa al siguiente nivel
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/80"
            >
              Agenda una demo gratuita y descubre como las soluciones
              de Grupo Odren pueden transformar la operacion de tu negocio.
              Sin compromisos, sin tiempos de espera.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4ecdc4] to-[#3b82f6] px-8 py-3.5 text-sm font-semibold text-[#0f172a] transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#4ecdc4]/30"
              >
                🚀 Háblanos de tu proyecto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10"
              >
                Hablar con ventas
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
