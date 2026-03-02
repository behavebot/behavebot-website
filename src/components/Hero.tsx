"use client";

import Link from "next/link";
import Image from "next/image";

const TELEGRAM_URL = "https://web.telegram.org/k/#@BehaveAiBot";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background px-4 pt-32 pb-28 sm:px-6 sm:pt-40 lg:px-8">
      {/* Luxury brand watermark — bottom-right, subtle, behind content */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-0 select-none opacity-[0.10]"
        aria-hidden
      >
        <Image
          src="/logo.png"
          alt=""
          width={800}
          height={800}
          className="h-[600px] w-[600px] object-contain object-right-bottom blur-[1px] md:h-[700px] md:w-[700px] lg:h-[800px] lg:w-[800px]"
        />
      </div>

      <div className="section-divider absolute bottom-0 left-0 right-0" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-navy-deep sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
          <span>The market doesn&apos;t make you lose money.</span>
          <br />
          <span className="text-gradient-gold">Your decisions do.</span>
        </h1>
        <p className="mx-auto mt-10 max-w-2xl text-lg text-text-muted sm:text-xl animate-fade-in [animation-delay:0.1s] opacity-0 [animation-fill-mode:forwards]">
          A behavioral intelligence layer for crypto traders. Institutional-grade insight into how you trade.
        </p>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-telegram w-full px-6 py-3.5 text-base font-semibold sm:w-auto"
          >
            Try on Telegram
          </a>
          <Link
            href="#roadmap"
            className="btn-secondary w-full px-6 py-3.5 text-base font-medium sm:w-auto"
          >
            View Roadmap
          </Link>
        </div>
      </div>
    </section>
  );
}
