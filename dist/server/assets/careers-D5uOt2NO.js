import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-Bx5K-3-z.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { ArrowUpRight, Coffee, Heart, Laptop, Wifi } from "lucide-react";
//#region src/routes/careers.tsx?tsr-split=component
var roles = [
	{
		title: "Senior Product Engineer",
		loc: "London / Remote-UK",
		team: "Product"
	},
	{
		title: "Forecourt Success Manager",
		loc: "Field · UK South",
		team: "Operations"
	},
	{
		title: "iOS Engineer",
		loc: "London / Remote-UK",
		team: "Mobile"
	},
	{
		title: "Data Scientist — Reliability",
		loc: "London",
		team: "Data"
	}
];
var perks = [
	{
		icon: Laptop,
		title: "Remote-First Setup",
		copy: "Work from anywhere in the UK. We provide a £2,000 workspace stipend to get you set up with a premium desk and chair."
	},
	{
		icon: Heart,
		title: "Wellness & Health",
		copy: "Comprehensive private health care, mental health support sessions, and a monthly fitness allowance."
	},
	{
		icon: Wifi,
		title: "Internet & Learning",
		copy: "We cover your home broadband expenses and offer a yearly £1,500 budget for books, courses, and conferences."
	},
	{
		icon: Coffee,
		title: "London Hub Access",
		copy: "Need a change of scenery? Access our creative hub in central London with free lunch, coffee, and collaboration zones."
	}
];
var faqs = [
	{
		q: "Are these roles open to candidates outside the UK?",
		a: "At present, our roles are only open to candidates residing in the UK as we require occasional alignment sessions in our London office."
	},
	{
		q: "What is your remote working pattern?",
		a: "We are remote-first but not remote-only. Most teams work remotely 4 days a week and gather in the London hub one day a week for collaborative brainstorming."
	},
	{
		q: "How does the interview process work?",
		a: "Typically, it consists of a 30-minute initial call, a 60-minute technical review or portfolio walkthrough, and a final 2-hour interview loop focusing on values alignment and pair programming."
	}
];
function CareersPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Careers",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Small team. Real drivers. Loud impact." }),
			subtitle: "We're a dozen people making the daily petrol stop honest again. If that lights you up, keep reading."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Open roles"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Come build the live map."
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "mt-10 overflow-hidden rounded-2xl border border-line bg-card",
						children: roles.map((r, i) => /* @__PURE__ */ jsxs(motion.li, {
							initial: {
								opacity: 0,
								x: -20
							},
							whileInView: {
								opacity: 1,
								x: 0
							},
							viewport: {
								once: true,
								margin: "-40px"
							},
							transition: {
								duration: .4,
								delay: i * .06
							},
							className: "group flex items-center justify-between border-b border-line px-6 py-5 last:border-b-0 transition-colors hover:bg-signal/20",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "font-display text-lg font-bold",
								children: r.title
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-1 text-xs text-ink/60",
								children: [
									r.team,
									" · ",
									r.loc
								]
							})] }), /* @__PURE__ */ jsxs("a", {
								href: "#",
								className: "inline-flex items-center gap-1 text-sm font-semibold text-grouse",
								children: ["Apply", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })]
							})]
						}, r.title))
					})
				]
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
						children: "Perks & Benefits"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Everything you need to do your best work."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 sm:grid-cols-2",
					children: perks.map((p, i) => /* @__PURE__ */ jsxs(motion.div, {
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
							delay: i * .06
						},
						className: "rounded-2xl border border-line bg-paper p-6",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex h-11 w-11 items-center justify-center rounded-xl bg-grouse/10 text-grouse",
								children: /* @__PURE__ */ jsx(p.icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-4 font-display text-lg font-bold",
								children: p.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-ink/70 leading-relaxed",
								children: p.copy
							})
						]
					}, p.title))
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
						children: "Questions about joining us?"
					})]
				}), /* @__PURE__ */ jsx(Accordion, {
					type: "single",
					collapsible: true,
					className: "w-full",
					children: faqs.map((faq, idx) => /* @__PURE__ */ jsxs(AccordionItem, {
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
export { CareersPage as component };
