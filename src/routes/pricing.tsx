import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Urban Grouse" },
      {
        name: "description",
        content:
          "£1.49 a month for unlimited live forecourt status. Free plan available. Cancel anytime.",
      },
      { property: "og:title", content: "Urban Grouse pricing" },
      {
        property: "og:description",
        content: "Simple pricing: free tier, or unlimited for £1.49/mo.",
      },
    ],
  }),
  component: PricingPage,
});

const plans = [
  {
    name: "Free",
    price: "£0",
    unit: "forever",
    tag: "Try it",
    features: [
      "3 utility checks per day",
      "Live status on saved stations",
      "Community reports",
      "Basic route search",
    ],
    cta: "Get the app",
    link: "/get-app" as const,
    dark: false,
  },
  {
    name: "Plus",
    price: "£1.49",
    unit: "/ month",
    tag: "Most popular",
    features: [
      "Unlimited live status checks",
      "Route-mode alerts along your drive",
      "Out-of-order warnings before you exit",
      "Priority coffee & car wash reports",
      "Ad-free",
    ],
    cta: "Start Plus",
    link: "/get-app" as const,
    dark: true,
  },
  {
    name: "Forecourt",
    price: "Talk to us",
    unit: "per dealer group",
    tag: "For operators",
    features: [
      "Multi-site dashboard",
      "Staff quick-report app",
      "Utilisation & uptime analytics",
      "API access",
      "Priority support",
    ],
    cta: "Contact sales",
    link: "/contact" as const,
    dark: false,
  },
];

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { X } from "lucide-react";

const compFeatures = [
  { f: "Daily Status Checks", free: "3 checks", plus: "Unlimited", forecourt: "Unlimited" },
  { f: "Saved Watchlist Sites", free: "Up to 3", plus: "Unlimited", forecourt: "Unlimited" },
  { f: "Route-Mode Alerts", free: "Basic", plus: "Real-time Proactive", forecourt: "Proactive" },
  { f: "Coffee & Car Wash Reports", free: "Delayed", plus: "Priority Updates", forecourt: "Priority Updates" },
  { f: "Ad-free experience", free: "No", plus: "Yes", forecourt: "Yes" },
  { f: "Multi-site dashboard", free: "No", plus: "No", forecourt: "Yes (Full access)" },
  { f: "Staff Quick-Report app", free: "No", plus: "No", forecourt: "Yes (Unlimited staff)" },
  { f: "Uptime Analytics & Export", free: "No", plus: "No", forecourt: "Yes" },
];

const pricingFaqs = [
  {
    q: "How does the daily check limit on the Free plan work?",
    a: "On the Free plan, you can check the live status of up to 3 stations per day. Saving a station allows you to check its status without consuming checks. The Plus plan offers completely unlimited checks.",
  },
  {
    q: "Can I cancel my Plus subscription at any time?",
    a: "Yes! There are no contracts or commitments. You can cancel your Plus subscription in one tap from the app settings, or through your App Store/Play Store account.",
  },
  {
    q: "Do you offer discounts for larger fleet managers?",
    a: "Yes, we offer custom volume pricing for commercial fleets and taxi associations. Get in touch with us through the Contact page or email sites@urbangrouse.co.",
  },
];

function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Simple pricing"
        title={<>Pay less than a coffee. Save every stop.</>}
        subtitle="One plan for drivers. One for operators. No card fees, no lock-in."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  p.dark
                    ? "bg-ink text-ink-foreground shadow-2xl"
                    : "border border-line bg-card"
                }`}
              >
                <div
                  className={`text-xs font-mono uppercase tracking-widest ${p.dark ? "text-signal" : "text-grouse"}`}
                >
                  {p.tag}
                </div>
                <div className="mt-2 font-display text-2xl font-bold">
                  {p.name}
                </div>
                <div className="mt-6 flex items-baseline gap-2">
                  <div className="font-display text-5xl font-bold">
                    {p.price}
                  </div>
                  <div
                    className={`text-sm ${p.dark ? "text-ink-foreground/60" : "text-ink/50"}`}
                  >
                    {p.unit}
                  </div>
                </div>
                <ul className="mt-8 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${p.dark ? "text-signal" : "text-grouse"}`}
                        strokeWidth={3}
                      />
                      <span
                        className={
                          p.dark ? "text-ink-foreground/85" : "text-ink/80"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Link
                    to={p.link}
                    className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${
                      p.dark
                        ? "bg-signal text-ink"
                        : "bg-ink text-ink-foreground"
                    }`}
                  >
                    {p.cta}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Feature Comparison Table */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Comparison Matrix</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Compare features in detail.
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-ink text-ink-foreground font-display text-xs uppercase tracking-wider">
                  <th className="p-4">Feature</th>
                  <th className="p-4">Free</th>
                  <th className="p-4">Plus</th>
                  <th className="p-4">Forecourt</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {compFeatures.map((feat, idx) => (
                  <tr key={idx} className="border-b border-line last:border-b-0 hover:bg-card/40 transition-colors">
                    <td className="p-4 font-semibold text-ink">{feat.f}</td>
                    <td className="p-4 text-ink/70">{feat.free}</td>
                    <td className="p-4 font-semibold text-grouse">{feat.plus}</td>
                    <td className="p-4 text-ink/80">{feat.forecourt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ Section */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">FAQ</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Pricing Questions?
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {pricingFaqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-line py-2">
                <AccordionTrigger className="font-display font-semibold text-lg hover:text-grouse text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-ink/75 leading-relaxed pt-2">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </PageShell>
  );
}
