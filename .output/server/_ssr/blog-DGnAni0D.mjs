import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { r as posts } from "./router-wYnZN0yU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog-DGnAni0D.js
var import_jsx_runtime = require_jsx_runtime();
function BlogPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Journal",
		title: "Notes from the studio",
		lead: "Practical writing on standards, detailing and the technology behind our delivery."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row g-4",
			children: posts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-md-6 col-lg-4 reveal",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "service h-100",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "num",
							children: p.cat
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.excerpt }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mt-3 mb-0",
							children: p.date
						})
					]
				})
			}, p.slug))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5 reveal",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				className: "btn btn-ghost",
				to: "/contact",
				children: "Subscribe to studio updates"
			})
		})]
	}) })] });
}
//#endregion
export { BlogPage as component };
