import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout } from "./SiteLayout-CJ4aGKVf.mjs";
import { i as projects, s as testimonials } from "./router-BqVpvMw7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D_YvKD2t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var slides = [
	{
		src: "/img/hero.jpg",
		alt: "Modern architecture at dusk",
		eyebrow: "Architecture · Interiors · BIM"
	},
	{
		src: "/img/p1.jpg",
		alt: "Hospitality interior lobby",
		eyebrow: "Hospitality · Interiors"
	},
	{
		src: "/img/p2.jpg",
		alt: "Commercial building facade",
		eyebrow: "Commercial · Facades"
	},
	{
		src: "/img/p3.jpg",
		alt: "Residential tower exterior",
		eyebrow: "Residential · Towers"
	},
	{
		src: "/img/p4.jpg",
		alt: "Workspace fit-out interior",
		eyebrow: "Workplace · Fit-outs"
	}
];
function HeroSlider() {
	const [active, setActive] = (0, import_react.useState)(0);
	const timer = (0, import_react.useRef)(null);
	const current = slides[active];
	const start = () => {
		stop();
		timer.current = setInterval(() => {
			setActive((a) => (a + 1) % slides.length);
		}, 5500);
	};
	const stop = () => {
		if (timer.current) {
			clearInterval(timer.current);
			timer.current = null;
		}
	};
	const goTo = (i) => {
		setActive(i);
		start();
	};
	(0, import_react.useEffect)(() => {
		start();
		return stop;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "hero-slides",
		onMouseEnter: stop,
		onMouseLeave: start,
		role: "region",
		"aria-label": "Featured projects carousel",
		children: [
			slides.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `hero-slide ${i === active ? "is-active" : ""}`,
				style: { backgroundImage: `url(${s.src})` },
				"aria-hidden": i !== active
			}, s.src)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-slides__veil" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hero-slides__content container",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-lg-9",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-3",
								children: current.eyebrow
							}, current.eyebrow),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mb-4",
								children: "Precision drawings for buildings that outlive the drawings."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead mb-5",
								children: "Archvello Design is an integrated multidisciplinary studio offering design documentation, coordination, BIM consultancy and visualization across the architecture, interiors and engineering disciplines."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "d-flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn btn-gold",
									href: "/projects",
									children: "View Projects"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "btn btn-ghost",
									href: "/contact",
									children: "Start a Project"
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-slides__nav",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "hero-slides__counter",
					children: [
						String(active + 1).padStart(2, "0"),
						" / ",
						String(slides.length).padStart(2, "0")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hero-slides__dots",
					children: slides.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `hero-slides__dot ${i === active ? "is-active" : ""}`,
						onClick: () => goTo(i),
						"aria-label": `Go to slide ${i + 1}`
					}, i))
				})]
			})
		]
	});
}
var portraits = [
	"/assets/client-helena-JP7oUegE.jpg",
	"/assets/client-adrian-DXLOKWoT.jpg",
	"/assets/client-sulin-D_Zjcb1R.jpg"
];
function ClientCarousel() {
	const [active, setActive] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (paused) return;
		const timer = window.setInterval(() => setActive((current) => (current + 1) % testimonials.length), 5e3);
		return () => window.clearInterval(timer);
	}, [paused]);
	const show = (index) => setActive((index + testimonials.length) % testimonials.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "client-carousel reveal",
		"aria-roledescription": "carousel",
		"aria-label": "Client testimonials",
		onMouseEnter: () => setPaused(true),
		onMouseLeave: () => setPaused(false),
		onFocusCapture: () => setPaused(true),
		onBlurCapture: () => setPaused(false),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "client-carousel__track",
			children: testimonials.map((testimonial, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: `client-slide${index === active ? " is-active" : ""}`,
				"aria-hidden": index !== active,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "client-slide__portrait",
						src: portraits[index],
						alt: `${testimonial.name}, ${testimonial.role}`,
						loading: "lazy",
						width: 1024,
						height: 1024
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "client-slide__mark",
						"aria-hidden": "true",
						children: "“"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: testimonial.quote }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: testimonial.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testimonial.role })] })
				]
			}, testimonial.name))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "client-carousel__controls",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => show(active - 1),
					"aria-label": "Previous client",
					children: "←"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "client-carousel__dots",
					"aria-label": "Choose a client testimonial",
					children: testimonials.map((testimonial, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: index === active ? "is-active" : "",
						onClick: () => show(index),
						"aria-label": `Show testimonial from ${testimonial.name}`,
						"aria-current": index === active ? "true" : void 0
					}, testimonial.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => show(active + 1),
					"aria-label": "Next client",
					children: "→"
				})
			]
		})]
	});
}
var services = [
	{
		num: "01",
		title: "Interior Documentation",
		text: "Detailing and coordination for hospitality and workplace interiors, from concept package to tender-ready drawings."
	},
	{
		num: "02",
		title: "Architecture Documentation",
		text: "Full construction documentation sets produced in BIM and CAD, aligned with AIA and RIBA standards for large-scale developments."
	},
	{
		num: "03",
		title: "3D Visualization",
		text: "Photoreal interior and exterior renders, walkthroughs and flythroughs crafted in 3ds Max and Unreal Engine."
	},
	{
		num: "04",
		title: "Scan to BIM",
		text: "Point-cloud conversion into accurate as-built models for retrofit, restoration and facility management workflows."
	},
	{
		num: "05",
		title: "BIM Consultancy",
		text: "LOD 100–500 modelling, clash detection, BEP authoring and model audits delivered by a dedicated BIM team."
	},
	{
		num: "06",
		title: "MEPF Coordination",
		text: "Integrated engineering modelling, documentation and multi-discipline coordination using industry-leading toolsets."
	}
];
var sectors = [
	["Hospitality", "Resorts, city hotels and branded residences"],
	["Corporate / Commercial", "Workplaces, headquarters and fit-outs"],
	["Retail", "Flagships, malls and large-format developments"],
	["Residential", "Villas, apartments and condominium towers"],
	["Mixed-Use", "Integrated districts and podium developments"],
	["Healthcare & Institutional", "Hospitals, universities and campuses"]
];
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSlider, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-alt py-5",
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "num",
							children: [n, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "puls-text",
								children: p
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lbl",
							children: l
						})]
					}, l))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "services",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row align-items-end mb-5 reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-lg-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-2",
								children: "What we do"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3",
								children: "A one-stop documentation partner"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-5 mt-4 mt-lg-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-2 mb-0",
							children: "From early design intent to issued-for-construction sets, our teams plug directly into your workflow and standards."
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row g-4",
					children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-md-6 col-lg-4 reveal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "service",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "num",
									children: s.num
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.text })
							]
						})
					}, s.num))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "split-feature split-feature--reverse",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-fluid px-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row g-0 align-items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-6 split-feature__panel order-2 order-lg-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "split-feature__inner split-feature__inner--left reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow mb-3",
									children: "Interior Drafting"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "split-feature__title mb-4",
									children: [
										"Turning design intent",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"into documentation."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-2 split-feature__lead",
									children: "We help interior designers transform design information into organized drawing documentation across layouts, elevations, joinery, furniture, ceilings and detailed elements."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "split-feature__chips",
									children: [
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
										"Bathroom Elevations",
										"Wardrobe Elevations",
										"Joinery Elevations",
										"Custom Furniture",
										"Millwork",
										"Kitchen Cabinetry",
										"Bespoke Interior Elements"
									].map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: chip
									}, chip))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "split-feature__cta",
									to: "/contact",
									children: ["Request Interior Drafting Quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										children: "→"
									})]
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-6 order-1 order-lg-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "split-feature__media mb-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/img/interior.jpg",
									alt: "Bright modern living room interior with gallery wall",
									loading: "lazy",
									width: 1024,
									height: 1024
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "split-feature__num",
									children: "02"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "split-feature__tag",
									children: "Interior"
								})
							]
						})
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "split-feature section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-fluid px-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row g-0 align-items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "split-feature__media mb-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/img/about.jpg",
									alt: "Architect hand-drawing detailed construction plans",
									loading: "lazy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "split-feature__num",
									children: "01"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "split-feature__tag",
									children: "Architectural"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-6 split-feature__panel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "split-feature__inner reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow mb-3",
									children: "Architectural Drafting"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "split-feature__title mb-4",
									children: [
										"From plans",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"to details."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-2 split-feature__lead",
									children: "We support architectural teams with drafting and documentation requirements across different stages of project production."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "split-feature__chips",
									children: [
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
										"Enlarged Sections",
										"Architectural Details",
										"Door Details",
										"Window Details",
										"Stair Details",
										"Wall Details",
										"Floor Details",
										"Ceiling Details",
										"Construction Details",
										"Drawing Set Preparation",
										"Drawing Revisions"
									].map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: chip
									}, chip))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "split-feature__cta",
									to: "/contact",
									children: ["Request Architectural Drafting Quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										children: "→"
									})]
								})
							]
						})
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row align-items-end mb-4 reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-lg-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-2",
								children: "Selected work"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3",
								children: "Projects"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-6 text-lg-end mt-4 mt-lg-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							className: "btn btn-ghost",
							to: "/projects",
							children: "All projects"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "row g-4",
					children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
								children: "The studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3",
								children: "Built around drawings, standards and people"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule mb-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-2",
								children: "Our architects and engineers are trained in global design standards and construction technology, working alongside practices in London, New York, Dubai and Singapore on large-scale, iconic developments."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-2",
								children: "Every engagement starts with your templates, families and naming conventions — so what we hand back reads as if your own team drew it."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "btn btn-ghost mt-3",
								to: "/about",
								children: "More about the studio"
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row mb-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "col-lg-6 reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-2",
							children: "Our clients"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3",
							children: "Trusted project partnerships"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" })
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientCarousel, {})]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section-alt",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row g-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-lg-4 reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-2",
								children: "Expertise"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3",
								children: "Sectors we serve"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "col-lg-8 reveal",
						children: sectors.map(([name, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sector",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: desc })]
						}, name))
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container text-center reveal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-2",
					children: "Get in touch"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-4",
					children: "Ready to brief a project?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					className: "btn btn-gold",
					to: "/contact",
					children: "Request a quote"
				})
			]
		}) })
	] });
}
//#endregion
export { Index as component };
