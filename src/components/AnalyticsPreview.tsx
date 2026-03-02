"use client";

export default function AnalyticsPreview() {
  const chartBars = [40, 65, 35, 80, 55, 70, 45, 90, 60, 75];
  const categories = [
    { name: "DeFi", value: "+12.4%", color: "bg-emerald-500" },
    { name: "Meme", value: "-8.2%", color: "bg-amber-500" },
    { name: "AI", value: "+5.1%", color: "bg-gold-primary" },
  ];

  return (
    <section id="analytics" className="relative bg-background-section px-4 py-28 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Behavioral Analytics Preview
          </h2>
          <p className="mt-6 text-lg text-text-muted">
            Real-time insight into how you trade — not just what you trade.
          </p>
        </div>

        <div className="glass-card mt-20 overflow-hidden p-4 sm:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-text-primary">Live</span>
            </div>
            <div className="flex gap-2 text-xs text-text-muted">
              <span>7D</span>
              <span className="text-gold-primary font-medium">30D</span>
              <span>90D</span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-lg border border-border-light bg-background-secondary/60 p-4">
              <h3 className="text-sm font-medium text-text-muted">Emotion vs PnL</h3>
              <div className="mt-4 flex h-32 items-end justify-between gap-1">
                {chartBars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-navy-deep/80 to-gold-primary/40 transition-all hover:from-navy-deep hover:to-gold-primary/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs text-text-muted">
                <span>Calm</span>
                <span>Stressed</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-border-light bg-background-secondary/60 p-4">
                <h3 className="text-sm font-medium text-text-muted">Best trading hour</h3>
                <p className="font-mono mt-2 text-2xl font-semibold text-gold-primary">14:00–16:00 UTC</p>
                <p className="mt-1 text-xs text-text-muted">+18% avg return in this window</p>
              </div>
              <div className="rounded-lg border border-border-light bg-background-secondary/60 p-4">
                <h3 className="text-sm font-medium text-text-muted">Drawdown behavior</h3>
                <p className="font-mono mt-2 text-2xl font-semibold text-amber-600">-12% avg</p>
                <p className="mt-1 text-xs text-text-muted">Emotional exits increase loss by ~40%</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-border-light bg-background-secondary/60 p-4">
            <h3 className="text-sm font-medium text-text-muted">Category performance</h3>
            <div className="mt-3 flex flex-wrap gap-4">
              {categories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${cat.color}`} />
                  <span className="text-sm text-text-primary">{cat.name}</span>
                  <span className={`font-mono text-sm font-medium ${cat.value.startsWith("+") ? "text-emerald-600" : "text-amber-600"}`}>
                    {cat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
