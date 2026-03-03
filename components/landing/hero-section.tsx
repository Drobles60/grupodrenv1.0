"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FloatingShapes } from "./floating-shapes";

interface Props {
  onVerSoluciones?: () => void;
}

export function HeroSection({ onVerSoluciones }: Props) {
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
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ecdc4]" />
            Soluciones tecnologicas de vanguardia
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-mono"
        >
          Impulsa tu negocio con{" "}
          <span className="bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent">
            tecnologia inteligente
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          En Grupo Odren desarrollamos soluciones tecnologicas que transforman
          la manera en que las empresas operan. Automatizacion, datos y cloud
          para llevar tu negocio al siguiente nivel.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {/* Primary CTA */}
          <div className="flex flex-col items-center gap-1.5">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#3b82f6]/40"
            >
              <MessageCircle className="h-4 w-4" />
              Háblanos de tu proyecto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <span className="text-xs text-muted-foreground/70">
              💬 Cuéntanos tu proyecto
            </span>
          </div>

          {/* Secondary CTA – Ver soluciones */}
          <motion.button
            onClick={onVerSoluciones}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#4ecdc4]/40 bg-background/50 backdrop-blur-sm px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-[#4ecdc4]/70 hover:text-[#4ecdc4] hover:shadow-lg hover:shadow-[#4ecdc4]/20"
          >
            {/* Shimmer on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#4ecdc4]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            🏨 Ver soluciones
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground"
        >
          <span className="flex items-center gap-1.5">✅ Sin permanencia</span>
          <span className="flex items-center gap-1.5">⚡ Soporte 24/7</span>
          <span className="flex items-center gap-1.5">🔒 Datos seguros</span>
          <span className="flex items-center gap-1.5">🌎 +200 empresas</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
