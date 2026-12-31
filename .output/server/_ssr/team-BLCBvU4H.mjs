import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { o as team } from "./router-wYnZN0yU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-BLCBvU4H.js
var import_jsx_runtime = require_jsx_runtime();
function TeamPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "The people",
		title: "Meet the team behind the drawings",
		lead: "A senior-led studio — the people you brief are the people who draw, coordinate and sign off your packages."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "team-page",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row g-5",
				children: team.map((member, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-md-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "team-profile",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: member.img,
							alt: `${member.name}, ${member.role} at Archvello Design`,
							loading: "lazy",
							width: 800,
							height: 1e3
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "team-profile__copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "team-profile__number",
									children: ["0", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "role",
									children: member.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: member.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: member.text }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${member.email}`,
									children: member.email
								})
							]
						})]
					})
				}, member.name))
			})
		})
	})] });
}
//#endregion
export { TeamPage as component };
