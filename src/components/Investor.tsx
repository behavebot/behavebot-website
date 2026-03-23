"use client";

import { motion } from "framer-motion";
import { Landmark, Puzzle, Layers } from "lucide-react";

export default function Investor() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Why this category exists</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
            Traders lose billions to behavior — not just bad entries. Tools optimize execution and charts. Almost
            none own the psychology layer at scale.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Landmark,
              title: "Capital at stake",
              body: "Behavioral leakage is invisible on a leaderboard — but it shows up in accounts.",
            },
            {
              icon: Puzzle,
              title: "The gap",
              body: "Signals and dashboards don’t fix the trader. They skip the human in the loop.",
            },
            {
              icon: Layers,
              title: "BehaveBot",
              body: "A new category: behavioral intelligence — built for crypto-native velocity and pain.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
            >
              <item.icon className="h-8 w-8 text-slate-500" strokeWidth={1.25} />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
