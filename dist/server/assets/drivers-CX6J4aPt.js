import { n as PageShell, t as PageHero } from "./PageShell-Dde8T5oP.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, animate, motion, useInView, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import { Check, CheckCircle2, Clock, Coffee, CreditCard, Droplets, Fuel, Locate, MapPin, Navigation, Route, Search, Shield, SlidersHorizontal, Smartphone, Sparkles, Toilet, Wind, X, Zap } from "lucide-react";
//#region src/routes/drivers.tsx?tsr-split=component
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
function Counter({ to, suffix = "" }) {
	const ref = useRef(null);
	const mv = useMotionValue(0);
	const inView = useInView(ref, {
		once: true,
		margin: "-40px"
	});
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
			if (ref.current) ref.current.textContent = `${Math.round(v).toLocaleString()}${suffix}`;
		});
		return () => {
			c.stop();
			un();
		};
	}, [
		inView,
		to,
		mv,
		suffix
	]);
	return /* @__PURE__ */ jsx("span", {
		ref,
		children: "0"
	});
}
var utilities = [
	{
		icon: Toilet,
		name: "Toilets",
		copy: "Never gamble on the next stop."
	},
	{
		icon: Sparkles,
		name: "Car wash",
		copy: "Jet working? Confirmed in minutes."
	},
	{
		icon: Droplets,
		name: "Screenwash",
		copy: "Top-up without the guesswork."
	},
	{
		icon: Wind,
		name: "Air machine",
		copy: "Confirmed hourly by other drivers."
	},
	{
		icon: CreditCard,
		name: "ATM",
		copy: "Cash out, live-checked."
	},
	{
		icon: Coffee,
		name: "Coffee",
		copy: "Real product list, right now."
	}
];
var wins = [
	{
		icon: Clock,
		stat: 27,
		unit: "min",
		label: "saved per week on wasted stops"
	},
	{
		icon: Fuel,
		stat: 1.2,
		unit: "L",
		label: "less fuel burnt on U-turns"
	},
	{
		icon: Route,
		stat: 3.4,
		unit: "mi",
		label: "shorter average detour"
	}
];
var regionalStations = {
	reading: [
		{
			id: "read-01",
			brand: "Shell",
			name: "Shell · Overton Road",
			address: "142 Overton Rd, Reading, RG1",
			distance: .4,
			price: 142.9,
			fuelType: "petrol",
			x: 220,
			y: 200,
			utilities: {
				toilet: "working",
				carwash: "working",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "busy"
			},
			lastUpdated: "4m ago"
		},
		{
			id: "read-02",
			brand: "BP",
			name: "BP · Broadway Services",
			address: "Broadway Rd, Reading, RG1",
			distance: 1.1,
			price: 141.5,
			fuelType: "diesel",
			x: 480,
			y: 150,
			utilities: {
				toilet: "working",
				carwash: "busy",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "12m ago"
		},
		{
			id: "read-03",
			brand: "Tesco",
			name: "Tesco · Aldermoor",
			address: "Aldermoor Way, Reading, RG30",
			distance: 1.8,
			price: 139.9,
			fuelType: "petrol",
			x: 320,
			y: 380,
			utilities: {
				toilet: "working",
				carwash: "out",
				screenwash: "working",
				air: "out",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "1h ago"
		},
		{
			id: "read-04",
			brand: "Esso",
			name: "Esso · Kingsway",
			address: "Kingsway, Reading, RG4",
			distance: 2.3,
			price: 143.2,
			fuelType: "premium",
			x: 180,
			y: 490,
			utilities: {
				toilet: "working",
				carwash: "working",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "25m ago"
		},
		{
			id: "read-05",
			brand: "MFG",
			name: "MFG · Perry Barr",
			address: "Wigmore Ln, Reading, RG5",
			distance: 3,
			price: 140.7,
			fuelType: "petrol",
			x: 580,
			y: 450,
			utilities: {
				toilet: "working",
				carwash: "working",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "44m ago"
		}
	],
	london: [
		{
			id: "lon-01",
			brand: "BP",
			name: "BP · Regent's Park",
			address: "Outer Circle, London, NW1",
			distance: .8,
			price: 146.9,
			fuelType: "premium",
			x: 260,
			y: 220,
			utilities: {
				toilet: "working",
				carwash: "working",
				screenwash: "working",
				air: "busy",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "2m ago"
		},
		{
			id: "lon-02",
			brand: "Shell",
			name: "Shell · City Road",
			address: "City Rd, London, EC1V",
			distance: 1.5,
			price: 148.5,
			fuelType: "petrol",
			x: 520,
			y: 190,
			utilities: {
				toilet: "out",
				carwash: "working",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "8m ago"
		},
		{
			id: "lon-03",
			brand: "Esso",
			name: "Esso · Westminster",
			address: "Horseferry Rd, London, SW1P",
			distance: 2.1,
			price: 149.2,
			fuelType: "diesel",
			x: 350,
			y: 420,
			utilities: {
				toilet: "working",
				carwash: "out",
				screenwash: "working",
				air: "working",
				atm: "working",
				coffee: "working"
			},
			lastUpdated: "30m ago"
		}
	],
	manchester: [{
		id: "man-01",
		brand: "Shell",
		name: "Shell · Piccadilly",
		address: "Piccadilly, Manchester, M1",
		distance: .5,
		price: 141.9,
		fuelType: "petrol",
		x: 300,
		y: 260,
		utilities: {
			toilet: "working",
			carwash: "busy",
			screenwash: "working",
			air: "working",
			atm: "working",
			coffee: "working"
		},
		lastUpdated: "6m ago"
	}, {
		id: "man-02",
		brand: "Asda",
		name: "Asda · Hulme",
		address: "Princess Rd, Manchester, M15",
		distance: 1.2,
		price: 137.9,
		fuelType: "diesel",
		x: 210,
		y: 410,
		utilities: {
			toilet: "working",
			carwash: "working",
			screenwash: "working",
			air: "out",
			atm: "working",
			coffee: "working"
		},
		lastUpdated: "14m ago"
	}]
};
var utilityMetadata = [
	{
		key: "toilet",
		name: "Toilets",
		icon: Toilet
	},
	{
		key: "carwash",
		name: "Car wash",
		icon: Sparkles
	},
	{
		key: "screenwash",
		name: "Screenwash",
		icon: Droplets
	},
	{
		key: "air",
		name: "Air machine",
		icon: Wind
	},
	{
		key: "atm",
		name: "ATM",
		icon: CreditCard
	},
	{
		key: "coffee",
		name: "Coffee",
		icon: Coffee
	}
];
var statusColors = {
	working: {
		dot: "bg-grouse",
		text: "text-grouse",
		bg: "bg-status-working-bg",
		pin: "#087842"
	},
	busy: {
		dot: "bg-status-busy",
		text: "text-status-busy",
		bg: "bg-status-busy-bg",
		pin: "#c28100"
	},
	out: {
		dot: "bg-alert",
		text: "text-alert",
		bg: "bg-status-out-bg",
		pin: "#D6402C"
	},
	none: {
		dot: "bg-line",
		text: "text-ink/40",
		bg: "bg-line/20",
		pin: "#E6E3D8"
	}
};
function LiveMapSimulator() {
	const [searchQuery, setSearchQuery] = useState("");
	const [activeRegion, setActiveRegion] = useState("reading");
	const [activeUtilityFilter, setActiveUtilityFilter] = useState("all");
	const [selectedStation, setSelectedStation] = useState(null);
	const [locatePulse, setLocatePulse] = useState(false);
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const [sortOption, setSortOption] = useState("distance");
	const [fuelFilter, setFuelFilter] = useState("all");
	const mapContainerRef = useRef(null);
	useEffect(() => {
		const q = searchQuery.toLowerCase();
		if (q.includes("london")) {
			setActiveRegion("london");
			setSelectedStation(null);
		} else if (q.includes("manchester")) {
			setActiveRegion("manchester");
			setSelectedStation(null);
		} else if (q.includes("reading")) {
			setActiveRegion("reading");
			setSelectedStation(null);
		}
	}, [searchQuery]);
	const stations = useMemo(() => {
		return regionalStations[activeRegion] || regionalStations.reading;
	}, [activeRegion]);
	const filteredStations = useMemo(() => {
		let result = [...stations];
		if (activeUtilityFilter !== "all") result = result.filter((st) => st.utilities[activeUtilityFilter] === "working");
		if (fuelFilter !== "all") result = result.filter((st) => st.fuelType === fuelFilter);
		if (sortOption === "distance") result.sort((a, b) => a.distance - b.distance);
		else if (sortOption === "price") result.sort((a, b) => a.price - b.price);
		else if (sortOption === "status") result.sort((a, b) => {
			const u = activeUtilityFilter === "all" ? "carwash" : activeUtilityFilter;
			const sa = a.utilities[u];
			const sb = b.utilities[u];
			if (sa === "working" && sb !== "working") return -1;
			if (sa !== "working" && sb === "working") return 1;
			return 0;
		});
		return result;
	}, [
		stations,
		activeUtilityFilter,
		fuelFilter,
		sortOption
	]);
	const mapCenter = useMemo(() => {
		if (selectedStation) return {
			x: 400 - selectedStation.x,
			y: 300 - selectedStation.y
		};
		if (activeRegion === "london") return {
			x: 70,
			y: 10
		};
		if (activeRegion === "manchester") return {
			x: 90,
			y: 20
		};
		return {
			x: 40,
			y: -30
		};
	}, [selectedStation, activeRegion]);
	const handleLocate = () => {
		setLocatePulse(true);
		setSelectedStation(null);
		setTimeout(() => setLocatePulse(false), 2e3);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "relative rounded-3xl border border-line bg-card overflow-hidden shadow-xl h-[600px] flex flex-col",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "border-b border-line bg-card px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between z-20",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-1 items-center gap-2 max-w-md",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40" }), /* @__PURE__ */ jsx("input", {
							type: "text",
							placeholder: "Search Reading, London, Manchester...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full rounded-lg border border-line bg-paper pl-8 pr-4 py-1.5 text-xs focus:border-grouse focus:outline-none transition"
						})]
					}), /* @__PURE__ */ jsxs("button", {
						onClick: () => setIsFilterOpen(true),
						className: "flex items-center gap-1 rounded-lg border border-line bg-paper px-3 py-1.5 text-xs font-semibold hover:bg-line/20 transition shrink-0",
						children: [/* @__PURE__ */ jsx(SlidersHorizontal, { className: "h-3 w-3 text-ink" }), /* @__PURE__ */ jsx("span", { children: "Filters" })]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							setActiveUtilityFilter("all");
							setSelectedStation(null);
						},
						className: `rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition ${activeUtilityFilter === "all" ? "bg-ink text-white" : "bg-paper border border-line text-ink"}`,
						children: "All"
					}), utilityMetadata.map((u) => {
						const Icon = u.icon;
						return /* @__PURE__ */ jsxs("button", {
							onClick: () => {
								setActiveUtilityFilter(u.key);
								setSelectedStation(null);
							},
							className: `flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold whitespace-nowrap transition ${activeUtilityFilter === u.key ? "bg-grouse text-white" : "bg-paper border border-line text-ink"}`,
							children: [/* @__PURE__ */ jsx(Icon, { className: "h-3 w-3" }), u.name]
						}, u.key);
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex-1 flex overflow-hidden relative",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "w-[180px] sm:w-[240px] md:w-[260px] bg-card border-r border-line flex flex-col h-full shrink-0 relative z-10",
					children: [/* @__PURE__ */ jsx("div", {
						className: "p-3 border-b border-line bg-paper/30 flex items-center justify-between text-[10px] text-ink/50 uppercase tracking-widest font-mono",
						children: /* @__PURE__ */ jsxs("span", { children: [
							filteredStations.length,
							" station",
							filteredStations.length !== 1 ? "s" : ""
						] })
					}), /* @__PURE__ */ jsx("div", {
						className: "flex-1 overflow-y-auto p-2 space-y-2",
						children: /* @__PURE__ */ jsx(AnimatePresence, {
							mode: "popLayout",
							children: filteredStations.length === 0 ? /* @__PURE__ */ jsx("div", {
								className: "py-8 text-center text-ink/40 text-xs",
								children: "No results found"
							}) : filteredStations.map((st) => {
								return /* @__PURE__ */ jsx("div", {
									onClick: () => setSelectedStation(st),
									className: `p-2.5 rounded-xl border cursor-pointer transition ${selectedStation?.id === st.id ? "border-grouse bg-grouse/[0.01] shadow-sm ring-1 ring-grouse" : "border-line bg-card hover:border-line hover:shadow-xs"}`,
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex justify-between items-start gap-1",
										children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
											className: "font-display font-bold text-xs text-ink tracking-tight truncate max-w-[130px] sm:max-w-none",
											children: st.name
										}), /* @__PURE__ */ jsxs("span", {
											className: "text-[10px] font-mono text-grouse mt-0.5 block bg-grouse/10 rounded px-1 w-max",
											children: [st.price.toFixed(1), "p/L"]
										})] }), /* @__PURE__ */ jsxs("span", {
											className: "font-display font-bold text-[10px] text-ink whitespace-nowrap",
											children: [st.distance, " mi"]
										})]
									})
								}, st.id);
							})
						})
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex-1 bg-paper relative h-full flex flex-col justify-end",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "absolute inset-0 overflow-hidden",
							children: /* @__PURE__ */ jsx("div", {
								ref: mapContainerRef,
								className: "w-full h-full relative bg-[#EBF3EC]",
								children: /* @__PURE__ */ jsxs(motion.svg, {
									width: "100%",
									height: "100%",
									viewBox: "0 0 800 600",
									preserveAspectRatio: "xMidYMid slice",
									animate: {
										x: mapCenter.x,
										y: mapCenter.y
									},
									transition: {
										type: "spring",
										stiffness: 120,
										damping: 18
									},
									className: "absolute inset-0 origin-center",
									children: [
										/* @__PURE__ */ jsx("rect", {
											x: "50",
											y: "50",
											width: "300",
											height: "200",
											rx: "30",
											fill: "#DCEBDE"
										}),
										/* @__PURE__ */ jsx("rect", {
											x: "450",
											y: "350",
											width: "280",
											height: "220",
											rx: "40",
											fill: "#DCEBDE"
										}),
										/* @__PURE__ */ jsx("rect", {
											x: "500",
											y: "50",
											width: "220",
											height: "150",
											rx: "20",
											fill: "#DCEBDE"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -100,280 C 150,300 280,240 450,340 T 900,310",
											stroke: "#CCE2F0",
											strokeWidth: "32",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -100,280 C 150,300 280,240 450,340 T 900,310",
											stroke: "#D8EBFA",
											strokeWidth: "24",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M 120,-50 L 130,650",
											stroke: "#DFDBD0",
											strokeWidth: "14",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M 120,-50 L 130,650",
											stroke: "#FFFFFF",
											strokeWidth: "8",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -50,210 C 300,160 520,260 850,190",
											stroke: "#DFDBD0",
											strokeWidth: "14",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -50,210 C 300,160 520,260 850,190",
											stroke: "#FFFFFF",
											strokeWidth: "8",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -50,420 C 400,470 420,280 850,460",
											stroke: "#DFDBD0",
											strokeWidth: "14",
											fill: "none"
										}),
										/* @__PURE__ */ jsx("path", {
											d: "M -50,420 C 400,470 420,280 850,460",
											stroke: "#FFFFFF",
											strokeWidth: "8",
											fill: "none"
										}),
										/* @__PURE__ */ jsxs("g", {
											transform: `translate(${activeRegion === "london" ? 330 : activeRegion === "manchester" ? 310 : 360}, ${activeRegion === "london" ? 290 : activeRegion === "manchester" ? 280 : 330})`,
											children: [
												/* @__PURE__ */ jsx("circle", {
													cx: "0",
													cy: "0",
													r: "16",
													fill: "#087842",
													fillOpacity: "0.1"
												}),
												/* @__PURE__ */ jsx(motion.circle, {
													cx: "0",
													cy: "0",
													r: "16",
													fill: "#087842",
													fillOpacity: "0.15",
													animate: {
														scale: [
															1,
															2,
															1
														],
														opacity: [
															.6,
															0,
															.6
														]
													},
													transition: {
														duration: 2.2,
														repeat: Infinity
													}
												}),
												/* @__PURE__ */ jsx("circle", {
													cx: "0",
													cy: "0",
													r: "5",
													fill: "#FFFFFF"
												}),
												/* @__PURE__ */ jsx("circle", {
													cx: "0",
													cy: "0",
													r: "3.5",
													fill: "#087842"
												})
											]
										}),
										filteredStations.map((st) => {
											const isSelected = selectedStation?.id === st.id;
											const u = activeUtilityFilter === "all" ? "carwash" : activeUtilityFilter;
											const pinColor = statusColors[st.utilities[u]]?.pin || "#087842";
											return /* @__PURE__ */ jsxs("g", {
												transform: `translate(${st.x}, ${st.y})`,
												onClick: (e) => {
													e.stopPropagation();
													setSelectedStation(st);
												},
												className: "cursor-pointer",
												children: [
													isSelected && /* @__PURE__ */ jsx(motion.circle, {
														r: "20",
														fill: pinColor,
														fillOpacity: "0.15",
														animate: { scale: [
															.9,
															1.3,
															.9
														] },
														transition: {
															duration: 1.6,
															repeat: Infinity
														}
													}),
													/* @__PURE__ */ jsx(motion.path, {
														d: "M 0,0 C -4,-7 -7,-10 -7,-14 A 7,7 0 1,1 7,-14 C 7,-10 4,-7 0,0 Z",
														fill: pinColor,
														stroke: "#FFFFFF",
														strokeWidth: "1.5",
														animate: isSelected ? { y: [
															-14,
															-18,
															-14
														] } : { y: -14 },
														transition: isSelected ? {
															duration: 1.2,
															repeat: Infinity
														} : {}
													}),
													/* @__PURE__ */ jsx("circle", {
														cx: "0",
														cy: "-14",
														r: "2.2",
														fill: "#FFFFFF"
													})
												]
											}, st.id);
										})
									]
								})
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "absolute right-3 bottom-3 z-20",
							children: /* @__PURE__ */ jsxs("button", {
								onClick: handleLocate,
								className: "h-9 w-9 rounded-full bg-card border border-line shadow flex items-center justify-center text-ink hover:bg-paper transition relative",
								children: [/* @__PURE__ */ jsx(Locate, { className: "h-4.5 w-4.5" }), locatePulse && /* @__PURE__ */ jsx("span", { className: "absolute inset-0 rounded-full border-2 border-grouse animate-ping" })]
							})
						}),
						/* @__PURE__ */ jsx(AnimatePresence, { children: selectedStation && /* @__PURE__ */ jsxs(motion.div, {
							initial: {
								opacity: 0,
								y: 15,
								scale: .96
							},
							animate: {
								opacity: 1,
								y: 0,
								scale: 1
							},
							exit: {
								opacity: 0,
								y: 15,
								scale: .96
							},
							className: "absolute left-3 right-3 bottom-3 sm:left-4 sm:right-auto sm:w-[280px] z-30 bg-card rounded-xl border border-line p-4 shadow-xl",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between items-start gap-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-[9px] font-mono uppercase tracking-wider text-grouse bg-grouse/10 rounded px-1",
									children: selectedStation.brand
								}), /* @__PURE__ */ jsx("h5", {
									className: "font-display font-bold text-sm text-ink mt-1 truncate max-w-[190px]",
									children: selectedStation.name
								})] }), /* @__PURE__ */ jsx("button", {
									onClick: () => setSelectedStation(null),
									className: "text-ink/30 hover:text-ink h-6 w-6 rounded-full bg-paper flex items-center justify-center transition",
									children: /* @__PURE__ */ jsx(X, { className: "h-3 w-3" })
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-3 pt-3 border-t border-line grid grid-cols-6 gap-1",
								children: utilityMetadata.map((u) => {
									const Icon = u.icon;
									const sColors = statusColors[selectedStation.utilities[u.key]];
									return /* @__PURE__ */ jsxs("div", {
										className: "flex flex-col items-center",
										children: [/* @__PURE__ */ jsx("div", {
											className: `h-6 w-6 rounded-md bg-paper flex items-center justify-center ${sColors.text}`,
											children: /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" })
										}), /* @__PURE__ */ jsx("div", { className: `h-1 w-1 rounded-full mt-1 ${sColors.dot}` })]
									}, u.key);
								})
							})]
						}) })
					]
				})]
			}),
			/* @__PURE__ */ jsx(AnimatePresence, { children: isFilterOpen && /* @__PURE__ */ jsxs("div", {
				className: "fixed inset-0 z-50 flex justify-end",
				children: [/* @__PURE__ */ jsx(motion.div, {
					initial: { opacity: 0 },
					animate: { opacity: .3 },
					exit: { opacity: 0 },
					onClick: () => setIsFilterOpen(false),
					className: "absolute inset-0 bg-ink"
				}), /* @__PURE__ */ jsxs(motion.div, {
					initial: { x: "100%" },
					animate: { x: 0 },
					exit: { x: "100%" },
					className: "relative w-72 bg-card h-full flex flex-col shadow-xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "p-4 border-b border-line flex items-center justify-between",
							children: [/* @__PURE__ */ jsx("h4", {
								className: "font-display font-bold text-sm text-ink",
								children: "Filters"
							}), /* @__PURE__ */ jsx("button", {
								onClick: () => setIsFilterOpen(false),
								className: "h-6 w-6 rounded-full bg-paper flex items-center justify-center",
								children: /* @__PURE__ */ jsx(X, { className: "h-3.5 w-3.5 text-ink" })
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex-1 overflow-y-auto p-4 space-y-4 text-xs",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "font-semibold mb-2",
								children: "Sort By"
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-3 gap-1",
								children: [
									"distance",
									"price",
									"status"
								].map((opt) => /* @__PURE__ */ jsx("button", {
									onClick: () => setSortOption(opt),
									className: `p-1.5 rounded-lg border text-center capitalize font-semibold ${sortOption === opt ? "bg-ink text-white" : "border-line bg-paper text-ink/70"}`,
									children: opt
								}, opt))
							})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "font-semibold mb-2",
								children: "Fuel Type"
							}), /* @__PURE__ */ jsx("div", {
								className: "space-y-1",
								children: [
									"all",
									"petrol",
									"diesel",
									"premium"
								].map((fuel) => /* @__PURE__ */ jsxs("button", {
									onClick: () => setFuelFilter(fuel),
									className: `w-full flex items-center justify-between p-2 rounded-lg border text-left font-semibold capitalize ${fuelFilter === fuel ? "bg-grouse/10 border-grouse text-grouse" : "border-line bg-paper text-ink/75"}`,
									children: [fuel, fuelFilter === fuel && /* @__PURE__ */ jsx(Check, { className: "h-3 w-3" })]
								}, fuel))
							})] })]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "p-4 border-t border-line",
							children: /* @__PURE__ */ jsx("button", {
								onClick: () => setIsFilterOpen(false),
								className: "w-full py-2.5 rounded-full bg-grouse text-white font-bold text-xs shadow",
								children: "Apply"
							})
						})
					]
				})]
			}) })
		]
	});
}
function DriversPage() {
	const sectionRef = useRef(null);
	const { scrollYProgress: sectionScroll } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"]
	});
	const bgY = useTransform(sectionScroll, [0, 1], [0, -80]);
	const bgScale = useTransform(sectionScroll, [
		0,
		.5,
		1
	], [
		.96,
		1,
		.96
	]);
	const { rotateX: bgRX, rotateY: bgRY } = useMouseParallax(3);
	return /* @__PURE__ */ jsxs(PageShell, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: "For drivers",
		title: /* @__PURE__ */ jsxs(Fragment, { children: ["Your car deserves ", /* @__PURE__ */ jsx("span", {
			className: "text-grouse",
			children: "an honest map."
		})] })
	}), /* @__PURE__ */ jsxs("section", {
		ref: sectionRef,
		className: "relative overflow-hidden bg-paper pt-10 pb-16 md:pt-14 md:pb-20",
		children: [/* @__PURE__ */ jsxs(motion.div, {
			className: "pointer-events-none absolute inset-0",
			style: {
				perspective: 1200,
				rotateX: bgRX,
				rotateY: bgRY
			},
			"aria-hidden": true,
			children: [/* @__PURE__ */ jsx(motion.div, {
				className: "absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-grouse/[0.05] blur-3xl",
				style: {
					y: bgY,
					scale: bgScale
				}
			}), /* @__PURE__ */ jsx(motion.div, {
				className: "absolute right-1/4 top-2/3 h-80 w-80 rounded-full bg-signal/[0.04] blur-3xl",
				style: { y: useTransform(sectionScroll, [0, 1], [40, -40]) }
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-7xl px-5 md:px-8",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-3xl text-center",
					children: /* @__PURE__ */ jsx(motion.p, {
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
						className: "text-lg leading-relaxed text-ink/70",
						children: "Every utility on every UK forecourt, live-status-tracked so your next stop is your best stop. No more wasted exits or unpleasant surprises."
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-14 grid gap-6 md:grid-cols-3",
					children: wins.map((w, i) => /* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							y: 40,
							rotateX: 10
						},
						whileInView: {
							opacity: 1,
							y: 0,
							rotateX: 0
						},
						viewport: {
							once: true,
							margin: "-60px"
						},
						transition: {
							duration: .7,
							delay: i * .12,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						style: {
							transformStyle: "preserve-3d",
							perspective: 800
						},
						children: /* @__PURE__ */ jsx(TiltCard, {
							intensity: 6,
							glare: true,
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-2xl border border-line bg-card p-6",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "flex h-11 w-11 items-center justify-center rounded-lg bg-signal text-ink",
										children: /* @__PURE__ */ jsx(w.icon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-5 font-display text-4xl font-bold",
										children: [/* @__PURE__ */ jsx(Counter, { to: w.stat }), /* @__PURE__ */ jsx("span", {
											className: "ml-1 text-2xl text-grouse",
											children: w.unit
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-1 text-sm text-ink/60",
										children: w.label
									})
								]
							})
						})
					}, w.label))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsxs(motion.div, {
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
						className: "text-center mb-10",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "Interactive Demo"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-4xl font-bold md:text-5xl",
								children: "Try the live map status."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-4 max-w-2xl text-sm text-ink/60",
								children: "Test the simulator below. Filter by utilities, click station cards, drag the map, or query different cities."
							})
						]
					}), /* @__PURE__ */ jsx(LiveMapSimulator, {})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsxs(motion.div, {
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
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "What we track"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-4xl font-bold md:text-5xl",
								children: "Six things worth knowing."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-4 max-w-2xl text-base text-ink/60",
								children: "Live status on every utility, updated every few seconds by drivers and staff on the ground."
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: utilities.map((u, i) => /* @__PURE__ */ jsx(motion.div, {
							initial: {
								opacity: 0,
								y: 30,
								scale: .95
							},
							whileInView: {
								opacity: 1,
								y: 0,
								scale: 1
							},
							viewport: {
								once: true,
								margin: "-40px"
							},
							transition: {
								duration: .6,
								delay: i * .06,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							children: /* @__PURE__ */ jsx(TiltCard, {
								intensity: 5,
								glare: true,
								children: /* @__PURE__ */ jsxs("div", {
									className: "group relative overflow-hidden rounded-2xl border border-line bg-card p-5 transition-shadow hover:shadow-lg",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "flex h-10 w-10 items-center justify-center rounded-lg bg-status-working-bg text-grouse",
											children: /* @__PURE__ */ jsx(u.icon, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-5 font-display text-lg font-bold",
											children: u.name
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-1 text-sm text-ink/60",
											children: u.copy
										})
									]
								})
							})
						}, u.name))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsxs(motion.div, {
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
						children: [/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "How it works"
						}), /* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-display text-4xl font-bold md:text-5xl",
							children: "Three taps to a better stop."
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-6 md:grid-cols-3",
						children: [
							{
								icon: Smartphone,
								title: "Open the app",
								copy: "See nearby stations with live utility status at a glance. Green means working, red means out of order, amber means busy."
							},
							{
								icon: Navigation,
								title: "Pick your stop",
								copy: "Filter by the utility you need — car wash, toilet, air, ATM, coffee. Tap any station to see full details and recent reports."
							},
							{
								icon: CheckCircle2,
								title: "Go with confidence",
								copy: "Get directions to a station that actually has what you need working. Arrive, confirm, and help the next driver."
							}
						].map((step, i) => /* @__PURE__ */ jsx(motion.div, {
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
								delay: i * .1,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							children: /* @__PURE__ */ jsx(TiltCard, {
								intensity: 5,
								glare: true,
								children: /* @__PURE__ */ jsxs("div", {
									className: "rounded-2xl border border-line bg-card p-6",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "flex h-12 w-12 items-center justify-center rounded-xl bg-grouse/10 text-grouse",
											children: /* @__PURE__ */ jsx(step.icon, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-4 font-mono text-xs uppercase tracking-widest text-grouse",
											children: ["Step 0", i + 1]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "mt-2 font-display text-xl font-bold",
											children: step.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm leading-relaxed text-ink/60",
											children: step.copy
										})
									]
								})
							})
						}, step.title))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsxs(motion.div, {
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
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "Community powered"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-display text-4xl font-bold md:text-5xl",
								children: "Honest data from real drivers."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-4 max-w-2xl text-base text-ink/60",
								children: "Every status is confirmed or reported by someone who was just there. Staff and drivers keep the map true, minute by minute."
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-4 sm:grid-cols-2",
						children: [
							{
								icon: Clock,
								title: "Live updates every 5 seconds",
								copy: "Status tiles refresh constantly. You're never looking at stale data."
							},
							{
								icon: MapPin,
								title: "Full UK coverage",
								copy: "Over 8,300 forecourts tracked across the country. From motorway services to village pumps."
							},
							{
								icon: Shield,
								title: "Driver-verified reports",
								copy: "Each report is tagged with a timestamp and source. Recent reports get priority."
							},
							{
								icon: Zap,
								title: "Route-aware alerts",
								copy: "Set your route and we'll alert you to stations on your path with the utilities you need."
							}
						].map((item, i) => /* @__PURE__ */ jsxs(motion.div, {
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
								duration: .6,
								delay: i * .08,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "flex gap-4 rounded-2xl border border-line bg-card p-6",
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink text-signal",
								children: /* @__PURE__ */ jsx(item.icon, { className: "h-5 w-5" })
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-display text-base font-bold",
								children: item.title
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-ink/60",
								children: item.copy
							})] })]
						}, item.title))
					})]
				}),
				/* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						y: 30,
						scale: .97
					},
					whileInView: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					viewport: { once: true },
					transition: {
						duration: .7,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "mt-20",
					children: /* @__PURE__ */ jsx(TiltCard, {
						intensity: 4,
						children: /* @__PURE__ */ jsxs("div", {
							className: "relative overflow-hidden rounded-3xl bg-signal px-8 py-10",
							children: [/* @__PURE__ */ jsx(motion.div, {
								className: "pointer-events-none absolute -inset-20 rounded-full bg-ink/[0.03] blur-3xl",
								style: { x: useTransform(sectionScroll, [0, 1], [-60, 60]) }
							}), /* @__PURE__ */ jsxs("div", {
								className: "relative flex flex-wrap items-center justify-between gap-6",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx(Shield, { className: "h-5 w-5 text-ink" }), /* @__PURE__ */ jsx("span", {
										className: "font-display text-2xl font-bold text-ink md:text-3xl",
										children: "£1.49/mo. Cancel anytime."
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "mt-1 text-sm text-ink/70",
									children: "Free plan gives you 3 checks a day. No commitment."
								})] }), /* @__PURE__ */ jsxs(Link, {
									to: "/get-app",
									className: "group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:opacity-90",
									children: [/* @__PURE__ */ jsx(Zap, { className: "h-4 w-4 text-signal transition group-hover:rotate-12" }), "Get the app"]
								})]
							})]
						})
					})
				})
			]
		})]
	})] });
}
//#endregion
export { DriversPage as component };
