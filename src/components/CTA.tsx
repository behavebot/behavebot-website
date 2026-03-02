"use client";

const TELEGRAM_URL = "https://web.telegram.org/k/#@BehaveAiBot";

export default function CTA() {
  return (
    <section className="relative bg-background-secondary px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="glass-card mx-auto max-w-2xl border-gold-primary/20 p-10 text-center sm:p-14">
        <h2 className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
          Start tracking your behavior today
        </h2>
        <p className="mt-6 text-text-muted">
          Join traders who use BehaveBot to build discipline and improve decisions.
        </p>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-telegram mt-10 inline-flex px-8 py-4 text-base font-semibold"
        >
          Try on Telegram
        </a>
      </div>
    </section>
  );
}
