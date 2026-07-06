import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Code, Cpu, ShieldCheck } from "lucide-react";
//#region src/routes/status-api.tsx?tsr-split=component
var snippet = `GET https://api.urbangrouse.co/v1/stations/near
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
var specs = [
	{
		p: "Rate Limits",
		v: "10,000 requests / hour (Enterprise plan can negotiate higher limits)"
	},
	{
		p: "Data Latency",
		v: "Status updates are pushed to clients within 5 seconds of verification"
	},
	{
		p: "Format Support",
		v: "Standard JSON format for REST queries, raw stream objects for WebSockets"
	},
	{
		p: "Uptime SLA",
		v: "99.95% API service availability guarantee with redundant hosting"
	}
];
function StatusApiPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "For developers",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Live forecourt data, one endpoint." }),
			subtitle: "REST for polling, WebSocket for streaming. Same truth as the app, wired into your product."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1.2fr] md:px-8",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Sample request"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Nearby stations, with every utility."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-md text-ink/70",
						children: "Auth with a bearer key. Rate-limited by plan. Coverage: full UK."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/contact",
							className: "inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground",
							children: "Request access"
						}), /* @__PURE__ */ jsx("a", {
							href: "#",
							className: "inline-flex rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold",
							children: "Read docs"
						})]
					})
				] }), /* @__PURE__ */ jsx(motion.pre, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .6 },
					className: "overflow-x-auto rounded-2xl bg-ink p-6 font-mono text-xs leading-relaxed text-ink-foreground/90 shadow-xl md:text-sm",
					children: snippet
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-10 md:grid-cols-[1fr_1.2fr] items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Developer Specs"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "Built for performance and reliability."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-ink/70 leading-relaxed",
							children: "Connect your fleet mapping, logistics navigation, or consumer apps to the ultimate fuel station status engine with enterprise-grade latency and performance metrics."
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "rounded-2xl border border-line bg-paper overflow-hidden",
						children: /* @__PURE__ */ jsx("table", {
							className: "w-full text-left border-collapse",
							children: /* @__PURE__ */ jsx("tbody", { children: specs.map((s, idx) => /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-line last:border-b-0 hover:bg-card/45 transition-colors",
								children: [/* @__PURE__ */ jsx("td", {
									className: "p-4 font-semibold text-xs uppercase tracking-wider text-ink/80 font-mono",
									children: s.p
								}), /* @__PURE__ */ jsx("td", {
									className: "p-4 text-sm text-ink/75 leading-relaxed",
									children: s.v
								})]
							}, idx)) })
						})
					})]
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-paper py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center mb-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Quick Integration"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Three steps to pull live status."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: [
						{
							icon: Code,
							title: "1. Generate API Token",
							desc: "Request access, receive your bearer token inside the developer portal."
						},
						{
							icon: ShieldCheck,
							title: "2. Query Endpoint",
							desc: "Call the HTTP endpoints with target coordinates, radius in miles, or brand filters."
						},
						{
							icon: Cpu,
							title: "3. Listen to Streams",
							desc: "Bind a WebSocket handler to stream changes in near real-time to your system."
						}
					].map((step, idx) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: {
							duration: .5,
							delay: idx * .08
						},
						className: "p-6 rounded-2xl border border-line bg-card flex flex-col items-start",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex h-10 w-10 items-center justify-center rounded-lg bg-grouse/10 text-grouse",
								children: /* @__PURE__ */ jsx(step.icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display font-semibold text-base text-ink mt-4",
								children: step.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-ink/60 mt-2 leading-relaxed",
								children: step.desc
							})
						]
					}, idx))
				})]
			})
		})
	] });
}
//#endregion
export { StatusApiPage as component };
