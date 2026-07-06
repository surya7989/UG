import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Search, Radar, Route as RouteIcon, CheckCircle2 } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Urban Grouse" },
      {
        name: "description",
        content:
          "Search your route, see live forecourt utilities, and drive straight to a station that actually works.",
      },
      { property: "og:title", content: "How Urban Grouse works" },
      {
        property: "og:description",
        content:
          "Live status for every petrol station utility, updated by drivers and staff.",
      },
    ],
  }),
  component: HowItWorksPage,
});

const steps = [
  {
    icon: Search,
    n: "01",
    title: "Search your route",
    copy: "Open the app and find fuel stations along your journey. See toilets, car wash, air, ATM, and coffee status for every station — all on one screen.",
  },
  {
    icon: Radar,
    n: "02",
    title: "Check what's actually working",
    copy: "Each utility glows green, amber or red based on reports from the last few minutes. No more guessing if the toilet is open or the air machine works.",
  },
  {
    icon: RouteIcon,
    n: "03",
    title: "Reroute in one tap",
    copy: "See a red dot on the utility you need? Swap to the next station on your route without leaving the map. Drive straight to one that has what you need.",
  },
  {
    icon: CheckCircle2,
    n: "04",
    title: "Confirm it back",
    copy: "Pump in, check the machine, tap 'working' or 'out'. The next driver gets your truth in under 5 seconds. Together, we keep the map honest.",
  },
];

import { Check, X, ShieldCheck, RefreshCw, Scale } from "lucide-react";

function HowItWorksPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            Four moves between <span className="text-grouse">you</span> and a
            wasted stop.
          </>
        }
        subtitle="A truthful forecourt map, built minute by minute by the drivers already on the road."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="relative">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-line md:block" />
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
              className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-grouse via-signal to-grouse md:block"
            />
            <ul className="space-y-14">
              {steps.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex gap-6 md:gap-10"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-signal shadow-lg">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-grouse">
                      Step {s.n}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
                      {s.copy}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink px-8 py-10 text-ink-foreground"
          >
            <div>
              <div className="eyebrow !text-signal">Ready?</div>
              <div className="mt-2 font-display text-2xl font-bold md:text-3xl">
                Start your first honest drive.
              </div>
            </div>
            <Link
              to="/get-app"
              className="inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink"
            >
              Get the app — £1.49/mo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* The Trust Engine Section */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
              <div className="eyebrow">Data Verification</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                How we verify the forecourt truth.
              </h2>
              <p className="mt-4 text-sm text-ink/75 leading-relaxed">
                We don't just take every report at face value. Our proprietary Trust Engine processes community inputs through smart validation channels before updating your map.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { icon: ShieldCheck, title: "GPS Proximity Lock", desc: "Drivers must be within 100 meters of a station to submit status reports, preventing remote spam." },
                  { icon: RefreshCw, title: "Time-Decayed Weighting", desc: "Older reports lose weight quickly. A status from 5 minutes ago outranks a status from 1 hour ago." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-grouse/10 text-grouse">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-ink">{item.title}</h4>
                      <p className="text-xs text-ink/60 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-paper p-6 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-grouse mb-4">
                <Scale className="h-4 w-4" />
                Trust Score Mechanics
              </div>
              <div className="space-y-4 text-xs">
                <div className="pb-3 border-b border-line">
                  <div className="font-semibold text-ink">1. Input Intake</div>
                  <div className="text-ink/60 mt-1">Driver clicks "Jet Wash Working" at BP Slough.</div>
                </div>
                <div className="pb-3 border-b border-line">
                  <div className="font-semibold text-ink">2. Cross-Verification</div>
                  <div className="text-ink/60 mt-1">System checks GPS coordinates, reporter's trust rating, and recent active outages on the site.</div>
                </div>
                <div className="pb-3 border-b border-line">
                  <div className="font-semibold text-ink">3. Consensus Algorithm</div>
                  <div className="text-ink/60 mt-1">If consensus is reached, the status dot glows green instantly. If conflicting, a moderation flag pings local users.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacing & Uptime Comparison Table */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Comparison</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Stale Maps vs Urban Grouse
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-ink text-ink-foreground font-display text-xs uppercase tracking-wider">
                  <th className="p-4">Feature / Metric</th>
                  <th className="p-4">Traditional Map Apps</th>
                  <th className="p-4 text-signal">Urban Grouse</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-line">
                  <td className="p-4 font-semibold text-ink">Data Freshness</td>
                  <td className="p-4 text-ink/60">Static reviews (weeks/months old)</td>
                  <td className="p-4 font-semibold text-grouse">Live (refreshes in 5 seconds)</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="p-4 font-semibold text-ink">Utility Tracking</td>
                  <td className="p-4 text-ink/60">Generic listing (no status)</td>
                  <td className="p-4 font-semibold text-grouse">6 forecourt utilities tracked</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="p-4 font-semibold text-ink">Verification</td>
                  <td className="p-4 text-ink/60">None (anyone can review)</td>
                  <td className="p-4 font-semibold text-grouse">GPS & community verified</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-ink">Route Warnings</td>
                  <td className="p-4 text-ink/60"><X className="h-4 w-4 text-alert" /></td>
                  <td className="p-4"><Check className="h-4 w-4 text-grouse" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
