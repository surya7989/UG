import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-md bg-signal">
              <span className="font-display text-lg font-bold text-ink">U</span>
              <ArrowUpRight
                className="absolute -right-1 -top-1 h-4 w-4 text-grouse"
                strokeWidth={3}
              />
            </div>
            <div className="font-display font-bold tracking-tight">
              URBAN <span className="font-light">GROUSE</span>
            </div>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-ink-foreground/60">
            The forecourt truth-teller for UK drivers. Know before you go.
          </p>
        </div>
        <div>
          <div className="eyebrow !text-signal">Product</div>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link to="/how-it-works" className="hover:text-ink-foreground">
                How it works
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-ink-foreground">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-ink-foreground">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/forecourts" className="hover:text-ink-foreground">
                For forecourts
              </Link>
            </li>
            <li>
              <Link to="/status-api" className="hover:text-ink-foreground">
                Status API
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="eyebrow !text-signal">Company</div>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link to="/about" className="hover:text-ink-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/press" className="hover:text-ink-foreground">
                Press
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-ink-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl items-center justify-between border-t border-white/10 px-5 pt-6 text-xs text-ink-foreground/50 md:px-8">
        <span>© 2026 Urban Grouse Ltd. All rights reserved.</span>
        <span className="font-mono">Privacy · Terms · UK</span>
      </div>
    </footer>
  );
}
