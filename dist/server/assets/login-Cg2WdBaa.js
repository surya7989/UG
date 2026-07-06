import { n as PageShell } from "./PageShell-Dde8T5oP.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
//#region src/routes/login.tsx?tsr-split=component
function LoginPage() {
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("section", {
		className: "relative flex min-h-[80vh] items-center overflow-hidden bg-paper",
		children: [/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-signal/50 blur-3xl" }), /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid w-full max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8",
			children: [/* @__PURE__ */ jsxs(motion.div, {
				initial: {
					opacity: 0,
					x: -20
				},
				animate: {
					opacity: 1,
					x: 0
				},
				transition: { duration: .6 },
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Welcome back"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-3 font-display text-5xl font-bold leading-[1.05] md:text-6xl",
						children: "Log back into the honest map."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-md text-ink/70",
						children: "Pick up your route, your saved stations, and your reporting streak."
					})
				]
			}), /* @__PURE__ */ jsx(motion.form, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .6,
					delay: .1
				},
				onSubmit: (e) => e.preventDefault(),
				className: "self-center rounded-3xl border border-line bg-card p-8 shadow-lg",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsxs("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-semibold",
								children: "Email"
							}), /* @__PURE__ */ jsx("input", {
								type: "email",
								required: true,
								className: "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3",
								placeholder: "you@example.com"
							})]
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "text-sm",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-semibold",
								children: "Password"
							}), /* @__PURE__ */ jsx("input", {
								type: "password",
								required: true,
								className: "mt-2 w-full rounded-lg border border-line bg-paper px-4 py-3",
								placeholder: "••••••••"
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							className: "mt-2 inline-flex items-center justify-center rounded-full bg-grouse px-6 py-3 text-sm font-semibold text-grouse-foreground",
							children: "Log in"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "text-center text-xs text-ink/60",
							children: [
								"No account?",
								" ",
								/* @__PURE__ */ jsx(Link, {
									to: "/get-app",
									className: "font-semibold text-grouse",
									children: "Get the app"
								})
							]
						})
					]
				})
			})]
		})]
	}) });
}
//#endregion
export { LoginPage as component };
