import { Fragment as e, createContext as t, forwardRef as n, useCallback as r, useContext as i, useEffect as a, useId as o, useLayoutEffect as s, useRef as c, useState as l, useSyncExternalStore as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { createPortal as m } from "react-dom";
import { ThinkingOrb as h } from "thinking-orbs";
//#region src/utils.ts
var g = (...e) => e.filter((e) => typeof e == "string" && e.length > 0).join(" "), _ = n(function({ variant: e = "secondary", size: t = "md", iconOnly: n = !1, pressed: r, block: i = !1, startIcon: a, endIcon: o, className: s, children: c, type: l = "button", ...u }, d) {
	return /* @__PURE__ */ p("button", {
		ref: d,
		type: l,
		className: g("tenon-button", `tenon-button--${e}`, `tenon-button--${t}`, n && "tenon-button--icon-only", r && "tenon-button--pressed", i && "tenon-button--block", s),
		"aria-pressed": r,
		...u,
		children: [
			a,
			c,
			o
		]
	});
}), v = n(function({ variant: e = "secondary", size: t = "md", startIcon: n, endIcon: r, className: i, children: a, ...o }, s) {
	return /* @__PURE__ */ p("a", {
		ref: s,
		className: g("tenon-button", `tenon-button--${e}`, `tenon-button--${t}`, i),
		...o,
		children: [
			n,
			a,
			r
		]
	});
});
//#endregion
//#region src/components/Card/Card.tsx
function y(e, t) {
	return t ? typeof t == "object" && t && "__html" in t ? /* @__PURE__ */ f("div", {
		className: e,
		dangerouslySetInnerHTML: t
	}) : /* @__PURE__ */ f("div", {
		className: e,
		children: t
	}) : null;
}
function b({ title: e, eyebrow: t, eyebrowEnd: n, lead: r, action: i, tags: a, meta: o, summary: s, body: c, footer: l, accent: u, elevation: d = "flat", draggable: m, dragging: h, interactive: _, selected: v, as: b = "article", titleAs: x = "div", className: S, style: C, children: w, ...T }) {
	let E = u ? {
		"--tenon-card-accent": u,
		...C
	} : C;
	return /* @__PURE__ */ p(b, {
		className: g("tenon-card", `tenon-card--${d}`, u && "tenon-card--accent", m && "tenon-card--draggable", h && "tenon-card--dragging", _ && "tenon-card--interactive", v && "tenon-card--selected", S),
		style: E,
		draggable: m,
		...T,
		children: [
			(t || n) && /* @__PURE__ */ p("div", {
				className: "tenon-card__eyebrow",
				children: [t && typeof t == "object" && "__html" in t ? /* @__PURE__ */ f("span", { dangerouslySetInnerHTML: t }) : t, n ? /* @__PURE__ */ f("span", {
					className: "tenon-card__eyebrow-end",
					children: n
				}) : null]
			}),
			(r || e || i) && /* @__PURE__ */ p("div", {
				className: "tenon-card__head",
				children: [
					r ? /* @__PURE__ */ f("span", {
						className: "tenon-card__lead",
						children: r
					}) : null,
					e ? /* @__PURE__ */ f(x, {
						className: "tenon-card__title",
						children: e
					}) : null,
					i ? /* @__PURE__ */ f("span", {
						className: "tenon-card__action",
						children: i
					}) : null
				]
			}),
			y("tenon-card__summary", s),
			y("tenon-card__tags", a),
			y("tenon-card__meta", o),
			c ? /* @__PURE__ */ f("div", {
				className: "tenon-card__body",
				children: c
			}) : null,
			y("tenon-card__footer", l),
			w
		]
	});
}
//#endregion
//#region src/components/Badge/Badge.tsx
function x({ count: e, label: t, max: n = 99, tone: r = "accent", className: i, ...a }) {
	let o = Math.floor(Number(e) || 0);
	if (o < 1) return null;
	let s = o > n ? `${n}+` : String(o), c = t ? `${o} ${t}` : void 0;
	return /* @__PURE__ */ f("span", {
		className: g("tenon-badge", `tenon-badge--${r}`, i),
		title: c,
		"aria-label": c,
		...a,
		children: s
	});
}
//#endregion
//#region src/components/Tag/Tag.tsx
function S({ tone: e = "neutral", chart: t, dot: n = !1, className: r, children: i, style: a, ...o }) {
	let s = t ? {
		"--tenon-tag-colour": `var(--tenon-chart-${t})`,
		...a
	} : a;
	return /* @__PURE__ */ p("span", {
		className: g("tenon-tag", t ? "tenon-tag--chart" : `tenon-tag--${e}`, r),
		style: s,
		...o,
		children: [n && /* @__PURE__ */ f("span", {
			className: "tenon-tag__dot",
			"aria-hidden": "true"
		}), i]
	});
}
//#endregion
//#region src/components/Column/Column.tsx
function C({ title: e, titleAs: t = "h2", titleAfter: n, hint: r, sort: i, count: a, action: o, filters: s, desc: c, footer: l, layout: u = "stack", tone: m = "default", muted: h, dashed: _, dropState: v, collapsible: y, open: b, collapseKey: x, className: S, bodyClassName: C, bodyProps: w, children: T, ...E }) {
	let D = g("tenon-column", m !== "default" && `tenon-column--${m}`, u !== "stack" && `tenon-column--${u}`, h && "tenon-column--muted", _ && "tenon-column--dashed", v && `tenon-column--drop-${v}`, S), O = /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ p("div", {
		className: "tenon-column__head-row",
		children: [/* @__PURE__ */ p("div", {
			className: "tenon-column__head-start",
			children: [
				y ? /* @__PURE__ */ f("span", {
					className: "tenon-column__chevron",
					"aria-hidden": "true"
				}) : null,
				/* @__PURE__ */ f(t, {
					className: "tenon-column__title",
					children: e
				}),
				n,
				r ? /* @__PURE__ */ f("span", {
					className: "tenon-column__hint",
					children: r
				}) : null
			]
		}), /* @__PURE__ */ p("div", {
			className: "tenon-column__head-end",
			children: [
				i,
				a == null ? null : /* @__PURE__ */ f("span", {
					className: "tenon-column__count",
					children: a
				}),
				o,
				s
			]
		})]
	}), c ? /* @__PURE__ */ f("p", {
		className: "tenon-column__desc",
		children: c
	}) : null] }), k = /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ f("div", {
		...w,
		className: g("tenon-column__body", C, w?.className),
		children: T
	}), l ? /* @__PURE__ */ f("div", {
		className: "tenon-column__footer",
		children: l
	}) : null] });
	return y ? /* @__PURE__ */ p("details", {
		className: D,
		"data-column-collapse": x,
		open: b !== !1,
		...E,
		children: [/* @__PURE__ */ f("summary", {
			className: "tenon-column__head",
			children: O
		}), k]
	}) : /* @__PURE__ */ p("section", {
		className: D,
		...E,
		children: [/* @__PURE__ */ f("div", {
			className: "tenon-column__head",
			children: O
		}), k]
	});
}
function w({ boxed: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ f("div", {
		className: g("tenon-column-empty", e && "tenon-column-empty--boxed", t),
		...r,
		children: n
	});
}
//#endregion
//#region src/components/Stat/Stat.tsx
function T({ eyebrow: e, value: t, caption: n, tone: r = "default", size: i = "default", className: a, ...o }) {
	return /* @__PURE__ */ p("div", {
		className: g("tenon-stat", r !== "default" && `tenon-stat--${r}`, i !== "default" && `tenon-stat--${i}`, a),
		...o,
		children: [
			e ? /* @__PURE__ */ f("span", {
				className: "tenon-stat__eyebrow",
				children: e
			}) : null,
			/* @__PURE__ */ f("span", {
				className: "tenon-stat__value",
				children: t
			}),
			n ? /* @__PURE__ */ f("span", {
				className: "tenon-stat__caption",
				children: n
			}) : null
		]
	});
}
//#endregion
//#region src/components/Select/Select.tsx
function E() {
	return /* @__PURE__ */ f("svg", {
		className: "tenon-select__chevron",
		viewBox: "0 0 12 12",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ f("path", {
			d: "M3 4.5 6 7.5 9 4.5",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
var D = n(function({ invalid: e, className: t, children: n, ...r }, i) {
	return /* @__PURE__ */ p("span", {
		className: g("tenon-select", e && "tenon-select--invalid", t),
		children: [/* @__PURE__ */ f("select", {
			ref: i,
			"aria-invalid": e ? !0 : void 0,
			className: "tenon-select__control",
			...r,
			children: n
		}), /* @__PURE__ */ f(E, {})]
	});
});
//#endregion
//#region src/components/Field/Field.tsx
function O({ label: e, hint: t, error: n, required: r, className: i, ...a }) {
	let s = o(), c = `${s}-note`, { multiline: l, select: u, ...d } = a, m = n ?? t, h = {
		id: s,
		className: "tenon-field__control",
		"aria-invalid": n ? !0 : void 0,
		"aria-describedby": m ? c : void 0,
		required: r,
		...d
	};
	return /* @__PURE__ */ p("div", {
		className: g("tenon-field", n && "tenon-field--invalid", i),
		children: [
			/* @__PURE__ */ p("label", {
				className: "tenon-field__label",
				htmlFor: s,
				children: [e, r && /* @__PURE__ */ f("span", {
					className: "tenon-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			u ? /* @__PURE__ */ p("span", {
				className: "tenon-field__select",
				children: [/* @__PURE__ */ f("select", { ...h }), /* @__PURE__ */ f(E, {})]
			}) : f(l ? "textarea" : "input", { ...h }),
			m && /* @__PURE__ */ f("span", {
				id: c,
				className: g("tenon-field__note", n && "tenon-field__note--error"),
				children: m
			})
		]
	});
}
//#endregion
//#region src/components/Modal/Modal.tsx
var k = "a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex=\"-1\"])", A = [
	"text",
	"search",
	"url",
	"email",
	"tel",
	"password",
	"number",
	"date"
];
function j(e) {
	return e instanceof HTMLElement ? e instanceof HTMLTextAreaElement || e.isContentEditable ? !0 : e instanceof HTMLInputElement && A.includes((e.type || "text").toLowerCase()) : !1;
}
function ee(e) {
	try {
		let t = JSON.parse(localStorage.getItem(e) || "null");
		if (t && t.w > 0 && t.h > 0) return t;
	} catch {}
	return null;
}
function M({ open: e, onClose: t, title: n, subtitle: r, headEnd: i, footer: s, size: l = "md", layout: u = "stack", resizable: d = !1, resizeKey: h, closeButton: v = !0, bare: y = !1, initialFocus: b = "box", onSubmit: x, className: S, children: C }) {
	let w = c(null), T = o(), E = c(t);
	E.current = t;
	let D = c(x);
	return D.current = x, a(() => {
		if (!e) return;
		let t = document.activeElement, n = w.current, r = b === "footer" ? n.querySelector(".tenon-modal__footer button:not([disabled])") : null;
		n.contains(document.activeElement) || (r ?? n.querySelector("[autofocus]") ?? n).focus();
		let i = (e) => {
			if (e.key === "Escape") {
				e.stopPropagation(), E.current();
				return;
			}
			if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
				D.current && n.contains(e.target) && j(e.target) && (e.preventDefault(), D.current());
				return;
			}
			if (e.key !== "Tab") return;
			let t = Array.from(n.querySelectorAll(k));
			if (!t.length) {
				e.preventDefault();
				return;
			}
			let r = t[0], i = t[t.length - 1];
			e.shiftKey && (document.activeElement === r || document.activeElement === n) ? (e.preventDefault(), i.focus()) : !e.shiftKey && document.activeElement === i && (e.preventDefault(), r.focus());
		};
		return document.addEventListener("keydown", i, !0), () => {
			document.removeEventListener("keydown", i, !0), t?.focus?.();
		};
	}, [e, b]), a(() => {
		if (!e || !d || !h || typeof ResizeObserver != "function") return;
		let t = w.current, n = ee(h);
		n && (t.style.width = `${n.w}px`, t.style.height = `${n.h}px`);
		let r = () => ({
			w: t.offsetWidth,
			h: t.offsetHeight
		}), i = r(), a = new ResizeObserver(() => {
			if (!t.isConnected) return;
			let e = r();
			if (!(Math.abs(e.w - i.w) < 2 && Math.abs(e.h - i.h) < 2)) try {
				localStorage.setItem(h, JSON.stringify(e));
			} catch {}
		});
		return a.observe(t), () => a.disconnect();
	}, [
		e,
		d,
		h
	]), e ? m(/* @__PURE__ */ p("div", {
		className: "tenon-modal",
		children: [/* @__PURE__ */ f("div", {
			className: "tenon-modal__scrim",
			onClick: () => E.current()
		}), /* @__PURE__ */ p("div", {
			ref: w,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": T,
			tabIndex: -1,
			className: g("tenon-modal__box", `tenon-modal__box--${l}`, d && "tenon-modal__box--resizable", S),
			children: [
				/* @__PURE__ */ p("div", {
					className: "tenon-modal__head",
					children: [
						/* @__PURE__ */ p("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ f("h2", {
								id: T,
								className: "tenon-modal__title",
								children: n
							}), r && /* @__PURE__ */ f("div", {
								className: "tenon-modal__subtitle",
								children: r
							})]
						}),
						i,
						v && /* @__PURE__ */ f(_, {
							variant: "ghost",
							size: "sm",
							iconOnly: !0,
							"aria-label": "Close",
							onClick: () => E.current(),
							children: "×"
						})
					]
				}),
				/* @__PURE__ */ f("div", {
					className: g("tenon-modal__body", u === "split" && "tenon-modal__body--split", y && "tenon-modal__body--bare"),
					children: C
				}),
				s && /* @__PURE__ */ f("div", {
					className: g("tenon-modal__footer", y && "tenon-modal__footer--bare"),
					children: s
				})
			]
		})]
	}), document.body) : null;
}
function te({ aside: e = !1, className: t, children: n }) {
	return /* @__PURE__ */ f("div", {
		className: g("tenon-modal__pane", e && "tenon-modal__pane--aside", t),
		children: n
	});
}
//#endregion
//#region src/components/Textarea/Textarea.tsx
var ne = n(function({ autoGrow: e = !1, invalid: t, className: n, onChange: i, value: a, rows: o = 1, ...l }, u) {
	let d = c(null), p = r(() => {
		let t = d.current;
		t && e && (t.style.height = "auto", t.style.height = `${t.scrollHeight + (t.offsetHeight - t.clientHeight)}px`);
	}, [e]);
	return s(p, [p, a]), /* @__PURE__ */ f("textarea", {
		ref: (e) => {
			d.current = e, typeof u == "function" ? u(e) : u && (u.current = e);
		},
		rows: o,
		value: a,
		"aria-invalid": t ? !0 : void 0,
		className: g("tenon-textarea", e && "tenon-textarea--auto", t && "tenon-textarea--invalid", n),
		onChange: (e) => {
			p(), i?.(e);
		},
		...l
	});
}), re = n(function({ type: e = "text", invalid: t, size: n = "md", className: r, ...i }, a) {
	return /* @__PURE__ */ f("input", {
		ref: a,
		type: e,
		"aria-invalid": t ? !0 : void 0,
		className: g("tenon-input", n === "sm" && "tenon-input--sm", t && "tenon-input--invalid", r),
		...i
	});
}), N = [
	"·",
	"✢",
	"✳",
	"∗",
	"✻",
	"✽",
	"✻",
	"∗",
	"✳",
	"✢"
], ie = 110, ae = {
	sm: 20,
	md: 20,
	lg: 64
};
function P() {
	return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function F(e) {
	let t = e.trim().match(/^#([0-9a-f]{6})$/i);
	if (!t) return null;
	let n = parseInt(t[1], 16);
	return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255;
}
function I(e, t) {
	let [n, r] = l({ theme: "auto" });
	return a(() => {
		let n = e.current;
		if (!t || !n || typeof getComputedStyle != "function") return;
		let i = () => {
			let e = getComputedStyle(n), t = F(e.getPropertyValue("--tenon-background-default")), i = t === null ? "auto" : t < .5 ? "dark" : "light", a = t === null ? void 0 : e.color;
			r((e) => e.color === a && e.theme === i ? e : {
				color: a,
				theme: i
			});
		};
		i();
		let a = typeof MutationObserver == "function" ? new MutationObserver(i) : null;
		a?.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"],
			subtree: !0
		});
		let o = typeof matchMedia == "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
		return o?.addEventListener("change", i), () => {
			a?.disconnect(), o?.removeEventListener("change", i);
		};
	}, [e, t]), n;
}
function L({ size: e = "md", label: t = "Working", variant: n = "orb", state: r = "solving", className: i, ...o }) {
	let s = c(null), u = I(s, n === "orb"), [d, m] = l(0);
	return a(() => {
		if (n !== "glyph" || P()) return;
		let e = setInterval(() => m((e) => (e + 1) % N.length), ie);
		return () => clearInterval(e);
	}, [n]), /* @__PURE__ */ p("span", {
		ref: s,
		role: "status",
		"aria-label": t,
		className: g("tenon-spinner", `tenon-spinner--${e}`, n !== "ring" && `tenon-spinner--${n}`, i),
		...o,
		children: [n === "glyph" && /* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			children: N[d]
		}), n === "orb" && /* @__PURE__ */ f(h, {
			state: r,
			size: ae[e],
			theme: u.theme,
			color: u.color,
			className: "tenon-spinner__orb",
			style: {
				width: void 0,
				height: void 0
			},
			"aria-hidden": "true"
		})]
	});
}
//#endregion
//#region src/components/Pill/Pill.tsx
function R({ tone: e = "neutral", dot: t = !1, caps: n = !1, className: r, children: i, ...a }) {
	return /* @__PURE__ */ p("span", {
		className: g("tenon-pill", `tenon-pill--${e}`, n && "tenon-pill--caps", r),
		...a,
		children: [t && /* @__PURE__ */ f("span", {
			className: "tenon-pill__dot",
			"aria-hidden": "true"
		}), i]
	});
}
//#endregion
//#region src/components/Alert/Alert.tsx
var z = {
	neutral: "status",
	info: "status",
	success: "status",
	warning: "alert",
	error: "alert"
};
function B({ tone: e = "neutral", title: t, actions: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ p("div", {
		role: z[e],
		className: g("tenon-alert", `tenon-alert--${e}`, r),
		...a,
		children: [
			t && /* @__PURE__ */ f("div", {
				className: "tenon-alert__title",
				children: t
			}),
			i && /* @__PURE__ */ f("div", {
				className: "tenon-alert__body",
				children: i
			}),
			n && /* @__PURE__ */ f("div", {
				className: "tenon-alert__actions",
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/Switch/Switch.tsx
var oe = n(function({ checked: e, onChange: t, className: n, onClick: r, type: i = "button", ...a }, o) {
	return /* @__PURE__ */ f("button", {
		ref: o,
		type: i,
		role: "switch",
		"aria-checked": e,
		className: g("tenon-switch", e && "tenon-switch--on", n),
		onClick: (n) => {
			r?.(n), n.defaultPrevented || t?.(!e);
		},
		...a
	});
});
//#endregion
//#region src/components/SegmentedControl/SegmentedControl.tsx
function V({ options: e, value: t, onChange: n, className: r, ...i }) {
	let a = c(null), o = (t, r) => {
		let i = t.key === "ArrowRight" || t.key === "ArrowDown" ? 1 : t.key === "ArrowLeft" || t.key === "ArrowUp" ? -1 : 0;
		if (i) {
			t.preventDefault();
			for (let t = 1; t <= e.length; t++) {
				let o = e[(r + i * t + e.length * t) % e.length];
				if (!o.disabled) {
					n(o.value), a.current?.querySelector(`[data-value="${CSS.escape(o.value)}"]`)?.focus();
					return;
				}
			}
		}
	};
	return /* @__PURE__ */ f("div", {
		ref: a,
		role: "radiogroup",
		className: g("tenon-segmented", r),
		...i,
		children: e.map((e, r) => {
			let i = e.value === t;
			return /* @__PURE__ */ f("button", {
				type: "button",
				role: "radio",
				"aria-checked": i,
				"data-value": e.value,
				disabled: e.disabled,
				tabIndex: i ? 0 : -1,
				className: g("tenon-segmented__option", i && "tenon-segmented__option--on", e.separatorBefore && "tenon-segmented__option--sep"),
				onClick: () => n(e.value),
				onKeyDown: (e) => o(e, r),
				children: e.label
			}, e.value);
		})
	});
}
//#endregion
//#region src/components/ToggleGroup/ToggleGroup.tsx
function H({ options: e, value: t, onToggle: n, className: r, ...i }) {
	return /* @__PURE__ */ f("div", {
		role: "group",
		className: g("tenon-toggle-group", r),
		...i,
		children: e.map((e) => {
			let r = t.includes(e.value);
			return /* @__PURE__ */ p("button", {
				type: "button",
				"aria-pressed": r,
				"data-value": e.value,
				title: e.title,
				disabled: e.disabled,
				className: g("tenon-toggle-group__option", r && "tenon-toggle-group__option--on", e.className),
				style: e.colour ? { "--tenon-toggle-colour": e.colour } : void 0,
				onClick: () => n(e.value),
				children: [
					e.colour && /* @__PURE__ */ f("i", {
						className: "tenon-toggle-group__dot",
						"aria-hidden": "true"
					}),
					e.label,
					e.count !== void 0 && /* @__PURE__ */ f("span", {
						className: "tenon-toggle-group__count",
						children: e.count
					})
				]
			}, e.value);
		})
	});
}
//#endregion
//#region src/components/ToggleChip/ToggleChip.tsx
function se({ pressed: e, className: t, type: n = "button", ...r }) {
	return /* @__PURE__ */ f("button", {
		type: n,
		"aria-pressed": e,
		className: g("tenon-toggle-chip", e && "tenon-toggle-chip--on", t),
		...r
	});
}
//#endregion
//#region src/components/StepSlider/StepSlider.tsx
var U = (e, t) => t < 2 ? "50%" : e === 0 ? "var(--step-inset)" : e === t - 1 ? "calc(100% - var(--step-inset))" : `${e / (t - 1) * 100}%`, W = (e, t) => t < 2 ? "50%" : `${e / (t - 1) * 100}%`;
function G({ steps: e, value: t, onChange: n, disabled: r = !1, selectOnNarrow: i = !1, className: a, ...o }) {
	let s = e.length, u = e.findIndex((e) => e.value === t), d = u < 0 ? 0 : u, [m, h] = l(null), _ = c(null), v = (e) => {
		_.current = e, h(e);
	}, y = m ?? d, b = c(null), x = c(null), S = o["aria-label"], C = e[y]?.colour, w = C ? { "--step-color": C } : void 0, T = (t) => {
		t !== d && n(e[t].value);
	}, E = (e) => {
		let t = b.current.getBoundingClientRect();
		return Math.round(Math.min(1, Math.max(0, (e - t.left) / t.width)) * (s - 1));
	}, D = (e) => {
		let t = e.key === "ArrowRight" || e.key === "ArrowUp" ? Math.min(d + 1, s - 1) : e.key === "ArrowLeft" || e.key === "ArrowDown" ? Math.max(d - 1, 0) : e.key === "Home" ? 0 : e.key === "End" ? s - 1 : null;
		t !== null && (e.preventDefault(), T(t));
	}, O = (e) => {
		x.current?.focus(), b.current.setPointerCapture(e.pointerId), v(E(e.clientX));
	}, k = (e) => {
		_.current !== null && v(E(e.clientX));
	}, A = () => {
		let e = _.current;
		e !== null && (v(null), T(e));
	}, j = /* @__PURE__ */ p("div", {
		ref: x,
		role: "slider",
		tabIndex: r ? void 0 : 0,
		"aria-valuemin": 0,
		"aria-valuemax": s - 1,
		"aria-valuenow": y,
		"aria-valuetext": e[y]?.label,
		"aria-disabled": r || void 0,
		className: g("tenon-step-slider", r && "tenon-step-slider--disabled", m !== null && "tenon-step-slider--dragging", !i && a),
		onKeyDown: r ? void 0 : D,
		...i ? { "aria-label": S } : o,
		children: [/* @__PURE__ */ p("div", {
			ref: b,
			className: "tenon-step-slider__track",
			onPointerDown: r ? void 0 : O,
			onPointerMove: k,
			onPointerUp: A,
			onPointerCancel: A,
			children: [
				/* @__PURE__ */ f("div", {
					className: "tenon-step-slider__fill",
					style: {
						...w,
						width: y === 0 ? "0%" : `calc(${U(y, s)} + var(--step-cap))`
					}
				}),
				e.map((e, t) => /* @__PURE__ */ f("span", {
					className: "tenon-step-slider__tick",
					style: { left: W(t, s) }
				}, e.value)),
				/* @__PURE__ */ f("div", {
					className: "tenon-step-slider__handle",
					style: {
						...w,
						left: U(y, s)
					}
				})
			]
		}), /* @__PURE__ */ f("div", {
			className: "tenon-step-slider__stops",
			children: e.map((e, t) => /* @__PURE__ */ f("span", {
				"data-i": t,
				className: g("tenon-step-slider__stop", t === y && "tenon-step-slider__stop--on"),
				style: {
					left: W(t, s),
					maxWidth: `${(100 / s).toFixed(3)}%`
				},
				onClick: r ? void 0 : () => T(t),
				children: e.label
			}, e.value))
		})]
	});
	return i ? /* @__PURE__ */ p("div", {
		className: g("tenon-step-slider-pick", a),
		...o,
		"aria-label": void 0,
		children: [j, /* @__PURE__ */ f("select", {
			className: "tenon-step-slider__select",
			"aria-label": S,
			disabled: r,
			value: d,
			onChange: (e) => T(Number(e.target.value)),
			children: e.map((e, t) => /* @__PURE__ */ f("option", {
				value: t,
				children: e.label
			}, e.value))
		})]
	}) : j;
}
//#endregion
//#region src/components/TagChip/TagChip.tsx
function K({ label: e, value: t = "", tone: n = "neutral", readOnly: r = !1, onCommit: i, className: o }) {
	let [s, u] = l(!1), d = c(null), m = c(!1);
	a(() => {
		s && (d.current?.focus(), d.current?.select());
	}, [s]);
	let h = g("tenon-tag-chip", n === "warning" && "tenon-tag-chip--warning", r && "tenon-tag-chip--readonly", o);
	if (!s) return /* @__PURE__ */ f("button", {
		type: "button",
		className: h,
		disabled: r,
		onClick: () => {
			m.current = !1, u(!0);
		},
		children: t ? `${e}: ${t}` : e
	});
	let _ = (e) => {
		u(!1), e && d.current && i(d.current.value.trim());
	};
	return /* @__PURE__ */ p("span", {
		className: h,
		children: [
			e,
			":",
			" ",
			/* @__PURE__ */ f("input", {
				ref: d,
				type: "text",
				defaultValue: t,
				"aria-label": e,
				className: "tenon-tag-chip__input",
				onBlur: () => {
					m.current || _(!0);
				},
				onKeyDown: (e) => {
					e.key === "Enter" ? (e.preventDefault(), _(!0)) : e.key === "Escape" && (e.preventDefault(), m.current = !0, _(!1));
				}
			})
		]
	});
}
function q({ onAdd: e, onRefuse: t, className: n }) {
	let [r, i] = l(!1), o = c(null), s = c(null), u = c(!1);
	a(() => {
		r && o.current?.focus();
	}, [r]);
	let d = g("tenon-tag-chip", "tenon-tag-chip--add", n);
	if (!r) return /* @__PURE__ */ f("button", {
		type: "button",
		className: d,
		onClick: () => {
			u.current = !1, i(!0);
		},
		children: "+ Add tag"
	});
	let m = () => {
		u.current = !0, i(!1);
	}, h = () => {
		if (u.current) return;
		let n = o.current.value.trim(), r = s.current.value.trim();
		if (!n && !r) {
			m();
			return;
		}
		if (!n || !r) {
			t?.("A tag needs both a key and a value."), o.current.focus();
			return;
		}
		let a = e(n, r);
		if (typeof a == "string") {
			t?.(a), o.current.focus();
			return;
		}
		u.current = !0, i(!1);
	}, _ = (e) => {
		e.key === "Enter" ? (e.preventDefault(), h()) : e.key === "Escape" && (e.preventDefault(), m());
	}, v = () => setTimeout(() => {
		document.activeElement !== o.current && document.activeElement !== s.current && h();
	}, 0);
	return /* @__PURE__ */ p("span", {
		className: d,
		children: [
			/* @__PURE__ */ f("input", {
				ref: o,
				type: "text",
				placeholder: "key",
				"aria-label": "New tag key",
				className: "tenon-tag-chip__input",
				onKeyDown: _,
				onBlur: v
			}),
			": ",
			/* @__PURE__ */ f("input", {
				ref: s,
				type: "text",
				placeholder: "value",
				"aria-label": "New tag value",
				className: "tenon-tag-chip__input",
				onKeyDown: _,
				onBlur: v
			})
		]
	});
}
//#endregion
//#region src/components/Calendar/Calendar.tsx
var J = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
], Y = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function X(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function ce(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	return t ? new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])) : null;
}
function le({ value: e, onChange: t, today: n, bare: r = !1, className: i, ...a }) {
	let o = n ?? X(/* @__PURE__ */ new Date()), s = ce(e) ?? ce(o) ?? /* @__PURE__ */ new Date(), [c, u] = l(new Date(s.getFullYear(), s.getMonth(), 1)), d = c.getFullYear(), m = c.getMonth(), h = (new Date(d, m, 1).getDay() + 6) % 7, _ = new Date(d, m + 1, 0).getDate(), v = (e) => u(new Date(d, m + e, 1));
	return /* @__PURE__ */ p("div", {
		className: g("tenon-calendar", i),
		...a,
		children: [
			/* @__PURE__ */ p("div", {
				className: "tenon-calendar__head",
				children: [
					/* @__PURE__ */ f("button", {
						type: "button",
						className: "tenon-calendar__nav",
						title: "Previous month",
						"aria-label": "Previous month",
						onClick: () => v(-1),
						children: "‹"
					}),
					/* @__PURE__ */ p("strong", { children: [
						Y[m],
						" ",
						d
					] }),
					/* @__PURE__ */ f("button", {
						type: "button",
						className: "tenon-calendar__nav",
						title: "Next month",
						"aria-label": "Next month",
						onClick: () => v(1),
						children: "›"
					})
				]
			}),
			/* @__PURE__ */ p("div", {
				className: "tenon-calendar__grid",
				children: [
					J.map((e) => /* @__PURE__ */ f("span", {
						className: "tenon-calendar__weekday",
						title: e,
						children: e[0]
					}, e)),
					Array.from({ length: h }, (e, t) => /* @__PURE__ */ f("span", { className: "tenon-calendar__day tenon-calendar__day--pad" }, `p${t}`)),
					Array.from({ length: _ }, (n, r) => {
						let i = X(new Date(d, m, r + 1));
						return /* @__PURE__ */ f("button", {
							type: "button",
							"data-day": i,
							"aria-pressed": i === e,
							className: g("tenon-calendar__day", i === e && "tenon-calendar__day--on", i === o && "tenon-calendar__day--today"),
							onClick: () => t(i),
							children: r + 1
						}, i);
					})
				]
			}),
			!r && /* @__PURE__ */ p("div", {
				className: "tenon-calendar__foot",
				children: [/* @__PURE__ */ f("button", {
					type: "button",
					className: "tenon-calendar__small",
					"data-day": o,
					onClick: () => t(o),
					children: "Today"
				}), /* @__PURE__ */ f("button", {
					type: "button",
					className: "tenon-calendar__small",
					"data-day": "",
					onClick: () => t(""),
					children: "Clear"
				})]
			})
		]
	});
}
//#endregion
//#region src/components/Calendar/DateButton.tsx
function ue({ empty: e = !1, open: t = !1, className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ f("button", {
		type: r,
		"aria-expanded": t,
		className: g("tenon-date-button", e && "tenon-date-button--empty", n),
		...i
	});
}
//#endregion
//#region src/components/Dropdown/Dropdown.tsx
function de({ options: e, value: t, onChange: n, disabled: r = !1, className: i, "aria-label": o, ...s }) {
	let [u, d] = l(!1), m = c(null), h = e.find((e) => e.value === t);
	a(() => {
		if (!u) return;
		let e = (e) => {
			m.current?.contains(e.target) || d(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [u]);
	let _ = () => Array.from(m.current?.querySelectorAll("[role=menuitemradio]") ?? []), v = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), d(!1), m.current?.querySelector("button")?.focus();
			return;
		}
		let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
		if (!t) return;
		if (e.preventDefault(), !u) {
			d(!0);
			return;
		}
		let n = _();
		n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
	}, y;
	return /* @__PURE__ */ p("div", {
		ref: m,
		className: g("tenon-dropdown", u && "tenon-dropdown--open", i),
		onKeyDown: v,
		...s,
		children: [/* @__PURE__ */ p("button", {
			type: "button",
			className: "tenon-dropdown__button",
			"aria-haspopup": "menu",
			"aria-expanded": u,
			"aria-label": o,
			disabled: r,
			onClick: () => d(!u),
			children: [h?.icon, /* @__PURE__ */ f("span", { children: h?.label ?? "" })]
		}), u && !r && /* @__PURE__ */ f("div", {
			className: "tenon-dropdown__panel",
			role: "menu",
			"aria-label": o,
			children: e.map((e) => {
				let r = e.group !== void 0 && e.group !== y ? e.group : null;
				return y = e.group, /* @__PURE__ */ p("div", {
					className: "tenon-dropdown__entry",
					children: [r && /* @__PURE__ */ f("div", {
						className: "tenon-dropdown__heading",
						children: r
					}), /* @__PURE__ */ p("button", {
						type: "button",
						role: "menuitemradio",
						"aria-checked": e.value === t,
						"data-value": e.value,
						className: g("tenon-dropdown__item", e.value === t && "tenon-dropdown__item--on"),
						onClick: () => {
							d(!1), e.value !== t && n(e.value);
						},
						children: [e.icon, /* @__PURE__ */ f("span", { children: e.label })]
					})]
				}, e.value);
			})
		})]
	});
}
//#endregion
//#region src/components/Menu/Menu.tsx
var fe = t(() => {});
function pe({ trigger: e, triggerLabel: t, triggerVariant: n = "secondary", triggerSize: r = "md", align: i = "start", disabled: o = !1, className: s, children: u, ...d }) {
	let [m, h] = l(!1), v = c(null), y = () => Array.from(v.current?.querySelectorAll("[role=menuitem]:not(:disabled)") ?? []), b = () => {
		h(!1), v.current?.querySelector("button")?.focus();
	};
	return a(() => {
		if (!m) return;
		let e = (e) => {
			v.current?.contains(e.target) || h(!1);
		};
		return document.addEventListener("mousedown", e), y()[0]?.focus(), () => document.removeEventListener("mousedown", e);
	}, [m]), /* @__PURE__ */ p("div", {
		ref: v,
		className: g("tenon-menu", s),
		onKeyDown: (e) => {
			if (e.key === "Escape" && m) {
				e.preventDefault(), b();
				return;
			}
			let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
			if (!t) return;
			if (e.preventDefault(), !m) {
				h(!0);
				return;
			}
			let n = y();
			n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
		},
		...d,
		children: [/* @__PURE__ */ f(_, {
			variant: n,
			size: r,
			"aria-haspopup": "menu",
			"aria-expanded": m,
			"aria-label": t,
			disabled: o,
			onClick: () => h(!m),
			children: e
		}), m && !o && /* @__PURE__ */ f(fe.Provider, {
			value: b,
			children: /* @__PURE__ */ f("div", {
				className: g("tenon-menu__panel", i === "end" && "tenon-menu__panel--end"),
				role: "menu",
				"aria-label": t,
				children: u
			})
		})]
	});
}
function me({ onSelect: e, onClick: t, className: n, children: r, ...a }) {
	let o = i(fe);
	return /* @__PURE__ */ f("button", {
		type: "button",
		role: "menuitem",
		className: g("tenon-menu__item", n),
		onClick: (n) => {
			t?.(n), !n.defaultPrevented && (o(), e?.());
		},
		...a,
		children: r
	});
}
function he({ label: e, className: t, ...n }) {
	return /* @__PURE__ */ f("div", {
		role: "separator",
		className: g("tenon-menu__divider", t),
		...n,
		children: e ? /* @__PURE__ */ f("span", {
			className: "tenon-menu__label",
			children: e
		}) : null
	});
}
pe.Item = me, pe.Divider = he;
//#endregion
//#region src/components/Toast/Toast.tsx
var Z = [], ge = 1, _e = /* @__PURE__ */ new Set(), ve = () => {
	for (let e of _e) e();
}, ye = (e) => {
	Z = e, ve();
};
function be(e, { tone: t = "default", duration: n = 4e3 } = {}) {
	let r = ge++;
	ye([...Z, {
		id: r,
		text: e,
		tone: t,
		leaving: !1
	}]);
	let i = () => {
		Z.some((e) => e.id === r && !e.leaving) && (ye(Z.map((e) => e.id === r ? {
			...e,
			leaving: !0
		} : e)), setTimeout(() => ye(Z.filter((e) => e.id !== r)), 150));
	};
	return setTimeout(i, n), i;
}
var xe = (e) => (_e.add(e), () => {
	_e.delete(e);
}), Se = () => Z;
function Ce({ className: e, ...t }) {
	let n = u(xe, Se, Se);
	return /* @__PURE__ */ f("div", {
		className: g("tenon-toaster", e),
		...t,
		children: n.map((e) => /* @__PURE__ */ f("div", {
			role: e.tone === "error" ? "alert" : "status",
			className: g("tenon-toast", e.tone !== "default" && `tenon-toast--${e.tone}`, e.leaving && "tenon-toast--leaving"),
			children: e.text
		}, e.id))
	});
}
//#endregion
//#region src/components/AppHeader/AppHeader.tsx
var we = "/auth/logout", Te = ({ tab: e, className: t, current: n, children: r }) => /* @__PURE__ */ f("a", {
	href: e.to,
	className: t,
	"aria-current": n ? "page" : void 0,
	children: r
});
function Ee({ brand: e, tabs: t, renderLink: n = Te, search: r, actions: i, signOut: a, className: o }) {
	let s = a ? typeof a == "object" && a.action || we : null;
	return /* @__PURE__ */ p("header", {
		className: g("tenon-app-header", o),
		children: [
			e && /* @__PURE__ */ f("div", {
				className: "tenon-app-header__brand",
				children: e
			}),
			t && t.length > 0 && /* @__PURE__ */ f("nav", {
				"aria-label": "Main",
				children: /* @__PURE__ */ f("ul", {
					className: "tenon-app-header__tabs",
					children: t.map((e) => /* @__PURE__ */ f("li", { children: n({
						tab: e,
						className: "tenon-app-header__tab",
						current: !!e.current,
						children: e.label
					}) }, e.to))
				})
			}),
			/* @__PURE__ */ f("div", { className: "tenon-app-header__gap" }),
			r && /* @__PURE__ */ f("div", {
				className: "tenon-app-header__search",
				children: r
			}),
			(i || s) && /* @__PURE__ */ p("div", {
				className: "tenon-app-header__actions",
				children: [i, s && /* @__PURE__ */ f("form", {
					className: "tenon-app-header__sign-out",
					method: "post",
					action: s,
					children: /* @__PURE__ */ f(_, {
						size: "sm",
						variant: "ghost",
						type: "submit",
						children: "Sign out"
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/components/Drawer/Drawer.tsx
var De = t(void 0), Oe = () => i(De), ke = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex=\"-1\"])";
function Ae({ open: e, title: t, onClose: n, actions: r, children: i, returnFocus: s, className: u }) {
	let h = c(null), v = c(null), y = o(), [b, x] = l(null), S = c(n);
	S.current = n;
	let C = c(s);
	return C.current = s, a(() => {
		if (!e) return;
		v.current = document.activeElement;
		let t = document.documentElement, n = t.style.overflow;
		t.style.overflow = "hidden", h.current?.focus();
		let r = () => {
			let e = Array.from(h.current?.querySelectorAll(ke) ?? []).filter((e) => !e.closest("[inert]")), t = e.filter((e) => e.getClientRects().length > 0);
			return t.length > 0 ? t : e;
		}, i = (e) => {
			if (e.defaultPrevented || e.isComposing || document.querySelector(".tenon-modal")) return;
			if (e.key === "Escape") {
				e.preventDefault(), S.current();
				return;
			}
			if (e.key !== "Tab" || !h.current) return;
			let t = r();
			if (t.length === 0) {
				e.preventDefault(), h.current.focus();
				return;
			}
			let n = t[0], i = t[t.length - 1], a = document.activeElement, o = h.current.contains(a);
			e.shiftKey && (!o || a === h.current || a === n) ? (e.preventDefault(), i.focus()) : !e.shiftKey && (!o || a === i) && (e.preventDefault(), n.focus());
		};
		return document.addEventListener("keydown", i), () => {
			document.removeEventListener("keydown", i), t.style.overflow = n, [C.current?.(), v.current].find((e) => e?.isConnected)?.focus();
		};
	}, [e]), e ? m(/* @__PURE__ */ p(d, { children: [/* @__PURE__ */ f("div", {
		className: "tenon-drawer__scrim",
		"data-testid": "drawer-scrim",
		"aria-hidden": "true",
		onClick: () => S.current()
	}), /* @__PURE__ */ p("div", {
		ref: h,
		className: g("tenon-drawer", u),
		"data-drawer": !0,
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": y,
		tabIndex: -1,
		children: [/* @__PURE__ */ p("div", {
			className: "tenon-drawer__head",
			children: [
				/* @__PURE__ */ f("h2", {
					id: y,
					className: "tenon-drawer__title",
					children: t
				}),
				/* @__PURE__ */ f("div", {
					className: "tenon-drawer__tools",
					ref: x
				}),
				/* @__PURE__ */ p("div", {
					className: "tenon-drawer__actions",
					children: [r, /* @__PURE__ */ f(_, {
						size: "sm",
						variant: "ghost",
						onClick: () => S.current(),
						children: "Close"
					})]
				})
			]
		}), /* @__PURE__ */ f(De.Provider, {
			value: b,
			children: /* @__PURE__ */ f("div", {
				className: "tenon-drawer__body",
				children: i
			})
		})]
	})] }), document.body) : null;
}
//#endregion
//#region src/components/Window/Window.tsx
var je = 24, Me = 260, Ne = "cubic-bezier(0.4, 0, 0.2, 1)", Pe = [
	"left",
	"top",
	"width",
	"height"
].map((e) => `${e} ${Me}ms ${Ne}`).join(", "), Fe = [
	"n",
	"s",
	"e",
	"w",
	"ne",
	"nw",
	"se",
	"sw"
], Ie = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function Q(e) {
	let t = c(e);
	return t.current = e, t;
}
function Le({ open: e, onClose: t, title: n, subtitle: i, headEnd: u, footer: d, rect: h, onRectLive: v, onRectChange: y, growFrom: b, zIndex: x, active: S = !0, peeked: C = !1, onFocus: w, closeButton: T = !0, bare: E = !1, minWidth: D = 420, maxWidth: O = 800, minHeight: k = 320, className: A, children: j, ...ee }) {
	let M = c(null), te = o(), [ne, re] = l(null), [N, ie] = l(!1), [ae, P] = l(!1), [F, I] = l(!1), L = c(null), R = Q(t), z = Q(v), B = Q(y), oe = Q(w), V = Q(S), H = Q(b), se = Q(ae), U = c({
		title: n,
		subtitle: i,
		headEnd: u,
		footer: d,
		children: j,
		rect: h ?? null,
		bare: E,
		className: A,
		rest: ee
	});
	e && (U.current = {
		title: n,
		subtitle: i,
		headEnd: u,
		footer: d,
		children: j,
		rect: h ?? null,
		bare: E,
		className: A,
		rest: ee
	});
	let W = U.current, G = c({
		minWidth: D,
		maxWidth: O,
		minHeight: k
	});
	G.current = {
		minWidth: D,
		maxWidth: O,
		minHeight: k
	};
	let K = r((e) => {
		let t = G.current, n = Math.max(t.minWidth, Math.min(t.maxWidth, e.width)), r = Math.max(t.minHeight, e.height);
		return {
			width: n,
			height: Math.min(r, window.innerHeight - je),
			x: Math.max(-n + 120, Math.min(e.x, window.innerWidth - 120)),
			y: Math.max(38, Math.min(e.y, window.innerHeight - 60))
		};
	}, []);
	if (a(() => {
		se.current || re(null);
	}, [h]), e && !L.current) {
		let e = Math.min(O, window.innerWidth - 48), t = Math.min(680, window.innerHeight - 48 - 40);
		L.current = {
			x: Math.round((window.innerWidth - e) / 2),
			y: Math.round((window.innerHeight - t) / 2) + 12,
			width: e,
			height: t
		};
	}
	a(() => {
		if (!e) {
			ie(!1);
			return;
		}
		let t = requestAnimationFrame(() => ie(!0));
		return () => cancelAnimationFrame(t);
	}, [e]), s(() => {
		let t = M.current, n = H.current;
		if (!e || !t || !n || Ie()) return;
		let r = t.getBoundingClientRect();
		r.width && r.height && t.animate([{
			transform: `translate(${n.left - r.left}px,${n.top - r.top}px) scale(${n.width / r.width},${n.height / r.height})`,
			opacity: .5
		}, {
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}], {
			duration: Me,
			easing: Ne,
			fill: "both"
		});
	}, [e]);
	let [q, J] = l(e);
	e !== q && (J(e), I(!e && !!H.current && !Ie())), s(() => {
		let e = M.current, t = H.current;
		if (!F || !e || !t) return;
		let n = e.getBoundingClientRect(), r = !1, i = () => {
			r || (r = !0, I(!1));
		}, a = e.animate([{
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}, {
			transform: `translate(${t.left - n.left}px,${t.top - n.top}px) scale(${t.width / n.width},${t.height / n.height})`,
			opacity: .5
		}], {
			duration: Me,
			easing: Ne,
			fill: "both"
		});
		a.onfinish = i, a.oncancel = i;
		let o = setTimeout(i, 410);
		return () => clearTimeout(o);
	}, [F]), a(() => {
		!e && !F && (L.current = null);
	}, [e, F]), a(() => {
		if (!e) return;
		let t = (e) => {
			e.key === "Escape" && V.current && (e.target?.closest?.("[data-tenon-editing]") || (e.stopPropagation(), R.current()));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]), a(() => {
		let t = M.current;
		e && t && !t.contains(document.activeElement) && t.focus({ preventScroll: !0 });
	}, [e]);
	let Y = ne ?? W.rect ?? L.current ?? {
		x: 0,
		y: 0,
		width: D,
		height: k
	}, X = Q(Y), ce = (e, t) => {
		t.preventDefault();
		let n = {
			x: t.clientX,
			y: t.clientY,
			rect: { ...X.current }
		};
		P(!0);
		let r = n.rect, i = G.current, a = (t) => {
			let a = t.clientX - n.x, o = t.clientY - n.y, s = n.rect, c;
			if (e === "move") c = K({
				x: s.x + a,
				y: s.y + o,
				width: s.width,
				height: s.height
			});
			else {
				if (c = { ...s }, e.includes("e") && (c.width = s.width + a), e.includes("s") && (c.height = s.height + o), e.includes("w")) {
					let e = Math.max(i.minWidth, Math.min(i.maxWidth, s.width - a));
					c.x = s.x + (s.width - e), c.width = e;
				}
				if (e.includes("n")) {
					let e = Math.max(i.minHeight, s.height - o);
					c.y = s.y + (s.height - e), c.height = e;
				}
				c = K(c);
			}
			r = c, re(c), z.current?.(c);
		}, o = () => {
			window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), r !== n.rect && B.current?.(r), requestAnimationFrame(() => P(!1));
		};
		window.addEventListener("pointermove", a), window.addEventListener("pointerup", o);
	};
	return !e && !F ? null : m(/* @__PURE__ */ f("div", {
		className: "tenon-window-layer",
		style: { zIndex: x },
		children: /* @__PURE__ */ p("div", {
			ref: M,
			role: "dialog",
			"aria-labelledby": te,
			tabIndex: -1,
			className: g("tenon-window", C && "tenon-window--peeked", W.className),
			style: {
				left: Y.x,
				top: Y.y,
				width: Y.width,
				height: Y.height,
				transition: ae || !N ? "none" : Pe
			},
			onPointerDownCapture: () => oe.current?.(),
			...W.rest,
			children: [
				/* @__PURE__ */ p("div", {
					className: "tenon-modal__head tenon-window__head",
					onPointerDown: (e) => {
						e.target.closest("button,a,input,textarea,[contenteditable=\"true\"]") || ce("move", e);
					},
					children: [
						/* @__PURE__ */ p("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ f("h2", {
								id: te,
								className: "tenon-modal__title",
								children: W.title
							}), W.subtitle && /* @__PURE__ */ f("div", {
								className: "tenon-modal__subtitle",
								children: W.subtitle
							})]
						}),
						W.headEnd,
						T && /* @__PURE__ */ f(_, {
							variant: "ghost",
							size: "sm",
							iconOnly: !0,
							"aria-label": "Close",
							onClick: () => R.current(),
							children: "×"
						})
					]
				}),
				/* @__PURE__ */ f("div", {
					className: g("tenon-modal__body", W.bare && "tenon-modal__body--bare"),
					children: W.children
				}),
				W.footer && /* @__PURE__ */ f("div", {
					className: g("tenon-modal__footer", W.bare && "tenon-modal__footer--bare"),
					children: W.footer
				}),
				Fe.map((e) => /* @__PURE__ */ f("div", {
					className: g("tenon-window__grip", `tenon-window__grip--${e}`),
					"data-edge": e,
					onPointerDown: (t) => ce(e, t)
				}, e))
			]
		})
	}), document.body);
}
//#endregion
//#region src/components/Markdown/Markdown.tsx
var Re = /\[([^[\]\n]+)\]\(([^()\s]+)\)|(https?:\/\/[^\s<>"')\]]+)|\[([^[\]\n]+)\]/g, ze = [
	{
		re: /\*\*([^*]+)\*\*/,
		tag: "strong",
		lead: !1
	},
	{
		re: /__([^_]+)__/,
		tag: "strong",
		lead: !1
	},
	{
		re: /(^|[\s(])_([^_]+)_/,
		tag: "em",
		lead: !0
	},
	{
		re: /\*([^*]+)\*/,
		tag: "em",
		lead: !1
	}
];
function Be(e, t) {
	for (let { re: n, tag: r, lead: i } of ze) {
		let a = n.exec(e);
		if (!a) continue;
		let o = i ? a[1] : "", s = i ? a[2] : a[1], c = r;
		return [
			...Be(e.slice(0, a.index) + o, `${t}a`),
			/* @__PURE__ */ f(c, { children: Be(s, `${t}i`) }, `${t}m`),
			...Be(e.slice(a.index + a[0].length), `${t}z`)
		];
	}
	return e ? [e] : [];
}
function Ve(e, t) {
	let n = [], r = 0;
	for (let i of e.matchAll(Re)) {
		let [a, o, s, c] = i;
		if (n.push(...Be(e.slice(r, i.index), `${t}t${r}`)), s !== void 0) n.push(/* @__PURE__ */ f("a", {
			href: s,
			className: "tenon-markdown__link",
			children: o
		}, `${t}l${i.index}`)), r = i.index + a.length;
		else if (c !== void 0) {
			let e = c, o = "";
			for (; /[.,;:!?]$/.test(e);) o = e.slice(-1) + o, e = e.slice(0, -1);
			n.push(/* @__PURE__ */ f("a", {
				href: e,
				className: "tenon-markdown__link",
				children: e
			}, `${t}l${i.index}`)), r = i.index + a.length - o.length;
		} else n.push(/* @__PURE__ */ f("em", {
			className: "tenon-markdown__placeholder",
			children: a
		}, `${t}h${i.index}`)), r = i.index + a.length;
	}
	return n.push(...Be(e.slice(r), `${t}e`)), n;
}
function He(e) {
	return e.split(/(`[^`]+`)/).flatMap((e, t) => t % 2 ? [/* @__PURE__ */ f("code", { children: e.slice(1, -1) }, `c${t}`)] : Ve(e, `p${t}`));
}
function Ue(e) {
	let t = [], n = [], r = null, i = null, a = () => {
		n.length && (t.push({
			kind: "p",
			lines: n
		}), n = []);
	}, o = () => {
		r &&= (t.push({
			kind: "list",
			...r
		}), null);
	}, s = () => {
		a(), o();
	};
	for (let c of e.replace(/\r/g, "").split("\n")) {
		let e = c.replace(/\s+$/, "");
		if (/^\s*```/.test(e)) {
			i === null ? (s(), i = []) : (t.push({
				kind: "code",
				text: i.join("\n")
			}), i = null);
			continue;
		}
		if (i !== null) {
			i.push(c);
			continue;
		}
		if (!e.trim()) {
			s();
			continue;
		}
		let l = /^\s*\d+[.)]\s+(.*)$/.exec(e), u = l || /^\s*[-*•]\s+(.*)$/.exec(e);
		if (u) {
			let e = !!l;
			r && r.ordered !== e && o(), a(), r ||= {
				ordered: e,
				items: []
			}, r.items.push(u[1]);
			continue;
		}
		let d = /^\s*#{1,6}\s+(.*)$/.exec(e);
		if (d) {
			s(), t.push({
				kind: "h",
				text: d[1]
			});
			continue;
		}
		o(), n.push(e.trim());
	}
	return i !== null && t.push({
		kind: "code",
		text: i.join("\n")
	}), s(), t;
}
function We({ children: t, inline: n = !1, className: r }) {
	return n ? /* @__PURE__ */ f("span", {
		className: g("tenon-markdown", r),
		children: He(t)
	}) : /* @__PURE__ */ f("div", {
		className: g("tenon-markdown", r),
		children: Ue(String(t)).map((t, n) => {
			if (t.kind === "code") return /* @__PURE__ */ f("pre", { children: /* @__PURE__ */ f("code", { children: t.text }) }, n);
			if (t.kind === "h") return /* @__PURE__ */ f("p", {
				className: "tenon-markdown__heading",
				children: He(t.text)
			}, n);
			if (t.kind === "list") {
				let e = t.ordered ? "ol" : "ul";
				return /* @__PURE__ */ f(e, { children: t.items.map((e, t) => /* @__PURE__ */ f("li", { children: He(e) }, t)) }, n);
			}
			return /* @__PURE__ */ f("p", { children: t.lines.map((t, n) => /* @__PURE__ */ p(e, { children: [n > 0 && /* @__PURE__ */ f("br", {}), He(t)] }, n)) }, n);
		})
	});
}
//#endregion
//#region src/components/EditableText/EditableText.tsx
function Ge({ value: e, onCommit: t, hint: n = "Double-click to rename", className: r }) {
	let i = c(null), [o, s] = l(!1), [u, d] = l(e);
	return a(() => {
		o || d(e);
	}, [e, o]), /* @__PURE__ */ f("span", {
		ref: i,
		className: g("tenon-editable", o && "tenon-editable--editing", r),
		title: o ? void 0 : n,
		contentEditable: o,
		suppressContentEditableWarning: !0,
		spellCheck: !1,
		"data-tenon-editing": o ? "" : void 0,
		onDoubleClick: () => {
			s(!0), requestAnimationFrame(() => {
				let e = i.current;
				e && (e.focus(), window.getSelection()?.selectAllChildren?.(e));
			});
		},
		onKeyDown: (t) => {
			(t.key === "Enter" || t.key === "Escape") && (t.preventDefault(), t.stopPropagation(), t.key === "Escape" && i.current && (i.current.textContent = e), i.current?.blur());
		},
		onBlur: o ? () => {
			let n = i.current;
			if (s(!1), !n) return;
			let r = (n.textContent || "").trim();
			r && r !== e ? t(r) : n.textContent = e;
		} : void 0,
		onPointerDown: (e) => {
			o && e.stopPropagation();
		},
		children: u
	});
}
//#endregion
//#region src/components/Disclosure/Disclosure.tsx
function Ke({ summary: e, open: t, defaultOpen: n = !1, onOpenChange: r, className: i, children: a }) {
	let [o, s] = l(n), c = t ?? o;
	return /* @__PURE__ */ p("div", {
		className: g("tenon-disclosure", c && "tenon-disclosure--open", i),
		children: [/* @__PURE__ */ p("button", {
			type: "button",
			className: "tenon-disclosure__head",
			"aria-expanded": c,
			onClick: () => {
				t === void 0 && s(!c), r?.(!c);
			},
			children: [/* @__PURE__ */ f("span", {
				className: "tenon-disclosure__twist",
				"aria-hidden": "true",
				children: c ? "⌄" : "›"
			}), e]
		}), c && /* @__PURE__ */ f("div", {
			className: "tenon-disclosure__panel",
			children: a
		})]
	});
}
//#endregion
//#region src/components/Reorder/reorderCore.ts
var qe = "data-tenon-reorder", Je = "data-tenon-drop", Ye = "data-tenon-dragging", Xe = "data-tenon-axis", Ze = "data-tenon-grip", Qe = (e, t) => e === t || !!e && !!t && e.key === t.key && e.after === t.after;
function $e(e, t, n, r) {
	let i = e.getBoundingClientRect();
	return r === "x" ? t > i.left + i.width / 2 : n > i.top + i.height / 2;
}
function et(e, t, n) {
	if (!n.after) return n.key;
	let r = e.filter((e) => e !== t), i = r.indexOf(n.key);
	return i + 1 < r.length ? r[i + 1] : null;
}
function tt(e, t, n) {
	let r = e.dataTransfer;
	if (r && (r.effectAllowed = "move", r.setData("text/plain", t), n)) {
		let t = n.getBoundingClientRect();
		r.setDragImage(n, e.clientX - t.left, e.clientY - t.top);
	}
}
var nt = (e) => {
	setTimeout(e, 0);
};
function $(e) {
	e.preventDefault(), e.stopPropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "move");
}
//#endregion
//#region src/components/Reorder/useReorder.ts
function rt(e, t, n) {
	let r = e.filter((e) => e !== t), i = n == null ? r.length : Math.max(0, r.indexOf(n));
	return r.splice(i, 0, t), r;
}
function it(e, t, n) {
	if (!n.length) return e;
	let r = new Map(n.map((e, t) => [e, t]));
	return e.map((e, i) => ({
		item: e,
		r: r.get(t(e)) ?? n.length + i
	})).sort((e, t) => e.r - t.r).map((e) => e.item);
}
function at({ keys: e, onMove: t, axis: n = "y" }) {
	let [r, i] = l(null), [a, o] = l(null), s = c(null), u = c(null), d = (e) => {
		Qe(u.current, e) || (u.current = e, o(e));
	}, f = () => {
		s.current = null, u.current = null, i(null), o(null);
	}, p = () => {
		let n = s.current, r = u.current;
		n && r && r.key !== n && t(n, et(e, n, r)), f();
	}, m = (e) => $e(e.currentTarget, e.clientX, e.clientY, n);
	return {
		item: (e) => {
			let t = r && r !== e && a && a.key === e ? a.after ? "after" : "before" : null;
			return {
				dragging: r === e,
				drop: t,
				handleProps: {
					draggable: !0,
					onDragStart: (t) => {
						t.stopPropagation(), tt(t, e, t.currentTarget.closest("[data-tenon-reorder]")), s.current = e, nt(() => {
							s.current === e && i(e);
						});
					},
					onDragEnd: f
				},
				itemProps: {
					"data-tenon-reorder": e,
					"data-tenon-drop": t ?? void 0,
					"data-tenon-dragging": r === e ? "" : void 0,
					onDragOver: (t) => {
						s.current && ($(t), d(s.current === e ? null : {
							key: e,
							after: m(t)
						}));
					},
					onDrop: (t) => {
						s.current && ($(t), s.current !== e && d({
							key: e,
							after: m(t)
						}), p());
					}
				}
			};
		},
		listProps: {
			"data-tenon-axis": n,
			onDragOver: (e) => {
				s.current && $(e);
			},
			onDrop: (e) => {
				s.current && ($(e), p());
			}
		},
		dragging: r
	};
}
//#endregion
//#region src/components/Reorder/bindReorder.ts
function ot(e, t) {
	let { onMove: n, axis: r = "y", grip: i = `[${Ze}]`, item: a = `[${qe}]`, keyOf: o = (e) => e.getAttribute("data-tenon-reorder") ?? "" } = t;
	e.setAttribute(Xe, r);
	let s = null, c = null, l = (t) => {
		let n = t instanceof Element ? t.closest(a) : null;
		for (; n && n.parentElement?.closest("[data-tenon-axis]") !== e;) n = n.parentElement?.closest(a) ?? null;
		return n;
	}, u = () => Array.from(e.querySelectorAll(a)).filter((t) => t.parentElement?.closest(`[${Xe}]`) === e).map(o), d = (e) => {
		Qe(c, e) && c?.el === e?.el || (c?.el.removeAttribute(Je), c = e, e && e.el.setAttribute(Je, e.after ? "after" : "before"));
	}, f = () => {
		s?.el.removeAttribute(Ye), d(null), s = null;
	}, p = (t) => {
		let n = t.target instanceof Element ? t.target.closest(i) : null;
		n && e.contains(n) && l(n) && (n.draggable = !0);
	}, m = (e) => {
		let t = e.target instanceof Element ? e.target.closest(i) : null, n = t && l(t);
		if (!n) return;
		e.stopPropagation();
		let r = o(n);
		tt(e, r, n);
		let a = {
			key: r,
			el: n
		};
		s = a, e.target.addEventListener("dragend", f, { once: !0 }), nt(() => {
			s === a && n.setAttribute(Ye, "");
		});
	}, h = (e) => {
		if (!s) return;
		$(e);
		let t = l(e.target);
		if (!t) return;
		let n = o(t);
		d(n === s.key ? null : {
			key: n,
			el: t,
			after: $e(t, e.clientX, e.clientY, r)
		});
	}, g = (e) => {
		if (!s) return;
		$(e);
		let t = l(e.target);
		t && o(t) !== s.key && d({
			key: o(t),
			el: t,
			after: $e(t, e.clientX, e.clientY, r)
		});
		let i = s.key, a = c, p = u();
		f(), a && a.key !== i && n(i, et(p, i, a));
	}, _ = (e) => {
		s && $(e);
	};
	return e.addEventListener("pointerdown", p), e.addEventListener("dragstart", m), e.addEventListener("dragenter", _), e.addEventListener("dragover", h), e.addEventListener("drop", g), e.addEventListener("dragend", f), () => {
		f(), e.removeAttribute(Xe), e.removeEventListener("pointerdown", p), e.removeEventListener("dragstart", m), e.removeEventListener("dragenter", _), e.removeEventListener("dragover", h), e.removeEventListener("drop", g), e.removeEventListener("dragend", f);
	};
}
//#endregion
//#region src/components/Reorder/DragHandle.tsx
function st({ className: e, ...t }) {
	return /* @__PURE__ */ f("span", {
		className: g("tenon-draghandle", e),
		"aria-hidden": "true",
		"data-tenon-grip": "",
		...t,
		children: /* @__PURE__ */ p("svg", {
			viewBox: "0 0 10 16",
			fill: "currentColor",
			"aria-hidden": "true",
			draggable: !1,
			children: [
				/* @__PURE__ */ f("circle", {
					cx: "3",
					cy: "3",
					r: "1.3"
				}),
				/* @__PURE__ */ f("circle", {
					cx: "7",
					cy: "3",
					r: "1.3"
				}),
				/* @__PURE__ */ f("circle", {
					cx: "3",
					cy: "8",
					r: "1.3"
				}),
				/* @__PURE__ */ f("circle", {
					cx: "7",
					cy: "8",
					r: "1.3"
				}),
				/* @__PURE__ */ f("circle", {
					cx: "3",
					cy: "13",
					r: "1.3"
				}),
				/* @__PURE__ */ f("circle", {
					cx: "7",
					cy: "13",
					r: "1.3"
				})
			]
		})
	});
}
function ct(e) {
	return `<span class="${e ? `tenon-draghandle ${e}` : "tenon-draghandle"}" aria-hidden="true" data-tenon-grip=""><svg viewBox="0 0 10 16" fill="currentColor" aria-hidden="true" draggable="false">${[
		[3, 3],
		[7, 3],
		[3, 8],
		[7, 8],
		[3, 13],
		[7, 13]
	].map(([e, t]) => `<circle cx="${e}" cy="${t}" r="1.3"></circle>`).join("")}</svg></span>`;
}
//#endregion
//#region src/components/Reorder/DropLine.tsx
function lt({ className: e, ...t }) {
	return /* @__PURE__ */ f("div", {
		className: g("tenon-dropline", e),
		"aria-hidden": "true",
		...t
	});
}
//#endregion
//#region src/components/ViewStatus/ViewStatus.tsx
function ut({ status: e }) {
	return e == null || e === "" ? null : typeof e == "string" ? /* @__PURE__ */ f(R, { children: e }) : /* @__PURE__ */ f(R, {
		tone: e.tone,
		children: e.label
	});
}
function dt(e, t) {
	return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
//#endregion
//#region src/components/BoardView/boardState.ts
function ft(e, t, n, r) {
	let i = [];
	for (let a of e) r(a) === t && i.push(n(a));
	return i;
}
function pt(e, t, n, r, i) {
	if (!t.settled) return !0;
	let a = n.find((t) => r(t) === e);
	if (a === void 0 || i(a) !== t.was) return !1;
	if (t.to !== t.was) return !0;
	let o = ft(n, t.was, r, i);
	return o.length === t.order.length && o.every((e, n) => e === t.order[n]);
}
function mt(e, t) {
	return (n) => {
		n ? e.set(t, n) : e.delete(t);
	};
}
//#endregion
//#region src/components/BoardView/BoardView.tsx
function ht(e, t, n, r, i) {
	let a = new Map(e.map((e) => [e.key, []])), o = [];
	for (let e of t) {
		let t = i.get(n(e));
		t && a.has(t.to) ? o.push([e, t]) : a.get(r(e))?.push(e);
	}
	for (let [e, t] of o) {
		let n = a.get(t.to);
		n.splice(Math.max(0, Math.min(t.index, n.length)), 0, e);
	}
	return a;
}
function gt(e, t, n, r, i) {
	let a = e.findIndex((e) => n(e) === t.key);
	if (a < 0) return e;
	let o = i(e[a], t.to), s = e.filter((e, t) => t !== a), c = t.before == null ? -1 : s.findIndex((e) => n(e) === t.before);
	if (c < 0) {
		let e = -1;
		s.forEach((n, i) => {
			r(n) === t.to && (e = i);
		}), c = e < 0 ? s.length : e + 1;
	}
	return s.splice(c, 0, o), s;
}
function _t(e, t, n) {
	let r = 0;
	return e.querySelectorAll(":scope > [data-tenon-board-item]").forEach((e) => {
		if (e.dataset.tenonBoardItem === n) return;
		let i = e.getBoundingClientRect();
		t > i.top + i.height / 2 && (r += 1);
	}), r;
}
var vt = "a[href], button, input, select, textarea, summary, iframe, [contenteditable=\"\"], [contenteditable=\"true\"], [tabindex]", yt = "a[href], button, [role=\"button\"], [role=\"link\"]", bt = (e) => !!e && typeof e.then == "function";
function xt({ columns: e, items: t, getKey: n, getColumn: r, onMove: i, canDrop: u, renderCard: m, getTitle: h, getMeta: _, getStatus: v, onOpen: y, reorder: x = !0, locked: S = !1, columnTitleAs: T = "h2", columnTabs: E = !1, className: D, onScroll: O, ...k }) {
	let A = o(), j = c(null), ee = c(null), [M, te] = l(0), [ne, re] = l(null), [N, ie] = l(null), [ae, P] = l(() => /* @__PURE__ */ new Map()), [F, I] = l(null), [L, R] = l(""), z = c(null), B = c(null), oe = c(/* @__PURE__ */ new Map()), V = c(null), H = [], se = /* @__PURE__ */ new Map();
	ae.forEach((e, i) => {
		pt(i, e, t, n, r) ? se.set(i, e) : H.push(i);
	});
	let U = (e) => se.get(e)?.settled === !1, W = new Map(se);
	F && W.set(F.key, F);
	let G = ht(e, t, n, r, W), K = new Map(t.map((e) => [n(e), e])), q = (e) => {
		let t = K.get(e);
		return t && h ? dt(h(t), e) : e;
	}, J = (t) => dt(e.find((e) => e.key === t)?.label, t), Y = (e, t) => (G.get(e) ?? []).filter((e) => n(e) !== t), X = (e, t, n) => {
		let r = K.get(e);
		return !!r && (!u || n === t || u(r, n, t));
	}, ce = H.join("\0");
	a(() => {
		ce && P((e) => {
			let i = [...e].filter(([e, i]) => pt(e, i, t, n, r));
			return i.length === e.size ? e : new Map(i);
		});
	}, [ce]);
	let le = !S || !!y, ue = [...G].map(([e, t]) => `${e}:${t.map(n).join(",")}`).join("|");
	a(() => {
		le && oe.current.forEach((e) => {
			let t = e.firstElementChild;
			t instanceof HTMLElement && t.matches(vt) && t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
		});
	}, [ue, le]), s(() => {
		let e = V.current;
		if (!e) return;
		let t = oe.current.get(e.key);
		if (!t || !t.isConnected) return;
		let n = e.inner == null ? t : t.querySelectorAll(vt)[e.inner] ?? t;
		document.activeElement !== n && n.focus(), V.current = null;
	});
	let de = (e) => {
		let t = B.current;
		t === e || t && e && t.column === e.column && t.index === e.index && t.allowed === e.allowed || (B.current = e, ie(e));
	}, fe = () => {
		z.current = null, B.current = null, re(null), ie(null);
	}, pe = (e, a, o, s, c) => {
		let l = K.get(e);
		if (!l) return;
		let u = Y(o, e), d = Math.max(0, Math.min(s, u.length)), f = (G.get(a) ?? []).findIndex((t) => n(t) === e);
		if (o === a && d === f) {
			c === "keyboard" && R(`${q(e)} stayed in ${J(a)}.`);
			return;
		}
		let p = u[d] ? n(u[d]) : null, m;
		try {
			m = i({
				item: l,
				key: e,
				from: a,
				to: o,
				before: p,
				index: d,
				via: c
			});
		} catch {
			m = !1;
		}
		if (m === !1) {
			c === "keyboard" && (V.current = { key: e }), R(`${q(e)} stayed in ${J(a)}.`);
			return;
		}
		let h = r(l), g = {
			to: o,
			index: d,
			settled: !bt(m),
			via: c,
			was: h,
			order: ft(t, h, n, r)
		};
		if (P((t) => new Map(t).set(e, g)), c === "keyboard" && (V.current = { key: e }), !bt(m)) {
			R(`${q(e)} moved to ${J(o)}.`);
			return;
		}
		R(`${q(e)} dropped on ${J(o)}, waiting.`);
		let _ = (t) => {
			P((n) => {
				if (n.get(e) !== g) return n;
				let r = new Map(n);
				return t ? r.set(e, {
					...g,
					settled: !0
				}) : r.delete(e), r;
			}), c === "keyboard" && (V.current = { key: e }), R(t ? `${q(e)} moved to ${J(o)}.` : `${q(e)} went back to ${J(a)}.`);
		};
		m.then((e) => _(e !== !1), () => _(!1));
	}, me = (e, t) => ({
		draggable: !0,
		onDragStart: (n) => {
			n.stopPropagation(), tt(n, e, n.currentTarget), z.current = {
				key: e,
				from: t
			}, nt(() => {
				z.current?.key === e && re(e);
			});
		},
		onDragEnd: fe
	}), he = (e) => ({
		onDragOver: (t) => {
			let n = z.current;
			if (!n) return;
			$(t);
			let r = X(n.key, n.from, e) && (x || e !== n.from);
			!r && t.dataTransfer && (t.dataTransfer.dropEffect = "none");
			let i = r ? x ? _t(t.currentTarget, t.clientY, n.key) : Y(e, n.key).length : -1;
			de({
				column: e,
				index: i,
				allowed: r
			});
		},
		onDragLeave: (t) => {
			t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || B.current?.column === e && de(null);
		},
		onDrop: (t) => {
			let n = z.current;
			if (!n) return;
			$(t);
			let r = B.current;
			fe(), r && r.column === e && r.allowed && pe(n.key, n.from, e, r.index, "drag");
		}
	}), Z = (e, t, n) => `${J(t)}, ${n + 1} of ${Y(t, e).length + 1}`, ge = (t, r, i) => {
		if (t.target !== t.currentTarget) return;
		let a = K.get(r);
		if (!a) return;
		if (!F || F.key !== r) {
			if (t.key === "Enter") {
				let e = t.currentTarget.firstElementChild;
				y ? (t.preventDefault(), y(a)) : e instanceof HTMLElement && e.matches(yt) && (t.preventDefault(), e.click());
				return;
			}
			if (t.key !== " " || S || U(r)) return;
			t.preventDefault();
			let e = (G.get(i) ?? []).findIndex((e) => n(e) === r);
			I({
				key: r,
				from: i,
				to: i,
				index: e
			}), R(`Picked up ${q(r)}. ${Z(r, i, e)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
			return;
		}
		let o = e.map((e) => e.key), s = (e, t) => {
			V.current = { key: r }, I({
				...F,
				to: e,
				index: t
			});
			let n = !X(r, F.from, e);
			R(n ? `${J(e)} does not take ${q(r)}.` : Z(r, e, t));
		};
		switch (t.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				t.preventDefault();
				let e = o[o.indexOf(F.to) + (t.key === "ArrowLeft" ? -1 : 1)];
				if (!e) return;
				let i = Y(e, r).length, a = e === F.from && !x ? (G.get(F.from) ?? []).findIndex((e) => n(e) === r) : x ? Math.min(F.index, i) : i;
				s(e, Math.max(0, a));
				return;
			}
			case "ArrowUp":
			case "ArrowDown": {
				if (t.preventDefault(), !x) return;
				let e = F.index + (t.key === "ArrowUp" ? -1 : 1);
				if (e < 0 || e > Y(F.to, r).length) return;
				s(F.to, e);
				return;
			}
			case " ":
			case "Enter": {
				if (t.preventDefault(), !X(r, F.from, F.to)) {
					R(`${J(F.to)} does not take ${q(r)}.`);
					return;
				}
				let e = F;
				if (I(null), V.current = { key: r }, e.to === e.from && !x) {
					R(`${q(r)} stayed in ${J(e.from)}.`);
					return;
				}
				pe(r, e.from, e.to, e.index, "keyboard");
				return;
			}
			case "Escape":
				t.preventDefault(), t.stopPropagation(), V.current = { key: r }, I(null), R(`${q(r)} put back in ${J(F.from)}.`);
				return;
		}
	}, _e = (e, t) => {
		if (e.target !== e.currentTarget || !F || F.key !== t || !e.relatedTarget) return;
		let n = e.relatedTarget;
		e.currentTarget.contains(n) && (V.current = {
			key: t,
			inner: [...e.currentTarget.querySelectorAll(vt)].indexOf(n)
		}), I(null), R(`${q(t)} put back in ${J(F.from)}.`);
	}, ve = () => Array.from(j.current?.querySelectorAll(":scope > [data-board-column]") ?? []), ye = () => {
		let e = j.current;
		if (!e) return;
		let t = e.getBoundingClientRect().left, n = 0, r = Infinity;
		ve().forEach((e, i) => {
			let a = Math.abs(e.getBoundingClientRect().left - t);
			a < r && (r = a, n = i);
		}), te(n);
	}, be = (e) => {
		let t = j.current, n = ve()[e];
		if (!t || !n) return;
		let r = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollTo({
			left: t.scrollLeft + n.getBoundingClientRect().left - t.getBoundingClientRect().left,
			behavior: r ? "auto" : "smooth"
		}), te(e);
	};
	a(() => {
		let e = ee.current, t = e?.children[M];
		if (!e || !t) return;
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		r.left < n.left ? e.scrollLeft -= n.left - r.left : r.right > n.right && (e.scrollLeft += r.right - n.right);
	}, [M, E]);
	let xe = (e) => /* @__PURE__ */ f(b, {
		title: h ? h(e) : n(e),
		meta: _?.(e),
		footer: v ? /* @__PURE__ */ f(ut, { status: v(e) }) : void 0,
		interactive: !!y,
		onClick: y ? () => y(e) : void 0
	}), Se = /* @__PURE__ */ p("div", {
		ref: j,
		className: g("tenon-board", D),
		onScroll: E ? (e) => {
			ye(), O?.(e);
		} : O,
		...k,
		children: [
			e.map((e) => {
				let t = G.get(e.key) ?? [], r = F?.to === e.key ? F : null, i;
				N?.column === e.key && z.current ? i = N.allowed ? z.current.from === e.key ? void 0 : "accept" : z.current.from === e.key ? void 0 : "deny" : r && r.to !== r.from && (i = X(r.key, r.from, e.key) ? "accept" : "deny");
				let a = z.current?.key ?? null, o = N?.column === e.key && N.allowed && x ? N.index : -1;
				o >= 0 && z.current?.from === e.key && t.findIndex((e) => n(e) === a) === o && (o = -1);
				let s = [], c = 0;
				for (let r of t) {
					let t = n(r);
					t !== a && (c === o && s.push(/* @__PURE__ */ f(lt, {}, "tenon-board-dropline")), c += 1);
					let i = {
						column: e.key,
						dragging: t === ne,
						pending: U(t),
						held: F?.key === t
					}, l = !S && !i.pending;
					s.push(/* @__PURE__ */ f("div", {
						ref: mt(oe.current, t),
						className: g("tenon-board__item", l && "tenon-board__item--draggable", i.pending && "tenon-board__item--pending", i.held && "tenon-board__item--held"),
						"data-tenon-board-item": t,
						"data-tenon-dragging": i.dragging ? "" : void 0,
						role: "listitem",
						tabIndex: S && !y ? void 0 : 0,
						"aria-describedby": S ? void 0 : A,
						"aria-busy": i.pending || void 0,
						onKeyDown: (n) => ge(n, t, e.key),
						onBlur: (e) => _e(e, t),
						...l ? me(t, e.key) : {},
						children: m ? m(r, i) : xe(r)
					}, t));
				}
				return o >= 0 && c === o && s.push(/* @__PURE__ */ f(lt, {}, "tenon-board-dropline")), /* @__PURE__ */ f(C, {
					title: e.label,
					titleAs: T,
					desc: e.description,
					count: e.count === void 0 ? t.length : e.count,
					action: e.action,
					footer: e.footer,
					tone: e.tone,
					muted: e.muted,
					dashed: e.dashed,
					dropState: i,
					"data-board-column": e.key,
					bodyProps: {
						role: t.length ? "list" : void 0,
						...S ? {} : he(e.key)
					},
					children: t.length ? s : /* @__PURE__ */ p(d, { children: [o === 0 && /* @__PURE__ */ f(lt, {}, "tenon-board-dropline"), /* @__PURE__ */ f(w, { children: e.empty ?? "Nothing here" })] })
				}, e.key);
			}),
			!S && /* @__PURE__ */ f("span", {
				id: A,
				className: "tenon-board__hint",
				hidden: !0,
				children: "Space picks the card up. Arrow keys move it, Space puts it down, Escape puts it back."
			}),
			/* @__PURE__ */ f("div", {
				className: "tenon-board__live",
				role: "status",
				"aria-live": "polite",
				children: L
			})
		]
	});
	return E ? /* @__PURE__ */ p("div", {
		className: "tenon-board-frame",
		children: [/* @__PURE__ */ f("div", {
			ref: ee,
			className: "tenon-board__tabs",
			role: "group",
			"aria-label": "Columns",
			children: e.map((e, t) => /* @__PURE__ */ f("button", {
				type: "button",
				className: "tenon-board__tab",
				"aria-current": t === M ? "true" : void 0,
				"data-board-tab": e.key,
				onClick: () => be(t),
				children: e.label
			}, e.key))
		}), Se]
	}) : Se;
}
//#endregion
//#region src/components/CalendarView/CalendarView.tsx
var St = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
], Ct = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function wt(e) {
	let t = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(e ?? "");
	return t ? {
		date: t[1],
		time: t[2] ?? ""
	} : null;
}
function Tt(e, t) {
	let n = (new Date(e, t, 1).getDay() + 6) % 7, r = new Date(e, t + 1, 0).getDate(), i = Math.ceil((n + r) / 7) * 7, a = [];
	for (let r = 0; r < i; r += 1) r % 7 == 0 && a.push([]), a[a.length - 1].push(X(new Date(e, t, 1 - n + r)));
	return a;
}
function Et(e, t) {
	let n = [], [r, i] = e.split("-").map(Number), [a, o] = t.split("-").map(Number);
	for (; r < a || r === a && i <= o;) n.push(`${r}-${String(i).padStart(2, "0")}`), i += 1, i > 12 && (i = 1, r += 1);
	return n;
}
function Dt({ items: e, getKey: t, getDate: n, getTime: r, renderItem: i, getTitle: a, getStatus: s, onOpen: c, months: l, today: u, layout: m = "grid", outsideDays: h = "muted", monthTitleAs: _ = "h2", className: v, ...y }) {
	let b = o(), x = u ?? X(/* @__PURE__ */ new Date()), S = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		let i = wt(n(e));
		if (!i) return;
		let a = r?.(e) || i.time, o = S.get(i.date) ?? [];
		o.push({
			item: e,
			date: i.date,
			time: a,
			order: t
		}), S.set(i.date, o);
	}), S.forEach((e) => e.sort((e, t) => (e.time === t.time ? 0 : e.time ? t.time && e.time < t.time ? -1 : 1 : -1) || e.order - t.order));
	let C = [...S.keys()].sort(), w = l ?? (C.length ? Et(C[0].slice(0, 7), C[C.length - 1].slice(0, 7)) : [x.slice(0, 7)]), T = (e) => {
		if (i) return i(e.item, {
			date: e.date,
			time: e.time
		});
		let n = /* @__PURE__ */ p(d, { children: [
			e.time && /* @__PURE__ */ f("time", {
				className: "tenon-calendar-view__time",
				dateTime: `${e.date}T${e.time}`,
				children: e.time
			}),
			/* @__PURE__ */ f("span", {
				className: "tenon-calendar-view__entry-title",
				children: a ? a(e.item) : t(e.item)
			}),
			s && /* @__PURE__ */ f(ut, { status: s(e.item) })
		] });
		return c ? /* @__PURE__ */ f("button", {
			type: "button",
			className: "tenon-calendar-view__entry tenon-calendar-view__entry--button",
			onClick: () => c(e.item),
			children: n
		}) : /* @__PURE__ */ f("div", {
			className: "tenon-calendar-view__entry",
			children: n
		});
	};
	return /* @__PURE__ */ f("div", {
		className: g("tenon-calendar-view", `tenon-calendar-view--${m}`, v),
		...y,
		children: w.map((e) => {
			let [n, r] = e.split("-").map(Number), i = `${b}-${e}`;
			return /* @__PURE__ */ p("section", {
				className: "tenon-calendar-view__month",
				"aria-labelledby": i,
				"data-month": e,
				children: [/* @__PURE__ */ p(_, {
					id: i,
					className: "tenon-calendar-view__title",
					children: [
						Ct[r - 1],
						" ",
						n
					]
				}), /* @__PURE__ */ p("table", {
					className: "tenon-calendar-view__table",
					"aria-labelledby": i,
					children: [/* @__PURE__ */ f("thead", { children: /* @__PURE__ */ f("tr", { children: St.map((e) => /* @__PURE__ */ f("th", {
						scope: "col",
						abbr: e,
						children: e.slice(0, 3)
					}, e)) }) }), /* @__PURE__ */ f("tbody", { children: Tt(n, r - 1).map((n) => /* @__PURE__ */ f("tr", { children: n.map((n) => {
						let r = n.slice(0, 7) !== e, i = r ? [] : S.get(n) ?? [];
						return /* @__PURE__ */ p("td", {
							"data-day": n,
							"aria-current": n === x && !r ? "date" : void 0,
							className: g("tenon-calendar-view__day", r && "tenon-calendar-view__day--outside", n === x && !r && "tenon-calendar-view__day--today"),
							children: [r && h === "blank" ? null : /* @__PURE__ */ f("time", {
								className: "tenon-calendar-view__date",
								dateTime: n,
								children: Number(n.slice(8))
							}), i.length > 0 && /* @__PURE__ */ f("ul", {
								className: "tenon-calendar-view__items",
								children: i.map((e) => /* @__PURE__ */ f("li", { children: T(e) }, t(e.item)))
							})]
						}, n);
					}) }, n[0])) })]
				})]
			}, e);
		})
	});
}
//#endregion
//#region src/components/ListView/ListView.tsx
function Ot(e, t, n = [], { sort: r, sortGroups: i, showEmpty: a = !1 } = {}) {
	if (!t) return [{
		key: "",
		label: null,
		rows: r ? [...e].sort(r) : e
	}];
	let o = new Map(n.map((e) => [e.key, e])), s = new Map(n.map((e) => [e.key, []]));
	for (let n of e) {
		let e = t(n);
		s.has(e) || s.set(e, []), s.get(e).push(n);
	}
	let c = [...s.keys()].filter((e) => !o.has(e));
	return i && c.sort(i), [...n.map((e) => e.key), ...c].map((e) => {
		let t = s.get(e), n = o.get(e);
		return {
			key: e,
			label: n ? n.label : e,
			description: n?.description,
			rows: r ? [...t].sort(r) : t
		};
	}).filter((e) => e.rows.length > 0 || a && o.has(e.key));
}
function kt({ items: e, getKey: t, groupBy: n, groups: r, sortGroups: i, sort: a, renderRow: s, getTitle: c, getMeta: l, getStatus: u, onOpen: d, showEmptyGroups: m = !1, emptyGroup: h, empty: _, groupTitleAs: v = "h2", className: y, ...b }) {
	let x = o(), S = Ot(e, n, r, {
		sort: a,
		sortGroups: i,
		showEmpty: m
	}), C = (e, n) => {
		if (s) return s(e, n);
		let r = c ? c(e) : t(e), i = l?.(e);
		return /* @__PURE__ */ p("div", {
			className: "tenon-list-view__line",
			children: [/* @__PURE__ */ p("div", {
				className: "tenon-list-view__main",
				children: [d ? /* @__PURE__ */ f("button", {
					type: "button",
					className: "tenon-list-view__title tenon-list-view__title--button",
					onClick: () => d(e),
					children: r
				}) : /* @__PURE__ */ f("span", {
					className: "tenon-list-view__title",
					children: r
				}), i != null && i !== "" && /* @__PURE__ */ f("span", {
					className: "tenon-list-view__meta",
					children: i
				})]
			}), u && /* @__PURE__ */ f("span", {
				className: "tenon-list-view__end",
				children: /* @__PURE__ */ f(ut, { status: u(e) })
			})]
		});
	}, w = (e) => /* @__PURE__ */ f("ul", {
		className: "tenon-list-view__rows",
		children: e.rows.map((n, r) => /* @__PURE__ */ f("li", {
			className: "tenon-list-view__row",
			children: C(n, {
				group: e.key,
				index: r
			})
		}, t(n)))
	});
	return S.reduce((e, t) => e + t.rows.length, 0) === 0 && !(n && m && S.length) ? /* @__PURE__ */ f("div", {
		className: g("tenon-list-view", y),
		...b,
		children: /* @__PURE__ */ f("p", {
			className: "tenon-list-view__empty",
			children: _ ?? "Nothing here"
		})
	}) : /* @__PURE__ */ f("div", {
		className: g("tenon-list-view", y),
		...b,
		children: n ? S.map((e, t) => {
			let n = `${x}-${t}`;
			return /* @__PURE__ */ p("section", {
				className: "tenon-list-view__group",
				"aria-labelledby": n,
				"data-group": e.key,
				children: [/* @__PURE__ */ p("div", {
					className: "tenon-list-view__head",
					children: [/* @__PURE__ */ p(v, {
						id: n,
						className: "tenon-list-view__heading",
						children: [e.label, /* @__PURE__ */ f("span", {
							className: "tenon-list-view__count",
							children: e.rows.length
						})]
					}), e.description && /* @__PURE__ */ f("p", {
						className: "tenon-list-view__desc",
						children: e.description
					})]
				}), e.rows.length ? w(e) : /* @__PURE__ */ f("p", {
					className: "tenon-list-view__empty",
					children: h ?? "Nothing here"
				})]
			}, e.key);
		}) : w(S[0])
	});
}
//#endregion
//#region src/components/TableView/TableView.tsx
var At = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }), jt = new Intl.Collator("en", {
	numeric: !0,
	sensitivity: "base"
}), Mt = (e) => e == null || e === "" || typeof e == "number" && Number.isNaN(e);
function Nt(e, t) {
	if (e.value) return e.value(t);
	if (e.status) {
		let n = e.status(t);
		return n == null ? null : typeof n == "string" ? n : dt(n.label, "");
	}
	return null;
}
var Pt = (e) => e.sortable ?? !!(e.value || e.status);
function Ft(e, t, n) {
	let r = n && t.find((e) => e.key === n.key);
	if (!n || !r) return e;
	let i = n.dir === "ascending" ? 1 : -1;
	return e.map((e, t) => ({
		item: e,
		i: t,
		v: Nt(r, e)
	})).sort((e, t) => {
		let n = Mt(e.v), r = Mt(t.v);
		return n || r ? n === r ? e.i - t.i : n ? 1 : -1 : (typeof e.v == "number" && typeof t.v == "number" ? e.v - t.v : jt.compare(String(e.v), String(t.v))) * i || e.i - t.i;
	}).map((e) => e.item);
}
function It(e, t) {
	let n = e.summary;
	if (!n) return null;
	if (typeof n == "function") return n(t);
	if (n === "count") return t.length;
	let r = t.map((t) => Nt(e, t)).filter((e) => typeof e == "number" && !Number.isNaN(e));
	if (!r.length) return null;
	let i = r.reduce((e, t) => e + t, 0);
	return n === "sum" ? i : i / r.length;
}
function Lt({ items: e, getKey: t, columns: n, caption: r, defaultSort: i, sort: a, onSortChange: o, summary: s, summaryGroups: c, empty: u, blank: d = "–", maxHeight: m, className: h, style: _, ...v }) {
	let [y, b] = l(i ?? null), x = a === void 0 ? y : a, S = Ft(e, n, x), C = (e) => {
		let t = x?.key === e.key ? x.dir === "ascending" ? "descending" : "ascending" : e.numeric ? "descending" : "ascending", n = {
			key: e.key,
			dir: t
		};
		a === void 0 && b(n), o?.(n);
	}, w = (e, t) => t == null || t === "" ? d : typeof t == "number" ? e.format ? e.format(t) : At.format(t) : t, T = (e, t) => {
		if (e.render) return e.render(t);
		if (e.status) {
			let n = e.status(t);
			return n == null || n === "" ? d : /* @__PURE__ */ f(ut, { status: n });
		}
		return w(e, e.value?.(t));
	}, E = (e, t) => g(t, e.numeric && "tenon-table-view__cell--numeric", e.nowrap && "tenon-table-view__cell--nowrap", e.className), D = [];
	if (c) {
		let t = new Map((c.order ?? []).map((e) => [e, []]));
		for (let n of e) {
			let e = c.by(n);
			t.has(e) || t.set(e, []), t.get(e).push(n);
		}
		t.forEach((e, t) => {
			e.length && D.push({
				key: `g:${t}`,
				label: c.label ? c.label(t) : t,
				items: e,
				overall: !1
			});
		});
	}
	s && D.push({
		key: "all",
		label: s === !0 ? "All" : s,
		items: e,
		overall: !0
	});
	let O = m ? {
		maxHeight: m,
		..._
	} : _;
	return /* @__PURE__ */ f("div", {
		className: g("tenon-table-view", m && "tenon-table-view--capped", h),
		style: O,
		...v,
		children: /* @__PURE__ */ p("table", {
			className: "tenon-table-view__table",
			children: [
				r && /* @__PURE__ */ f("caption", {
					className: "tenon-table-view__caption",
					children: r
				}),
				/* @__PURE__ */ f("thead", { children: /* @__PURE__ */ f("tr", { children: n.map((e) => {
					let t = x?.key === e.key ? x.dir : void 0;
					return /* @__PURE__ */ f("th", {
						scope: "col",
						"aria-sort": t,
						className: E(e, "tenon-table-view__head"),
						children: Pt(e) ? /* @__PURE__ */ p("button", {
							type: "button",
							className: g("tenon-table-view__sort", t && "tenon-table-view__sort--on"),
							onClick: () => C(e),
							children: [e.label, /* @__PURE__ */ f("span", {
								className: "tenon-table-view__arrow",
								"aria-hidden": "true",
								children: t === "ascending" ? "▲" : t === "descending" ? "▼" : ""
							})]
						}) : e.label
					}, e.key);
				}) }) }),
				/* @__PURE__ */ f("tbody", { children: S.length ? S.map((e) => /* @__PURE__ */ f("tr", {
					"data-key": t(e),
					children: n.map((t) => /* @__PURE__ */ f("td", {
						className: E(t, "tenon-table-view__cell"),
						children: T(t, e)
					}, t.key))
				}, t(e))) : /* @__PURE__ */ f("tr", { children: /* @__PURE__ */ f("td", {
					colSpan: n.length,
					className: "tenon-table-view__empty",
					children: u ?? "Nothing here"
				}) }) }),
				D.length > 0 && S.length > 0 && /* @__PURE__ */ f("tfoot", { children: D.map((e) => /* @__PURE__ */ f("tr", {
					className: g("tenon-table-view__summary", e.overall && "tenon-table-view__summary--all"),
					children: n.map((t, n) => n === 0 ? /* @__PURE__ */ f("th", {
						scope: "row",
						className: E(t, "tenon-table-view__cell"),
						children: e.label
					}, t.key) : /* @__PURE__ */ f("td", {
						className: E(t, "tenon-table-view__cell"),
						children: t.summary === "count" ? At.format(e.items.length) : t.summary ? w(t, It(t, e.items)) : null
					}, t.key))
				}, e.key)) })
			]
		})
	});
}
//#endregion
//#region src/components/Sparkline/Sparkline.tsx
var Rt = 3, zt = 4, Bt = (e) => Math.round(e * 10) / 10;
function Vt({ points: e, width: t = 150, height: n = 40, xMax: r, yMax: i, xScale: a = "linear", marks: o = [], dots: s = !0, label: c, className: l, ...u }) {
	let d = a === "sqrt" ? (e) => Math.sqrt(Math.max(0, e)) : (e) => e, m = d(r ?? Math.max(0, ...e.map((e) => e.x))) || 1, h = (i ?? Math.max(0, ...e.map((e) => e.y))) || 1, _ = (e) => Bt(Rt + (t - 6) * d(Math.min(e, r ?? e)) / m), v = (e) => Bt(n - zt - (n - 8) * e / h);
	return /* @__PURE__ */ p("svg", {
		className: g("tenon-sparkline", l),
		viewBox: `0 0 ${t} ${n}`,
		width: t,
		height: n,
		role: "img",
		"aria-label": c,
		...u,
		children: [
			o.map((e) => /* @__PURE__ */ f("line", {
				className: "tenon-sparkline__mark",
				x1: _(e),
				x2: _(e),
				y1: zt,
				y2: n - zt
			}, e)),
			e.length > 1 && /* @__PURE__ */ f("polyline", {
				className: "tenon-sparkline__line",
				points: e.map((e) => `${_(e.x)},${v(e.y)}`).join(" "),
				fill: "none"
			}),
			s && e.map((e, t) => /* @__PURE__ */ f("circle", {
				className: "tenon-sparkline__dot",
				cx: _(e.x),
				cy: v(e.y),
				r: 2.2,
				children: e.label && /* @__PURE__ */ f("title", { children: e.label })
			}, t))
		]
	});
}
//#endregion
export { B as Alert, Ee as AppHeader, x as Badge, xt as BoardView, _ as Button, le as Calendar, Dt as CalendarView, b as Card, C as Column, w as ColumnEmpty, ue as DateButton, Ke as Disclosure, st as DragHandle, Ae as Drawer, lt as DropLine, de as Dropdown, Ge as EditableText, O as Field, re as Input, v as LinkButton, kt as ListView, We as Markdown, pe as Menu, M as Modal, te as ModalPane, R as Pill, V as SegmentedControl, D as Select, Vt as Sparkline, L as Spinner, T as Stat, G as StepSlider, oe as Switch, Lt as TableView, S as Tag, K as TagChip, q as TagChipAdd, ne as Textarea, Ce as Toaster, se as ToggleChip, H as ToggleGroup, Le as Window, it as applySavedOrder, ot as bindReorder, g as cx, ct as dragHandleHTML, Ot as groupItems, He as inlineNodes, Tt as monthWeeks, gt as moveBoardItem, rt as reorderKeys, Ft as sortItems, It as summarize, X as toIsoDate, be as toast, Oe as useDrawerTools, at as useReorder };
