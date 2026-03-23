"use client";

import { motion } from "framer-motion";
import { Infinity, Eye, ScanLine, Bell } from "lucide-react";

const items = [
  {
    icon: Infinity,
    title: "AI Insight (full)",
    desc: "Deeper synthesis across sessions — not surface stats.",
  },
  {
    icon: Eye,
    title: "Hidden loss tracking",
    desc: "The damage you don’t post. The slips that add up.",
  },
  {
    icon: ScanLine,
    title: "Behavioral pattern detection",
    desc: "Automatic flags when your behavior rhymes with past pain.",
  },
  {
    icon: Bell,
    title: "Real-time warnings",
    desc: "Interrupt the loop before the next bad trade.",
  },
];

export default function Premium() {
  return (
    <section id="premium" className="relative border-t border-white/[0.06] bg-elevated/40 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-glow-purple opacity-50" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Premium</h2>
          <p className="mt-6 text-lg text-slate-300">
            This is not a feature unlock.
            <br />
            <span className="text-white">This is full visibility into your trading behavior.</span>
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl border border-violet-500/15 bg-surface/90 p-6 backdrop-blur"
            >
              <item.icon className="h-7 w-7 text-violet-400" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-slate-600">No pricing here. Just clarity on what you unlock.</p>
      </div>
    </section>
  );
}
