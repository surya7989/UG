import { useEffect } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
//#region src/styles.css?url
var styles_default = "/assets/styles-qiB244s7.css";
//#endregion
//#region src/lib/error-reporting.ts
function reportError(error, context = {}) {
	if (typeof window === "undefined") return;
	console.error("[Urban Grouse Error]", error, context);
}
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "This forecourt isn't on our map yet."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90",
						children: "Back to home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		reportError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. Try again or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold transition hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Urban Grouse — Live petrol station status near you" },
			{
				name: "description",
				content: "Urban Grouse shows drivers which fuel station utilities — toilets, car wash, air, ATM, coffee — are actually working right now. Save time. Save fuel."
			},
			{
				name: "author",
				content: "Urban Grouse"
			},
			{
				property: "og:title",
				content: "Urban Grouse — Live petrol station status"
			},
			{
				property: "og:description",
				content: "Know before you go. Real-time forecourt status for every petrol station on your route."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@UrbanGrouse"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&family=Carlito:wght@400;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsx(Outlet, {})
	});
}
//#endregion
//#region src/routes/status-api.tsx
var $$splitComponentImporter$11 = () => import("./status-api-DJE7tDMi.js");
var Route$11 = createFileRoute("/status-api")({
	head: () => ({ meta: [
		{ title: "Status API — Urban Grouse" },
		{
			name: "description",
			content: "Live forecourt utility status as JSON. For navigation, fleet, and fuel-card partners."
		},
		{
			property: "og:title",
			content: "Urban Grouse Status API"
		},
		{
			property: "og:description",
			content: "REST + streaming access to live UK forecourt data."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
//#endregion
//#region src/routes/pricing.tsx
var $$splitComponentImporter$10 = () => import("./pricing-DXoCMTLP.js");
var Route$10 = createFileRoute("/pricing")({
	head: () => ({ meta: [
		{ title: "Pricing — Urban Grouse" },
		{
			name: "description",
			content: "£1.49 a month for unlimited live forecourt status. Free plan available. Cancel anytime."
		},
		{
			property: "og:title",
			content: "Urban Grouse pricing"
		},
		{
			property: "og:description",
			content: "Simple pricing: free tier, or unlimited for £1.49/mo."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
//#endregion
//#region src/routes/press.tsx
var $$splitComponentImporter$9 = () => import("./press-Co9mxPk1.js");
var Route$9 = createFileRoute("/press")({
	head: () => ({ meta: [
		{ title: "Press — Urban Grouse" },
		{
			name: "description",
			content: "News, coverage, and press assets for Urban Grouse — the UK's live forecourt utility map."
		},
		{
			property: "og:title",
			content: "Urban Grouse press room"
		},
		{
			property: "og:description",
			content: "Coverage, stats, and downloads for reporters."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
//#endregion
//#region src/routes/login.tsx
var $$splitComponentImporter$8 = () => import("./login-Cg2WdBaa.js");
var Route$8 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Log in — Urban Grouse" }, {
		name: "description",
		content: "Log in to Urban Grouse to see live forecourt utilities on your route."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
//#endregion
//#region src/routes/how-it-works.tsx
var $$splitComponentImporter$7 = () => import("./how-it-works-Dao6wM22.js");
var Route$7 = createFileRoute("/how-it-works")({
	head: () => ({ meta: [
		{ title: "How it works — Urban Grouse" },
		{
			name: "description",
			content: "Search your route, see live forecourt utilities, and drive straight to a station that actually works."
		},
		{
			property: "og:title",
			content: "How Urban Grouse works"
		},
		{
			property: "og:description",
			content: "Live status for every petrol station utility, updated by drivers and staff."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
//#endregion
//#region src/routes/get-app.tsx
var $$splitComponentImporter$6 = () => import("./get-app-C80cQ_K3.js");
var Route$6 = createFileRoute("/get-app")({
	head: () => ({ meta: [
		{ title: "Get the app — Urban Grouse" },
		{
			name: "description",
			content: "Download Urban Grouse on iPhone and Android. Live UK forecourt utility status. £1.49/month."
		},
		{
			property: "og:title",
			content: "Get Urban Grouse"
		},
		{
			property: "og:description",
			content: "Live petrol-station status on iOS and Android."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
//#endregion
//#region src/routes/forecourts.tsx
var $$splitComponentImporter$5 = () => import("./forecourts-DotQduFB.js");
var Route$5 = createFileRoute("/forecourts")({
	head: () => ({ meta: [
		{ title: "For forecourts — Urban Grouse" },
		{
			name: "description",
			content: "Turn every working utility into a visit. Live status for site owners, franchisees, and dealer groups."
		},
		{
			property: "og:title",
			content: "Urban Grouse for forecourts"
		},
		{
			property: "og:description",
			content: "Drive footfall by broadcasting your working utilities, live."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
//#endregion
//#region src/routes/drivers.tsx
var $$splitComponentImporter$4 = () => import("./drivers-CX6J4aPt.js");
var Route$4 = createFileRoute("/drivers")({
	head: () => ({ meta: [
		{ title: "For drivers — Urban Grouse" },
		{
			name: "description",
			content: "Save time, fuel, and frustration. Urban Grouse tells you which forecourt utilities actually work before you pull in."
		},
		{
			property: "og:title",
			content: "Urban Grouse for drivers"
		},
		{
			property: "og:description",
			content: "Real-time forecourt utilities for every UK petrol station on your route."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
//#endregion
//#region src/routes/contact.tsx
var $$splitComponentImporter$3 = () => import("./contact-BURCYC1K.js");
var Route$3 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Urban Grouse" },
		{
			name: "description",
			content: "Get in touch with Urban Grouse — for drivers, forecourt operators, and press."
		},
		{
			property: "og:title",
			content: "Contact Urban Grouse"
		},
		{
			property: "og:description",
			content: "Drop us a line. We usually reply within a day."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
//#endregion
//#region src/routes/careers.tsx
var $$splitComponentImporter$2 = () => import("./careers-D5uOt2NO.js");
var Route$2 = createFileRoute("/careers")({
	head: () => ({ meta: [
		{ title: "Careers — Urban Grouse" },
		{
			name: "description",
			content: "Join a small team building an honest map for UK drivers. Remote-friendly. London HQ."
		},
		{
			property: "og:title",
			content: "Careers at Urban Grouse"
		},
		{
			property: "og:description",
			content: "We're hiring engineers, designers, and forecourt success managers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
//#endregion
//#region src/routes/about.tsx
var $$splitComponentImporter$1 = () => import("./about-C3Py_F4w.js");
var Route$1 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Urban Grouse" },
		{
			name: "description",
			content: "We build honest tools for UK drivers. Urban Grouse is a live forecourt map made by people who queue for petrol too."
		},
		{
			property: "og:title",
			content: "About Urban Grouse"
		},
		{
			property: "og:description",
			content: "The forecourt truth-teller for UK drivers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter = () => import("./routes-CpNfzNQ7.js");
var Route = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Urban Grouse — Live petrol station status near you" }, {
		name: "description",
		content: "See which fuel-station utilities — toilets, car wash, air, ATM, coffee — are actually working right now. Save time. Save fuel."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
//#region src/routeTree.gen.ts
var StatusApiRoute = Route$11.update({
	id: "/status-api",
	path: "/status-api",
	getParentRoute: () => Route$12
});
var PricingRoute = Route$10.update({
	id: "/pricing",
	path: "/pricing",
	getParentRoute: () => Route$12
});
var PressRoute = Route$9.update({
	id: "/press",
	path: "/press",
	getParentRoute: () => Route$12
});
var LoginRoute = Route$8.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$12
});
var HowItWorksRoute = Route$7.update({
	id: "/how-it-works",
	path: "/how-it-works",
	getParentRoute: () => Route$12
});
var GetAppRoute = Route$6.update({
	id: "/get-app",
	path: "/get-app",
	getParentRoute: () => Route$12
});
var ForecourtsRoute = Route$5.update({
	id: "/forecourts",
	path: "/forecourts",
	getParentRoute: () => Route$12
});
var DriversRoute = Route$4.update({
	id: "/drivers",
	path: "/drivers",
	getParentRoute: () => Route$12
});
var ContactRoute = Route$3.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$12
});
var CareersRoute = Route$2.update({
	id: "/careers",
	path: "/careers",
	getParentRoute: () => Route$12
});
var AboutRoute = Route$1.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$12
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$12
	}),
	AboutRoute,
	CareersRoute,
	ContactRoute,
	DriversRoute,
	ForecourtsRoute,
	GetAppRoute,
	HowItWorksRoute,
	LoginRoute,
	PressRoute,
	PricingRoute,
	StatusApiRoute
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
