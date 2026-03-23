"use client";

import { motion } from "framer-motion";
import { Database, Brain, LineChart } from "lucide-react";

export default function Solution() {
  return (
    <section id="docs" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400/80">What BehaveBot is</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A behavioral intelligence system — not a signal bot.
            </h2>
            <p className="mt-6 text-lg text-slate-400">
              It tracks every trade you log: emotions, timing, decisions, mistakes, patterns. Then it turns raw
              activity into something you can act on: edge, weakness, action, confidence.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Database, text: "Stores behavioral data alongside your trades." },
                { icon: Brain, text: "Converts repetition into intelligence — not noise." },
                { icon: LineChart, text: "Surfaces what actually drives your results." },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 text-slate-300">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-surface p-8 shadow-card"
          >
            <p className="font-display text-lg font-medium leading-relaxed text-slate-200">
              Every trade you make becomes data.
              <br />
              <span className="text-slate-500">Most traders throw it away.</span>
            </p>
            <p className="mt-6 font-display text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-blue-300">
              BehaveBot turns it into an advantage.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
