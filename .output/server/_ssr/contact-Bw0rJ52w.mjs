import { o as __toESM } from "../_runtime.mjs";
import { t as axios } from "../_libs/axios+[...].mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as SiteLayout, t as PageHero } from "./SiteLayout-CJ4aGKVf.mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Bw0rJ52w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var enquirySchema = objectType({
	fullName: stringType().trim().min(1, "Full name is required").max(120),
	company: stringType().trim().min(1, "Company is required").max(120),
	email: stringType().trim().email("Enter a valid business email").max(255),
	phone: stringType().trim().max(30).optional().or(literalType("")),
	country: stringType().trim().max(80).optional().or(literalType("")),
	projectType: stringType().trim().min(1, "Please select a project type"),
	service: stringType().trim().min(1, "Please select a service"),
	projectSize: stringType().trim().min(1, "Please select an option"),
	timeline: stringType().trim().min(1, "Please select a timeline"),
	requirements: stringType().trim().min(10, "Please add a few details about the project").max(2e3),
	consent: literalType(true, { errorMap: () => ({ message: "Please accept to continue" }) })
});
var emptyRaw = {
	fullName: "",
	company: "",
	email: "",
	phone: "",
	country: "",
	projectType: "",
	service: "General Enquiry",
	projectSize: "",
	timeline: "",
	requirements: "",
	consent: false
};
function ContactPage() {
	const [values, setValues] = (0, import_react.useState)(emptyRaw);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [files, setFiles] = (0, import_react.useState)([]);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [deliveryError, setDeliveryError] = (0, import_react.useState)("");
	const fileInput = (0, import_react.useRef)(null);
	const set = (name, value) => {
		setSent(false);
		setValues((v) => ({
			...v,
			[name]: value
		}));
		if (errors[name]) setErrors((e) => {
			const next = { ...e };
			delete next[name];
			return next;
		});
	};
	const validateField = (name) => {
		const result = enquirySchema.safeParse(values);
		if (result.success) return;
		const issue = result.error.issues.find((i) => String(i.path[0]) === name);
		if (issue) setErrors((e) => ({
			...e,
			[name]: issue.message
		}));
	};
	const handleFileChange = (e) => {
		setSent(false);
		setDeliveryError("");
		const selected = Array.from(e.target.files ?? []);
		const totalSize = selected.reduce((sum, file) => sum + file.size, 0);
		let message = "";
		if (selected.length > 5) message = "You can attach a maximum of 5 files.";
		else if (selected.some((file) => !/\.(pdf|dwg|dxf|zip|jpg|jpeg|png)$/i.test(file.name) || file.size === 0 || file.name.length > 200)) message = "Please select valid, non-empty supported files.";
		else if (totalSize > 2097152) message = "Total attachment size must not exceed 2 MB.";
		if (message) {
			setDeliveryError(message);
			setFiles([]);
			e.target.value = "";
			return;
		}
		setFiles(selected);
	};
	const fileToBase64 = (file) => new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const content = typeof reader.result === "string" ? reader.result.split(",")[1] : "";
			if (content) resolve(content);
			else reject(/* @__PURE__ */ new Error("Unable to read attachment."));
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Unable to read attachment."));
		reader.onabort = () => reject(/* @__PURE__ */ new Error("Attachment reading cancelled."));
		reader.readAsDataURL(file);
	});
	const onSubmit = async (e) => {
		e.preventDefault();
		if (sending) return;
		setSent(false);
		setDeliveryError("");
		const result = enquirySchema.safeParse(values);
		if (!result.success) {
			const next = {};
			for (const issue of result.error.issues) {
				const key = String(issue.path[0]);
				if (!next[key]) next[key] = issue.message;
			}
			setErrors(next);
			return;
		}
		setErrors({});
		setSending(true);
		try {
			const attachments = await Promise.all(files.map(async (file) => ({
				filename: file.name,
				content: await fileToBase64(file)
			})));
			const response = await axios.post("public/contact/send-mail.php", {
				...result.data,
				files: attachments
			}, {
				headers: { "Content-Type": "application/json" },
				timeout: 3e4
			});
			if (response.data?.status !== true) {
				setDeliveryError(response.data?.message || "Unable to submit your enquiry.");
				return;
			}
			setSent(true);
			setValues({ ...emptyRaw });
			setFiles([]);
			setErrors({});
			if (fileInput.current) fileInput.current.value = "";
		} catch (error) {
			setDeliveryError(axios.isAxiosError(error) && typeof error.response?.data?.message === "string" ? error.response.data.message : "Unable to send your enquiry. Please try again.");
		} finally {
			setSending(false);
		}
	};
	const err = (name) => errors[name] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "enquiry-error",
		children: errors[name]
	}) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Get in touch",
		title: "Start a project",
		lead: "Tell us about the scope and we'll come back with a fee proposal and programme within one business day."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "enquiry-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
				noValidate: true,
				onSubmit,
				className: "enquiry-form reveal",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					disabled: sending,
					style: {
						border: 0,
						padding: 0,
						margin: 0,
						minWidth: 0
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "enquiry-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "enquiry-step",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), " Contact details"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row g-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "enquiry-label",
												htmlFor: "fullName",
												children: ["Full name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "*" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "enquiry-input",
												id: "fullName",
												placeholder: "Your name",
												maxLength: 120,
												value: values.fullName,
												onChange: (e) => set("fullName", e.target.value),
												onBlur: () => validateField("fullName")
											}),
											err("fullName")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "enquiry-label",
												htmlFor: "company",
												children: ["Company ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "*" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "enquiry-input",
												id: "company",
												placeholder: "Company / Studio name",
												maxLength: 120,
												value: values.company,
												onChange: (e) => set("company", e.target.value),
												onBlur: () => validateField("company")
											}),
											err("company")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "enquiry-label",
												htmlFor: "email",
												children: ["Business email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "*" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												className: "enquiry-input",
												id: "email",
												placeholder: "you@company.com",
												maxLength: 255,
												value: values.email,
												onChange: (e) => set("email", e.target.value),
												onBlur: () => validateField("email")
											}),
											err("email")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "enquiry-label",
												htmlFor: "phone",
												children: "Phone / WhatsApp"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "enquiry-input",
												id: "phone",
												placeholder: "+00 000 000 0000",
												maxLength: 30,
												value: values.phone,
												onChange: (e) => set("phone", e.target.value)
											}),
											err("phone")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "enquiry-label",
											htmlFor: "country",
											children: "Country"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											className: "enquiry-input",
											id: "country",
											placeholder: "Country",
											maxLength: 80,
											value: values.country,
											onChange: (e) => set("country", e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "enquiry-label",
												htmlFor: "projectType",
												children: "Project type"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "enquiry-input enquiry-select",
												id: "projectType",
												value: values.projectType,
												onChange: (e) => set("projectType", e.target.value),
												onBlur: () => validateField("projectType"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Select project type"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Hospitality" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Commercial" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Residential" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Retail" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Workplace" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
												]
											}),
											err("projectType")
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "enquiry-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "enquiry-step",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), " Project details"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row g-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "enquiry-label",
											htmlFor: "service",
											children: "Service required"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: "enquiry-input enquiry-select",
											id: "service",
											value: values.service,
											onChange: (e) => set("service", e.target.value),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "General Enquiry" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Architecture Documentation" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Interior Documentation" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "BIM Consultancy" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "MEPF Coordination" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "3D Visualization" })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "enquiry-label",
												htmlFor: "projectSize",
												children: "Approx. project size"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "enquiry-input enquiry-select",
												id: "projectSize",
												value: values.projectSize,
												onChange: (e) => set("projectSize", e.target.value),
												onBlur: () => validateField("projectSize"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Select an option"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Under 5,000 sq ft" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "5,000 – 25,000 sq ft" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "25,000 – 100,000 sq ft" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "100,000+ sq ft" })
												]
											}),
											err("projectSize")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-md-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "enquiry-label",
												htmlFor: "timeline",
												children: "Required timeline"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "enquiry-input enquiry-select",
												id: "timeline",
												value: values.timeline,
												onChange: (e) => set("timeline", e.target.value),
												onBlur: () => validateField("timeline"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Select timeline"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Immediately" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Within 1 month" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "1–3 months" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Just exploring" })
												]
											}),
											err("timeline")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-12",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "enquiry-label",
												htmlFor: "requirements",
												children: ["Project requirements ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "*" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												className: "enquiry-input",
												id: "requirements",
												rows: 5,
												maxLength: 2e3,
												placeholder: "Tell us about your project, drawings required, current status, deliverables and deadline.",
												value: values.requirements,
												onChange: (e) => set("requirements", e.target.value),
												onBlur: () => validateField("requirements")
											}),
											err("requirements")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-12",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "enquiry-attach",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "enquiry-attach__title",
													children: "Attach project files"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "enquiry-attach__hint",
													children: files.length > 0 ? files.map((file) => file.name).join(", ") : "PDF, DWG, DXF, ZIP, JPG or PNG"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "enquiry-attach__actions",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															className: "enquiry-attach__btn",
															onClick: () => fileInput.current?.click(),
															children: "Choose files"
														}),
														files.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															className: "enquiry-attach__btn",
															onClick: () => {
																setFiles([]);
																setDeliveryError("");
																if (fileInput.current) fileInput.current.value = "";
															},
															children: "Remove files"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "enquiry-attach__optional",
															children: "Optional · Max 5 files, 2 MB total"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													ref: fileInput,
													type: "file",
													multiple: true,
													accept: ".pdf,.dwg,.dxf,.zip,.jpg,.jpeg,.png",
													hidden: true,
													onChange: handleFileChange,
													disabled: sending
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-12",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "enquiry-consent",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												id: "consent",
												checked: values.consent,
												onChange: (e) => set("consent", e.target.checked)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "consent",
												children: "I agree that Archvello Design may contact me regarding this project enquiry."
											})]
										}), err("consent")]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "enquiry-footer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "enquiry-footer__label",
								children: "Business enquiries"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "enquiry-footer__mail",
								href: "mailto:info@archvellodesign.com",
								children: "info@archvellodesign.com"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "enquiry-footer__right",
								children: [
									sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "enquiry-success",
										children: "Thank you — your enquiry has been received. Our team will respond within one business day."
									}) : null,
									deliveryError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "enquiry-delivery-error",
										children: deliveryError
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "enquiry-submit",
										type: "submit",
										disabled: sending,
										children: [sending ? "Sending…" : "Submit project enquiry", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "↗"
										})]
									})
								]
							})]
						})
					]
				})
			})
		})
	})] });
}
//#endregion
export { ContactPage as component };
