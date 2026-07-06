import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Download, FileText, Image } from "lucide-react";
//#region src/routes/press.tsx?tsr-split=component
var items = [
	{
		pub: "The Guardian",
		head: "The app that tells you if the petrol-station toilet actually works",
		d: "March 2026"
	},
	{
		pub: "BBC News",
		head: "Meet the map that saves UK drivers 27 minutes a week",
		d: "Feb 2026"
	},
	{
		pub: "TechCrunch",
		head: "Urban Grouse raises seed to make forecourts transparent",
		d: "Nov 2025"
	},
	{
		pub: "AutoExpress",
		head: "Best free driving apps of 2026 — our pick",
		d: "Jan 2026"
	}
];
var stats = [
	{
		val: "8,300+",
		label: "UK Forecourts Tracked"
	},
	{
		val: "27 min",
		label: "Avg. Driver Time Saved/Wk"
	},
	{
		val: "5 sec",
		label: "Status Update Latency"
	},
	{
		val: "99.8%",
		label: "Report Trust Accuracy"
	}
];
function PressPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Press",
			title: /* @__PURE__ */ jsx(Fragment, { children: "The people writing about honest forecourts." }),
			subtitle: "Selected coverage. For interviews, quotes, or logo assets, email press@urbangrouse.co."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsx("div", {
					className: "eyebrow mb-8 text-center",
					children: "Selected Coverage"
				}), /* @__PURE__ */ jsx("ul", {
					className: "grid gap-4 md:grid-cols-2",
					children: items.map((it, i) => /* @__PURE__ */ jsxs(motion.li, {
						initial: {
							opacity: 0,
							y: 20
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
							duration: .5,
							delay: i * .06
						},
						whileHover: { y: -3 },
						className: "rounded-2xl border border-line bg-card p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "font-mono text-[11px] uppercase tracking-widest text-grouse",
							children: [
								it.pub,
								" · ",
								it.d
							]
						}), /* @__PURE__ */ jsx("h3", {
							className: "mt-3 font-display text-xl font-bold leading-snug",
							children: it.head
						})]
					}, it.head))
				})]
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
						children: "At a glance"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Key milestones & growth metrics."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 grid-cols-2 md:grid-cols-4",
					children: stats.map((s, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							scale: .95
						},
						whileInView: {
							opacity: 1,
							scale: 1
						},
						viewport: { once: true },
						transition: {
							duration: .5,
							delay: i * .08
						},
						className: "p-6 rounded-2xl border border-line bg-paper text-center",
						children: [/* @__PURE__ */ jsx("div", {
							className: "font-display text-3xl font-bold text-grouse md:text-4xl",
							children: s.val
						}), /* @__PURE__ */ jsx("div", {
							className: "text-xs text-ink/60 mt-2 font-mono uppercase tracking-wide leading-snug",
							children: s.label
						})]
					}, i))
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-paper py-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-10 md:grid-cols-[1fr_1.2fr] items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Downloads"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "Looking for brand assets?"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-ink/75 leading-relaxed",
							children: "Download our media kit containing official logo files, vector graphics, founder biographies, high-resolution forecourt photographs, and brand color guidelines."
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [{
							title: "Official Logos Kit",
							desc: "SVG & PNG formats, light/dark versions.",
							size: "4.2 MB",
							icon: Image
						}, {
							title: "Press Factsheet",
							desc: "A 2-page PDF summarizing our mission and specs.",
							size: "1.1 MB",
							icon: FileText
						}].map((kit, i) => /* @__PURE__ */ jsxs("div", {
							className: "p-6 rounded-2xl border border-line bg-card flex flex-col justify-between h-full",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-lg bg-grouse/10 text-grouse",
									children: /* @__PURE__ */ jsx(kit.icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "font-display font-semibold text-base text-ink mt-4",
									children: kit.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-ink/60 mt-1 leading-relaxed",
									children: kit.desc
								})
							] }), /* @__PURE__ */ jsxs("div", {
								className: "mt-6 pt-4 border-t border-line flex items-center justify-between",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-mono text-ink/50",
									children: kit.size
								}), /* @__PURE__ */ jsxs("a", {
									href: "#",
									className: "flex items-center gap-1.5 text-xs font-semibold text-grouse hover:underline",
									children: [/* @__PURE__ */ jsx(Download, { className: "h-3.5 w-3.5" }), " Download"]
								})]
							})]
						}, i))
					})]
				})
			})
		})
	] });
}
//#endregion
export { PressPage as component };
