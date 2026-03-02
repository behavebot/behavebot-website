"use client";

const features = [
  "Trade Logging",
  "Emotional Tracking",
  "Holding Time Analysis",
  "Session Performance",
  "Asset-Type Analytics",
  "Behavioral Pattern Detection",
];

export default function Solution() {
  return (
    <section id="solution" className="relative bg-background-secondary px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          Track your behavior. Not just your PnL.
        </h2>
        <p className="mt-6 text-lg text-text-muted">
          Six core capabilities to turn raw trades into behavioral insight.
        </p>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((name, i) => (
          <div
            key={name}
            className="glass-card group cursor-default p-6 transition-all duration-300 hover:border-gold-primary/30"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold-primary/30 bg-gold-primary/5 text-gold-primary transition-colors group-hover:border-gold-primary/50 group-hover:bg-gold-primary/10">
                {i + 1}
              </span>
              <span className="font-medium text-text-primary">{name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
