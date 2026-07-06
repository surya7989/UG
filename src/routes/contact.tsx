import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, Building2, MessageSquare } from "lucide-react";
import { useState } from "react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Urban Grouse" },
      {
        name: "description",
        content:
          "Get in touch with Urban Grouse — for drivers, forecourt operators, and press.",
      },
      { property: "og:title", content: "Contact Urban Grouse" },
      {
        property: "og:description",
        content: "Drop us a line. We usually reply within a day.",
      },
    ],
  }),
  component: ContactPage,
});

import { MessageCircle, HelpCircle, ArrowRight } from "lucide-react";

const faqList = [
  {
    q: "How do I claim my petrol station?",
    a: "If you are an operator or franchisee, please visit our Forecourts page and click 'Talk to the team', or email sites@urbangrouse.co. We'll set up your dashboard within 24 hours.",
  },
  {
    q: "Is there a status API available?",
    a: "Yes! We offer API access for fleet networks, navigation apps, and fuel card companies. See our Status API page for authentication details and endpoint schemas.",
  },
  {
    q: "How are driver reports verified?",
    a: "Every report is processed by our Trust Engine, which cross-references driver history, GPS proximity, timestamps, and reviews from nearby drivers to prevent spam.",
  },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={<>Talk to a human. No bots.</>}
        subtitle="Drivers, forecourt operators, and journalists all land in the same inbox. Usually a reply the same day."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.2fr] md:px-8">
          <div className="space-y-5">
            {[
              { icon: Mail, t: "Drivers", c: "hello@urbangrouse.co" },
              {
                icon: Building2,
                t: "Forecourt owners",
                c: "sites@urbangrouse.co",
              },
              { icon: MessageSquare, t: "Press", c: "press@urbangrouse.co" },
            ].map((r, i) => (
              <motion.div
                key={r.t}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border border-line bg-card p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal text-ink">
                  <r.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-bold">{r.t}</div>
                  <div className="mt-1 text-sm text-ink/70">{r.c}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-line bg-card p-8"
          >
            <div className="grid gap-4">
              <label className="text-sm">
                <span className="font-semibold">Name</span>
                <input
                  required
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3"
                  placeholder="Jane Driver"
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Email</span>
                <input
                  required
                  type="email"
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3"
                  placeholder="jane@example.com"
                />
              </label>
              <label className="text-sm">
                <span className="font-semibold">Message</span>
                <textarea
                  required
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3"
                  placeholder="How can we help?"
                />
              </label>
              <button className="mt-2 inline-flex items-center justify-center rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground">
                {sent ? "Thanks — we'll reply soon." : "Send message"}
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Community Channels */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="eyebrow">Connect with us</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                Join the driver community online.
              </h2>
              <p className="mt-4 text-sm text-ink/75 leading-relaxed">
                Stay updated with release notes, report guidelines, and features requests. Talk directly to our product designers and founders.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { title: "Join our Discord Server", desc: "Chat with fellow road warriors, report bugs, suggest features.", icon: MessageCircle, link: "#" },
                { title: "Follow on Twitter / X", desc: "Real-time updates, uptime milestones, and developer updates.", icon: HelpCircle, link: "#" }
              ].map((c, idx) => (
                <a key={idx} href={c.link} className="flex items-center gap-4 p-5 rounded-2xl border border-line bg-paper hover:bg-signal/15 transition-colors">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-grouse text-grouse-foreground">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base">{c.title}</h3>
                    <p className="text-xs text-ink/60 mt-0.5">{c.desc}</p>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 text-ink/40" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Need quick answers?</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {faqList.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-line bg-card p-6">
                <h3 className="font-display font-bold text-lg leading-snug text-ink">{faq.q}</h3>
                <p className="mt-3 text-sm text-ink/70 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
