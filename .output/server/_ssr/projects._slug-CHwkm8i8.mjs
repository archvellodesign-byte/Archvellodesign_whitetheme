import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects._slug-CHwkm8i8.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "404",
		title: "Project not found",
		lead: "This project may have moved."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			className: "btn btn-gold",
			to: "/projects",
			children: "Back to projects"
		})
	}) })] });
}
//#endregion
export { ProjectNotFound as notFoundComponent };
