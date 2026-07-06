import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { Apple, Smartphone, Star, Zap } from "lucide-react";
//#region src/routes/get-app.tsx?tsr-split=component
var steps = [
	{
		step: "01",
		t: "Download the App",
		d: "Click the iOS or Android download button to install from your app store."
	},
	{
		step: "02",
		t: "Set Saved Stations",
		d: "Save your regular commuting routes and fuel stations to your watchlist."
	},
	{
		step: "03",
		t: "Enable Smart Notifications",
		d: "Get alerts before you drive if a saved station has an out-of-order utility."
	}
];
var testimonials = [
	{
		name: "Sarah G.",
		loc: "Reading",
		rating: 5,
		text: "Saves me making pointless detours just to find a broken car wash. Absolutely essential for my weekly cleanup."
	},
	{
		name: "Mark K.",
		loc: "Slough",
		rating: 5,
		text: "No more gambling on petrol station toilets when driving with the kids. Simple, reliable, and well worth the small fee."
	},
	{
		name: "Elena R.",
		loc: "Bracknell",
		rating: 5,
		text: "I commute 40 miles daily. The route alerts about broken air pumps have already saved me twice this month."
	}
];
function GetAppPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Get the app",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Pocket-sized honesty for every fill-up." }),
			subtitle: "Free to start, £1.49/mo for unlimited live checks. Cancel any time from the app."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-2",
					children: [{
						icon: Apple,
						t: "Download for iPhone",
						s: "iOS 16 and up · 34 MB"
					}, {
						icon: Smartphone,
						t: "Get on Android",
						s: "Android 10 and up · 28 MB"
					}].map((c, i) => /* @__PURE__ */ jsxs(motion.a, {
						href: "#",
						initial: {
							opacity: 0,
							y: 24
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: {
							duration: .55,
							delay: i * .1
						},
						whileHover: { y: -4 },
						className: "group flex items-center gap-5 rounded-3xl bg-ink p-8 text-ink-foreground shadow-xl",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-signal text-ink",
								children: /* @__PURE__ */ jsx(c.icon, { className: "h-7 w-7" })
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "font-display text-xl font-bold",
								children: c.t
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-1 text-sm text-ink-foreground/60",
								children: c.s
							})] }),
							/* @__PURE__ */ jsx(Zap, { className: "ml-auto h-5 w-5 text-signal transition-transform group-hover:rotate-12" })
						]
					}, c.t))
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
						children: "Quick Setup"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Three steps to a smarter commute."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: steps.map((s, i) => /* @__PURE__ */ jsxs(motion.div, {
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
							delay: i * .08
						},
						className: "p-6 rounded-2xl border border-line bg-paper",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "font-mono text-sm text-grouse font-bold",
								children: ["Step ", s.step]
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display text-lg font-bold mt-2 text-ink",
								children: s.t
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm text-ink/70 mt-2 leading-relaxed",
								children: s.d
							})
						]
					}, i))
				})]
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
						children: "Driver Stories"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "What other drivers are saying."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: testimonials.map((t, i) => /* @__PURE__ */ jsxs(motion.div, {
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
						className: "rounded-2xl border border-line bg-card p-6 flex flex-col justify-between",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "flex gap-1",
							children: [...Array(t.rating)].map((_, idx) => /* @__PURE__ */ jsx(Star, { className: "h-4 w-4 fill-signal text-signal" }, idx))
						}), /* @__PURE__ */ jsxs("p", {
							className: "mt-4 text-sm italic text-ink/80 leading-relaxed",
							children: [
								"\"",
								t.text,
								"\""
							]
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "mt-4 pt-4 border-t border-line flex items-center justify-between",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-display font-semibold text-sm text-ink",
								children: t.name
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs font-mono text-grouse",
								children: t.loc
							})]
						})]
					}, i))
				})]
			})
		})
	] });
}
//#endregion
export { GetAppPage as component };
