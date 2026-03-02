"use client";

const phases = [
  { title: "Phase 1", subtitle: "Manual Behavioral Tracking", desc: "Log trades and emotions. Build your behavioral baseline." },
  { title: "Phase 2", subtitle: "Wallet Integration", desc: "Connect wallets for automatic trade sync and richer analytics." },
  { title: "Phase 3", subtitle: "AI Behavioral Feedback Engine", desc: "Personalized nudges and pattern alerts based on your data." },
  { title: "Phase 4", subtitle: "Advanced Performance Dashboard", desc: "Institutional-grade behavioral reporting and benchmarks." },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative bg-background-secondary px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          Roadmap
        </h2>
        <p className="mt-6 text-lg text-text-muted">
          From manual tracking to AI-powered behavioral intelligence.
        </p>
      </div>

      <div className="mx-auto mt-20 max-w-4xl">
        <div className="relative pl-6 md:pl-0">
          <div
            className="absolute left-0 top-0 bottom-0 w-px md:left-1/2 md:-translate-x-px"
            style={{ background: "linear-gradient(180deg, rgba(212, 175, 55, 0.35), rgba(212, 175, 55, 0.12), transparent)" }}
          />

          <div className="space-y-16">
            {phases.map((phase, i) => (
              <div
                key={phase.title}
                className={`relative flex flex-col gap-4 md:flex-row md:items-center md:gap-0 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="md:w-[calc(50%-24px)] md:pr-8 md:text-right">
                  <div className="glass-card p-6 transition-all hover:border-gold-primary/30">
                    <p className="text-xs font-medium uppercase tracking-wider text-gold-primary">{phase.title}</p>
                    <h3 className="mt-2 text-lg font-semibold text-text-primary">{phase.subtitle}</h3>
                    <p className="mt-2 text-sm text-text-muted">{phase.desc}</p>
                  </div>
                </div>
                <div className="absolute left-0 top-6 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gold-primary bg-background md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />
                <div className="hidden md:block md:w-[calc(50%-24px)] md:pl-8 md:text-left" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
