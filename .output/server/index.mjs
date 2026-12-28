globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/.htaccess": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"112-SCRJA7+Ia/ouz3jPgr60zKd5NOA\"",
		"mtime": "2026-12-28T06:49:43.951Z",
		"size": 274,
		"path": "../public/.htaccess"
	},
	"/assets/about-DXaTB2oY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b60-CSWnvy724bOeO+A9c0sUordSio0\"",
		"mtime": "2026-12-28T07:49:44.897Z",
		"size": 2912,
		"path": "../public/assets/about-DXaTB2oY.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"aeb-EFCAUNNyalJGKrElcl/t/g/BNWs\"",
		"mtime": "2026-12-13T14:44:28.553Z",
		"size": 2795,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"91-S3YlznnQxKjnH7SIgoQS6mChKsU\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 145,
		"path": "../public/robots.txt"
	},
	"/assets/archvello-design-logo-D_C9oIqK.png": {
		"type": "image/png",
		"etag": "\"1d7ea-8cjeh+baZink1u1C5ymoKUVEXv8\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 120810,
		"path": "../public/assets/archvello-design-logo-D_C9oIqK.png"
	},
	"/assets/blog-Co1rKfqE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3aa-HQMbOqdBbm6AQ4OpDoDQfjyh47g\"",
		"mtime": "2026-12-28T07:49:44.898Z",
		"size": 938,
		"path": "../public/assets/blog-Co1rKfqE.js"
	},
	"/assets/careers-DgXU7BAU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d1-P98D5B4fDWQUxOj8yF5ug8ADH2E\"",
		"mtime": "2026-12-28T07:49:44.898Z",
		"size": 1489,
		"path": "../public/assets/careers-DgXU7BAU.js"
	},
	"/assets/client-adrian-DXLOKWoT.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ead7-IPxKwyeNIIOPEkjT6FlZ7xKg+2o\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 125655,
		"path": "../public/assets/client-adrian-DXLOKWoT.jpg"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"878-l5OnmYqMgtigcf76OoQoSWwV/ug\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 2168,
		"path": "../public/sitemap.xml"
	},
	"/assets/client-helena-JP7oUegE.jpg": {
		"type": "image/jpeg",
		"etag": "\"2102c-f6gUSf6SS8mAtApMuA4JbldA2ao\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 135212,
		"path": "../public/assets/client-helena-JP7oUegE.jpg"
	},
	"/assets/contact-Dumsh5sG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d3d-iJYExgimCml9n5ciOfkmRXaARrs\"",
		"mtime": "2026-12-28T07:49:44.900Z",
		"size": 68925,
		"path": "../public/assets/contact-Dumsh5sG.js"
	},
	"/assets/client-sulin-D_Zjcb1R.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ea36-THx0UKqkDTVMFiIORyxnhm23j88\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 125494,
		"path": "../public/assets/client-sulin-D_Zjcb1R.jpg"
	},
	"/assets/projects.index-BKyGX7E9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c7-W7GeXcqMwy1AnQQySORxL1wwSLA\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 1223,
		"path": "../public/assets/projects.index-BKyGX7E9.js"
	},
	"/assets/projects-WqwAD28M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66-vQSGu13BrTLEBpfyOto/UuHqT/I\"",
		"mtime": "2026-12-28T07:49:44.900Z",
		"size": 102,
		"path": "../public/assets/projects-WqwAD28M.js"
	},
	"/assets/projects._slug-Ccz2y0al.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a6-PKrDZhgX1T3F+vMNcs1nbDLbWr4\"",
		"mtime": "2026-12-28T07:49:44.900Z",
		"size": 1958,
		"path": "../public/assets/projects._slug-Ccz2y0al.js"
	},
	"/assets/projects._slug-pTHMMWua.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5-zwGm2wIR7xqSA1gD2mfPc4Whh8o\"",
		"mtime": "2026-12-28T07:49:44.900Z",
		"size": 437,
		"path": "../public/assets/projects._slug-pTHMMWua.js"
	},
	"/assets/SiteLayout-yOO0Q8SJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"262f-NFLfArYpZYE7nSeA2hYJcFiwt+4\"",
		"mtime": "2026-12-28T07:49:44.897Z",
		"size": 9775,
		"path": "../public/assets/SiteLayout-yOO0Q8SJ.js"
	},
	"/assets/routes-BSaIq8Ew.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3730-D5MrP9QPjxP9IZ41nRPrgCgJ9FU\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 14128,
		"path": "../public/assets/routes-BSaIq8Ew.js"
	},
	"/assets/index-ACm4FjJu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b076-/GfuqxIz2C1Bg/ufU6L4R7+JBWM\"",
		"mtime": "2026-12-28T07:49:44.897Z",
		"size": 438390,
		"path": "../public/assets/index-ACm4FjJu.js"
	},
	"/assets/team-B0ahx2Ah.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"433-3XZmUlhZLQMbv65gGbfqcUPZRi4\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 1075,
		"path": "../public/assets/team-B0ahx2Ah.js"
	},
	"/assets/styles-SUYjyN87.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"11992-1eZNz118DMcMKVjChadkQ5lp8R0\"",
		"mtime": "2026-12-28T07:49:44.901Z",
		"size": 72082,
		"path": "../public/assets/styles-SUYjyN87.css"
	},
	"/img/about.jpg": {
		"type": "image/jpeg",
		"etag": "\"18e07-gi1qe3ixQf3SRV4rsgepfUNV0JM\"",
		"mtime": "2026-12-13T14:44:28.553Z",
		"size": 101895,
		"path": "../public/img/about.jpg"
	},
	"/img/hero.jpg": {
		"type": "image/jpeg",
		"etag": "\"2cdb0-Fq7RwwpxyGnOQ9Z3NUT6a3nRdaQ\"",
		"mtime": "2026-12-13T14:44:28.554Z",
		"size": 183728,
		"path": "../public/img/hero.jpg"
	},
	"/css/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"7e25-t4LmVZxdXxMWgCMZRziImOzHdGs\"",
		"mtime": "2026-12-13T14:44:28.552Z",
		"size": 32293,
		"path": "../public/css/site.css"
	},
	"/img/p2.jpg": {
		"type": "image/jpeg",
		"etag": "\"2172d-bf8XOBiiMbey6r5fG06H8Ad8Abk\"",
		"mtime": "2026-12-13T14:44:28.557Z",
		"size": 137005,
		"path": "../public/img/p2.jpg"
	},
	"/img/interior.jpg": {
		"type": "image/jpeg",
		"etag": "\"219e1-+vMunfbaykWga+UfQ1vlYW7pBR0\"",
		"mtime": "2026-12-13T14:44:28.555Z",
		"size": 137697,
		"path": "../public/img/interior.jpg"
	},
	"/contact/send-mail.php": {
		"type": "application/x-httpd-php",
		"etag": "\"2518-baMiUBdBRP8n9UrlsgT1dKH1+Zg\"",
		"mtime": "2026-12-27T13:38:31.462Z",
		"size": 9496,
		"path": "../public/contact/send-mail.php"
	},
	"/img/p1.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f148-qj8vctg9xmN4pFOEAgZ60VrjGuw\"",
		"mtime": "2026-12-13T14:44:28.556Z",
		"size": 127304,
		"path": "../public/img/p1.jpg"
	},
	"/img/p4.jpg": {
		"type": "image/jpeg",
		"etag": "\"124a6-6JQiw8cf5Fri8cvFgqWduAdHS94\"",
		"mtime": "2026-12-13T14:44:28.558Z",
		"size": 74918,
		"path": "../public/img/p4.jpg"
	},
	"/img/t1.jpg": {
		"type": "image/jpeg",
		"etag": "\"a17e-w9D2d0X5bmrZmenu9NHr1S8G+BA\"",
		"mtime": "2026-12-13T14:44:28.559Z",
		"size": 41342,
		"path": "../public/img/t1.jpg"
	},
	"/img/p3.jpg": {
		"type": "image/jpeg",
		"etag": "\"19e0a-CKJhkETfNi8EDAOPd5tTCfBeBdg\"",
		"mtime": "2026-12-13T14:44:28.558Z",
		"size": 105994,
		"path": "../public/img/p3.jpg"
	},
	"/img/t2.jpg": {
		"type": "image/jpeg",
		"etag": "\"a24b-Jx5/aVxblbipI5aQaaDwHPX7Khk\"",
		"mtime": "2026-12-13T14:44:28.559Z",
		"size": 41547,
		"path": "../public/img/t2.jpg"
	},
	"/img/t4.jpg": {
		"type": "image/jpeg",
		"etag": "\"78b0-Aqvcq0Y85SGg18F4ukpn4cY+9mc\"",
		"mtime": "2026-12-13T14:44:28.560Z",
		"size": 30896,
		"path": "../public/img/t4.jpg"
	},
	"/img/t3.jpg": {
		"type": "image/jpeg",
		"etag": "\"8609-K14ehCrPk1kUxppJCMPAORUV1Os\"",
		"mtime": "2026-12-13T14:44:28.560Z",
		"size": 34313,
		"path": "../public/img/t3.jpg"
	},
	"/img/t5.jpeg": {
		"type": "image/jpeg",
		"etag": "\"2f883-1rHE5wNXoVos9PKQVS/3iHNVoXQ\"",
		"mtime": "2026-12-13T14:44:28.561Z",
		"size": 194691,
		"path": "../public/img/t5.jpeg"
	},
	"/img/t6.png": {
		"type": "image/png",
		"etag": "\"1d484a-+dWAuf9hXWJ3/5pnjMMSfoimIts\"",
		"mtime": "2026-12-13T14:44:28.564Z",
		"size": 1919050,
		"path": "../public/img/t6.png"
	},
	"/img/t7.png": {
		"type": "image/png",
		"etag": "\"1d7902-pHBflb+DAjxZ256C/RkvsD7BUP8\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 1931522,
		"path": "../public/img/t7.png"
	},
	"/img/t8.png": {
		"type": "image/png",
		"etag": "\"1b607d-heh4bO9+73IltINtgOAD/0E1PEw\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 1794173,
		"path": "../public/img/t8.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_ydtgpw = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ydtgpw
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
