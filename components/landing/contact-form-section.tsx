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
    <section id="contacto" className="px-6 py-24 md:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto max-w-4xl"
      >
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

        <motion.form
          ref={formRef}
          action={formAction}
          variants={fadeInUp}
          className="rounded-2xl border border-border bg-card p-8 shadow-sm md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {/* Nombre */}
            <div className="flex flex-col gap-2">
              <label htmlFor="nombre" className="text-sm font-medium text-foreground">
                Nombre completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Tu nombre"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Correo electronico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@empresa.com"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors"
                />
              </div>
            </div>

            {/* Telefono */}
            <div className="flex flex-col gap-2">
              <label htmlFor="telefono" className="text-sm font-medium text-foreground">
                Telefono
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  minLength={7}
                  placeholder="+52 555 123 4567"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors"
                />
              </div>
            </div>

            {/* Empresa */}
            <div className="flex flex-col gap-2">
              <label htmlFor="empresa" className="text-sm font-medium text-foreground">
                Empresa
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="empresa"
                  name="empresa"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Nombre de tu empresa"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors"
                />
              </div>
            </div>

            {/* Asunto - full width */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="asunto" className="text-sm font-medium text-foreground">
                Asunto
              </label>
              <select
                id="asunto"
                name="asunto"
                required
                defaultValue=""
                className="h-11 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors appearance-none"
              >
                <option value="" disabled>
                  Selecciona un asunto
                </option>
                {asuntoOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Mensaje - full width */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="mensaje" className="text-sm font-medium text-foreground">
                Mensaje
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  minLength={10}
                  rows={5}
                  placeholder="Cuentanos sobre tu proyecto o necesidad..."
                  className="w-full rounded-lg border border-input bg-background pl-10 pr-4 pt-3 pb-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/20 transition-colors resize-none leading-relaxed"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#6366f1] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110 hover:shadow-xl hover:shadow-[#3b82f6]/20 disabled:cursor-not-allowed disabled:opacity-60"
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
