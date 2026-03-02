"use client";

const points = [
  { title: "FOMO", desc: "Entering late on pumps and buying the top." },
  { title: "Revenge trading", desc: "Overtrading after a loss to \"get it back.\"" },
  { title: "Emotional exits", desc: "Selling in panic or euphoria instead of plan." },
  { title: "Poor holding time", desc: "Cutting winners too early, holding losers too long." },
  { title: "Lack of behavioral awareness", desc: "No visibility into your own patterns." },
];

export default function Problem() {
  return (
    <section id="problem" className="relative bg-background-section px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          Most traders don&apos;t fail because of strategy.
        </h2>
        <p className="mt-6 text-lg text-text-muted">
          They fail because of behavior. BehaveBot surfaces what really drives your results.
        </p>
      </div>

      <div className="mx-auto mt-20 grid max-w-3xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((item, i) => (
          <div
            key={item.title}
            className="glass-card p-6 transition-all hover:border-gold-primary/30"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <h3 className="font-semibold text-gold-primary">{item.title}</h3>
            <p className="mt-2 text-sm text-text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
