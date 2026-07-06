import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { TrendingUp, Users, Wrench, LineChart } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/forecourts")({
  head: () => ({
    meta: [
      { title: "For forecourts — Urban Grouse" },
      {
        name: "description",
        content:
          "Turn every working utility into a visit. Live status for site owners, franchisees, and dealer groups.",
      },
      { property: "og:title", content: "Urban Grouse for forecourts" },
      {
        property: "og:description",
        content: "Drive footfall by broadcasting your working utilities, live.",
      },
    ],
  }),
  component: ForecourtsPage,
});

const benefits = [
  {
    icon: TrendingUp,
    title: "Turn availability into visits",
    copy: "Drivers actively route to sites where the car wash, coffee, or air are confirmed working. You get the visit that would have gone next door.",
  },
  {
    icon: Users,
    title: "Truth from your own team",
    copy: "Staff tap ‘working’ in 2 seconds from any phone. No hardware, no integration, no IT ticket.",
  },
  {
    icon: Wrench,
    title: "Catch faults before customers do",
    copy: "Utilisation dips, red flags, and repeated ‘out’ reports pinged straight to your maintenance rota.",
  },
  {
    icon: LineChart,
    title: "See yourself vs the street",
    copy: "Benchmark uptime against every forecourt within 3 miles. See when your fixes pay back.",
  },
];

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { CheckCircle2 } from "lucide-react";

const features = [
  { title: "Live Uptime Dashboard", desc: "Monitor all utilities across your dealer network in real time. Spot outage patterns instantly." },
  { title: "Staff Quick-Report App", desc: "Your forecourt staff can toggle working/broken status in exactly 2 seconds. No login/IT integration required." },
  { title: "Automatic Rota Sync", desc: "Pings outage alerts straight to your maintenance schedules to speed up repairs." },
  { title: "Loyalty Integrations", desc: "Hook status alerts into your brand app or email alerts to keep regular drivers updated." },
];

const operatorFaqs = [
  {
    q: "How do staff report a broken utility?",
    a: "Staff are given a secure site URL (or QR code). One tap changes a status from 'Working' to 'Out of order'. It updates the public map in 5 seconds.",
  },
  {
    q: "Do we need to install any hardware?",
    a: "No hardware is needed. Urban Grouse runs completely on software. Staff use their personal or site mobile devices.",
  },
  {
    q: "How does the 90-day free trial work?",
    a: "For dealer groups with 3 or more stations, we list your forecourts on our live board free for 90 days. We'll train your team and set up your manager dashboard at no cost. You can cancel at any time.",
  },
];

function ForecourtsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="For forecourts"
        title={
          <>
            Broadcast <span className="text-grouse">working</span>. Win the
            visit.
          </>
        }
        subtitle="Urban Grouse is a live shop-window for the utilities on your forecourt. Every green dot is a driver choosing you."
      />

      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="rounded-3xl border border-line bg-card p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-signal">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">
                  {b.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink/70">
                  {b.copy}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 overflow-hidden rounded-3xl bg-ink p-10 text-ink-foreground md:p-14"
          >
            <div className="eyebrow !text-signal">Pilot programme</div>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl">
              Free to list. Free to try. Owner-friendly onboarding.
            </h2>
            <p className="mt-4 max-w-xl text-ink-foreground/70">
              Give us your sites, we send you a live board. First 90 days free
              for dealer groups of 3+ forecourts.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink"
            >
              Talk to the team
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Operator Feature Suite */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="eyebrow">Enterprise Suite</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                Built for modern forecourt operations.
              </h2>
              <p className="mt-4 text-sm text-ink/70 leading-relaxed">
                Take control of your digital storefront. Let drivers know your facilities are ready for them and track equipment uptime metrics automatically.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl border border-line bg-paper">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-grouse mt-0.5" />
                  <div>
                    <h3 className="font-display font-semibold text-base text-ink">{f.title}</h3>
                    <p className="text-xs text-ink/60 mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Operator FAQ Accordion */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">FAQ</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Forecourt Manager FAQ
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {operatorFaqs.map((faq, idx) => (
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
