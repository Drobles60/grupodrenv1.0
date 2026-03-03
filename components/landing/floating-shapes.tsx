"use client";

import { motion } from "framer-motion";

/*
  OPTIMIZADO:
  - position absolute (no fixed) → evita repaint continuo
  - Blobs estáticos CSS + solo 2 animados con willChange
  - Diamantes: 4 estáticos puro CSS + 3 animados lentos
  - Círculos: 3 animados lentos (8-10s)
  - Orbs: 5 (reducidos de 8)
  - Sweep cónico: 30s (1 volta/minuto → casi gratuito en GPU)
  - Grid y líneas diagonales: puro CSS sin JS
*/

export function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">

      {/* ── Blobs estáticos base ── */}
      <div className="absolute -left-40 top-[-15%] h-[600px] w-[600px] rounded-full bg-[#4ecdc4]/20 blur-[80px]" />
      <div className="absolute -right-40 top-[5%] h-[650px] w-[650px] rounded-full bg-[#6366f1]/18 blur-[100px]" />
      <div className="absolute bottom-[-5%] left-1/3 h-[500px] w-[500px] rounded-full bg-[#3b82f6]/15 blur-[80px]" />
      <div className="absolute right-1/4 top-1/2 h-[380px] w-[380px] rounded-full bg-[#8b5cf6]/15 blur-[70px]" />

      {/* ── 2 blobs animados (pulsos lentos) ── */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform, opacity" }}
        className="absolute -left-40 top-[-15%] h-[600px] w-[600px] rounded-full bg-[#4ecdc4]/12 blur-[80px]"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ willChange: "transform, opacity" }}
        className="absolute -right-40 top-[5%] h-[650px] w-[650px] rounded-full bg-[#6366f1]/10 blur-[100px]"
      />

      {/* ── Grid de puntos – puro CSS ── */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `radial-gradient(circle, #6366f1 1.2px, transparent 1.2px)`,
          backgroundSize: "34px 34px",
        }}
      />

      {/* ── Líneas diagonales – puro CSS ── */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(99,102,241,0.8) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(78,205,196,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* ── Sweep cónico lento (30s = barato en GPU) ── */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{
          willChange: "transform",
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 900,
          height: 900,
          marginLeft: -450,
          marginTop: -450,
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(99,102,241,0.07) 60deg, transparent 120deg, rgba(78,205,196,0.05) 200deg, transparent 260deg)",
        }}
      />

      {/* ── 4 diamantes estáticos CSS ── */}
      {[
        { x: "8%", y: "12%", size: 60, color: "rgba(99,102,241,0.30)" },
        { x: "85%", y: "8%", size: 48, color: "rgba(78,205,196,0.28)" },
        { x: "6%", y: "65%", size: 52, color: "rgba(59,130,246,0.28)" },
        { x: "88%", y: "60%", size: 42, color: "rgba(139,92,246,0.26)" },
      ].map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x, top: d.y,
            width: d.size, height: d.size,
            border: `2px solid ${d.color}`,
            transform: "rotate(45deg)",
          }}
        />
      ))}

      {/* ── 3 diamantes animados lentos ── */}
      {[
        { x: "50%", y: "80%", size: 44, color: "rgba(236,72,153,0.26)", dur: 14, delay: 0 },
        { x: "25%", y: "40%", size: 32, color: "rgba(99,102,241,0.24)", dur: 16, delay: 3 },
        { x: "70%", y: "30%", size: 38, color: "rgba(78,205,196,0.26)", dur: 12, delay: 2 },
      ].map((d, i) => (
        <motion.div
          key={`da-${i}`}
          animate={{ rotate: [45, 165, 285, 405], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: d.dur, repeat: Infinity, ease: "easeInOut", delay: d.delay }}
          style={{
            position: "absolute",
            left: d.x, top: d.y,
            width: d.size, height: d.size,
            border: `2px solid ${d.color}`,
            willChange: "transform, opacity",
          }}
        />
      ))}

      {/* ── 3 círculos con borde pulsantes ── */}
      {[
        { x: "15%", y: "25%", size: 120, color: "rgba(99,102,241,0.16)", dur: 8, delay: 0 },
        { x: "75%", y: "18%", size: 95, color: "rgba(78,205,196,0.16)", dur: 9, delay: 3 },
        { x: "60%", y: "65%", size: 140, color: "rgba(139,92,246,0.14)", dur: 10, delay: 1.5 },
      ].map((c, i) => (
        <motion.div
          key={`c-${i}`}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: c.dur, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
          style={{
            position: "absolute",
            left: c.x, top: c.y,
            width: c.size, height: c.size,
            borderRadius: "50%",
            border: `1.5px solid ${c.color}`,
            willChange: "transform, opacity",
          }}
        />
      ))}

      {/* ── 5 orbs flotantes ── */}
      {[
        { x: "8%", y: "12%", size: 12, delay: 0 },
        { x: "22%", y: "28%", size: 16, delay: 1 },
        { x: "48%", y: "18%", size: 14, delay: 0.5 },
        { x: "65%", y: "40%", size: 18, delay: 2 },
        { x: "82%", y: "60%", size: 20, delay: 1.5 },
      ].map((o, i) => (
        <motion.div
          key={`orb-${i}`}
          animate={{ y: [0, -22, 0], opacity: [0.4, 0.85, 0.4] }}
          transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: o.delay }}
          style={{
            position: "absolute",
            left: o.x, top: o.y,
            width: o.size, height: o.size,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.15)",
            background: `radial-gradient(circle, rgba(99,102,241,0.55) 0%, transparent 70%)`,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
