import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Press — Urban Grouse" },
      {
        name: "description",
        content:
          "News, coverage, and press assets for Urban Grouse — the UK's live forecourt utility map.",
      },
      { property: "og:title", content: "Urban Grouse press room" },
      {
        property: "og:description",
        content: "Coverage, stats, and downloads for reporters.",
      },
    ],
  }),
  component: PressPage,
});

const items = [
  {
    pub: "The Guardian",
    head: "The app that tells you if the petrol-station toilet actually works",
    d: "March 2026",
  },
  {
    pub: "BBC News",
    head: "Meet the map that saves UK drivers 27 minutes a week",
    d: "Feb 2026",
  },
  {
    pub: "TechCrunch",
    head: "Urban Grouse raises seed to make forecourts transparent",
    d: "Nov 2025",
  },
  {
    pub: "AutoExpress",
    head: "Best free driving apps of 2026 — our pick",
    d: "Jan 2026",
  },
];

import { Download, FileText, Image, Newspaper } from "lucide-react";

const stats = [
  { val: "8,300+", label: "UK Forecourts Tracked" },
  { val: "27 min", label: "Avg. Driver Time Saved/Wk" },
  { val: "5 sec", label: "Status Update Latency" },
  { val: "99.8%", label: "Report Trust Accuracy" },
];

function PressPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Press"
        title={<>The people writing about honest forecourts.</>}
        subtitle="Selected coverage. For interviews, quotes, or logo assets, email press@urbangrouse.co."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="eyebrow mb-8 text-center">Selected Coverage</div>
          <ul className="grid gap-4 md:grid-cols-2">
            {items.map((it, i) => (
              <motion.li
                key={it.head}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-line bg-card p-6"
              >
                <div className="font-mono text-[11px] uppercase tracking-widest text-grouse">
                  {it.pub} · {it.d}
                </div>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug">
                  {it.head}
                </h3>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brand Stats */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">At a glance</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Key milestones & growth metrics.
            </h2>
          </div>
          <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-line bg-paper text-center"
              >
                <div className="font-display text-3xl font-bold text-grouse md:text-4xl">{s.val}</div>
                <div className="text-xs text-ink/60 mt-2 font-mono uppercase tracking-wide leading-snug">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Downloads Kit */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <div className="eyebrow">Downloads</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                Looking for brand assets?
              </h2>
              <p className="mt-4 text-sm text-ink/75 leading-relaxed">
                Download our media kit containing official logo files, vector graphics, founder biographies, high-resolution forecourt photographs, and brand color guidelines.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Official Logos Kit", desc: "SVG & PNG formats, light/dark versions.", size: "4.2 MB", icon: Image },
                { title: "Press Factsheet", desc: "A 2-page PDF summarizing our mission and specs.", size: "1.1 MB", icon: FileText },
              ].map((kit, i) => (
                <div key={i} className="p-6 rounded-2xl border border-line bg-card flex flex-col justify-between h-full">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-grouse/10 text-grouse">
                      <kit.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-semibold text-base text-ink mt-4">{kit.title}</h3>
                    <p className="text-xs text-ink/60 mt-1 leading-relaxed">{kit.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <span className="text-xs font-mono text-ink/50">{kit.size}</span>
                    <a href="#" className="flex items-center gap-1.5 text-xs font-semibold text-grouse hover:underline">
                      <Download className="h-3.5 w-3.5" /> Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
