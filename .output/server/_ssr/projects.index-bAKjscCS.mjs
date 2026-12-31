import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { i as projects } from "./router-wYnZN0yU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects.index-bAKjscCS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var filters = [
	["all", "All"],
	["hospitality", "Hospitality"],
	["commercial", "Commercial"],
	["residential", "Residential"],
	["bim", "BIM"]
];
function ProjectsPage() {
	const [active, setActive] = (0, import_react.useState)("all");
	const shown = projects.filter((p) => active === "all" || p.cat === active);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Selected work",
		title: "Projects",
		lead: "A cross-section of documentation, coordination and visualization work delivered for clients worldwide."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 reveal",
			children: filters.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `filter-btn${active === key ? " active" : ""}`,
				onClick: () => setActive(key),
				children: label
			}, key))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row g-4",
			children: shown.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "col-md-6 reveal",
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
		})]
	}) })] });
}
//#endregion
export { ProjectsPage as component };
