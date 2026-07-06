import { n as Nav, t as Footer } from "./Footer-BYjgIP3N.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Car, Check, CheckCircle2, Coffee, CreditCard, Droplets, Locate, MapPin, Search, Shield, Smartphone, Sparkles, Toilet, Wind, X, Zap } from "lucide-react";
//#region src/routes/index.tsx?tsr-split=component
function useTiltEffect(ref, intensity = 10) {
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
function useMouseParallax(intensity = 3) {
	const rotateX = useMotionValue(0);
	const rotateY = useMotionValue(0);
	useEffect(() => {
		const onMove = (e) => {
			const x = (e.clientX / window.innerWidth - .5) * 2;
			const y = (e.clientY / window.innerHeight - .5) * 2;
			rotateX.set(y * -intensity);
			rotateY.set(x * intensity);
		};
		window.addEventListener("mousemove", onMove);
		return () => window.removeEventListener("mousemove", onMove);
	}, [
		rotateX,
		rotateY,
		intensity
	]);
	return {
		rotateX,
		rotateY
	};
}
function Counter({ to, prefix = "", suffix = "" }) {
	const ref = useRef(null);
	const mv = useMotionValue(0);
	const inView = useInView(ref, {
		once: true,
		margin: "-40px"
	});
	const decimals = to % 1 === 0 ? 0 : 2;
	useEffect(() => {
		if (!inView) return;
		const c = animate(mv, to, {
			duration: 1.6,
			ease: [
				.22,
				1,
				.36,
				1
			]
		});
		const un = mv.on("change", (v) => {
			if (ref.current) {
				const n = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
				ref.current.textContent = `${prefix}${n}${suffix}`;
			}
		});
		return () => {
			c.stop();
			un();
		};
	}, [
		inView,
		to,
		mv,
		prefix,
		suffix,
		decimals
	]);
	return /* @__PURE__ */ jsx("span", {
		ref,
		children: `${prefix}${decimals ? 0 .toFixed(decimals) : 0}${suffix}`
	});
}
function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 24,
		restDelta: .001
	});
	return /* @__PURE__ */ jsx(motion.div, {
		style: { scaleX },
		className: "fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-signal"
	});
}
var statusMap = {
	working: {
		label: "Working",
		dot: "bg-grouse",
		text: "text-grouse",
		bg: "bg-status-working-bg"
	},
	busy: {
		label: "Busy",
		dot: "bg-status-busy",
		text: "text-status-busy",
		bg: "bg-status-busy-bg"
	},
	out: {
		label: "Out of order",
		dot: "bg-alert",
		text: "text-alert",
		bg: "bg-status-out-bg"
	}
};
var stations = [
	{
		code: "SH-01",
		name: "Shell · Overton Road",
		ago: "4 min ago",
		utilities: [
			"working",
			"working",
			"working",
			"working",
			"busy"
		]
	},
	{
		code: "BP-14",
		name: "BP · Broadway Services",
		ago: "1.3 mi away",
		utilities: [
			"out",
			"working",
			"working",
			"working",
			"working"
		]
	},
	{
		code: "TE-07",
		name: "Tesco · Aldermoor",
		ago: "1.8 mi away",
		utilities: [
			"working",
			"out",
			"working",
			"out",
			"working"
		]
	},
	{
		code: "ES-22",
		name: "Esso · Kingsway",
		ago: "2.3 mi away",
		utilities: [
			"working",
			"working",
			"working",
			"working",
			"working"
		]
	}
];
function StatusPill({ status, ago }) {
	const s = statusMap[status];
	return /* @__PURE__ */ jsxs("span", {
		className: `inline-flex items-center gap-1.5 rounded-full ${s.bg} px-2.5 py-1 text-xs font-semibold ${s.text}`,
		children: [
			/* @__PURE__ */ jsx("span", { className: `h-1.5 w-1.5 rounded-full ${s.dot}` }),
			s.label,
			ago && /* @__PURE__ */ jsxs("span", {
				className: "font-mono font-normal opacity-70",
				children: ["· ", ago]
			})
		]
	});
}
function LiveBoard() {
	const [tick, setTick] = useState(0);
	const reduce = useReducedMotion();
	useEffect(() => {
		if (reduce) return;
		const id = setInterval(() => setTick((t) => t + 1), 2200);
		return () => clearInterval(id);
	}, [reduce]);
	return /* @__PURE__ */ jsxs("div", {
		className: "relative rounded-2xl bg-ink p-5 text-ink-foreground shadow-2xl md:p-6",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-foreground/70",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ jsx(motion.span, {
					className: "h-2 w-2 rounded-full bg-signal",
					animate: reduce ? {} : { opacity: [
						1,
						.3,
						1
					] },
					transition: {
						duration: 1.6,
						repeat: Infinity
					}
				}), "Live now · A4/4 corridor"]
			}), /* @__PURE__ */ jsx("span", { children: "updated 00:41" })]
		}), /* @__PURE__ */ jsx("div", {
			className: "space-y-2.5",
			children: stations.map((st, i) => /* @__PURE__ */ jsxs(motion.div, {
				initial: {
					opacity: 0,
					x: -12
				},
				whileInView: {
					opacity: 1,
					x: 0
				},
				viewport: { once: true },
				transition: {
					delay: i * .08,
					duration: .5,
					ease: "easeOut"
				},
				className: "flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-3 ring-1 ring-white/5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("span", {
						className: "rounded-md bg-white/10 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider",
						children: st.code
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "text-sm font-semibold",
						children: st.name
					}), /* @__PURE__ */ jsx("div", {
						className: "font-mono text-[11px] text-ink-foreground/60",
						children: st.ago
					})] })]
				}), /* @__PURE__ */ jsx("div", {
					className: "flex items-center gap-1.5",
					children: st.utilities.map((u, j) => {
						const s = statusMap[u];
						const jitter = (tick + i * 7 + j) % 11 === 0 && u === "working";
						return /* @__PURE__ */ jsx(motion.span, {
							className: `h-2.5 w-2.5 rounded-full ${s.dot}`,
							animate: jitter && !reduce ? { scale: [
								1,
								1.6,
								1
							] } : {},
							transition: { duration: .7 }
						}, j);
					})
				})]
			}, st.code))
		})]
	});
}
var fadeUp = {
	hidden: {
		opacity: 0,
		y: 16
	},
	show: (i = 0) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: i * .08,
			duration: .6,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	})
};
function Hero() {
	const heroRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"]
	});
	const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
	const heroScale = useTransform(scrollYProgress, [0, 1], [1, .92]);
	const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(3);
	return /* @__PURE__ */ jsxs("section", {
		ref: heroRef,
		className: "relative overflow-hidden",
		children: [/* @__PURE__ */ jsx(motion.div, {
			className: "pointer-events-none absolute -inset-40 bg-gradient-radial from-grouse/8 via-transparent to-transparent",
			style: {
				rotateX: bgRX,
				rotateY: bgRY,
				translateZ: -200
			},
			"aria-hidden": true
		}), /* @__PURE__ */ jsx(motion.div, {
			style: {
				y: heroY,
				scale: heroScale
			},
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:grid-cols-2 md:gap-10 md:px-8 md:pb-24 md:pt-20",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(motion.div, {
						variants: fadeUp,
						initial: "hidden",
						animate: "show",
						custom: 0,
						className: "eyebrow",
						children: "Live forecourt status · UK"
					}),
					/* @__PURE__ */ jsxs(motion.h1, {
						variants: fadeUp,
						initial: "hidden",
						animate: "show",
						custom: 1,
						className: "mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl",
						children: [
							"Know before",
							/* @__PURE__ */ jsx("br", {}),
							"you go."
						]
					}),
					/* @__PURE__ */ jsx(motion.p, {
						variants: fadeUp,
						initial: "hidden",
						animate: "show",
						custom: 2,
						className: "mt-5 max-w-md text-base leading-relaxed text-ink/70",
						children: "Urban Grouse shows you which nearby petrol station utilities — car washes, toilets, air machines, ATMs and coffee — are actually working right now. Check before you drive — and save your time and fuel."
					}),
					/* @__PURE__ */ jsxs(motion.div, {
						variants: fadeUp,
						initial: "hidden",
						animate: "show",
						custom: 3,
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "#get",
							className: "group inline-flex items-center gap-2 rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground shadow-lg shadow-grouse/20 transition hover:opacity-90",
							children: [/* @__PURE__ */ jsx(Zap, { className: "h-4 w-4 fill-signal text-signal transition group-hover:rotate-12" }), "Get the app — £1.49/mo"]
						}), /* @__PURE__ */ jsx("a", {
							href: "#how",
							className: "inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/40",
							children: "See how it works"
						})]
					}),
					/* @__PURE__ */ jsx(motion.div, {
						variants: fadeUp,
						initial: "hidden",
						animate: "show",
						custom: 4,
						className: "mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6",
						children: [
							{
								n: /* @__PURE__ */ jsx(Counter, { to: 8380 }),
								l: "UK forecourts tracked"
							},
							{
								n: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Counter, { to: 5 }), "s"] }),
								l: "Live tile refresh"
							},
							{
								n: /* @__PURE__ */ jsx(Counter, {
									to: 1.49,
									prefix: "£"
								}),
								l: "Per month, cancel anytime"
							}
						].map((s, i) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: s.n
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-1 text-xs leading-snug text-ink/60",
							children: s.l
						})] }, i))
					})
				] }), /* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						y: 24
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .8,
						delay: .2,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "relative md:pt-6",
					children: /* @__PURE__ */ jsxs(TiltCard, {
						intensity: 6,
						glare: true,
						children: [/* @__PURE__ */ jsx("div", {
							className: "absolute -inset-4 -z-10 rounded-3xl bg-signal/40 blur-2xl",
							"aria-hidden": true
						}), /* @__PURE__ */ jsx(LiveBoard, {})]
					})
				})]
			})
		})]
	});
}
function StoryParagraph({ icon: Icon, title, children, index, color = "bg-grouse" }) {
	const ref = useRef(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-80px"
	});
	const { scrollYProgress: p } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const depthZ = useTransform(p, [
		0,
		.5,
		1
	], [
		60,
		0,
		-60
	]);
	const depthRotate = useTransform(p, [
		0,
		.5,
		1
	], [
		8,
		0,
		-8
	]);
	const depthScale = useTransform(p, [
		0,
		.5,
		1
	], [
		.9,
		1,
		.9
	]);
	return /* @__PURE__ */ jsx(motion.div, {
		ref,
		initial: {
			opacity: 0,
			y: 40
		},
		animate: inView ? {
			opacity: 1,
			y: 0
		} : {},
		transition: {
			duration: .7,
			delay: index * .15,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		style: {
			z: depthZ,
			rotateX: depthRotate,
			scale: depthScale,
			transformStyle: "preserve-3d",
			perspective: 1e3
		},
		className: "relative mx-auto max-w-3xl",
		children: /* @__PURE__ */ jsxs("div", {
			className: "rounded-2xl border border-line bg-card p-6 shadow-lg md:p-8",
			children: [/* @__PURE__ */ jsx("div", {
				className: "absolute -left-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-signal shadow-lg",
				children: /* @__PURE__ */ jsx("span", {
					className: "font-mono text-xs font-bold",
					children: index
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-start gap-4",
				children: [/* @__PURE__ */ jsx("div", {
					className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color}/10`,
					children: /* @__PURE__ */ jsx(Icon, {
						className: `h-6 w-6`,
						strokeWidth: 1.5
					})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "font-display text-lg font-bold",
					children: title
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-2 text-sm leading-relaxed text-ink/70",
					children
				})] })]
			})]
		})
	});
}
function StoryJourney() {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const rotateX = useTransform(scrollYProgress, [
		0,
		.5,
		1
	], [
		8,
		0,
		-8
	]);
	const scale = useTransform(scrollYProgress, [
		0,
		.5,
		1
	], [
		.95,
		1,
		.95
	]);
	const y = useTransform(scrollYProgress, [
		0,
		.5,
		1
	], [
		40,
		0,
		-40
	]);
	useRef(null);
	const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(4);
	return /* @__PURE__ */ jsxs("section", {
		ref,
		className: "relative overflow-hidden bg-gradient-to-b from-paper via-ink/[0.03] to-paper py-28 md:py-36",
		children: [/* @__PURE__ */ jsxs(motion.div, {
			className: "pointer-events-none absolute inset-0",
			style: {
				perspective: 1200,
				rotateX: bgRX,
				rotateY: bgRY
			},
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					className: "absolute left-1/3 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-grouse/[0.06] blur-3xl",
					style: { z: useTransform(scrollYProgress, [
						0,
						.5,
						1
					], [
						-100,
						0,
						-100
					]) }
				}),
				/* @__PURE__ */ jsx(motion.div, {
					className: "absolute right-1/4 top-2/3 h-96 w-96 rounded-full bg-signal/[0.05] blur-3xl",
					style: { z: useTransform(scrollYProgress, [
						0,
						.5,
						1
					], [
						80,
						0,
						80
					]) }
				}),
				/* @__PURE__ */ jsx(motion.div, {
					className: "absolute bottom-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-grouse/[0.03] blur-3xl",
					style: { z: useTransform(scrollYProgress, [
						0,
						.5,
						1
					], [
						-60,
						0,
						-60
					]) }
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "relative mx-auto max-w-7xl px-5 md:px-8",
			children: /* @__PURE__ */ jsxs(motion.div, {
				style: {
					rotateX,
					scale,
					y
				},
				className: "space-y-20",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "text-center",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "A real story"
							}),
							/* @__PURE__ */ jsxs(motion.h2, {
								initial: {
									opacity: 0,
									y: 16
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: { duration: .6 },
								className: "mt-4 font-display text-4xl font-bold leading-tight md:text-5xl",
								children: [
									"Your car is filthy. You need a jet wash.",
									/* @__PURE__ */ jsx("br", {}),
									/* @__PURE__ */ jsx("span", {
										className: "text-grouse",
										children: "Which station has one working?"
									})
								]
							}),
							/* @__PURE__ */ jsx(motion.p, {
								initial: { opacity: 0 },
								whileInView: { opacity: 1 },
								viewport: { once: true },
								transition: {
									delay: .3,
									duration: .6
								},
								className: "mx-auto mt-4 max-w-xl text-base text-ink/60",
								children: "You've been meaning to clean the car for weeks. The next petrol station has a jet wash — but will it actually be working when you get there?"
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-10",
						children: [
							/* @__PURE__ */ jsxs(StoryParagraph, {
								icon: Car,
								title: "You pull into the first station",
								index: 1,
								color: "bg-blue-500",
								children: [
									"You spot a BP garage with a jet wash sign. You pull in, queue for 5 minutes, and realise the jet wash is",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-alert",
										children: "out of order"
									}),
									" — with a faded \"broken since Tuesday\" sticker. You've just wasted 10 minutes and half a litre of fuel."
								]
							}),
							/* @__PURE__ */ jsxs(StoryParagraph, {
								icon: Smartphone,
								title: "Next time, you check first",
								index: 2,
								color: "bg-grouse",
								children: [
									"Before you leave, you open Urban Grouse. It shows 4 stations nearby with live status dots: green for working, red for out of order, amber for busy. You can see",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-grouse",
										children: "car wash"
									}),
									", toilets, air machine, ATM, and coffee — all on one screen."
								]
							}),
							/* @__PURE__ */ jsxs(StoryParagraph, {
								icon: Locate,
								title: "Find the one with a working jet wash",
								index: 3,
								color: "bg-signal",
								children: [
									"The Shell station shows",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-grouse",
										children: "green"
									}),
									" on car wash — confirmed working 2 minutes ago by another driver. The Tesco one shows red. One tap and you get directions to Shell. You know, before you go."
								]
							}),
							/* @__PURE__ */ jsxs(StoryParagraph, {
								icon: CheckCircle2,
								title: "Wash done. Map updated.",
								index: 4,
								color: "bg-grouse",
								children: ["You pull in, the jet wash works perfectly, and you tap \"confirmed working\" in the app. The next driver looking for a car wash gets your update instantly.", /* @__PURE__ */ jsx("span", {
									className: "mt-2 block font-semibold text-grouse/80",
									children: "No guessing. No wasted exits. Just honest, real-time info from people already on the road."
								})]
							})
						]
					}),
					/* @__PURE__ */ jsx(motion.div, {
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
						className: "text-center",
						children: /* @__PURE__ */ jsxs("div", {
							className: "mx-auto inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-ink px-6 py-2 text-sm text-ink-foreground",
							children: [/* @__PURE__ */ jsx(Shield, { className: "h-4 w-4 text-signal" }), "Same for toilets, air machines, ATMs and coffee."]
						})
					})
				]
			})
		})]
	});
}
function HowItWorks() {
	return /* @__PURE__ */ jsx("section", {
		id: "how",
		className: "bg-ink py-20 text-ink-foreground md:py-28",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 md:px-8",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "eyebrow text-signal",
					children: "How it works"
				}),
				/* @__PURE__ */ jsx(motion.h2, {
					initial: {
						opacity: 0,
						y: 16
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: { duration: .6 },
					className: "mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl",
					children: "Three junctions between you and a wasted stop."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-14 grid gap-10 md:grid-cols-3 md:gap-8",
					children: [
						{
							n: "JCT 1",
							title: "Search your route",
							copy: "Open the app and find fuel stations along your journey. See every utility status at a glance — toilets, car wash, air, ATM, coffee."
						},
						{
							n: "JCT 2",
							title: "Check what's live",
							copy: "Each utility has a live status dot: green (working), amber (busy), red (out of order). Confirmed minutes ago by staff or drivers on the road."
						},
						{
							n: "JCT 3",
							title: "Go with confidence",
							copy: "Tap the station that has what you need — and drive straight there. No more wasted exits or unpleasant surprises."
						}
					].map((s, i) => /* @__PURE__ */ jsxs(motion.div, {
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
							margin: "-60px"
						},
						transition: {
							delay: i * .1,
							duration: .6,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "relative border-t border-signal/40 pt-6",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "font-mono text-xs uppercase tracking-widest text-signal",
								children: s.n
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-3 font-display text-xl font-bold",
								children: s.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm leading-relaxed text-ink-foreground/70",
								children: s.copy
							})
						]
					}, s.n))
				})
			]
		})
	});
}
function Utilities() {
	const items = [
		{
			icon: Sparkles,
			name: "Car wash",
			copy: "The #1 thing drivers search for. Know the jet wash works before you queue.",
			status: "working",
			ago: "2 min ago"
		},
		{
			icon: Toilet,
			name: "Toilets",
			copy: "Open or locked? Confirmed by drivers in the last few minutes.",
			status: "working",
			ago: "4 min ago"
		},
		{
			icon: Droplets,
			name: "Screenwash",
			copy: "Top up without the guesswork.",
			status: "working",
			ago: "19 min ago"
		},
		{
			icon: Wind,
			name: "Air machine",
			copy: "Tyre sorted, confirmed every hour.",
			status: "busy",
			ago: "6 min ago"
		},
		{
			icon: CreditCard,
			name: "ATM",
			copy: "Cash out, confirmed working.",
			status: "working",
			ago: "31 min ago"
		},
		{
			icon: Coffee,
			name: "Coffee",
			copy: "Genuine ground machines, live product list.",
			status: "out",
			ago: "1 hr ago"
		}
	];
	return /* @__PURE__ */ jsx("section", {
		id: "drivers",
		className: "bg-paper py-20 md:py-28",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 md:px-8",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "eyebrow",
					children: "Every utility, tracked"
				}),
				/* @__PURE__ */ jsx(motion.h2, {
					initial: {
						opacity: 0,
						y: 16
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { duration: .6 },
					className: "mt-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl",
					children: "Six things worth knowing before you pull in."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: items.map((it, i) => /* @__PURE__ */ jsx(TiltCard, {
						intensity: 6,
						glare: true,
						children: /* @__PURE__ */ jsxs("div", {
							className: "group relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition-shadow hover:shadow-lg",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "mb-8 flex items-start justify-between",
									children: [/* @__PURE__ */ jsx("div", {
										className: `flex h-10 w-10 items-center justify-center rounded-lg ${statusMap[it.status].bg}`,
										children: /* @__PURE__ */ jsx(it.icon, {
											className: `h-5 w-5 ${statusMap[it.status].text}`,
											strokeWidth: 2
										})
									}), /* @__PURE__ */ jsx(StatusPill, { status: it.status })]
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "font-display text-lg font-bold",
									children: it.name
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-ink/60",
									children: it.copy
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-4 font-mono text-[11px] uppercase tracking-wider text-ink/40",
									children: ["confirmed ", it.ago]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100",
									style: { background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%)" }
								})
							]
						})
					}, it.name))
				})
			]
		})
	});
}
function MapPreview() {
	return /* @__PURE__ */ jsx("section", {
		id: "forecourts",
		className: "bg-paper pb-20 md:pb-28",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-5 md:px-8",
			children: /* @__PURE__ */ jsx("div", {
				className: "overflow-hidden rounded-3xl border border-line bg-card",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-0 lg:grid-cols-[380px_1fr]",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "border-b border-line p-5 lg:border-b-0 lg:border-r",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5",
								children: [/* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-ink/50" }), /* @__PURE__ */ jsx("span", {
									className: "text-sm text-ink/50",
									children: "Search town, postcode or station"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-ink-foreground",
									children: "All utilities"
								}), [
									"Toilets",
									"Car wash",
									"Coffee",
									"ATM"
								].map((c) => /* @__PURE__ */ jsx("span", {
									className: "rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink/70",
									children: c
								}, c))]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-4 font-mono text-[11px] uppercase tracking-widest text-ink/50",
								children: "5 stations near Reading, RG1"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-3 space-y-2",
								children: stations.slice(0, 3).map((st, i) => /* @__PURE__ */ jsxs(motion.div, {
									initial: {
										opacity: 0,
										x: -10
									},
									whileInView: {
										opacity: 1,
										x: 0
									},
									viewport: { once: true },
									transition: {
										delay: i * .08,
										duration: .4
									},
									className: "rounded-xl border border-line p-3 transition hover:border-ink/30",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-start justify-between",
										children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
											className: "text-sm font-bold",
											children: st.name
										}), /* @__PURE__ */ jsx("div", {
											className: "text-xs text-ink/50",
											children: "Reading, RG1"
										})] }), /* @__PURE__ */ jsxs("div", {
											className: "text-right font-mono text-[11px]",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "font-semibold",
												children: [
													"0.",
													i + 4,
													" mi"
												]
											}), /* @__PURE__ */ jsxs("div", {
												className: "text-ink/50",
												children: [
													"142.",
													i + 5,
													"p/L"
												]
											})]
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-2 flex gap-1.5",
										children: st.utilities.map((u, j) => /* @__PURE__ */ jsx("span", { className: `h-2 w-2 rounded-full ${statusMap[u].dot}` }, j))
									})]
								}, st.code))
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "relative h-[420px] overflow-hidden bg-[oklch(0.94_0.03_150)]",
						children: [
							/* @__PURE__ */ jsxs("svg", {
								className: "absolute inset-0 h-full w-full",
								viewBox: "0 0 600 420",
								preserveAspectRatio: "none",
								children: [
									/* @__PURE__ */ jsx("path", {
										d: "M -20 120 Q 200 100 620 160",
										stroke: "oklch(0.92 0.02 150)",
										strokeWidth: "34",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M -20 300 Q 250 340 620 280",
										stroke: "oklch(0.92 0.02 150)",
										strokeWidth: "34",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M 180 -20 Q 220 200 200 440",
										stroke: "oklch(0.92 0.02 150)",
										strokeWidth: "34",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M 440 -20 Q 420 200 460 440",
										stroke: "oklch(0.92 0.02 150)",
										strokeWidth: "34",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M -20 120 Q 200 100 620 160",
										stroke: "white",
										strokeWidth: "2",
										strokeDasharray: "10 12",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M -20 300 Q 250 340 620 280",
										stroke: "white",
										strokeWidth: "2",
										strokeDasharray: "10 12",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M 180 -20 Q 220 200 200 440",
										stroke: "white",
										strokeWidth: "2",
										strokeDasharray: "10 12",
										fill: "none"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M 440 -20 Q 420 200 460 440",
										stroke: "white",
										strokeWidth: "2",
										strokeDasharray: "10 12",
										fill: "none"
									})
								]
							}),
							[
								{
									x: "62%",
									y: "22%",
									color: "bg-grouse"
								},
								{
									x: "40%",
									y: "40%",
									color: "bg-grouse"
								},
								{
									x: "56%",
									y: "58%",
									color: "bg-alert"
								},
								{
									x: "36%",
									y: "70%",
									color: "bg-signal"
								},
								{
									x: "72%",
									y: "66%",
									color: "bg-grouse"
								}
							].map((p, i) => /* @__PURE__ */ jsx(motion.div, {
								initial: {
									opacity: 0,
									y: -20,
									scale: .4
								},
								whileInView: {
									opacity: 1,
									y: 0,
									scale: 1
								},
								viewport: { once: true },
								transition: {
									delay: .2 + i * .1,
									type: "spring",
									stiffness: 180,
									damping: 14
								},
								className: "absolute",
								style: {
									left: p.x,
									top: p.y
								},
								children: /* @__PURE__ */ jsxs("div", {
									className: "relative -translate-x-1/2 -translate-y-full",
									children: [/* @__PURE__ */ jsx("div", { className: `h-8 w-8 ${p.color} rounded-full shadow-lg ring-4 ring-white/60` }), /* @__PURE__ */ jsx("div", { className: `mx-auto -mt-1 h-3 w-3 rotate-45 ${p.color}` })]
								})
							}, i)),
							/* @__PURE__ */ jsxs(motion.div, {
								initial: {
									opacity: 0,
									y: 8
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: {
									delay: .9,
									duration: .5
								},
								className: "absolute left-1/2 top-8 -translate-x-1/2 rounded-2xl bg-white px-4 py-3 shadow-xl",
								children: [/* @__PURE__ */ jsx("div", {
									className: "text-sm font-bold",
									children: "Shell · Overton Road"
								}), /* @__PURE__ */ jsx("div", {
									className: "mt-1",
									children: /* @__PURE__ */ jsx(StatusPill, {
										status: "working",
										ago: "4m ago"
									})
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow",
								children: /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-grouse" })
							})
						]
					})]
				})
			})
		})
	});
}
function Pricing() {
	return /* @__PURE__ */ jsx("section", {
		id: "pricing",
		className: "bg-paper pb-24",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-5 md:px-8",
			children: /* @__PURE__ */ jsxs(motion.div, {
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
					margin: "-80px"
				},
				transition: { duration: .6 },
				className: "grid gap-8 overflow-hidden rounded-3xl bg-signal p-8 md:grid-cols-[1.1fr_1fr] md:p-12",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow !text-ink/70",
						children: "Simple pricing"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-4xl font-bold text-ink md:text-5xl",
						children: "Urban Grouse Plus"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-md text-sm leading-relaxed text-ink/70",
						children: "Unlimited live status on every utility, route-mode alerts, and priority coffee reports. Free plan gives you 3 checks a day."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 font-display text-6xl font-bold text-ink md:text-7xl",
						children: ["£1.49", /* @__PURE__ */ jsx("span", {
							className: "ml-2 text-base font-semibold text-ink/60",
							children: "/ month"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-1 text-xs text-ink/60",
						children: "Cancel anytime · no card fees"
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "mt-6 space-y-2",
						children: [
							"Live status on every utility",
							"Route-mode alerts along your drive",
							"Out-of-order warnings before you exit",
							"Free plan gives you 3 checks a day"
						].map((f) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-center gap-2 text-sm text-ink/80",
							children: [/* @__PURE__ */ jsx(Check, {
								className: "h-4 w-4 text-grouse",
								strokeWidth: 3
							}), f]
						}, f))
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#get",
						className: "mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:opacity-90",
						children: "Start for £1.49/mo"
					})
				] }), /* @__PURE__ */ jsx("div", {
					className: "self-center",
					children: /* @__PURE__ */ jsx(LiveBoard, {})
				})]
			})
		})
	});
}
function Reports() {
	return /* @__PURE__ */ jsx("section", {
		className: "bg-paper pb-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 md:px-8",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "eyebrow",
					children: "Recent reports"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-3 font-display text-3xl font-bold md:text-4xl",
					children: "A wave of drivers keeping the map honest."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-8 overflow-hidden rounded-2xl border border-line bg-card",
					children: [
						{
							who: "You",
							verb: "confirmed",
							what: "Car wash working at Shell Overton Road",
							when: "Now",
							ok: true
						},
						{
							who: "Sam R.",
							verb: "confirmed",
							what: "Jet wash working at BP Broadway",
							when: "2 min ago",
							ok: true
						},
						{
							who: "Priya K.",
							verb: "reported",
							what: "Car wash out of order at Tesco",
							when: "12 min ago",
							ok: false
						},
						{
							who: "Site staff",
							verb: "confirmed",
							what: "Car wash busy at Esso Kingsway",
							when: "4 min ago",
							ok: true
						},
						{
							who: "Marcus B.",
							verb: "confirmed",
							what: "Air machine working",
							when: "8 min ago",
							ok: true
						}
					].map((r, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							x: -12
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
							delay: i * .06,
							duration: .4
						},
						className: "flex items-center justify-between border-b border-line px-5 py-4 last:border-b-0",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: `flex h-6 w-6 items-center justify-center rounded-full ${r.ok ? "bg-status-working-bg text-grouse" : "bg-status-out-bg text-alert"}`,
								children: r.ok ? /* @__PURE__ */ jsx(Check, {
									className: "h-3.5 w-3.5",
									strokeWidth: 3
								}) : /* @__PURE__ */ jsx(X, {
									className: "h-3.5 w-3.5",
									strokeWidth: 3
								})
							}), /* @__PURE__ */ jsxs("span", {
								className: "text-sm",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "font-bold",
										children: r.who
									}),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-ink/60",
										children: r.verb
									}),
									" ",
									r.what
								]
							})]
						}), /* @__PURE__ */ jsx("span", {
							className: "font-mono text-xs text-ink/50",
							children: r.when
						})]
					}, i))
				})
			]
		})
	});
}
function Landing() {
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ jsx(ScrollProgress, {}),
			/* @__PURE__ */ jsx(Nav, {}),
			/* @__PURE__ */ jsxs("main", { children: [
				/* @__PURE__ */ jsx(Hero, {}),
				/* @__PURE__ */ jsx(StoryJourney, {}),
				/* @__PURE__ */ jsx(HowItWorks, {}),
				/* @__PURE__ */ jsx(Utilities, {}),
				/* @__PURE__ */ jsx(MapPreview, {}),
				/* @__PURE__ */ jsx(Pricing, {}),
				/* @__PURE__ */ jsx(Reports, {})
			] }),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
//#endregion
export { Landing as component };
