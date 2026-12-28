import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DwB9AM7b.js
var import_jsx_runtime = require_jsx_runtime();
var values = [
	["Standards first", "Your templates, families and naming conventions — never ours imposed on you."],
	["One accountable team", "A named lead per project, not a rotating pool of resources."],
	["Drawings that build", "Every sheet is checked against constructability, not just geometry."],
	["Transparent programme", "Weekly issue logs and a delivery tracker you can see at any time."]
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "The studio",
			title: "Built around drawings, standards and people",
			lead: "Eighteen years of documentation practice, delivered by architects and engineers trained in global design standards."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-5 align-items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-lg-6 reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/img/about.jpg",
						alt: "Architects reviewing construction drawings in the studio",
						className: "img-fluid",
						loading: "lazy",
						width: 1200,
						height: 900
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-lg-6 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-2",
							children: "Who we are"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3",
							children: "An extension of your practice"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule mb-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-2",
							children: "We work alongside practices in London, New York, Dubai and Singapore on large-scale, iconic developments — from early design intent through to issued-for-construction sets and as-built handover."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-2",
							children: "Our teams plug directly into your workflow, so what we hand back reads as if your own team drew it."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							className: "btn btn-ghost mt-3",
							to: "/contact",
							children: "Talk to the studio"
						})
					]
				})]
			})
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row text-center g-4 reveal",
					children: [
						[
							"20",
							"+",
							"Specialists"
						],
						[
							"200",
							"+",
							"Projects Delivered"
						],
						[
							"5",
							"",
							"Countries"
						],
						[
							"8",
							"+",
							"Years of Practice"
						]
					].map(([n, p, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-6 col-md-3 stat",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "num",
								children: n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rule",
								children: p
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lbl",
								children: l
							})
						]
					}, l))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-lg-4 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-2",
							children: "How we work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3",
							children: "Our principles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-lg-8 reveal",
					children: values.map(([name, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sector",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: desc })]
					}, name))
				})]
			})
		}) })
	] });
}
//#endregion
export { AboutPage as component };
