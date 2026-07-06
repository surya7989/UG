import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Apple, Smartphone, Zap } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/get-app")({
  head: () => ({
    meta: [
      { title: "Get the app — Urban Grouse" },
      {
        name: "description",
        content:
          "Download Urban Grouse on iPhone and Android. Live UK forecourt utility status. £1.49/month.",
      },
      { property: "og:title", content: "Get Urban Grouse" },
      {
        property: "og:description",
        content: "Live petrol-station status on iOS and Android.",
      },
    ],
  }),
  component: GetAppPage,
});

import { Star, CheckCircle } from "lucide-react";

const steps = [
  { step: "01", t: "Download the App", d: "Click the iOS or Android download button to install from your app store." },
  { step: "02", t: "Set Saved Stations", d: "Save your regular commuting routes and fuel stations to your watchlist." },
  { step: "03", t: "Enable Smart Notifications", d: "Get alerts before you drive if a saved station has an out-of-order utility." },
];

const testimonials = [
  { name: "Sarah G.", loc: "Reading", rating: 5, text: "Saves me making pointless detours just to find a broken car wash. Absolutely essential for my weekly cleanup." },
  { name: "Mark K.", loc: "Slough", rating: 5, text: "No more gambling on petrol station toilets when driving with the kids. Simple, reliable, and well worth the small fee." },
  { name: "Elena R.", loc: "Bracknell", rating: 5, text: "I commute 40 miles daily. The route alerts about broken air pumps have already saved me twice this month." },
];

function GetAppPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Get the app"
        title={<>Pocket-sized honesty for every fill-up.</>}
        subtitle="Free to start, £1.49/mo for unlimited live checks. Cancel any time from the app."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Apple,
                t: "Download for iPhone",
                s: "iOS 16 and up · 34 MB",
              },
              {
                icon: Smartphone,
                t: "Get on Android",
                s: "Android 10 and up · 28 MB",
              },
            ].map((c, i) => (
              <motion.a
                key={c.t}
                href="#"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-5 rounded-3xl bg-ink p-8 text-ink-foreground shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-signal text-ink">
                  <c.icon className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold">{c.t}</div>
                  <div className="mt-1 text-sm text-ink-foreground/60">
                    {c.s}
                  </div>
                </div>
                <Zap className="ml-auto h-5 w-5 text-signal transition-transform group-hover:rotate-12" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Setup Guide */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Quick Setup</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Three steps to a smarter commute.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-line bg-paper"
              >
                <div className="font-mono text-sm text-grouse font-bold">Step {s.step}</div>
                <h3 className="font-display text-lg font-bold mt-2 text-ink">{s.t}</h3>
                <p className="text-sm text-ink/70 mt-2 leading-relaxed">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Driver Stories</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              What other drivers are saying.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-line bg-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-signal text-signal" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm italic text-ink/80 leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-4 pt-4 border-t border-line flex items-center justify-between">
                  <span className="font-display font-semibold text-sm text-ink">{t.name}</span>
                  <span className="text-xs font-mono text-grouse">{t.loc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
