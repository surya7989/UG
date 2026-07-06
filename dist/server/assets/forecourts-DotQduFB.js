import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-Bx5K-3-z.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { CheckCircle2, LineChart, TrendingUp, Users, Wrench } from "lucide-react";
//#region src/routes/forecourts.tsx?tsr-split=component
var benefits = [
	{
		icon: TrendingUp,
		title: "Turn availability into visits",
		copy: "Drivers actively route to sites where the car wash, coffee, or air are confirmed working. You get the visit that would have gone next door."
	},
	{
		icon: Users,
		title: "Truth from your own team",
		copy: "Staff tap ‘working’ in 2 seconds from any phone. No hardware, no integration, no IT ticket."
	},
	{
		icon: Wrench,
		title: "Catch faults before customers do",
		copy: "Utilisation dips, red flags, and repeated ‘out’ reports pinged straight to your maintenance rota."
	},
	{
		icon: LineChart,
		title: "See yourself vs the street",
		copy: "Benchmark uptime against every forecourt within 3 miles. See when your fixes pay back."
	}
];
var features = [
	{
		title: "Live Uptime Dashboard",
		desc: "Monitor all utilities across your dealer network in real time. Spot outage patterns instantly."
	},
	{
		title: "Staff Quick-Report App",
		desc: "Your forecourt staff can toggle working/broken status in exactly 2 seconds. No login/IT integration required."
	},
	{
		title: "Automatic Rota Sync",
		desc: "Pings outage alerts straight to your maintenance schedules to speed up repairs."
	},
	{
		title: "Loyalty Integrations",
		desc: "Hook status alerts into your brand app or email alerts to keep regular drivers updated."
	}
];
var operatorFaqs = [
	{
		q: "How do staff report a broken utility?",
		a: "Staff are given a secure site URL (or QR code). One tap changes a status from 'Working' to 'Out of order'. It updates the public map in 5 seconds."
	},
	{
		q: "Do we need to install any hardware?",
		a: "No hardware is needed. Urban Grouse runs completely on software. Staff use their personal or site mobile devices."
	},
	{
		q: "How does the 90-day free trial work?",
		a: "For dealer groups with 3 or more stations, we list your forecourts on our live board free for 90 days. We'll train your team and set up your manager dashboard at no cost. You can cancel at any time."
	}
];
function ForecourtsPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "For forecourts",
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Broadcast ",
				/* @__PURE__ */ jsx("span", {
					className: "text-grouse",
					children: "working"
				}),
				". Win the visit."
			] }),
			subtitle: "Urban Grouse is a live shop-window for the utilities on your forecourt. Every green dot is a driver choosing you."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-7xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-2",
					children: benefits.map((b, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 24
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-40px"
						},
						transition: {
							duration: .6,
							delay: i * .08
						},
						className: "rounded-3xl border border-line bg-card p-8",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-signal",
								children: /* @__PURE__ */ jsx(b.icon, { className: "h-6 w-6" })
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-6 font-display text-2xl font-bold",
								children: b.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-base leading-relaxed text-ink/70",
								children: b.copy
							})
						]
					}, b.title))
				}), /* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .7 },
					className: "mt-20 overflow-hidden rounded-3xl bg-ink p-10 text-ink-foreground md:p-14",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow !text-signal",
							children: "Pilot programme"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl",
							children: "Free to list. Free to try. Owner-friendly onboarding."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 max-w-xl text-ink-foreground/70",
							children: "Give us your sites, we send you a live board. First 90 days free for dealer groups of 3+ forecourts."
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/contact",
							className: "mt-8 inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink",
							children: "Talk to the team"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-8 md:grid-cols-[1fr_1.2fr]",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Enterprise Suite"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "Built for modern forecourt operations."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-ink/70 leading-relaxed",
							children: "Take control of your digital storefront. Let drivers know your facilities are ready for them and track equipment uptime metrics automatically."
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "grid gap-6 sm:grid-cols-2",
						children: features.map((f, i) => /* @__PURE__ */ jsxs("div", {
							className: "flex gap-4 p-5 rounded-2xl border border-line bg-paper",
							children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "h-5 w-5 shrink-0 text-grouse mt-0.5" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-display font-semibold text-base text-ink",
								children: f.title
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-ink/60 mt-1 leading-relaxed",
								children: f.desc
							})] })]
						}, i))
					})]
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-paper py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-3xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center mb-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "FAQ"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Forecourt Manager FAQ"
					})]
				}), /* @__PURE__ */ jsx(Accordion, {
					type: "single",
					collapsible: true,
					className: "w-full",
					children: operatorFaqs.map((faq, idx) => /* @__PURE__ */ jsxs(AccordionItem, {
						value: `item-${idx}`,
						className: "border-b border-line py-2",
						children: [/* @__PURE__ */ jsx(AccordionTrigger, {
							className: "font-display font-semibold text-lg hover:text-grouse text-left",
							children: faq.q
						}), /* @__PURE__ */ jsx(AccordionContent, {
							className: "text-sm text-ink/75 leading-relaxed pt-2",
							children: faq.a
						})]
					}, idx))
				})]
			})
		})
	] });
}
//#endregion
export { ForecourtsPage as component };
