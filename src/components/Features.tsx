"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Sparkles,
  Clock,
  Radar,
  ShieldAlert,
  BookOpen,
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Behavioral Tracking",
    desc: "Capture how you feel and decide — not just what you bought.",
  },
  {
    icon: Sparkles,
    title: "AI Insight",
    desc: "Edge, weakness, action, confidence — synthesized from your own history.",
  },
  {
    icon: Clock,
    title: "Time-based analysis",
    desc: "When you win, when you bleed. Sessions that actually matter.",
  },
  {
    icon: Radar,
    title: "Pattern detection",
    desc: "Repeats you don’t notice until they’re expensive.",
  },
  {
    icon: ShieldAlert,
    title: "Pre-trade warnings",
    desc: "Friction before you repeat the same mistake twice.",
  },
  {
    icon: BookOpen,
    title: "Trade journal system",
    desc: "Structured memory. No more scattered screenshots and regret.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative border-t border-white/[0.06] bg-elevated/30 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Built for how you actually trade</h2>
          <p className="mt-4 text-slate-400">
            Not another dashboard. A system that watches behavior the way a coach watches form.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-white/[0.06] bg-surface/90 p-6 shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <f.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
