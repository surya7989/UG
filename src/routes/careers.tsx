import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Urban Grouse" },
      {
        name: "description",
        content:
          "Join a small team building an honest map for UK drivers. Remote-friendly. London HQ.",
      },
      { property: "og:title", content: "Careers at Urban Grouse" },
      {
        property: "og:description",
        content:
          "We're hiring engineers, designers, and forecourt success managers.",
      },
    ],
  }),
  component: CareersPage,
});

const roles = [
  {
    title: "Senior Product Engineer",
    loc: "London / Remote-UK",
    team: "Product",
  },
  {
    title: "Forecourt Success Manager",
    loc: "Field · UK South",
    team: "Operations",
  },
  { title: "iOS Engineer", loc: "London / Remote-UK", team: "Mobile" },
  { title: "Data Scientist — Reliability", loc: "London", team: "Data" },
];

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Laptop, Heart, Wifi, Coffee, HelpCircle } from "lucide-react";

const perks = [
  {
    icon: Laptop,
    title: "Remote-First Setup",
    copy: "Work from anywhere in the UK. We provide a £2,000 workspace stipend to get you set up with a premium desk and chair.",
  },
  {
    icon: Heart,
    title: "Wellness & Health",
    copy: "Comprehensive private health care, mental health support sessions, and a monthly fitness allowance.",
  },
  {
    icon: Wifi,
    title: "Internet & Learning",
    copy: "We cover your home broadband expenses and offer a yearly £1,500 budget for books, courses, and conferences.",
  },
  {
    icon: Coffee,
    title: "London Hub Access",
    copy: "Need a change of scenery? Access our creative hub in central London with free lunch, coffee, and collaboration zones.",
  },
];

const faqs = [
  {
    q: "Are these roles open to candidates outside the UK?",
    a: "At present, our roles are only open to candidates residing in the UK as we require occasional alignment sessions in our London office.",
  },
  {
    q: "What is your remote working pattern?",
    a: "We are remote-first but not remote-only. Most teams work remotely 4 days a week and gather in the London hub one day a week for collaborative brainstorming.",
  },
  {
    q: "How does the interview process work?",
    a: "Typically, it consists of a 30-minute initial call, a 60-minute technical review or portfolio walkthrough, and a final 2-hour interview loop focusing on values alignment and pair programming.",
  },
];

function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title={<>Small team. Real drivers. Loud impact.</>}
        subtitle="We're a dozen people making the daily petrol stop honest again. If that lights you up, keep reading."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="eyebrow">Open roles</div>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Come build the live map.
          </h2>
          <ul className="mt-10 overflow-hidden rounded-2xl border border-line bg-card">
            {roles.map((r, i) => (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex items-center justify-between border-b border-line px-6 py-5 last:border-b-0 transition-colors hover:bg-signal/20"
              >
                <div>
                  <div className="font-display text-lg font-bold">
                    {r.title}
                  </div>
                  <div className="mt-1 text-xs text-ink/60">
                    {r.team} · {r.loc}
                  </div>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-grouse"
                >
                  Apply
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Perks and Benefits Section */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Perks & Benefits</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Everything you need to do your best work.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {perks.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-line bg-paper p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-grouse/10 text-grouse">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed">{p.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">FAQ</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Questions about joining us?
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, idx) => (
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
