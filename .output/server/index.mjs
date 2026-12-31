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
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"91-S3YlznnQxKjnH7SIgoQS6mChKsU\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 145,
		"path": "../public/robots.txt"
	},
	"/assets/about-bWoFM8ZH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b60-A4EWzNHWyhym1154EKuNf0gCa2g\"",
		"mtime": "2026-12-31T15:53:59.066Z",
		"size": 2912,
		"path": "../public/assets/about-bWoFM8ZH.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"aeb-EFCAUNNyalJGKrElcl/t/g/BNWs\"",
		"mtime": "2026-12-13T14:44:28.553Z",
		"size": 2795,
		"path": "../public/favicon.png"
	},
	"/assets/blog-BBcVPkTQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3aa-RpH7c9RKGYJJw8gAqzYL50VY7bo\"",
		"mtime": "2026-12-31T15:53:59.066Z",
		"size": 938,
		"path": "../public/assets/blog-BBcVPkTQ.js"
	},
	"/assets/careers-ejR-nhaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d1-mqTyRSJl6ZONY8QU6As6FTpicZM\"",
		"mtime": "2026-12-31T15:53:59.068Z",
		"size": 1489,
		"path": "../public/assets/careers-ejR-nhaP.js"
	},
	"/assets/archvello-design-logo-D_C9oIqK.png": {
		"type": "image/png",
		"etag": "\"1d7ea-8cjeh+baZink1u1C5ymoKUVEXv8\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 120810,
		"path": "../public/assets/archvello-design-logo-D_C9oIqK.png"
	},
	"/assets/client-adrian-DXLOKWoT.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ead7-IPxKwyeNIIOPEkjT6FlZ7xKg+2o\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 125655,
		"path": "../public/assets/client-adrian-DXLOKWoT.jpg"
	},
	"/assets/client-helena-JP7oUegE.jpg": {
		"type": "image/jpeg",
		"etag": "\"2102c-f6gUSf6SS8mAtApMuA4JbldA2ao\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 135212,
		"path": "../public/assets/client-helena-JP7oUegE.jpg"
	},
	"/assets/client-sulin-D_Zjcb1R.jpg": {
		"type": "image/jpeg",
		"etag": "\"1ea36-THx0UKqkDTVMFiIORyxnhm23j88\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 125494,
		"path": "../public/assets/client-sulin-D_Zjcb1R.jpg"
	},
	"/assets/contact-DBrHCqNu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d36-9msUcp/ASqLjMrcpFecFaxzEEKo\"",
		"mtime": "2026-12-31T15:53:59.068Z",
		"size": 68918,
		"path": "../public/assets/contact-DBrHCqNu.js"
	},
	"/assets/projects-_Ty3Kpk7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66-f7r4vYjFVdjotaXkBqsDP0Fxl1c\"",
		"mtime": "2026-12-31T15:53:59.070Z",
		"size": 102,
		"path": "../public/assets/projects-_Ty3Kpk7.js"
	},
	"/assets/projects.index-Dpb6RJmn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c7-TETbe2hlmQvPBwJjVQaGQYH4Jb8\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 1223,
		"path": "../public/assets/projects.index-Dpb6RJmn.js"
	},
	"/assets/projects._slug-BB8Eq8oH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5-sqNVX00MHtEnwVvilsvraxKLjC8\"",
		"mtime": "2026-12-31T15:53:59.070Z",
		"size": 437,
		"path": "../public/assets/projects._slug-BB8Eq8oH.js"
	},
	"/assets/projects._slug-xYIgBSxE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a6-7gyTxMhBEWoLcFH9+SKr4v1zVGo\"",
		"mtime": "2026-12-31T15:53:59.070Z",
		"size": 1958,
		"path": "../public/assets/projects._slug-xYIgBSxE.js"
	},
	"/assets/routes-MQHi-1m9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3730-/Ww1J6kVrXhDI2XMOS4MAGxNUis\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 14128,
		"path": "../public/assets/routes-MQHi-1m9.js"
	},
	"/assets/styles-SUYjyN87.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"11992-1eZNz118DMcMKVjChadkQ5lp8R0\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 72082,
		"path": "../public/assets/styles-SUYjyN87.css"
	},
	"/assets/team-B82kUuA1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"433-19KLFfdWKtFj9Rrrlsi0TJook+g\"",
		"mtime": "2026-12-31T15:53:59.071Z",
		"size": 1075,
		"path": "../public/assets/team-B82kUuA1.js"
	},
	"/assets/SiteLayout-1LVRxO8x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"262f-SvGcZih4wVrExiuz1YHBJMVZmpo\"",
		"mtime": "2026-12-31T15:53:59.066Z",
		"size": 9775,
		"path": "../public/assets/SiteLayout-1LVRxO8x.js"
	},
	"/.htaccess": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"22b-U/LglX1Xg3bYQfafM5I8UgM+V2U\"",
		"mtime": "2026-12-31T15:05:29.848Z",
		"size": 555,
		"path": "../public/.htaccess"
	},
	"/css/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"7e25-t4LmVZxdXxMWgCMZRziImOzHdGs\"",
		"mtime": "2026-12-13T14:44:28.552Z",
		"size": 32293,
		"path": "../public/css/site.css"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"878-l5OnmYqMgtigcf76OoQoSWwV/ug\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 2168,
		"path": "../public/sitemap.xml"
	},
	"/assets/index-DMge4ufC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6b076-Fje95plBurrlHti2Wql0FQShVVM\"",
		"mtime": "2026-12-31T15:53:59.066Z",
		"size": 438390,
		"path": "../public/assets/index-DMge4ufC.js"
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
	"/img/p1.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f148-qj8vctg9xmN4pFOEAgZ60VrjGuw\"",
		"mtime": "2026-12-13T14:44:28.556Z",
		"size": 127304,
		"path": "../public/img/p1.jpg"
	},
	"/contact/send-mail.php": {
		"type": "application/x-httpd-php",
		"etag": "\"2518-baMiUBdBRP8n9UrlsgT1dKH1+Zg\"",
		"mtime": "2026-12-31T14:59:07.403Z",
		"size": 9496,
		"path": "../public/contact/send-mail.php"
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
	"/img/t2.jpg": {
		"type": "image/jpeg",
		"etag": "\"a24b-Jx5/aVxblbipI5aQaaDwHPX7Khk\"",
		"mtime": "2026-12-13T14:44:28.559Z",
		"size": 41547,
		"path": "../public/img/t2.jpg"
	},
	"/img/p3.jpg": {
		"type": "image/jpeg",
		"etag": "\"19e0a-CKJhkETfNi8EDAOPd5tTCfBeBdg\"",
		"mtime": "2026-12-13T14:44:28.558Z",
		"size": 105994,
		"path": "../public/img/p3.jpg"
	},
	"/img/p4.jpg": {
		"type": "image/jpeg",
		"etag": "\"124a6-6JQiw8cf5Fri8cvFgqWduAdHS94\"",
		"mtime": "2026-12-13T14:44:28.558Z",
		"size": 74918,
		"path": "../public/img/p4.jpg"
	},
	"/img/t5.jpeg": {
		"type": "image/jpeg",
		"etag": "\"2f883-1rHE5wNXoVos9PKQVS/3iHNVoXQ\"",
		"mtime": "2026-12-13T14:44:28.561Z",
		"size": 194691,
		"path": "../public/img/t5.jpeg"
	},
	"/img/t3.jpg": {
		"type": "image/jpeg",
		"etag": "\"8609-K14ehCrPk1kUxppJCMPAORUV1Os\"",
		"mtime": "2026-12-13T14:44:28.560Z",
		"size": 34313,
		"path": "../public/img/t3.jpg"
	},
	"/img/t4.jpg": {
		"type": "image/jpeg",
		"etag": "\"78b0-Aqvcq0Y85SGg18F4ukpn4cY+9mc\"",
		"mtime": "2026-12-13T14:44:28.560Z",
		"size": 30896,
		"path": "../public/img/t4.jpg"
	},
	"/img/t1.jpg": {
		"type": "image/jpeg",
		"etag": "\"a17e-w9D2d0X5bmrZmenu9NHr1S8G+BA\"",
		"mtime": "2026-12-13T14:44:28.559Z",
		"size": 41342,
		"path": "../public/img/t1.jpg"
	},
	"/img/t6.png": {
		"type": "image/png",
		"etag": "\"1d484a-+dWAuf9hXWJ3/5pnjMMSfoimIts\"",
		"mtime": "2026-12-13T14:44:28.564Z",
		"size": 1919050,
		"path": "../public/img/t6.png"
	},
	"/img/t8.png": {
		"type": "image/png",
		"etag": "\"1b607d-heh4bO9+73IltINtgOAD/0E1PEw\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 1794173,
		"path": "../public/img/t8.png"
	},
	"/img/t7.png": {
		"type": "image/png",
		"etag": "\"1d7902-pHBflb+DAjxZ256C/RkvsD7BUP8\"",
		"mtime": "2026-12-13T14:44:28.580Z",
		"size": 1931522,
		"path": "../public/img/t7.png"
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
