"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const rows = [
  { label: "EDGE", value: "Your best performance is 09:00–12:00", tone: "text-emerald-400/90" },
  { label: "WEAKNESS", value: "You lose control during late-night trades", tone: "text-amber-400/90" },
  { label: "ACTION", value: "Avoid trading after 22:30", tone: "text-blue-400/90" },
  { label: "CONFIDENCE", value: "Medium — patterns forming", tone: "text-violet-300/90" },
];

export default function AIInsight() {
  return (
    <section id="ai-insight" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">AI Insight</h2>
          <p className="mt-4 text-slate-400">
            Output that reads like a system — not a brochure. Example snapshot:
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08080c] shadow-card"
        >
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <Terminal className="h-4 w-4 text-slate-500" />
            <span className="font-mono text-xs text-slate-500">behavebot / insight · snapshot</span>
          </div>
          <div className="space-y-0 p-1 font-mono text-sm">
            {rows.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex flex-col gap-1 border-b border-white/[0.04] px-4 py-4 last:border-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 text-[11px] font-semibold tracking-wider text-slate-600">
                  {row.label}
                </span>
                <span className={`${row.tone}`}>{row.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
