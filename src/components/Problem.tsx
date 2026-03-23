"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Repeat, Zap, TrendingDown, EyeOff } from "lucide-react";

const items = [
  { icon: Repeat, title: "Overtrading", desc: "Chasing noise instead of edge." },
  { icon: Zap, title: "Revenge trading", desc: "Trading to recover losses, not to execute a plan." },
  { icon: AlertTriangle, title: "Emotional entries", desc: "FOMO, hype, and impulse — not structure." },
  { icon: TrendingDown, title: "Inconsistent performance", desc: "Good weeks, bad weeks. No pattern you can fix." },
  { icon: EyeOff, title: "No self-awareness", desc: "You see PnL. You don’t see the behavior behind it." },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

export default function Problem() {
  return (
    <section id="problem" className="relative border-t border-white/[0.06] bg-elevated/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            The problem isn&apos;t the chart.
          </h2>
          <p className="mt-4 text-lg text-slate-400 sm:text-xl">
            It&apos;s you — on a bad day, at the wrong hour, with the wrong mindset.
          </p>
          <p className="mt-8 font-display text-xl font-semibold text-violet-300 sm:text-2xl">
            You don&apos;t need more indicators.
            <br />
            <span className="text-white">You need awareness.</span>
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl border border-white/[0.06] bg-surface/80 p-6 shadow-card transition hover:border-violet-500/20"
            >
              <item.icon className="h-8 w-8 text-violet-400" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
