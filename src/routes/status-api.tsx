import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/status-api")({
  head: () => ({
    meta: [
      { title: "Status API — Urban Grouse" },
      {
        name: "description",
        content:
          "Live forecourt utility status as JSON. For navigation, fleet, and fuel-card partners.",
      },
      { property: "og:title", content: "Urban Grouse Status API" },
      {
        property: "og:description",
        content: "REST + streaming access to live UK forecourt data.",
      },
    ],
  }),
  component: StatusApiPage,
});

const snippet = `GET https://api.urbangrouse.co/v1/stations/near
   ?lat=51.454&lng=-0.977&radius=3

200 OK
{
  "stations": [
    {
      "id": "SH-01",
      "brand": "Shell",
      "name": "Overton Road",
      "distance_mi": 0.4,
      "utilities": {
        "toilets":     { "status": "working", "confirmed_s": 240 },
        "car_wash":    { "status": "working", "confirmed_s": 120 },
        "screenwash":  { "status": "working", "confirmed_s": 1140 },
        "air":         { "status": "busy",    "confirmed_s": 360 },
        "atm":         { "status": "working", "confirmed_s": 1860 },
        "coffee":      { "status": "out",     "confirmed_s": 3600 }
      }
    }
  ]
}`;

import { HelpCircle, Code, ShieldCheck, Cpu } from "lucide-react";

const specs = [
  { p: "Rate Limits", v: "10,000 requests / hour (Enterprise plan can negotiate higher limits)" },
  { p: "Data Latency", v: "Status updates are pushed to clients within 5 seconds of verification" },
  { p: "Format Support", v: "Standard JSON format for REST queries, raw stream objects for WebSockets" },
  { p: "Uptime SLA", v: "99.95% API service availability guarantee with redundant hosting" },
];

function StatusApiPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="For developers"
        title={<>Live forecourt data, one endpoint.</>}
        subtitle="REST for polling, WebSocket for streaming. Same truth as the app, wired into your product."
      />
      <section className="bg-paper pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1.2fr] md:px-8">
          <div>
            <div className="eyebrow">Sample request</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Nearby stations, with every utility.
            </h2>
            <p className="mt-4 max-w-md text-ink/70">
              Auth with a bearer key. Rate-limited by plan. Coverage: full UK.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground"
              >
                Request access
              </Link>
              <a
                href="#"
                className="inline-flex rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold"
              >
                Read docs
              </a>
            </div>
          </div>
          <motion.pre
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-x-auto rounded-2xl bg-ink p-6 font-mono text-xs leading-relaxed text-ink-foreground/90 shadow-xl md:text-sm"
          >
            {snippet}
          </motion.pre>
        </div>
      </section>

      {/* API Tech Specifications */}
      <section className="border-t border-line bg-card py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] items-center">
            <div>
              <div className="eyebrow">Developer Specs</div>
              <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
                Built for performance and reliability.
              </h2>
              <p className="mt-4 text-sm text-ink/70 leading-relaxed">
                Connect your fleet mapping, logistics navigation, or consumer apps to the ultimate fuel station status engine with enterprise-grade latency and performance metrics.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-paper overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {specs.map((s, idx) => (
                    <tr key={idx} className="border-b border-line last:border-b-0 hover:bg-card/45 transition-colors">
                      <td className="p-4 font-semibold text-xs uppercase tracking-wider text-ink/80 font-mono">{s.p}</td>
                      <td className="p-4 text-sm text-ink/75 leading-relaxed">{s.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Workflow */}
      <section className="border-t border-line bg-paper py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">Quick Integration</div>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Three steps to pull live status.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Code, title: "1. Generate API Token", desc: "Request access, receive your bearer token inside the developer portal." },
              { icon: ShieldCheck, title: "2. Query Endpoint", desc: "Call the HTTP endpoints with target coordinates, radius in miles, or brand filters." },
              { icon: Cpu, title: "3. Listen to Streams", desc: "Bind a WebSocket handler to stream changes in near real-time to your system." }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-6 rounded-2xl border border-line bg-card flex flex-col items-start"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-grouse/10 text-grouse">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-semibold text-base text-ink mt-4">{step.title}</h3>
                <p className="text-xs text-ink/60 mt-2 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
