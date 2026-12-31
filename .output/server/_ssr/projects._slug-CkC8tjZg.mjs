import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { i as projects, n as Route } from "./router-wYnZN0yU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects._slug-CkC8tjZg.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectDetail() {
	const { project } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: project.label,
			title: project.title,
			lead: project.summary
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row g-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-lg-8 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: project.img,
							alt: project.title,
							className: "img-fluid mb-4",
							loading: "lazy",
							width: 1024,
							height: 768
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3",
							children: "Scope of delivery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule mb-4" }),
						project.details.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sector",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-2",
								children: d
							})
						}, d)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							className: "btn btn-gold mt-4",
							to: "/contact",
							children: "Discuss a similar project"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-lg-4 reveal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "service",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-3",
							children: "Project facts"
						}), [
							["Client", project.client],
							["Location", project.location],
							["Year", project.year],
							["Scope", project.scope]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sector",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: k }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: v })]
						}, k))]
					})
				})]
			})
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow mb-2",
						children: "More work"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-4",
						children: "Other projects"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "row g-4",
						children: projects.filter((p) => p.slug !== project.slug).slice(0, 3).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "col-md-4 reveal",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "tile",
								to: "/projects/$slug",
								params: { slug: p.slug },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.img,
									alt: p.title,
									loading: "lazy",
									width: 1024,
									height: 768
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "cap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.title })]
								})]
							})
						}, p.slug))
					})
				]
			})
		})
	] });
}
//#endregion
export { ProjectDetail as component };
