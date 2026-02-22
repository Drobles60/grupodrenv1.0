"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";
import { techStats } from "@/lib/site-data";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Cumplimiento total con normativas DIAN",
  "Facturacion electronica en segundos",
  "Acceso desde cualquier dispositivo",
  "Acompanamiento permanente de asesores expertos",
  "Actualizaciones automaticas sin costo adicional",
];

export function TechnologySection() {
  return (
    <section id="technology" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              variants={slideInLeft}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground"
            >
              Conoce +Control
            </motion.span>
            <motion.h2
              variants={slideInLeft}
              className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-mono"
            >
              El sistema de facturacion que tu empresa necesita
            </motion.h2>
            <motion.p
              variants={slideInLeft}
              className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground"
            >
              +Control es la plataforma integral que centraliza toda tu gestion
              administrativa, operativa y financiera. Disenada para empresas
              colombianas que buscan eficiencia, seguridad y cumplimiento
              normativo sin complicaciones.
            </motion.p>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex flex-col gap-4"
            >
              {benefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  variants={slideInLeft}
                  className="flex items-center gap-3 text-foreground"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4ecdc4]" />
                  <span className="text-sm leading-relaxed">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-4"
          >
            {techStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={slideInRight}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center transition-shadow hover:shadow-lg hover:shadow-primary/5"
              >
                <span className="bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#6366f1] bg-clip-text text-3xl font-bold text-transparent md:text-4xl font-mono">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
