"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { features } from "@/lib/site-data";
import { Zap, BarChart3, Cloud, Link, Shield, Headphones } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Zap, BarChart3, Cloud, Link, Shield, Headphones };

const iconGradients = [
  "from-[#4ecdc4] to-[#3b82f6]",
  "from-[#3b82f6] to-[#6366f1]",
  "from-[#8b5cf6] to-[#ec4899]",
  "from-[#f59e0b] to-[#ef4444]",
  "from-[#10b981] to-[#3b82f6]",
  "from-[#f97316] to-[#8b5cf6]",
];

/* Una sola variante reutilizable para cards */
const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative px-6 py-24 md:py-32 overflow-hidden">
      {/* Decoradores estáticos ligeros (puro CSS, sin Framer Motion) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-20 -top-20 h-72 w-72 opacity-20"
          style={{ border: "1.5px solid rgba(99,102,241,0.5)", transform: "rotate(45deg)" }}
        />
        <div
          className="absolute -left-12 bottom-0 h-48 w-48 opacity-15"
          style={{ border: "1.5px solid rgba(78,205,196,0.5)", transform: "rotate(45deg)" }}
        />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#6366f1]/12 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
            🛠️ Nuestras soluciones
          </motion.span>
          <motion.h2 variants={fadeInUp} className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl font-mono">
            Herramientas que transforman tu empresa
          </motion.h2>
          <motion.p variants={fadeInUp} className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Desde automatizacion hasta infraestructura cloud, ofrecemos soluciones integrales para que tu empresa opere con eficiencia y escale sin limites.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            const gradient = iconGradients[i % iconGradients.length];
            return (
              <motion.div
                key={feature.title}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:border-transparent hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Gradiente hover */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.07), rgba(139,92,246,0.07))" }}
                />
                {/* Accent top line */}
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                <span className="mb-5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
                  {Icon && <Icon className="h-6 w-6" />}
                </div>

                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
