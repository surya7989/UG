import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Check, CheckCircle2, Radar, RefreshCw, Route, Scale, Search, ShieldCheck, X } from "lucide-react";
//#region src/routes/how-it-works.tsx?tsr-split=component
var steps = [
	{
		icon: Search,
		n: "01",
		title: "Search your route",
		copy: "Open the app and find fuel stations along your journey. See toilets, car wash, air, ATM, and coffee status for every station — all on one screen."
	},
	{
		icon: Radar,
		n: "02",
		title: "Check what's actually working",
		copy: "Each utility glows green, amber or red based on reports from the last few minutes. No more guessing if the toilet is open or the air machine works."
	},
	{
		icon: Route,
		n: "03",
		title: "Reroute in one tap",
		copy: "See a red dot on the utility you need? Swap to the next station on your route without leaving the map. Drive straight to one that has what you need."
	},
	{
		icon: CheckCircle2,
		n: "04",
		title: "Confirm it back",
		copy: "Pump in, check the machine, tap 'working' or 'out'. The next driver gets your truth in under 5 seconds. Together, we keep the map honest."
	}
];
function HowItWorksPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "How it works",
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Four moves between ",
				/* @__PURE__ */ jsx("span", {
					className: "text-grouse",
					children: "you"
				}),
				" and a wasted stop."
			] }),
			subtitle: "A truthful forecourt map, built minute by minute by the drivers already on the road."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ jsx("div", { className: "absolute left-6 top-0 hidden h-full w-px bg-line md:block" }),
						/* @__PURE__ */ jsx(motion.div, {
							initial: { scaleY: 0 },
							whileInView: { scaleY: 1 },
							viewport: {
								once: true,
								margin: "-20%"
							},
							transition: {
								duration: 1.8,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							style: { transformOrigin: "top" },
							className: "absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-grouse via-signal to-grouse md:block"
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "space-y-14",
							children: steps.map((s, i) => /* @__PURE__ */ jsxs(motion.li, {
								initial: {
									opacity: 0,
									x: -24
								},
								whileInView: {
									opacity: 1,
									x: 0
								},
								viewport: {
									once: true,
									margin: "-80px"
								},
								transition: {
									duration: .6,
									delay: i * .05,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: "relative flex gap-6 md:gap-10",
								children: [/* @__PURE__ */ jsx("div", {
									className: "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-signal shadow-lg",
									children: /* @__PURE__ */ jsx(s.icon, { className: "h-5 w-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "font-mono text-xs uppercase tracking-widest text-grouse",
										children: ["Step ", s.n]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "mt-2 font-display text-2xl font-bold md:text-3xl",
										children: s.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-3 max-w-xl text-base leading-relaxed text-ink/70",
										children: s.copy
									})
								] })]
							}, s.n))
						})
					]
				}), /* @__PURE__ */ jsxs(motion.div, {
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
					className: "mt-20 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink px-8 py-10 text-ink-foreground",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow !text-signal",
						children: "Ready?"
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-2 font-display text-2xl font-bold md:text-3xl",
						children: "Start your first honest drive."
					})] }), /* @__PURE__ */ jsx(Link, {
						to: "/get-app",
						className: "inline-flex items-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink",
						children: "Get the app — £1.49/mo"
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-10 md:grid-cols-2 items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Data Verification"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "How we verify the forecourt truth."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-ink/75 leading-relaxed",
							children: "We don't just take every report at face value. Our proprietary Trust Engine processes community inputs through smart validation channels before updating your map."
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-6 space-y-4",
							children: [{
								icon: ShieldCheck,
								title: "GPS Proximity Lock",
								desc: "Drivers must be within 100 meters of a station to submit status reports, preventing remote spam."
							}, {
								icon: RefreshCw,
								title: "Time-Decayed Weighting",
								desc: "Older reports lose weight quickly. A status from 5 minutes ago outranks a status from 1 hour ago."
							}].map((item, idx) => /* @__PURE__ */ jsxs("div", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-grouse/10 text-grouse",
									children: /* @__PURE__ */ jsx(item.icon, { className: "h-5 w-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
									className: "font-display font-semibold text-sm text-ink",
									children: item.title
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-ink/60 mt-0.5 leading-relaxed",
									children: item.desc
								})] })]
							}, idx))
						})
					] }), /* @__PURE__ */ jsxs("div", {
						className: "rounded-3xl border border-line bg-paper p-6 shadow-sm",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-grouse mb-4",
							children: [/* @__PURE__ */ jsx(Scale, { className: "h-4 w-4" }), "Trust Score Mechanics"]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-4 text-xs",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "pb-3 border-b border-line",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-semibold text-ink",
										children: "1. Input Intake"
									}), /* @__PURE__ */ jsx("div", {
										className: "text-ink/60 mt-1",
										children: "Driver clicks \"Jet Wash Working\" at BP Slough."
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pb-3 border-b border-line",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-semibold text-ink",
										children: "2. Cross-Verification"
									}), /* @__PURE__ */ jsx("div", {
										className: "text-ink/60 mt-1",
										children: "System checks GPS coordinates, reporter's trust rating, and recent active outages on the site."
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pb-3 border-b border-line",
									children: [/* @__PURE__ */ jsx("div", {
										className: "font-semibold text-ink",
										children: "3. Consensus Algorithm"
									}), /* @__PURE__ */ jsx("div", {
										className: "text-ink/60 mt-1",
										children: "If consensus is reached, the status dot glows green instantly. If conflicting, a moderation flag pings local users."
									})]
								})
							]
						})]
					})]
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-paper py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-4xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center mb-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Comparison"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Stale Maps vs Urban Grouse"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "overflow-hidden rounded-2xl border border-line bg-card shadow-sm",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b border-line bg-ink text-ink-foreground font-display text-xs uppercase tracking-wider",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Feature / Metric"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "p-4",
									children: "Traditional Map Apps"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "p-4 text-signal",
									children: "Urban Grouse"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ jsxs("tr", {
									className: "border-b border-line",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-ink",
											children: "Data Freshness"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 text-ink/60",
											children: "Static reviews (weeks/months old)"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-grouse",
											children: "Live (refreshes in 5 seconds)"
										})
									]
								}),
								/* @__PURE__ */ jsxs("tr", {
									className: "border-b border-line",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-ink",
											children: "Utility Tracking"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 text-ink/60",
											children: "Generic listing (no status)"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-grouse",
											children: "6 forecourt utilities tracked"
										})
									]
								}),
								/* @__PURE__ */ jsxs("tr", {
									className: "border-b border-line",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-ink",
											children: "Verification"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 text-ink/60",
											children: "None (anyone can review)"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "p-4 font-semibold text-grouse",
											children: "GPS & community verified"
										})
									]
								}),
								/* @__PURE__ */ jsxs("tr", { children: [
									/* @__PURE__ */ jsx("td", {
										className: "p-4 font-semibold text-ink",
										children: "Route Warnings"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "p-4 text-ink/60",
										children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4 text-alert" })
									}),
									/* @__PURE__ */ jsx("td", {
										className: "p-4",
										children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4 text-grouse" })
									})
								] })
							]
						})]
					})
				})]
			})
		})
	] });
}
//#endregion
export { HowItWorksPage as component };
