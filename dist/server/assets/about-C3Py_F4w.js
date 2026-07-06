import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { useCallback, useEffect, useRef } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Shield, Users, Zap } from "lucide-react";
//#region src/routes/about.tsx?tsr-split=component
var milestones = [
	{
		y: "2023",
		t: "The 3am car wash queue",
		c: "Two founders queue at a broken jet wash in Slough. There has to be a better way, we say."
	},
	{
		y: "2024",
		t: "First 12 forecourts",
		c: "A prototype WhatsApp bot with staff on 12 sites in Reading and Bracknell. Reports arrive in seconds."
	},
	{
		y: "2025",
		t: "1,000 drivers strong",
		c: "Beta app ships. Drivers self-report. The map starts to breathe."
	},
	{
		y: "2026",
		t: "National coverage",
		c: "8,000+ UK forecourts on the live board. And counting."
	}
];
function useTiltEffect(ref, intensity = 8) {
	const rotateX = useMotionValue(0);
	const rotateY = useMotionValue(0);
	const glowX = useMotionValue(50);
	const glowY = useMotionValue(50);
	const handleMouse = useCallback((e) => {
		if (!ref.current) return;
		const rect = ref.current.getBoundingClientRect();
		const cx = rect.left + rect.width / 2;
		const cy = rect.top + rect.height / 2;
		const dx = (e.clientX - cx) / rect.width;
		const dy = (e.clientY - cy) / rect.height;
		rotateY.set(dx * intensity);
		rotateX.set(-dy * intensity);
		glowX.set(50 + dx * 30);
		glowY.set(50 + dy * 30);
	}, [
		ref,
		intensity,
		rotateX,
		rotateY,
		glowX,
		glowY
	]);
	const handleLeave = useCallback(() => {
		animate(rotateX, 0, {
			type: "spring",
			stiffness: 200,
			damping: 20
		});
		animate(rotateY, 0, {
			type: "spring",
			stiffness: 200,
			damping: 20
		});
		animate(glowX, 50, {
			type: "spring",
			stiffness: 200,
			damping: 20
		});
		animate(glowY, 50, {
			type: "spring",
			stiffness: 200,
			damping: 20
		});
	}, [
		rotateX,
		rotateY,
		glowX,
		glowY
	]);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		el.addEventListener("mousemove", handleMouse);
		el.addEventListener("mouseleave", handleLeave);
		return () => {
			el.removeEventListener("mousemove", handleMouse);
			el.removeEventListener("mouseleave", handleLeave);
		};
	}, [
		ref,
		handleMouse,
		handleLeave
	]);
	return {
		rotateX,
		rotateY,
		glowX,
		glowY
	};
}
function TiltCard({ children, className = "", intensity = 8, glare = false }) {
	const ref = useRef(null);
	const { rotateX, rotateY, glowX, glowY } = useTiltEffect(ref, intensity);
	const glareStyle = glare ? { background: useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.08), transparent 60%)` } : {};
	return /* @__PURE__ */ jsxs(motion.div, {
		ref,
		style: {
			rotateX,
			rotateY,
			transformStyle: "preserve-3d",
			perspective: 1200
		},
		className: `relative ${className}`,
		children: [children, glare && /* @__PURE__ */ jsx(motion.div, {
			className: "pointer-events-none absolute inset-0 rounded-[inherit]",
			style: glareStyle
		})]
	});
}
var values = [
	{
		icon: Shield,
		title: "Radical Honesty",
		copy: "If a utility is out of order, we say so immediately. We don't sugarcoat statuses for corporate partnerships."
	},
	{
		icon: Users,
		title: "Driver Empowerment",
		copy: "We put information back into the hands of the driver. Together, our community saves hours and fuel."
	},
	{
		icon: Zap,
		title: "Speed of Truth",
		copy: "Our real-time engine synchronises reports in 5 seconds. Stale data is as bad as wrong data."
	}
];
var team = [
	{
		name: "Sreeharsha Muttamatam",
		role: "Founder & CEO",
		bio: "Passionate about building utility maps that actually solve everyday driver frustration.",
		avatar: "SM"
	},
	{
		name: "Jane Driver",
		role: "Co-Founder & CTO",
		bio: "Ex-mapping engineer who loves optimizing spatial search and real-time community pipelines.",
		avatar: "JD"
	},
	{
		name: "David Forecourt",
		role: "Head of Operations",
		bio: "Keeps site operators and staff aligned, making quick-reporting a breeze nationwide.",
		avatar: "DF"
	}
];
function AboutPage() {
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			eyebrow: "Our story",
			title: /* @__PURE__ */ jsx(Fragment, { children: "Built by people who queue for petrol too." }),
			subtitle: "Urban Grouse started at a broken jet wash. It's now a live map of every utility on every UK forecourt."
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-4xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsx("div", {
					className: "eyebrow mb-8 text-center",
					children: "Our Timeline"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "relative space-y-12",
					children: [
						/* @__PURE__ */ jsx("div", { className: "absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-line md:block" }),
						/* @__PURE__ */ jsx(motion.div, {
							initial: { scaleY: 0 },
							whileInView: { scaleY: 1 },
							viewport: { once: true },
							transition: {
								duration: 1.6,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							style: { transformOrigin: "top" },
							className: "absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-grouse md:block"
						}),
						milestones.map((m, i) => /* @__PURE__ */ jsxs(motion.li, {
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
								duration: .55,
								delay: i * .08
							},
							className: "relative flex gap-6",
							children: [/* @__PURE__ */ jsx("div", { className: "relative z-10 mt-2 h-4 w-4 shrink-0 rounded-full bg-grouse ring-4 ring-paper" }), /* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("div", {
									className: "font-mono text-xs uppercase tracking-widest text-grouse",
									children: m.y
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-1 font-display text-2xl font-bold",
									children: m.t
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 max-w-xl text-ink/70",
									children: m.c
								})
							] })]
						}, m.y))
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-card py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Our Core Values"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-3xl font-bold md:text-4xl",
							children: "What keeps the map true."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-4 max-w-xl text-sm text-ink/60",
							children: "We guide our decisions, our updates, and our product features by a simple set of rules."
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-6 md:grid-cols-3",
					children: values.map((v, i) => /* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							y: 30
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: {
							duration: .6,
							delay: i * .08
						},
						children: /* @__PURE__ */ jsx(TiltCard, {
							intensity: 6,
							glare: true,
							className: "h-full",
							children: /* @__PURE__ */ jsxs("div", {
								className: "h-full rounded-2xl border border-line bg-paper p-6 transition-shadow hover:shadow-lg",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "flex h-11 w-11 items-center justify-center rounded-lg bg-grouse/10 text-grouse",
										children: /* @__PURE__ */ jsx(v.icon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "mt-5 font-display text-xl font-bold",
										children: v.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-2 text-sm leading-relaxed text-ink/75",
										children: v.copy
									})
								]
							})
						})
					}, v.title))
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "border-t border-line bg-paper py-20",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-5 md:px-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "The Team"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-3xl font-bold md:text-4xl",
						children: "Meet the truth-tellers."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: team.map((t, i) => /* @__PURE__ */ jsx(motion.div, {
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
						children: /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink font-display text-lg font-bold",
								children: t.avatar
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-4 font-display text-lg font-bold",
								children: t.name
							}),
							/* @__PURE__ */ jsx("div", {
								className: "text-xs font-mono uppercase tracking-wider text-grouse",
								children: t.role
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-sm text-ink/70 leading-relaxed",
								children: t.bio
							})
						] })
					}, t.name))
				})]
			})
		})
	] });
}
//#endregion
export { AboutPage as component };
