"use client";

const TELEGRAM_URL = "https://web.telegram.org/k/#@BehaveAiBot";
const X_URL = "https://x.com/MoDaoStudio/status/2026875959287361873?s=20";

export default function Footer() {
  return (
    <footer className="relative border-t border-border-light bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-text-muted">Built with discipline.</p>
        <div className="flex items-center gap-6">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-muted transition-colors hover:text-gold-primary"
          >
            Telegram
          </a>
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-text-muted transition-all duration-300 hover:text-gold-primary hover:scale-105"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
