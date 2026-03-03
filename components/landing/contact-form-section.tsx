"use client";

import { useActionState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Building2, Mail, Phone, User, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { asuntoOptions } from "@/lib/contact-types";
import { submitContactForm } from "@/app/actions/contact-actions";
import type { ActionResult } from "@/app/actions/contact-actions";

export function ContactFormSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    submitContactForm,
    null
  );

  useEffect(() => {
    if (!state) return;
    if (state.success) {
      toast.success(state.message);
      formRef.current?.reset();
    } else {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <section id="contacto" className="relative px-6 py-24 md:py-32 overflow-hidden">
      {/* Decoradores estáticos CSS (sin Framer Motion) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-10"
          style={{ border: "1px solid rgba(99,102,241,0.6)" }}
        />
        <div
          className="absolute -right-20 -top-20 h-96 w-96 rounded-full opacity-7"
          style={{ border: "1px solid rgba(99,102,241,0.4)" }}
        />
        <div
          className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full opacity-10"
          style={{ border: "1px solid rgba(78,205,196,0.6)" }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
          style={{ border: "1px solid rgba(99,102,241,0.8)", transform: "translate(-50%, -50%) rotate(45deg)" }}
        />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#6366f1]/10 to-transparent" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto max-w-4xl relative z-10"
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="mb-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ecdc4]" />
            Contacto
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl font-mono text-balance">
            Hablemos de tu proyecto
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Completa el formulario y nuestro equipo se pondra en contacto contigo en menos de 24 horas.
          </p>
        </motion.div>

        {/* Formulario — un solo fadeInUp para todo */}
        <motion.form
          ref={formRef}
          action={formAction}
          variants={fadeInUp}
          className="relative rounded-2xl border border-border bg-card p-8 shadow-sm md:p-10 overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#6366f1] opacity-70" />

          <div className="grid gap-6 md:grid-cols-2">
            {/* Nombre */}
            <div className="flex flex-col gap-2">
              <label htmlFor="nombre" className="text-sm font-medium text-foreground">Nombre completo</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input id="nombre" name="nombre" type="text" required minLength={2} placeholder="Tu nombre"
                  autoComplete="name" enterKeyHint="next"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors" />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">Correo electronico</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input id="email" name="email" type="email" required placeholder="tu@empresa.com"
                  autoComplete="email" enterKeyHint="next"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors" />
              </div>
            </div>

            {/* Telefono */}
            <div className="flex flex-col gap-2">
              <label htmlFor="telefono" className="text-sm font-medium text-foreground">Telefono</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input id="telefono" name="telefono" type="tel" required minLength={7} placeholder="+52 555 123 4567"
                  autoComplete="tel" enterKeyHint="next"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors" />
              </div>
            </div>

            {/* Empresa */}
            <div className="flex flex-col gap-2">
              <label htmlFor="empresa" className="text-sm font-medium text-foreground">Empresa</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input id="empresa" name="empresa" type="text" required minLength={2} placeholder="Nombre de tu empresa"
                  autoComplete="organization" enterKeyHint="next"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors" />
              </div>
            </div>

            {/* Asunto */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="asunto" className="text-sm font-medium text-foreground">Asunto</label>
              <select id="asunto" name="asunto" required defaultValue=""
                className="h-11 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors appearance-none">
                <option value="" disabled>Selecciona un asunto</option>
                {asuntoOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            {/* Mensaje */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="mensaje" className="text-sm font-medium text-foreground">Mensaje</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <textarea id="mensaje" name="mensaje" required minLength={10} rows={5} placeholder="Cuentanos sobre tu proyecto o necesidad..."
                  className="w-full rounded-lg border border-input bg-background pl-10 pr-4 pt-3 pb-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors resize-none leading-relaxed" />
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#6366f1] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110 hover:shadow-xl hover:shadow-[#3b82f6]/25 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Enviando..." : "Enviar mensaje"}
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
}
