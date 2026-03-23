"use client";

import { motion } from "framer-motion";
import { START_TRACKING_URL } from "@/lib/links";
import LogoMark from "@/components/LogoMark";

export default function CTA() {
  return (
    <section id="cta" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-violet-950/20 to-transparent" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-surface to-violet-950/30 p-10 sm:p-14"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You can keep guessing.
            <br />
            <span className="text-gradient">Or you can understand.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-slate-400">
            BehaveBot doesn&apos;t promise alpha. It exposes the patterns that quietly erase it.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="mt-10 inline-block">
            <a
              href={START_TRACKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-10 py-4 text-base font-semibold text-white shadow-glow transition hover:shadow-[0_0_48px_-8px_rgba(139,92,246,0.5)]"
            >
              Unlock Your Behavior
            </a>
          </motion.div>
          <div className="mt-12 flex justify-center sm:mt-14">
            <LogoMark size={140} variant="hero" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
