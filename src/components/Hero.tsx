"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { START_TRACKING_URL } from "@/lib/links";
import LogoMark from "@/components/LogoMark";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24 pb-20 sm:pt-28">
      {/* Animated glow background */}
      <div className="pointer-events-none absolute inset-0 bg-glow-radial" />
      <div className="pointer-events-none absolute inset-0 bg-glow-purple" />
      <div className="pointer-events-none absolute inset-0 bg-glow-blue" />
      <div className="pointer-events-none absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[100px]" />

      {/* Brand watermark — above gradients, behind copy */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-[1] select-none opacity-[0.12]"
        aria-hidden
      >
        <LogoMark size={560} variant="watermark" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-6 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <LogoMark size={76} variant="hero" priority />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-violet-400/90"
        >
          Behavioral intelligence system
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          The market doesn&apos;t make you lose money.
          <br />
          <span className="text-gradient">Your decisions do.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-8 max-w-xl text-base text-slate-300 sm:text-lg"
        >
          BehaveBot is like Duolingo for traders — but instead of lessons, you learn from your own mistakes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={START_TRACKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:shadow-[0_0_48px_-8px_rgba(139,92,246,0.45)] sm:w-auto"
          >
            Start Tracking
          </a>
          <Link
            href="#ai-insight"
            className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-8 py-4 text-base font-medium text-slate-200 backdrop-blur transition hover:border-violet-500/30 hover:bg-white/[0.06] sm:w-auto"
          >
            View AI Insight
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
