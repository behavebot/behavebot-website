"use client";

export default function StrategicVision() {
  return (
    <section className="relative bg-background-section px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          We are not predicting the market.
          <br />
          <span className="text-gradient-gold">We are predicting the trader.</span>
        </h2>
        <p className="mt-8 text-lg leading-relaxed text-text-muted">
          BehaveBot is building long-term AI behavioral models: learning how you react to volatility,
          drawdowns, and FOMO so we can surface patterns before they cost you. The edge in crypto
          isn&apos;t just better signals — it&apos;s better self-awareness.
        </p>
      </div>
    </section>
  );
}
