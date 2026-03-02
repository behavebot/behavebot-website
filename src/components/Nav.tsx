"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const TELEGRAM_URL = "https://web.telegram.org/k/#@BehaveAiBot";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border-light bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <Image
            src="/logo.png"
            alt="BehaveBot"
            width={52}
            height={52}
            className="h-[42px] w-[42px] object-contain md:h-[52px] md:w-[52px]"
            priority
          />
          <span className="text-base font-semibold text-text-primary">BehaveBot</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="#problem" className="text-sm text-text-muted transition-colors hover:text-text-primary">
            Problem
          </Link>
          <Link href="#solution" className="text-sm text-text-muted transition-colors hover:text-text-primary">
            Solution
          </Link>
          <Link href="#analytics" className="text-sm text-text-muted transition-colors hover:text-text-primary">
            Analytics
          </Link>
          <Link href="#roadmap" className="text-sm text-text-muted transition-colors hover:text-text-primary">
            Roadmap
          </Link>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-telegram"
          >
            Try on Telegram
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 rounded p-2 md:hidden"
          aria-label="Toggle menu"
        >
          <span className={`h-0.5 w-6 bg-text-primary transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-text-primary transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-text-primary transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-border-light bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="#problem" className="text-text-muted hover:text-text-primary" onClick={() => setOpen(false)}>
              Problem
            </Link>
            <Link href="#solution" className="text-text-muted hover:text-text-primary" onClick={() => setOpen(false)}>
              Solution
            </Link>
            <Link href="#analytics" className="text-text-muted hover:text-text-primary" onClick={() => setOpen(false)}>
              Analytics
            </Link>
            <Link href="#roadmap" className="text-text-muted hover:text-text-primary" onClick={() => setOpen(false)}>
              Roadmap
            </Link>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-telegram py-3 text-center"
              onClick={() => setOpen(false)}
            >
              Try on Telegram
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
