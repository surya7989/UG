import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-Bx5K-3-z.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Check } from "lucide-react";
//#region src/routes/pricing.tsx?tsr-split=component
var plans = [
	{
		name: "Free",
		price: "£0",
		unit: "forever",
		tag: "Try it",
		features: [
			"3 utility checks per day",
			"Live status on saved stations",
			"Community reports",
			"Basic route search"
		],
		cta: "Get the app",
		link: "/get-app",
		dark: false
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
			"Ad-free"
		],
		cta: "Start Plus",
		link: "/get-app",
		dark: true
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
			"Priority support"
		],
		cta: "Contact sales",
		link: "/contact",
		dark: false
	}
];
var compFeatures = [
	{
		f: "Daily Status Checks",
		free: "3 checks",
		plus: "Unlimited",
		forecourt: "Unlimited"
	},
	{
		f: "Saved Watchlist Sites",
		free: "Up to 3",
		plus: "Unlimited",
		forecourt: "Unlimited"
	},
	{
		f: "Route-Mode Alerts",
		free: "Basic",
		plus: "Real-time Proactive",
		forecourt: "Proactive"
	},
	{
		f: "Coffee & Car Wash Reports",
		free: "Delayed",
		plus: "Priority Updates",
		forecourt: "Priority Updates"
	},
	{
		f: "Ad-free experience",
		free: "No",
		plus: "Yes",
		forecourt: "Yes"
	},
	{
		f: "Multi-site dashboard",
		free: "No",
		plus: "No",
		forecourt: "Yes (Full access)"
	},
	{
		f: "Staff Quick-Report app",
		free: "No",
		plus: "No",
		forecourt: "Yes (Unlimited staff)"
	},
	{
		f: "Uptime Analytics & Export",
		free: "No",
		plus: "No",
		forecourt: "Yes"
	}
];
var pricingFaqs = [
	{
		q: "How does the daily check limit on the Free plan work?",
		a: "On the Free plan, you can check the live status of up to 3 stations per day. Saving a station allows you to check its status without consuming checks. The Plus plan offers completely unlimited checks."
	},
	{
		q: "Can I cancel my Plus subscription at any time?",
		a: "Yes! There are no contracts or commitments. You can cancel your Plus subscription in one tap from the app settings, or through your App Store/Play Store account."
	},
	{
		q: "Do you offer discounts for larger fleet managers?",
		a: "Yes, we offer custom volume pricing for commercial fleets and taxi associations. Get in touch with us through the Contact page or email sites@urbangrouse.co."
	}
];
function PricingPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Simple pricing",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Pay less than a coffee. Save every stop." }),
			subtitle: "One plan for drivers. One for operators. No card fees, no lock-in."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-5 md:px-8",
				children: /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: plans.map((p, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 30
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
							duration: .55,
							delay: i * .08,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						whileHover: { y: -6 },
						className: `relative flex flex-col rounded-3xl p-8 ${p.dark ? "bg-ink text-ink-foreground shadow-2xl" : "border border-line bg-card"}`,
						children: [
							/* @__PURE__ */ jsx("div", {
								className: `text-xs font-mono uppercase tracking-widest ${p.dark ? "text-signal" : "text-grouse"}`,
								children: p.tag
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-2 font-display text-2xl font-bold",
								children: p.name
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-6 flex items-baseline gap-2",
								children: [/* @__PURE__ */ jsx("div", {
									className: "font-display text-5xl font-bold",
									children: p.price
								}), /* @__PURE__ */ jsx("div", {
									className: `text-sm ${p.dark ? "text-ink-foreground/60" : "text-ink/50"}`,
									children: p.unit
								})]
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "mt-8 space-y-3 text-sm",
								children: p.features.map((f) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ jsx(Check, {
										className: `mt-0.5 h-4 w-4 shrink-0 ${p.dark ? "text-signal" : "text-grouse"}`,
										strokeWidth: 3
									}), /* @__PURE__ */ jsx("span", {
										className: p.dark ? "text-ink-foreground/85" : "text-ink/80",
										children: f
									})]
								}, f))
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-10",
								children: /* @__PURE__ */ jsx(Link, {
									to: p.link,
									className: `inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${p.dark ? "bg-signal text-ink" : "bg-ink text-ink-foreground"}`,
									children: p.cta
								})
							})
						]
					}, p.name))
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center mb-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Comparison Matrix"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Compare features in detail."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "overflow-hidden rounded-2xl border border-line bg-paper shadow-sm",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b border-line bg-ink text-ink-foreground font-display text-xs uppercase tracking-wider",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Feature"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Free"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Plus"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Forecourt"
								})
							]
						}) }), /* @__PURE__ */ jsx("tbody", {
							className: "text-sm",
							children: compFeatures.map((feat, idx) => /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-line last:border-b-0 hover:bg-card/40 transition-colors",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "p-4 font-semibold text-ink",
										children: feat.f
									}),
									/* @__PURE__ */ jsx("td", {
										className: "p-4 text-ink/70",
										children: feat.free
									}),
									/* @__PURE__ */ jsx("td", {
										className: "p-4 font-semibold text-grouse",
										children: feat.plus
									}),
									/* @__PURE__ */ jsx("td", {
										className: "p-4 text-ink/80",
										children: feat.forecourt
									})
								]
							}, idx))
						})]
					})
				})]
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
						children: "Pricing Questions?"
					})]
				}), /* @__PURE__ */ jsx(Accordion, {
					type: "single",
					collapsible: true,
					className: "w-full",
					children: pricingFaqs.map((faq, idx) => /* @__PURE__ */ jsxs(AccordionItem, {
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
export { PricingPage as component };
