"use client";

import { motion } from "framer-motion";
import LogoMark from "@/components/LogoMark";

const WHATSAPP_URL =
  "https://wa.me/62895344643800?text=" + encodeURIComponent("Hello BehaveBot");
const X_PROFILE_URL = "https://x.com/MoDaoStudio";
const EMAIL = "behavebot.ai@gmail.com";

const linkClass =
  "cursor-pointer text-slate-300 underline-offset-4 transition hover:text-violet-400 hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-4 sm:flex-row sm:items-start sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:text-left"
        >
          <LogoMark size={48} variant="footer" />
          <div>
            <p className="font-display text-lg font-semibold text-white">BehaveBot</p>
            <p className="mt-1 text-xs text-slate-600">Behavioral intelligence for traders.</p>
          </div>
        </motion.div>

        <nav className="flex w-full max-w-md flex-col gap-4 text-sm sm:max-w-none sm:items-end">
          <p className="text-slate-500">
            <span className="text-slate-500">Contact : </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              +62 895344643800
            </a>
          </p>
          <p className="text-slate-500">
            <span className="text-slate-500">X : </span>
            <a href={X_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              @MoDaoStudio
            </a>
          </p>
          <p className="text-slate-500">
            <span className="text-slate-500">Email : </span>
            <a href={`mailto:${EMAIL}`} className={linkClass}>
              {EMAIL}
            </a>
          </p>
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs text-slate-600">
          Not financial advice. BehaveBot tracks behavior — not the market.
        </p>
      </div>
    </footer>
  );
}
