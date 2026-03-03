"use client";

import { motion } from "framer-motion";
import {
    UtensilsCrossed, BedDouble, CalendarCheck, CreditCard,
    Users, BarChart2, ChevronRight,
} from "lucide-react";
import { useState } from "react";

const solutions = [
    {
        emoji: "🏨",
        icon: BedDouble,
        title: "Sistema de Reservas de Habitaciones",
        category: "Hoteles",
        badge: "DISPONIBLE",
        badgeColor: "from-[#4ecdc4] to-[#3b82f6]",
        description:
            "Gestiona disponibilidad, reservas y huéspedes desde un solo panel. Check-in digital, asignación automatizada de habitaciones y control total en tiempo real.",
        features: [
            "Reservas online 24/7 con confirmación instantánea",
            "Check-in / check-out digital sin esperas",
            "Gestión de tarifas y temporadas",
            "Historial y perfil de cada huésped",
        ],
        accent: "rgba(78,205,196,0.15)",
        border: "rgba(78,205,196,0.3)",
        glow: "rgba(78,205,196,0.4)",
    },
    {
        emoji: "🍽️",
        icon: UtensilsCrossed,
        title: "Sistema de Gestión para Restaurantes",
        category: "Restaurantes",
        badge: "DISPONIBLE",
        badgeColor: "from-[#f59e0b] to-[#ef4444]",
        description:
            "Controla mesas, comandas y cocina desde una sola pantalla. Integración con cocina en tiempo real, control de turnos y reportes de ventas automatizados.",
        features: [
            "Gestión de mesas y reservaciones",
            "Comandas digitales a cocina en tiempo real",
            "Control de inventario y stock",
            "Reportes de ventas y ticket promedio",
        ],
        accent: "rgba(245,158,11,0.12)",
        border: "rgba(245,158,11,0.3)",
        glow: "rgba(245,158,11,0.4)",
    },
    {
        emoji: "💳",
        icon: CreditCard,
        title: "Facturación y Pagos Integrados",
        category: "Hoteles & Restaurantes",
        badge: "DISPONIBLE",
        badgeColor: "from-[#6366f1] to-[#8b5cf6]",
        description:
            "Cobra con tarjeta, efectivo o links de pago. Facturación electrónica automática, cierre de caja y conciliación bancaria en un solo clic.",
        features: [
            "Terminales POS físicas y virtuales",
            "Facturación electrónica automática",
            "Cierre de caja y reportes diarios",
            "Integración con pasarelas de pago",
        ],
        accent: "rgba(99,102,241,0.12)",
        border: "rgba(99,102,241,0.3)",
        glow: "rgba(99,102,241,0.4)",
    },
    {
        emoji: "📅",
        icon: CalendarCheck,
        title: "Gestión de Eventos y Banquetes",
        category: "Hoteles",
        badge: "DISPONIBLE",
        badgeColor: "from-[#ec4899] to-[#8b5cf6]",
        description:
            "Planifica bodas, conferencias y eventos corporativos con cotizadores digitales, seguimiento de contratos y control de depósitos y pagos.",
        features: [
            "Cotizador de eventos con PDF automático",
            "Control de contratos y depósitos",
            "Agenda de salones y áreas de evento",
            "Notificaciones al equipo de operaciones",
        ],
        accent: "rgba(236,72,153,0.12)",
        border: "rgba(236,72,153,0.3)",
        glow: "rgba(236,72,153,0.4)",
    },
    {
        emoji: "👥",
        icon: Users,
        title: "Fidelización de Clientes (CRM)",
        category: "Hoteles & Restaurantes",
        badge: "PRÓXIMAMENTE",
        badgeColor: "from-[#6b7280] to-[#4b5563]",
        description:
            "Crea programas de puntos, descuentos y beneficios especiales para tus clientes frecuentes. Automatiza campañas de WhatsApp y email para retener y fidelizar.",
        features: [
            "Programa de puntos y recompensas",
            "Segmentación de clientes por visitas",
            "Campañas de WhatsApp automatizadas",
            "Cumpleaños y beneficios personalizados",
        ],
        accent: "rgba(107,114,128,0.10)",
        border: "rgba(107,114,128,0.25)",
        glow: "rgba(107,114,128,0.3)",
    },
    {
        emoji: "📊",
        icon: BarChart2,
        title: "Dashboard de Analítica en Tiempo Real",
        category: "Hoteles & Restaurantes",
        badge: "DISPONIBLE",
        badgeColor: "from-[#10b981] to-[#3b82f6]",
        description:
            "Visualiza ingresos, ocupación, ticket promedio y tendencias desde cualquier dispositivo. Toma decisiones basadas en datos, no en suposiciones.",
        features: [
            "KPIs de negocio en tiempo real",
            "Comparativas por semana, mes y año",
            "Reportes exportables en Excel y PDF",
            "Alertas automáticas de metas",
        ],
        accent: "rgba(16,185,129,0.12)",
        border: "rgba(16,185,129,0.3)",
        glow: "rgba(16,185,129,0.4)",
    },
];

const cardVariant = {
    hidden: { opacity: 0, y: 50, scale: 0.93 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function SolutionsPanel({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {
    const [activeFilter, setActiveFilter] = useState<string>("Todos");
    const filters = ["Todos", "Hoteles", "Restaurantes", "Hoteles & Restaurantes"];

    const filtered = activeFilter === "Todos"
        ? solutions
        : solutions.filter((s) => s.category === activeFilter || s.category.includes(activeFilter));

    return (
        <motion.section
            id="soluciones-panel"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden bg-[#090d1a] px-6 py-20 md:py-28"
        >
            {/* ── Fondo geométrico del panel – optimizado ── */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {/* Grid de puntos – CSS puro */}
                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage: `radial-gradient(circle, #4ecdc4 1.2px, transparent 1.2px)`,
                        backgroundSize: "36px 36px",
                    }}
                />
                {/* Blobs estáticos base */}
                <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#4ecdc4]/18 blur-[90px]" />
                <div className="absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-[#6366f1]/18 blur-[100px]" />
                {/* 2 blobs animados lentos */}
                <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    style={{ willChange: "transform, opacity" }}
                    className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#4ecdc4]/10 blur-[90px]"
                />
                <motion.div
                    animate={{ scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                    style={{ willChange: "transform, opacity" }}
                    className="absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-[#6366f1]/10 blur-[100px]"
                />
                {/* 4 rombos estáticos CSS */}
                {[
                    { x: "5%", y: "10%", size: 55, color: "rgba(78,205,196,0.22)" },
                    { x: "90%", y: "5%", size: 45, color: "rgba(99,102,241,0.22)" },
                    { x: "88%", y: "80%", size: 65, color: "rgba(236,72,153,0.18)" },
                    { x: "2%", y: "75%", size: 40, color: "rgba(59,130,246,0.22)" },
                ].map((d, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: d.x, top: d.y,
                            width: d.size, height: d.size,
                            border: `1.5px solid ${d.color}`,
                            transform: "rotate(45deg)",
                        }}
                    />
                ))}
            </div>


            <div className="mx-auto max-w-7xl relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="mb-14 text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#4ecdc4]/30 bg-[#4ecdc4]/10 px-4 py-1.5 text-xs font-semibold text-[#4ecdc4] tracking-widest uppercase mb-5">
                        🏨 Hoteles & Restaurantes
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl font-mono text-balance">
                        Soluciones diseñadas para la{" "}
                        <span className="bg-gradient-to-r from-[#4ecdc4] via-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent">
                            hospitalidad moderna
                        </span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-white/55 text-lg leading-relaxed">
                        Tecnología de punta adaptada a las necesidades reales de hoteles y restaurantes en Latinoamérica.
                    </p>
                </motion.div>

                {/* Filtros */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mb-10 flex flex-wrap justify-center gap-3"
                >
                    {filters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 border ${activeFilter === f
                                ? "border-[#4ecdc4] bg-[#4ecdc4]/15 text-[#4ecdc4] shadow-lg shadow-[#4ecdc4]/20"
                                : "border-white/10 bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </motion.div>

                {/* Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((sol, i) => (
                        <motion.div
                            key={sol.title}
                            custom={i}
                            variants={cardVariant}
                            initial="hidden"
                            animate="visible"
                            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
                            className="group relative overflow-hidden rounded-2xl border p-7 cursor-pointer transition-all duration-300"
                            style={{
                                background: `linear-gradient(145deg, ${sol.accent}, rgba(9,13,26,0.95))`,
                                borderColor: sol.border,
                            }}
                        >
                            {/* Glow en hover */}
                            <div
                                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                style={{ boxShadow: `inset 0 0 40px ${sol.glow}` }}
                            />

                            {/* Badge */}
                            <div className="mb-5 flex items-start justify-between">
                                <span
                                    className={`inline-flex items-center rounded-full bg-gradient-to-r ${sol.badgeColor} px-3 py-1 text-[10px] font-bold text-white tracking-widest uppercase`}
                                >
                                    {sol.badge}
                                </span>
                                <span className="text-xs text-white/30 font-medium">{sol.category}</span>
                            </div>

                            {/* Emoji + icono */}
                            <div className="mb-5 text-4xl leading-none">
                                {sol.emoji}
                            </div>

                            <h3 className="text-xl font-bold text-white leading-snug mb-3">
                                {sol.title}
                            </h3>
                            <p className="text-sm text-white/55 leading-relaxed mb-6">
                                {sol.description}
                            </p>

                            {/* Features */}
                            <ul className="space-y-2.5 mb-8">
                                {sol.features.map((f) => (
                                    <li key={f} className="flex items-start gap-2.5">
                                        <span className="mt-0.5 text-[#4ecdc4] text-base leading-none">✓</span>
                                        <span className="text-sm text-white/65 leading-relaxed">{f}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Link */}
                            <a
                                href="#contacto"
                                className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4ecdc4] hover:text-white transition-colors"
                            >
                                Conocer más
                                <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* CTA inferior */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-white/45 text-sm mb-5">
                        ¿Necesitas una solución personalizada para tu negocio?
                    </p>
                    <a
                        href="#contacto"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4ecdc4] to-[#3b82f6] px-8 py-3.5 text-sm font-bold text-white transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#4ecdc4]/30"
                    >
                        Háblanos de tu proyecto
                        <ChevronRight className="h-4 w-4" />
                    </a>
                </motion.div>
            </div>
        </motion.section>
    );
}
