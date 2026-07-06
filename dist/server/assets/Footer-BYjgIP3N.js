import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, Menu, X } from "lucide-react";
//#region src/components/site/Logo.tsx
function Logo({ className = "", light = false }) {
	return /* @__PURE__ */ jsx(Link, {
		to: "/",
		className: `flex items-center select-none ${className}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative flex items-center",
			children: [/* @__PURE__ */ jsx("div", {
				className: "relative w-[36px] h-[36px] bg-signal rounded-md flex items-end justify-start p-1 shrink-0 z-0",
				children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-5 w-5 text-grouse stroke-[3.5]" })
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col justify-center leading-none z-10",
				children: [/* @__PURE__ */ jsx("div", {
					className: "-ml-3.5",
					children: /* @__PURE__ */ jsx("span", {
						className: `font-display text-[22px] font-extrabold tracking-tight ${light ? "text-ink-foreground" : "text-ink"}`,
						children: "URBAN"
					})
				}), /* @__PURE__ */ jsx("span", {
					className: `font-display text-[9.5px] tracking-[0.24em] font-light mt-1 ml-0.5 ${light ? "text-ink-foreground/80" : "text-ink/60"}`,
					children: "GROUSE"
				})]
			})]
		})
	});
}
//#endregion
//#region src/components/site/Nav.tsx
var links = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/how-it-works",
		label: "How it works"
	},
	{
		to: "/drivers",
		label: "For drivers"
	},
	{
		to: "/forecourts",
		label: "For forecourts"
	},
	{
		to: "/pricing",
		label: "Pricing"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Nav() {
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8",
			children: [
				/* @__PURE__ */ jsx(Logo, {}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden items-center gap-8 md:flex",
					children: links.map((l) => /* @__PURE__ */ jsx(Link, {
						to: l.to,
						className: "text-sm font-semibold text-ink/80 transition-colors hover:text-ink",
						activeProps: { className: "text-sm font-semibold text-grouse" },
						children: l.label
					}, l.to))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden items-center gap-4 md:flex",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/login",
						className: "text-sm font-semibold text-ink/80 hover:text-ink",
						children: "Log in"
					}), /* @__PURE__ */ jsx(Link, {
						to: "/get-app",
						className: "inline-flex items-center gap-2 rounded-full bg-grouse px-5 py-2.5 text-sm font-semibold text-grouse-foreground shadow-sm transition hover:opacity-90",
						children: "Get the app"
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					className: "rounded-md p-2 md:hidden",
					onClick: () => setOpen((o) => !o),
					"aria-label": "Toggle menu",
					children: open ? /* @__PURE__ */ jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" })
				})
			]
		}), open && /* @__PURE__ */ jsx("div", {
			className: "border-t border-line bg-paper md:hidden",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3",
				children: [
					links.map((l) => /* @__PURE__ */ jsx(Link, {
						to: l.to,
						onClick: () => setOpen(false),
						className: "rounded-md px-2 py-2 text-sm font-semibold text-ink/80",
						children: l.label
					}, l.to)),
					/* @__PURE__ */ jsx(Link, {
						to: "/login",
						onClick: () => setOpen(false),
						className: "rounded-md px-2 py-2 text-sm font-semibold text-ink/80",
						children: "Log in"
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/get-app",
						onClick: () => setOpen(false),
						className: "mt-2 inline-flex items-center justify-center rounded-full bg-grouse px-5 py-2.5 text-sm font-semibold text-grouse-foreground",
						children: "Get the app"
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/components/site/Footer.tsx
function Footer() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "bg-ink py-16 text-ink-foreground",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative flex h-9 w-9 items-center justify-center rounded-md bg-signal",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-display text-lg font-bold text-ink",
							children: "U"
						}), /* @__PURE__ */ jsx(ArrowUpRight, {
							className: "absolute -right-1 -top-1 h-4 w-4 text-grouse",
							strokeWidth: 3
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "font-display font-bold tracking-tight",
						children: ["URBAN ", /* @__PURE__ */ jsx("span", {
							className: "font-light",
							children: "GROUSE"
						})]
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-4 max-w-sm text-sm text-ink-foreground/60",
					children: "The forecourt truth-teller for UK drivers. Know before you go."
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "eyebrow !text-signal",
					children: "Product"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "mt-4 space-y-2 text-sm text-ink-foreground/70",
					children: [
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/how-it-works",
							className: "hover:text-ink-foreground",
							children: "How it works"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/pricing",
							className: "hover:text-ink-foreground",
							children: "Pricing"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/contact",
							className: "hover:text-ink-foreground",
							children: "Contact"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/forecourts",
							className: "hover:text-ink-foreground",
							children: "For forecourts"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/status-api",
							className: "hover:text-ink-foreground",
							children: "Status API"
						}) })
					]
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "eyebrow !text-signal",
					children: "Company"
				}), /* @__PURE__ */ jsxs("ul", {
					className: "mt-4 space-y-2 text-sm text-ink-foreground/70",
					children: [
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/about",
							className: "hover:text-ink-foreground",
							children: "About"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/press",
							className: "hover:text-ink-foreground",
							children: "Press"
						}) }),
						/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: "/contact",
							className: "hover:text-ink-foreground",
							children: "Contact"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "mx-auto mt-12 flex max-w-7xl items-center justify-between border-t border-white/10 px-5 pt-6 text-xs text-ink-foreground/50 md:px-8",
			children: [/* @__PURE__ */ jsx("span", { children: "© 2026 Urban Grouse Ltd. All rights reserved." }), /* @__PURE__ */ jsx("span", {
				className: "font-mono",
				children: "Privacy · Terms · UK"
			})]
		})]
	});
}
//#endregion
export { Nav as n, Footer as t };
