"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowRight } from "lucide-react";
import { FloatingShapes } from "./floating-shapes";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 md:pt-32"
    >
      <FloatingShapes />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ecdc4]" />
            {"Seguro \u00B7 Facil de usar \u00B7 10 veces mas rapido"}
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-mono"
        >
          Toma el Control de tus{" "}
          <span className="bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#6366f1] bg-clip-text text-transparent">
            Finanzas y tu Empresa
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          Toda la gestion administrativa, operativa y financiera en un solo
          lugar. Empieza tus pruebas gratis, nuestros asesores te acompanan
          en todo el proceso, sin excusas ni tiempos de espera.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contacto"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#6366f1] px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-xl hover:shadow-[#3b82f6]/20"
          >
            Empezar a probar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#precios"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-secondary"
          >
            Ver planes y precios
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
