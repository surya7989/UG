import { n as Nav, t as Footer } from "./Footer-BYjgIP3N.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
//#region src/components/site/PageShell.tsx
function PageShell({ children }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ jsx(Nav, {}),
			/* @__PURE__ */ jsx("main", { children }),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
}
function PageHero({ eyebrow, title, subtitle }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative overflow-hidden border-b border-line bg-paper",
		children: [/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-signal/40 blur-3xl" }), /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8 md:pt-24 md:pb-14",
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						y: 12
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .5 },
					className: "eyebrow",
					children: eyebrow
				}),
				/* @__PURE__ */ jsx(motion.h1, {
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .7,
						delay: .05,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl",
					children: title
				}),
				subtitle && /* @__PURE__ */ jsx(motion.p, {
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .7,
						delay: .15
					},
					className: "mt-5 max-w-2xl text-lg leading-relaxed text-ink/70",
					children: subtitle
				})
			]
		})]
	});
}
//#endregion
export { PageShell as n, PageHero as t };
