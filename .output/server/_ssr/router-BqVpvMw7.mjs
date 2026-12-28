import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { J as notFound, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, x as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-data-CudptFkc.js
var projects = [
	{
		slug: "meridian-grand-hotel",
		img: "/img/p1.jpg",
		title: "",
		cat: "hospitality",
		label: "Hospitality",
		location: "Dubai, UAE",
		year: "2024",
		scope: "Architecture & Interior Documentation",
		client: "Meridian Hospitality Group",
		summary: "A 320-key luxury hotel documented end-to-end in Revit, from concept coordination to issued-for-construction packages.",
		details: [
			"LOD 350 architectural model with fully coordinated interior fit-out zones.",
			"Tender and construction drawing sets issued across 14 packages.",
			"Clash-free coordination with MEPF and structural consultants."
		]
	},
	{
		slug: "northline-corporate-campus",
		img: "/img/p2.jpg",
		title: "",
		cat: "commercial",
		label: "Commercial",
		location: "London, UK",
		year: "2023",
		scope: "BIM Delivery & MEPF Coordination",
		client: "Northline Estates",
		summary: "A three-building workplace campus delivered on a shared BIM execution plan with weekly federated model reviews.",
		details: [
			"BEP authoring aligned to ISO 19650 information requirements.",
			"Federated model coordination across five consultant teams.",
			"As-built model handover for facility management."
		]
	},
	{
		slug: "civic-centre-bim-delivery",
		img: "/img/p3.jpg",
		title: "",
		cat: "bim",
		label: "BIM",
		location: "Singapore",
		year: "2024",
		scope: "Scan to BIM & Model Audit",
		client: "City Development Authority",
		summary: "Point-cloud survey converted into an accurate as-built model supporting a phased civic retrofit programme.",
		details: [
			"1.2 million sq ft scanned and modelled to LOD 300.",
			"Model audits against national BIM submission standards.",
			"Phasing views supporting a live, occupied refurbishment."
		]
	},
	{
		slug: "casa-lumiere-residence",
		img: "/img/p4.jpg",
		title: "",
		cat: "residential",
		label: "Residential",
		location: "Côte d'Azur, France",
		year: "2025",
		scope: "Documentation & 3D Visualization",
		client: "Private Client",
		summary: "A cliffside private residence with bespoke joinery detailing and photoreal visualization for client approvals.",
		details: [
			"Full joinery and stone-cladding detail packages.",
			"Unreal Engine walkthrough for design sign-off.",
			"Sun-path and shading studies for glazing strategy."
		]
	}
];
var posts = [
	{
		slug: "iso-19650-in-practice",
		title: "ISO 19650 in practice: what actually changes on site",
		date: "12 August 2026",
		cat: "BIM",
		excerpt: "Information management standards look like paperwork until a clash costs six weeks. Here is how we operationalise ISO 19650 across delivery teams."
	},
	{
		slug: "detailing-hospitality-interiors",
		title: "Detailing hospitality interiors for tender",
		date: "28 July 2026",
		cat: "Interiors",
		excerpt: "Hotel fit-outs live or die on the joinery package. A look at the detail hierarchy we use to keep contractors pricing the same thing."
	},
	{
		slug: "scan-to-bim-retrofit",
		title: "Scan to BIM: retrofitting an occupied building",
		date: "09 July 2026",
		cat: "Technology",
		excerpt: "Registering point clouds is the easy part. The value sits in deciding what to model, at what tolerance, and for whom."
	}
];
var roles = [
	{
		title: "Senior BIM Coordinator",
		location: "Remote · India",
		type: "Full-time",
		text: "Lead federated model coordination for large hospitality and commercial projects."
	},
	{
		title: "Architectural Technologist",
		location: "Remote · India",
		type: "Full-time",
		text: "Produce tender and construction packages to RIBA and AIA standards."
	},
	{
		title: "3D Visualization Artist",
		location: "Remote · India",
		type: "Full-time",
		text: "Craft photoreal stills and walkthroughs in 3ds Max, Corona and Unreal Engine."
	},
	{
		title: "Interior Detailer",
		location: "Remote · India",
		type: "Contract",
		text: "Detail joinery, ceilings and finishes packages for hotel and workplace interiors."
	}
];
var team = [
	{
		img: "/img/t5.jpeg",
		name: "Harish Malik",
		role: "Co-Founder & CEO",
		email: "harish@archvellodesign.com",
		text: "Leads design direction and client engagement across hospitality and civic work."
	},
	{
		img: "/img/t8.png",
		name: "Shahnawaz Saifi",
		role: "Co-Founder & COO",
		email: "shahnawaz@archvellodesign.com",
		text: "Authors BEPs and runs ISO 19650 information delivery on multi-consultant projects."
	},
	{
		img: "/img/t6.png",
		name: "Ar. Bushra Ali",
		role: "Sr. Project Manager",
		email: "bushra@archvellodesign.com",
		text: "Oversees tender and construction packages, standards and drawing QA."
	},
	{
		img: "/img/t2.jpg",
		name: "Saif Ali Khan",
		role: "Project Manager",
		email: "saif@archvellodesign.com",
		text: "Directs photoreal stills, animation and real-time walkthroughs for competitions."
	}
];
var testimonials = [
	{
		quote: "They absorbed our templates and standards in a week. The packages came back reading exactly like our own drawings — only faster.",
		name: "Helena Voss",
		role: "Associate Director, India"
	},
	{
		quote: "Federated coordination was the calmest part of the programme. Zero rework packages on a three-building campus is unheard of for us.",
		name: "Adrian Cole",
		role: "Project Director, Dubai"
	},
	{
		quote: "1.2 million square feet scanned and modelled around a live civic building, delivered ahead of the handover date.",
		name: "Su-Lin Tan",
		role: "Asset Manager, China"
	}
];
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BqVpvMw7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-SUYjyN87.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const normalizedError = error instanceof Error ? error : new Error(String(error));
	console.error(normalizedError);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(normalizedError, { boundary: "tanstack_root_error_component" });
	}, [normalizedError]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Archvello Design | Architecture & Interior Design" },
			{
				name: "description",
				content: "Explore Archvello Design's architecture and interior design projects, services, and creative approach to designing spaces."
			},
			{
				name: "author",
				content: "Archvello Design"
			},
			{
				property: "og:title",
				content: "Archvello Design | Architecture & Interior Design"
			},
			{
				property: "og:description",
				content: "Explore Archvello Design's architecture and interior design projects, services, and creative approach to designing spaces."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "canonical",
				href: "https://www.archvellodesign.com/"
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
				href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500&family=Inter+Tight:wght@300;400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "stylesheet",
				href: "/css/site.css"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		],
		scripts: [{
			src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",
			defer: true
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$8 = () => import("./routes-D_YvKD2t.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Archvello Design | Architecture, Interiors & BIM Studio" },
		{
			name: "description",
			content: "Archvello Design is a multidisciplinary architecture studio delivering design documentation, BIM consultancy, interiors and 3D visualization for global AEC projects."
		},
		{
			property: "og:title",
			content: "Archvello Design | Architecture, Interiors & BIM Studio"
		},
		{
			property: "og:description",
			content: "Design documentation, BIM consultancy, interiors and 3D visualization for hospitality, commercial, residential and healthcare projects worldwide."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./about-DwB9AM7b.mjs");
var Route$7 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About the Studio | Archvello Design" },
		{
			name: "description",
			content: "Archvello Design is a 480-strong architecture, interiors and BIM studio working with practices in London, New York, Dubai and Singapore."
		},
		{
			property: "og:title",
			content: "About the Studio | Archvello Design"
		},
		{
			property: "og:description",
			content: "Meet the multidisciplinary team behind our documentation, coordination and BIM consultancy work."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./blog-DGnAni0D.mjs");
var Route$6 = createFileRoute("/blog")({
	head: () => ({ meta: [
		{ title: "Journal | Archvello Design on BIM, Interiors & Documentation" },
		{
			name: "description",
			content: "Notes from the studio on ISO 19650, hospitality interior detailing, scan-to-BIM retrofits and construction documentation practice."
		},
		{
			property: "og:title",
			content: "Journal | Archvello Design"
		},
		{
			property: "og:description",
			content: "Practical writing on BIM standards, interior detailing and documentation workflows."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./careers-CZnJU4N7.mjs");
var Route$5 = createFileRoute("/careers")({
	head: () => ({ meta: [
		{ title: "Careers | Join Archvello Design" },
		{
			name: "description",
			content: "Open roles for BIM coordinators, architectural technologists, visualization artists and interior detailers at Archvello Design."
		},
		{
			property: "og:title",
			content: "Careers | Archvello Design"
		},
		{
			property: "og:description",
			content: "Open roles across BIM, documentation, interiors and visualization."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./contact-Bw0rJ52w.mjs");
var Route$4 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact | Request a Quote | Archvello Design" },
		{
			name: "description",
			content: "Share your drawing set, scope or BEP and receive a fee proposal and delivery programme within one business day."
		},
		{
			property: "og:title",
			content: "Contact | Archvello Design"
		},
		{
			property: "og:description",
			content: "Request a fee proposal and delivery programme from our studio."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
objectType({
	fullName: stringType().trim().min(1, "Full name is required").max(120),
	company: stringType().trim().min(1, "Company is required").max(120),
	email: stringType().trim().email("Enter a valid business email").max(255),
	phone: stringType().trim().max(30).optional().or(literalType("")),
	country: stringType().trim().max(80).optional().or(literalType("")),
	projectType: stringType().trim().min(1, "Please select a project type"),
	service: stringType().trim().min(1, "Please select a service"),
	projectSize: stringType().trim().min(1, "Please select an option"),
	timeline: stringType().trim().min(1, "Please select a timeline"),
	requirements: stringType().trim().min(10, "Please add a few details about the project").max(2e3),
	consent: literalType(true, { errorMap: () => ({ message: "Please accept to continue" }) })
});
var $$splitComponentImporter$3 = () => import("./projects--LJrth9c.mjs");
var Route$3 = createFileRoute("/projects")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./team-BLCBvU4H.mjs");
var Route$2 = createFileRoute("/team")({
	head: () => ({ meta: [
		{ title: "Meet the Team | Archvello Design" },
		{
			name: "description",
			content: "Meet the senior architects, BIM specialists and documentation leaders behind Archvello Design."
		},
		{
			property: "og:title",
			content: "Meet the Team | Archvello Design"
		},
		{
			property: "og:description",
			content: "The senior-led team behind Archvello Design's drawings, coordination and project delivery."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./projects.index-bAKjscCS.mjs");
var Route$1 = createFileRoute("/projects/")({
	head: () => ({ meta: [
		{ title: "Projects | Archvello Design Architecture Studio" },
		{
			name: "description",
			content: "Selected hospitality, commercial, residential and BIM projects documented and coordinated by Archvello Design."
		},
		{
			property: "og:title",
			content: "Projects | Archvello Design"
		},
		{
			property: "og:description",
			content: "Browse our hospitality, commercial, residential and BIM delivery projects."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./projects._slug-CcebiJ9u.mjs");
var $$splitNotFoundComponentImporter = () => import("./projects._slug-CHwkm8i8.mjs");
var Route = createFileRoute("/projects/$slug")({
	loader: ({ params }) => {
		const project = projects.find((p) => p.slug === params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Project not found | Archvello Design" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { project } = loaderData;
		return { meta: [
			{ title: `${project.title} | Archvello Design Projects` },
			{
				name: "description",
				content: project.summary
			},
			{
				property: "og:title",
				content: `${project.title} | Archvello Design`
			},
			{
				property: "og:description",
				content: project.summary
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$9
});
var BlogRoute = Route$6.update({
	id: "/blog",
	path: "/blog",
	getParentRoute: () => Route$9
});
var CareersRoute = Route$5.update({
	id: "/careers",
	path: "/careers",
	getParentRoute: () => Route$9
});
var ContactRoute = Route$4.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$9
});
var ProjectsRoute = Route$3.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => Route$9
});
var TeamRoute = Route$2.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => Route$9
});
var ProjectsIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => ProjectsRoute
});
var ProjectsRouteChildren = {
	ProjectsSlugRoute: Route.update({
		id: "/$slug",
		path: "/$slug",
		getParentRoute: () => ProjectsRoute
	}),
	ProjectsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	BlogRoute,
	CareersRoute,
	ContactRoute,
	ProjectsRoute: ProjectsRoute._addFileChildren(ProjectsRouteChildren),
	TeamRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { roles as a, projects as i, Route as n, team as o, posts as r, testimonials as s, router_exports as t };
