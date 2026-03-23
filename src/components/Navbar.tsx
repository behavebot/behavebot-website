"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { START_TRACKING_URL } from "@/lib/links";
import LogoMark from "@/components/LogoMark";

const nav = [
  { label: "Features", href: "#features" },
  { label: "AI Insight", href: "#ai-insight" },
  { label: "Premium", href: "#premium" },
  { label: "Docs", href: "#docs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-surface/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <LogoMark size={38} variant="nav" priority />
          <span className="font-display text-lg font-semibold tracking-tight text-white">BehaveBot</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={START_TRACKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:shadow-[0_0_40px_-8px_rgba(139,92,246,0.5)]"
          >
            Start Tracking
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-white/[0.06] bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-300"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={START_TRACKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-center font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Start Tracking
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
