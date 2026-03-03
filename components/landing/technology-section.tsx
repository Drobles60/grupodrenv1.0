"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";
import { techStats } from "@/lib/site-data";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Infraestructura escalable y de alta disponibilidad",
  "Automatizacion de procesos en tiempo real",
  "Integraciones con cualquier sistema existente",
  "Acompanamiento permanente de expertos tecnologicos",
  "Actualizaciones continuas sin costo adicional",
];

export function TechnologySection() {
  return (
    <section id="technology" className="relative px-6 py-24 md:py-32 overflow-hidden">
      {/* Decoradores estáticos ligeros */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#4ecdc4]/12 to-transparent" />
        <div
          className="absolute right-10 top-16 h-28 w-28 opacity-15"
          style={{ border: "1.5px solid rgba(99,102,241,0.5)", transform: "rotate(45deg)" }}
        />
        <div
          className="absolute bottom-16 left-10 h-20 w-20 opacity-12"
          style={{ border: "1.5px solid rgba(59,130,246,0.5)", transform: "rotate(45deg)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Columna izquierda */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span variants={slideInLeft} className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
              ⚡ Nuestra tecnologia
            </motion.span>
            <motion.h2 variants={slideInLeft} className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-mono">
              Tecnologia de vanguardia para empresas modernas
            </motion.h2>
            <motion.p variants={slideInLeft} className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              En Grupo Odren combinamos inteligencia artificial, cloud computing y automatizacion para crear plataformas que impulsan la productividad y la innovacion en tu empresa.
            </motion.p>

            {/* Lista sin animación por ítem — solo el contenedor */}
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex flex-col gap-4"
            >
              {benefits.map((benefit) => (
                <motion.li key={benefit} variants={fadeInUp} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4ecdc4]" />
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Columna derecha – stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 gap-4"
          >
            {techStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={slideInRight}
                whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-8 text-center transition-shadow hover:shadow-lg hover:shadow-primary/8"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-[#4ecdc4] to-[#6366f1] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#6366f1] bg-clip-text text-3xl font-bold text-transparent md:text-4xl font-mono">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
