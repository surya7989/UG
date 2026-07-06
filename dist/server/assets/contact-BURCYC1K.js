import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { ArrowRight, Building2, HelpCircle, Mail, MessageCircle, MessageSquare } from "lucide-react";
//#region src/routes/contact.tsx?tsr-split=component
var faqList = [
	{
		q: "How do I claim my petrol station?",
		a: "If you are an operator or franchisee, please visit our Forecourts page and click 'Talk to the team', or email sites@urbangrouse.co. We'll set up your dashboard within 24 hours."
	},
	{
		q: "Is there a status API available?",
		a: "Yes! We offer API access for fleet networks, navigation apps, and fuel card companies. See our Status API page for authentication details and endpoint schemas."
	},
	{
		q: "How are driver reports verified?",
		a: "Every report is processed by our Trust Engine, which cross-references driver history, GPS proximity, timestamps, and reviews from nearby drivers to prevent spam."
	}
];
function ContactPage() {
	const [sent, setSent] = useState(false);
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Contact",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Talk to a human. No bots." }),
			subtitle: "Drivers, forecourt operators, and journalists all land in the same inbox. Usually a reply the same day."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1fr_1.2fr] md:px-8",
				children: [/* @__PURE__ */ jsx("div", {
					className: "space-y-5",
					children: [
						{
							icon: Mail,
							t: "Drivers",
							c: "hello@urbangrouse.co"
						},
						{
							icon: Building2,
							t: "Forecourt owners",
							c: "sites@urbangrouse.co"
						},
						{
							icon: MessageSquare,
							t: "Press",
							c: "press@urbangrouse.co"
						}
					].map((r, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							x: -20
						},
						whileInView: {
							opacity: 1,
							x: 0
						},
						viewport: { once: true },
						transition: {
							duration: .5,
							delay: i * .08
						},
						className: "flex items-start gap-4 rounded-2xl border border-line bg-card p-5",
						children: [/* @__PURE__ */ jsx("div", {
							className: "flex h-11 w-11 items-center justify-center rounded-xl bg-signal text-ink",
							children: /* @__PURE__ */ jsx(r.icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "font-display font-bold",
							children: r.t
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-1 text-sm text-ink/70",
							children: r.c
						})] })]
					}, r.t))
				}), /* @__PURE__ */ jsx(motion.form, {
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
					onSubmit: (e) => {
						e.preventDefault();
						setSent(true);
					},
					className: "rounded-3xl border border-line bg-card p-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid gap-4",
						children: [
							/* @__PURE__ */ jsxs("label", {
								className: "text-sm",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: "Name"
								}), /* @__PURE__ */ jsx("input", {
									required: true,
									className: "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3",
									placeholder: "Jane Driver"
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "text-sm",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: "Email"
								}), /* @__PURE__ */ jsx("input", {
									required: true,
									type: "email",
									className: "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3",
									placeholder: "jane@example.com"
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "text-sm",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: "Message"
								}), /* @__PURE__ */ jsx("textarea", {
									required: true,
									rows: 5,
									className: "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3",
									placeholder: "How can we help?"
								})]
							}),
							/* @__PURE__ */ jsx("button", {
								className: "mt-2 inline-flex items-center justify-center rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground",
								children: sent ? "Thanks — we'll reply soon." : "Send message"
							})
						]
					})
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl px-5 md:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-8 md:grid-cols-2",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Connect with us"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "Join the driver community online."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-ink/75 leading-relaxed",
							children: "Stay updated with release notes, report guidelines, and features requests. Talk directly to our product designers and founders."
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "flex flex-col gap-4",
						children: [{
							title: "Join our Discord Server",
							desc: "Chat with fellow road warriors, report bugs, suggest features.",
							icon: MessageCircle,
							link: "#"
						}, {
							title: "Follow on Twitter / X",
							desc: "Real-time updates, uptime milestones, and developer updates.",
							icon: HelpCircle,
							link: "#"
						}].map((c, idx) => /* @__PURE__ */ jsxs("a", {
							href: c.link,
							className: "flex items-center gap-4 p-5 rounded-2xl border border-line bg-paper hover:bg-signal/15 transition-colors",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-grouse text-grouse-foreground",
									children: /* @__PURE__ */ jsx(c.icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "font-display font-semibold text-base",
									children: c.title
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-ink/60 mt-0.5",
									children: c.desc
								})] }),
								/* @__PURE__ */ jsx(ArrowRight, { className: "ml-auto h-4 w-4 text-ink/40" })
							]
						}, idx))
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
						children: "Need quick answers?"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Frequently Asked Questions"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-6 md:grid-cols-3",
					children: faqList.map((faq, i) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-line bg-card p-6",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-display font-bold text-lg leading-snug text-ink",
							children: faq.q
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm text-ink/70 leading-relaxed",
							children: faq.a
						})]
					}, i))
				})]
			})
		})
	] });
}
//#endregion
export { ContactPage as component };
