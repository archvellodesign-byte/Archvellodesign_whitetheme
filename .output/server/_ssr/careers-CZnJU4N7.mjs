import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { a as roles } from "./router-BqVpvMw7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/careers-CZnJU4N7.js
var import_jsx_runtime = require_jsx_runtime();
function CareersPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Careers",
		title: "Work on buildings that outlive the drawings",
		lead: "We hire people who care about the detail — and give them the projects to prove it."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row g-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "col-lg-4 reveal",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow mb-2",
						children: "Open roles"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3",
						children: "Now hiring"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule mb-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-2",
						children: "We’re always interested in connecting with creative minds who share our passion for architecture, innovation, and thoughtful design. Send us your portfolio, and let's explore the possibilities of working together."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						className: "btn btn-ghost mt-2",
						to: "/contact",
						children: "Send an open application"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-lg-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row g-4",
					children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-md-6 reveal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "service h-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "num",
									children: r.type
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: r.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.text }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow mt-3 mb-0",
									children: r.location
								})
							]
						})
					}, r.title))
				})
			})]
		})
	}) })] });
}
//#endregion
export { CareersPage as component };
