import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteLayout-CJ4aGKVf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var archvello_design_logo_default = "/assets/archvello-design-logo-D_C9oIqK.png";
var megaMenus = [{
	to: "/about",
	label: "About",
	groups: [{
		heading: "Studio",
		links: [
			{
				to: "/about",
				label: "About Archvello"
			},
			{
				to: "/team",
				label: "Meet the Team"
			},
			{
				to: "/careers",
				label: "Careers"
			},
			{
				to: "/blog",
				label: "Journal"
			}
		]
	}, {
		heading: "Work",
		links: [{
			to: "/projects",
			label: "All Projects"
		}, {
			to: "/contact",
			label: "Start a Project"
		}]
	}]
}, {
	to: "/projects",
	label: "Projects",
	groups: [{
		heading: "By Sector",
		links: [
			{
				to: "/projects",
				label: "Hospitality"
			},
			{
				to: "/projects",
				label: "Commercial"
			},
			{
				to: "/projects",
				label: "Residential"
			},
			{
				to: "/projects",
				label: "BIM"
			}
		]
	}, {
		heading: "Explore",
		links: [{
			to: "/projects",
			label: "All Projects"
		}, {
			to: "/contact",
			label: "Start a Project"
		}]
	}]
}];
var servicesMega = {
	intro: {
		index: "03 — Our Services",
		title: "Architectural &\nInterior Drafting",
		text: "Professional drafting and documentation support built around your standards and workflow."
	},
	architectural: [
		"Floor Plans",
		"Detailed Plans",
		"Furniture Plans",
		"Roof Plans",
		"Enlarged Plans",
		"Existing-Condition Plans",
		"As-Built Drawings",
		"Internal Elevations",
		"External Elevations",
		"Building Sections",
		"Wall Sections",
		"Enlarged Sections"
	],
	interior: [
		"Furniture Layouts",
		"General Arrangement Plans",
		"Flooring Plans",
		"Ceiling Plans",
		"Lighting Plans",
		"Finish Plans",
		"Enlarged Plans",
		"Room Elevations",
		"Wall Elevations",
		"Feature-Wall Elevations",
		"Kitchen Elevations",
		"Bathroom Elevations"
	]
};
var navLinks = [
	{
		to: "/",
		label: "Home",
		exact: true
	},
	{
		to: "/blog",
		label: "Blog",
		exact: false
	},
	{
		to: "/contact",
		label: "Contact",
		exact: false
	}
];
function useSiteEffects() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	(0, import_react.useEffect)(() => {
		const nav = document.querySelector(".arch .navbar");
		const onScroll = () => {
			if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
		};
		window.addEventListener("scroll", onScroll);
		onScroll();
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add("in");
					io.unobserve(e.target);
				}
			});
		}, { threshold: .12 });
		document.querySelectorAll(".arch .reveal").forEach((el) => io.observe(el));
		return () => {
			window.removeEventListener("scroll", onScroll);
			io.disconnect();
		};
	}, [pathname]);
}
function SiteHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "navbar navbar-expand-lg fixed-top",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					className: "navbar-brand brand-logo",
					to: "/",
					"aria-label": "Archvello Design — Home",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: archvello_design_logo_default,
						alt: "Archvello Design"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "navbar-toggler",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#mainNav",
					"aria-controls": "mainNav",
					"aria-expanded": "false",
					"aria-label": "Toggle navigation",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "navbar-toggler-icon" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "collapse navbar-collapse",
					id: "mainNav",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "navbar-nav ms-auto align-items-lg-center",
						children: [
							navLinks.slice(0, 1).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "nav-item",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "nav-link",
									to: l.to,
									activeProps: { className: "nav-link active" },
									activeOptions: { exact: l.exact },
									children: l.label
								})
							}, l.to)),
							megaMenus.slice(0, 1).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "nav-item has-mega",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "nav-link",
									to: m.to,
									children: [
										m.label,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mega-caret",
											children: "▾"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mega-menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "container",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "row g-4",
											children: m.groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-lg-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mega-heading",
													children: g.heading
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mega-list",
													children: g.links.map((gl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
														to: gl.to,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mega-arrow",
																children: "→"
															}),
															" ",
															gl.label
														]
													}) }, gl.label))
												})]
											}, g.heading))
										})
									})
								})]
							}, m.label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "nav-item has-mega",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "nav-link",
									to: "/",
									hash: "services",
									activeProps: { className: "nav-link" },
									children: ["Services ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mega-caret",
										children: "▾"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mega-menu mega-services",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "container",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "row g-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "col-lg-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mega-heading",
															children: servicesMega.intro.index
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
															className: "mega-services__title",
															children: [
																"Architectural &",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
																"Interior Drafting"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mega-services__text",
															children: servicesMega.intro.text
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "col-6 col-lg-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mega-heading",
															children: "Interior Drafting"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
															className: "mega-plain",
															children: servicesMega.interior.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
															className: "mega-explore",
															to: "/",
															hash: "services",
															children: "Explore Interior Drafting →"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "col-6 col-lg-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mega-heading",
															children: "Architectural Drafting"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
															className: "mega-plain",
															children: servicesMega.architectural.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
															className: "mega-explore",
															to: "/",
															hash: "services",
															children: "Explore Architectural Drafting →"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "col-lg-3 d-none d-lg-block",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
														className: "mega-card",
														to: "/",
														hash: "services",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: "/img/interior.jpg",
																alt: "Interior documentation support",
																loading: "lazy"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mega-card__label",
																children: "Documentation"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "mega-card__title",
																children: [
																	"Your standards.",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
																	"Our support."
																]
															})
														]
													})
												})
											]
										})
									})
								})]
							}),
							megaMenus.slice(1).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "nav-item has-mega",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "nav-link",
									to: m.to,
									children: [
										m.label,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mega-caret",
											children: "▾"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mega-menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "container",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "row g-4",
											children: m.groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "col-lg-6",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mega-heading",
													children: g.heading
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mega-list",
													children: g.links.map((gl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
														to: gl.to,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mega-arrow",
																children: "→"
															}),
															" ",
															gl.label
														]
													}) }, gl.label))
												})]
											}, g.heading))
										})
									})
								})]
							}, m.label)),
							navLinks.slice(1).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "nav-item",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "nav-link",
									to: l.to,
									activeProps: { className: "nav-link active" },
									activeOptions: { exact: l.exact },
									children: l.label
								})
							}, l.to)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "nav-item ms-lg-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									className: "btn btn-gold",
									to: "/contact",
									children: "Get a Quote"
								})
							})
						]
					})
				})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-md-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "navbar-brand brand-logo mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: archvello_design_logo_default,
								alt: "Archvello Design"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-2 mb-0",
							children: "Design documentation, coordination and BIM consultancy for the global AEC industry."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "col-6 col-md-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-12 col-md-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-3",
								children: "Studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex flex-column gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-2",
									children: "42/13 Vijay-Park, Moujpur, New Delhi, India"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:info@archvellodesign.com",
									children: "info@archvellodesign.com"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "social-row",
								"aria-label": "Archvello Design on social media",
								children: [
									{
										label: "Instagram",
										href: "https://www.instagram.com/archvellodesign",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "2",
													y: "2",
													width: "20",
													height: "20",
													rx: "5",
													ry: "5"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
													x1: "17.5",
													x2: "17.51",
													y1: "6.5",
													y2: "6.5"
												})
											]
										})
									},
									{
										label: "LinkedIn",
										href: "https://www.linkedin.com/company/archvellodesign",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "2",
													y: "9",
													width: "4",
													height: "12"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: "4",
													cy: "4",
													r: "2"
												})
											]
										})
									},
									{
										label: "X",
										href: "https://x.com/archvellodesign",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											style: {
												fill: "currentColor",
												stroke: "none"
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" })
										})
									},
									{
										label: "Facebook",
										href: "https://www.facebook.com/archvellodesign",
										icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" })
										})
									}
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "social-btn",
									href: item.href,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": `${item.label} — Archvello Design`,
									title: item.label,
									children: item.icon
								}, item.label))
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted-2 mb-0",
				style: { fontSize: ".82rem" },
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Archvello Design. All rights reserved."
				]
			})
		]
	}) });
}
function PageHero({ eyebrow, title, lead }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "page-hero",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-3",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-3",
					children: title
				}),
				lead ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lead text-muted-2 mb-0",
					children: lead
				}) : null
			]
		})
	});
}
function SiteLayout({ children }) {
	useSiteEffects();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "arch",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { SiteLayout as n, PageHero as t };
