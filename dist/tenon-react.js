import { Children as e, Fragment as t, createContext as n, forwardRef as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useRef as l, useState as u, useSyncExternalStore as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { createPortal as h } from "react-dom";
import { ThinkingOrb as g } from "thinking-orbs";
//#region src/utils.ts
var _ = (...e) => e.filter((e) => typeof e == "string" && e.length > 0).join(" "), v = r(function({ variant: e = "secondary", size: t = "md", iconOnly: n = !1, pressed: r, block: i = !1, startIcon: a, endIcon: o, className: s, children: c, type: l = "button", ...u }, d) {
	return /* @__PURE__ */ m("button", {
		ref: d,
		type: l,
		className: _("tenon-button", `tenon-button--${e}`, `tenon-button--${t}`, n && "tenon-button--icon-only", r && "tenon-button--pressed", i && "tenon-button--block", s),
		"aria-pressed": r,
		...u,
		children: [
			a,
			c,
			o
		]
	});
}), y = r(function({ variant: e = "secondary", size: t = "md", startIcon: n, endIcon: r, className: i, children: a, ...o }, s) {
	return /* @__PURE__ */ m("a", {
		ref: s,
		className: _("tenon-button", `tenon-button--${e}`, `tenon-button--${t}`, i),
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
function b(e, t) {
	return t ? typeof t == "object" && t && "__html" in t ? /* @__PURE__ */ p("div", {
		className: e,
		dangerouslySetInnerHTML: t
	}) : /* @__PURE__ */ p("div", {
		className: e,
		children: t
	}) : null;
}
function x({ title: e, eyebrow: t, eyebrowEnd: n, lead: r, action: i, tags: a, meta: o, summary: s, body: c, footer: l, accent: u, elevation: d = "flat", draggable: h, dragging: g, interactive: v, selected: y, done: x, onDoneChange: C, doneLabel: w = "Done", onDismiss: T, dismissLabel: E = "Dismiss", dismissed: D, onRestore: O, restoreLabel: k = "Restore", as: A = "article", titleAs: j = "div", className: M, style: N, children: P, ...F }) {
	let I = u ? {
		"--tenon-card-accent": u,
		...N
	} : N, L = D && O ? /* @__PURE__ */ p("button", {
		type: "button",
		className: "tenon-card__restore",
		onClick: (e) => {
			e.stopPropagation(), O();
		},
		children: k
	}) : !D && T ? /* @__PURE__ */ p("button", {
		type: "button",
		className: "tenon-card__dismiss",
		onClick: (e) => {
			e.stopPropagation(), T();
		},
		children: E
	}) : null, R = (t) => /* @__PURE__ */ m(f, { children: [
		r ? /* @__PURE__ */ p("span", {
			className: "tenon-card__lead",
			children: r
		}) : null,
		e ? /* @__PURE__ */ p(j, {
			className: "tenon-card__title",
			id: t,
			children: e
		}) : null,
		i ? /* @__PURE__ */ p("span", {
			className: "tenon-card__action",
			children: i
		}) : null,
		L
	] });
	return /* @__PURE__ */ m(A, {
		className: _("tenon-card", `tenon-card--${d}`, u && "tenon-card--accent", h && "tenon-card--draggable", g && "tenon-card--dragging", v && "tenon-card--interactive", y && "tenon-card--selected", x && "tenon-card--done", D && "tenon-card--dismissed", M),
		style: I,
		draggable: h,
		...F,
		children: [
			!D && (t || n) && /* @__PURE__ */ m("div", {
				className: "tenon-card__eyebrow",
				children: [t && typeof t == "object" && "__html" in t ? /* @__PURE__ */ p("span", { dangerouslySetInnerHTML: t }) : t, n ? /* @__PURE__ */ p("span", {
					className: "tenon-card__eyebrow-end",
					children: n
				}) : null]
			}),
			C && !D ? /* @__PURE__ */ p(S, {
				done: !!x,
				onDoneChange: C,
				label: w,
				hasTitle: !!e,
				children: (e) => R(e)
			}) : (r || e || i || L) && /* @__PURE__ */ p("div", {
				className: "tenon-card__head",
				children: R()
			}),
			!D && /* @__PURE__ */ m(f, { children: [
				b("tenon-card__summary", s),
				b("tenon-card__tags", a),
				b("tenon-card__meta", o),
				c ? /* @__PURE__ */ p("div", {
					className: "tenon-card__body",
					children: c
				}) : null,
				b("tenon-card__footer", l),
				P
			] })
		]
	});
}
function S({ done: e, onDoneChange: t, label: n, hasTitle: r, children: i }) {
	let a = s();
	return /* @__PURE__ */ m("div", {
		className: "tenon-card__head",
		children: [/* @__PURE__ */ p("input", {
			type: "checkbox",
			className: "tenon-card__tick",
			checked: e,
			"aria-label": n,
			"aria-describedby": r ? a : void 0,
			onClick: (e) => e.stopPropagation(),
			onChange: (e) => t(e.target.checked)
		}), i(a)]
	});
}
//#endregion
//#region src/components/Badge/Badge.tsx
function C({ count: e, label: t, max: n = 99, tone: r = "accent", className: i, ...a }) {
	let o = Math.floor(Number(e) || 0);
	if (o < 1) return null;
	let s = o > n ? `${n}+` : String(o), c = t ? `${o} ${t}` : void 0;
	return /* @__PURE__ */ p("span", {
		className: _("tenon-badge", `tenon-badge--${r}`, i),
		title: c,
		"aria-label": c,
		...a,
		children: s
	});
}
//#endregion
//#region src/components/Tag/Tag.tsx
function w({ tone: e = "neutral", chart: t, dot: n = !1, className: r, children: i, style: a, ...o }) {
	let s = t ? {
		"--tenon-tag-colour": `var(--tenon-chart-${t})`,
		...a
	} : a;
	return /* @__PURE__ */ m("span", {
		className: _("tenon-tag", t ? "tenon-tag--chart" : `tenon-tag--${e}`, r),
		style: s,
		...o,
		children: [n && /* @__PURE__ */ p("span", {
			className: "tenon-tag__dot",
			"aria-hidden": "true"
		}), i]
	});
}
//#endregion
//#region src/components/Column/Column.tsx
function T({ title: e, titleAs: t = "h2", titleAfter: n, hint: r, sort: i, count: a, action: o, filters: s, desc: c, footer: l, layout: u = "stack", tone: d = "default", muted: h, dashed: g, dropState: v, collapsible: y, open: b, collapseKey: x, className: S, bodyClassName: C, bodyProps: w, children: T, ...E }) {
	let D = _("tenon-column", d !== "default" && `tenon-column--${d}`, u !== "stack" && `tenon-column--${u}`, h && "tenon-column--muted", g && "tenon-column--dashed", v && `tenon-column--drop-${v}`, S), O = /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("div", {
		className: "tenon-column__head-row",
		children: [/* @__PURE__ */ m("div", {
			className: "tenon-column__head-start",
			children: [
				y ? /* @__PURE__ */ p("span", {
					className: "tenon-column__chevron",
					"aria-hidden": "true"
				}) : null,
				/* @__PURE__ */ p(t, {
					className: "tenon-column__title",
					children: e
				}),
				n,
				r ? /* @__PURE__ */ p("span", {
					className: "tenon-column__hint",
					children: r
				}) : null
			]
		}), /* @__PURE__ */ m("div", {
			className: "tenon-column__head-end",
			children: [
				i,
				a == null ? null : /* @__PURE__ */ p("span", {
					className: "tenon-column__count",
					children: a
				}),
				o,
				s
			]
		})]
	}), c ? /* @__PURE__ */ p("p", {
		className: "tenon-column__desc",
		children: c
	}) : null] }), k = /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		...w,
		className: _("tenon-column__body", C, w?.className),
		children: T
	}), l ? /* @__PURE__ */ p("div", {
		className: "tenon-column__footer",
		children: l
	}) : null] });
	return y ? /* @__PURE__ */ m("details", {
		className: D,
		"data-column-collapse": x,
		open: b !== !1,
		...E,
		children: [/* @__PURE__ */ p("summary", {
			className: "tenon-column__head",
			children: O
		}), k]
	}) : /* @__PURE__ */ m("section", {
		className: D,
		...E,
		children: [/* @__PURE__ */ p("div", {
			className: "tenon-column__head",
			children: O
		}), k]
	});
}
function E({ boxed: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-column-empty", e && "tenon-column-empty--boxed", t),
		...r,
		children: n
	});
}
function D({ className: e, type: t = "button", children: n, ...r }) {
	return /* @__PURE__ */ m("button", {
		type: t,
		className: _("tenon-column-add", e),
		...r,
		children: [/* @__PURE__ */ p("span", {
			className: "tenon-column-add__plus",
			"aria-hidden": "true",
			children: "+"
		}), n]
	});
}
//#endregion
//#region src/components/Column/ColumnSort.tsx
function O({ on: e, onChange: t, label: n, className: r, type: i = "button", onClick: a, ...o }) {
	return /* @__PURE__ */ p("button", {
		type: i,
		className: _("tenon-column-sort", e && "tenon-column-sort--on", r),
		"aria-pressed": e,
		"aria-label": e ? void 0 : n,
		onClick: (n) => {
			a?.(n), n.defaultPrevented || t(!e);
		},
		...o,
		children: e ? n : /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			children: "⇅"
		})
	});
}
//#endregion
//#region src/components/Column/ColumnFilter.tsx
function k({ value: e, total: t, options: n, onChange: r, allLabel: i = "All", className: a, "aria-label": s = "Narrow this column", ...c }) {
	let [d, f] = u(!1), h = l(null), g = l(!1), v = n.find((t) => t.value === e), y = v ? `${v.label} ${v.count}` : `${i} ${t}`, b = () => Array.from(h.current?.querySelectorAll("[role=menuitemradio]") ?? []), x = () => h.current?.querySelector(".tenon-column-filter__button");
	o(() => {
		if (!d) return;
		g.current && (g.current = !1, (b().find((e) => e.getAttribute("aria-checked") === "true") ?? b()[0])?.focus());
		let e = (e) => {
			h.current?.contains(e.target) || f(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [d]);
	let S = (e) => {
		if (e.key === "Escape" && d) {
			e.preventDefault(), e.stopPropagation(), f(!1), x()?.focus();
			return;
		}
		let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
		if (!t) return;
		if (e.preventDefault(), !d) {
			g.current = !0, f(!0);
			return;
		}
		let n = b();
		n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
	}, C = (e) => {
		d && !(e.relatedTarget instanceof Node && h.current?.contains(e.relatedTarget)) && f(!1);
	}, w = (t) => {
		f(!1), x()?.focus(), t !== e && r(t);
	}, T = (t, n, r) => /* @__PURE__ */ m("button", {
		type: "button",
		role: "menuitemradio",
		"aria-checked": t === e,
		"data-value": t ?? void 0,
		className: _("tenon-column-filter__item", t === e && "tenon-column-filter__item--on"),
		onClick: () => w(t),
		children: [/* @__PURE__ */ p("span", { children: n }), /* @__PURE__ */ p("span", {
			className: "tenon-column-filter__count",
			children: r
		})]
	}, t ?? "\0all");
	return /* @__PURE__ */ m("div", {
		ref: h,
		className: _("tenon-column-filter", d && "tenon-column-filter--open", a),
		onKeyDown: S,
		onBlur: C,
		...c,
		children: [/* @__PURE__ */ p("button", {
			type: "button",
			className: "tenon-column-filter__button",
			"aria-haspopup": "menu",
			"aria-expanded": d,
			"aria-label": `${s}: ${y}`,
			onClick: () => f(!d),
			children: y
		}), d && /* @__PURE__ */ m("div", {
			className: "tenon-column-filter__panel",
			role: "menu",
			"aria-label": s,
			children: [T(null, i, t), n.map((e) => T(e.value, e.label, e.count))]
		})]
	});
}
//#endregion
//#region src/components/Stat/Stat.tsx
function A({ eyebrow: e, value: t, caption: n, tone: r = "default", size: i = "default", className: a, ...o }) {
	return /* @__PURE__ */ m("div", {
		className: _("tenon-stat", r !== "default" && `tenon-stat--${r}`, i !== "default" && `tenon-stat--${i}`, a),
		...o,
		children: [
			e ? /* @__PURE__ */ p("span", {
				className: "tenon-stat__eyebrow",
				children: e
			}) : null,
			/* @__PURE__ */ p("span", {
				className: "tenon-stat__value",
				children: t
			}),
			n ? /* @__PURE__ */ p("span", {
				className: "tenon-stat__caption",
				children: n
			}) : null
		]
	});
}
//#endregion
//#region src/components/Progress/Progress.tsx
function j({ value: e, max: t, label: n, tone: r = "success", className: i, "aria-label": a, ...o }) {
	let c = s(), l = Math.max(0, Math.min(e, t)), u = t > 0 ? l / t * 100 : 0, d = n === void 0 ? `${e}/${t}` : n;
	return /* @__PURE__ */ m("div", {
		className: _("tenon-progress", r !== "success" && `tenon-progress--${r}`, i),
		...o,
		children: [d !== null && d !== !1 ? /* @__PURE__ */ p("span", {
			id: c,
			className: "tenon-progress__label",
			children: d
		}) : null, /* @__PURE__ */ p("span", {
			className: "tenon-progress__bar",
			role: "progressbar",
			"aria-valuemin": 0,
			"aria-valuemax": t,
			"aria-valuenow": l,
			"aria-valuetext": `${e} of ${t}`,
			"aria-label": a,
			"aria-labelledby": a || d === null || d === !1 ? void 0 : c,
			children: /* @__PURE__ */ p("span", {
				className: "tenon-progress__fill",
				style: { width: `${u}%` }
			})
		})]
	});
}
//#endregion
//#region src/components/Select/Select.tsx
function M() {
	return /* @__PURE__ */ p("svg", {
		className: "tenon-select__chevron",
		viewBox: "0 0 12 12",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ p("path", {
			d: "M3 4.5 6 7.5 9 4.5",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
var N = r(function({ invalid: e, className: t, children: n, ...r }, i) {
	return /* @__PURE__ */ m("span", {
		className: _("tenon-select", e && "tenon-select--invalid", t),
		children: [/* @__PURE__ */ p("select", {
			ref: i,
			"aria-invalid": e ? !0 : void 0,
			className: "tenon-select__control",
			...r,
			children: n
		}), /* @__PURE__ */ p(M, {})]
	});
});
//#endregion
//#region src/components/Field/Field.tsx
function P({ label: e, hint: t, error: n, required: r, className: i, ...a }) {
	let o = s(), c = `${o}-note`, { multiline: l, select: u, ...d } = a, f = n ?? t, h = {
		id: o,
		className: "tenon-field__control",
		"aria-invalid": n ? !0 : void 0,
		"aria-describedby": f ? c : void 0,
		required: r,
		...d
	};
	return /* @__PURE__ */ m("div", {
		className: _("tenon-field", n && "tenon-field--invalid", i),
		children: [
			/* @__PURE__ */ m("label", {
				className: "tenon-field__label",
				htmlFor: o,
				children: [e, r && /* @__PURE__ */ p("span", {
					className: "tenon-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			u ? /* @__PURE__ */ m("span", {
				className: "tenon-field__select",
				children: [/* @__PURE__ */ p("select", { ...h }), /* @__PURE__ */ p(M, {})]
			}) : p(l ? "textarea" : "input", { ...h }),
			f && /* @__PURE__ */ p("span", {
				id: c,
				className: _("tenon-field__note", n && "tenon-field__note--error"),
				children: f
			})
		]
	});
}
//#endregion
//#region src/components/Modal/Modal.tsx
var F = "a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex=\"-1\"])", I = [
	"text",
	"search",
	"url",
	"email",
	"tel",
	"password",
	"number",
	"date"
];
function L(e) {
	return e instanceof HTMLElement ? e instanceof HTMLTextAreaElement || e.isContentEditable ? !0 : e instanceof HTMLInputElement && I.includes((e.type || "text").toLowerCase()) : !1;
}
function R(e) {
	try {
		let t = JSON.parse(localStorage.getItem(e) || "null");
		if (t && t.w > 0 && t.h > 0) return t;
	} catch {}
	return null;
}
function ee({ open: e, onClose: t, title: n, subtitle: r, headEnd: i, footer: a, size: c = "md", layout: u = "stack", resizable: d = !1, resizeKey: f, closeButton: g = !0, bare: y = !1, initialFocus: b = "box", onSubmit: x, className: S, children: C }) {
	let w = l(null), T = s(), E = l(t);
	E.current = t;
	let D = l(x);
	return D.current = x, o(() => {
		if (!e) return;
		let t = document.activeElement, n = w.current, r = b === "footer" ? n.querySelector(".tenon-modal__footer button:not([disabled])") : null;
		n.contains(document.activeElement) || (r ?? n.querySelector("[autofocus]") ?? n).focus();
		let i = (e) => {
			if (e.key === "Escape") {
				e.stopPropagation(), E.current();
				return;
			}
			if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
				D.current && n.contains(e.target) && L(e.target) && (e.preventDefault(), D.current());
				return;
			}
			if (e.key !== "Tab") return;
			let t = Array.from(n.querySelectorAll(F));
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
	}, [e, b]), o(() => {
		if (!e || !d || !f || typeof ResizeObserver != "function") return;
		let t = w.current, n = R(f);
		n && (t.style.width = `${n.w}px`, t.style.height = `${n.h}px`);
		let r = () => ({
			w: t.offsetWidth,
			h: t.offsetHeight
		}), i = r(), a = new ResizeObserver(() => {
			if (!t.isConnected) return;
			let e = r();
			if (!(Math.abs(e.w - i.w) < 2 && Math.abs(e.h - i.h) < 2)) try {
				localStorage.setItem(f, JSON.stringify(e));
			} catch {}
		});
		return a.observe(t), () => a.disconnect();
	}, [
		e,
		d,
		f
	]), e ? h(/* @__PURE__ */ m("div", {
		className: "tenon-modal",
		children: [/* @__PURE__ */ p("div", {
			className: "tenon-modal__scrim",
			onClick: () => E.current()
		}), /* @__PURE__ */ m("div", {
			ref: w,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": T,
			tabIndex: -1,
			className: _("tenon-modal__box", `tenon-modal__box--${c}`, d && "tenon-modal__box--resizable", S),
			children: [
				/* @__PURE__ */ m("div", {
					className: "tenon-modal__head",
					children: [
						/* @__PURE__ */ m("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ p("h2", {
								id: T,
								className: "tenon-modal__title",
								children: n
							}), r && /* @__PURE__ */ p("div", {
								className: "tenon-modal__subtitle",
								children: r
							})]
						}),
						i,
						g && /* @__PURE__ */ p(v, {
							variant: "ghost",
							size: "sm",
							iconOnly: !0,
							"aria-label": "Close",
							onClick: () => E.current(),
							children: "×"
						})
					]
				}),
				/* @__PURE__ */ p("div", {
					className: _("tenon-modal__body", u === "split" && "tenon-modal__body--split", y && "tenon-modal__body--bare"),
					children: C
				}),
				a && /* @__PURE__ */ p("div", {
					className: _("tenon-modal__footer", y && "tenon-modal__footer--bare"),
					children: a
				})
			]
		})]
	}), document.body) : null;
}
function te({ aside: e = !1, className: t, children: n }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-modal__pane", e && "tenon-modal__pane--aside", t),
		children: n
	});
}
//#endregion
//#region src/components/Textarea/Textarea.tsx
var z = r(function({ autoGrow: e = !1, invalid: t, className: n, onChange: r, value: a, rows: o = 1, ...s }, u) {
	let d = l(null), f = i(() => {
		let t = d.current;
		t && e && (t.style.height = "auto", t.style.height = `${t.scrollHeight + (t.offsetHeight - t.clientHeight)}px`);
	}, [e]);
	return c(f, [f, a]), /* @__PURE__ */ p("textarea", {
		ref: (e) => {
			d.current = e, typeof u == "function" ? u(e) : u && (u.current = e);
		},
		rows: o,
		value: a,
		"aria-invalid": t ? !0 : void 0,
		className: _("tenon-textarea", e && "tenon-textarea--auto", t && "tenon-textarea--invalid", n),
		onChange: (e) => {
			f(), r?.(e);
		},
		...s
	});
}), B = r(function({ type: e = "text", invalid: t, size: n = "md", className: r, ...i }, a) {
	return /* @__PURE__ */ p("input", {
		ref: a,
		type: e,
		"aria-invalid": t ? !0 : void 0,
		className: _("tenon-input", n === "sm" && "tenon-input--sm", t && "tenon-input--invalid", r),
		...i
	});
}), V = [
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
], ne = 110, H = {
	sm: 20,
	md: 20,
	lg: 64
};
function U() {
	return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function W(e) {
	let t = e.trim().match(/^#([0-9a-f]{6})$/i);
	if (!t) return null;
	let n = parseInt(t[1], 16);
	return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255;
}
function re(e, t) {
	let [n, r] = u({ theme: "auto" });
	return o(() => {
		let n = e.current;
		if (!t || !n || typeof getComputedStyle != "function") return;
		let i = () => {
			let e = getComputedStyle(n), t = W(e.getPropertyValue("--tenon-background-default")), i = t === null ? "auto" : t < .5 ? "dark" : "light", a = t === null ? void 0 : e.color;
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
function G({ size: e = "md", label: t = "Working", variant: n = "orb", state: r = "solving", className: i, ...a }) {
	let s = l(null), c = re(s, n === "orb"), [d, f] = u(0);
	return o(() => {
		if (n !== "glyph" || U()) return;
		let e = setInterval(() => f((e) => (e + 1) % V.length), ne);
		return () => clearInterval(e);
	}, [n]), /* @__PURE__ */ m("span", {
		ref: s,
		role: "status",
		"aria-label": t,
		className: _("tenon-spinner", `tenon-spinner--${e}`, n !== "ring" && `tenon-spinner--${n}`, i),
		...a,
		children: [n === "glyph" && /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			children: V[d]
		}), n === "orb" && /* @__PURE__ */ p(g, {
			state: r,
			size: H[e],
			theme: c.theme,
			color: c.color,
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
function ie({ tone: e = "neutral", dot: t = !1, caps: n = !1, className: r, children: i, ...a }) {
	return /* @__PURE__ */ m("span", {
		className: _("tenon-pill", `tenon-pill--${e}`, n && "tenon-pill--caps", r),
		...a,
		children: [t && /* @__PURE__ */ p("span", {
			className: "tenon-pill__dot",
			"aria-hidden": "true"
		}), i]
	});
}
//#endregion
//#region src/components/Alert/Alert.tsx
var ae = {
	neutral: "status",
	info: "status",
	success: "status",
	warning: "alert",
	error: "alert"
};
function K({ tone: e = "neutral", title: t, actions: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ m("div", {
		role: ae[e],
		className: _("tenon-alert", `tenon-alert--${e}`, r),
		...a,
		children: [
			t && /* @__PURE__ */ p("div", {
				className: "tenon-alert__title",
				children: t
			}),
			i && /* @__PURE__ */ p("div", {
				className: "tenon-alert__body",
				children: i
			}),
			n && /* @__PURE__ */ p("div", {
				className: "tenon-alert__actions",
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/Switch/Switch.tsx
var oe = r(function({ checked: e, onChange: t, className: n, onClick: r, type: i = "button", ...a }, o) {
	return /* @__PURE__ */ p("button", {
		ref: o,
		type: i,
		role: "switch",
		"aria-checked": e,
		className: _("tenon-switch", e && "tenon-switch--on", n),
		onClick: (n) => {
			r?.(n), n.defaultPrevented || t?.(!e);
		},
		...a
	});
});
//#endregion
//#region src/components/SegmentedControl/SegmentedControl.tsx
function q({ options: e, value: t, onChange: n, className: r, ...i }) {
	let a = l(null), o = (t, r) => {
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
	return /* @__PURE__ */ p("div", {
		ref: a,
		role: "radiogroup",
		className: _("tenon-segmented", r),
		...i,
		children: e.map((e, r) => {
			let i = e.value === t;
			return /* @__PURE__ */ p("button", {
				type: "button",
				role: "radio",
				"aria-checked": i,
				"data-value": e.value,
				disabled: e.disabled,
				tabIndex: i ? 0 : -1,
				className: _("tenon-segmented__option", i && "tenon-segmented__option--on", e.separatorBefore && "tenon-segmented__option--sep"),
				onClick: () => n(e.value),
				onKeyDown: (e) => o(e, r),
				children: e.label
			}, e.value);
		})
	});
}
//#endregion
//#region src/components/ToggleGroup/ToggleGroup.tsx
function J({ options: e, value: t, onToggle: n, className: r, ...i }) {
	return /* @__PURE__ */ p("div", {
		role: "group",
		className: _("tenon-toggle-group", r),
		...i,
		children: e.map((e) => {
			let r = t.includes(e.value);
			return /* @__PURE__ */ m("button", {
				type: "button",
				"aria-pressed": r,
				"data-value": e.value,
				title: e.title,
				disabled: e.disabled,
				className: _("tenon-toggle-group__option", r && "tenon-toggle-group__option--on", e.className),
				style: e.colour ? { "--tenon-toggle-colour": e.colour } : void 0,
				onClick: () => n(e.value),
				children: [
					e.colour && /* @__PURE__ */ p("i", {
						className: "tenon-toggle-group__dot",
						"aria-hidden": "true"
					}),
					e.label,
					e.count !== void 0 && /* @__PURE__ */ p("span", {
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
function Y({ pressed: e, className: t, type: n = "button", ...r }) {
	return /* @__PURE__ */ p("button", {
		type: n,
		"aria-pressed": e,
		className: _("tenon-toggle-chip", e && "tenon-toggle-chip--on", t),
		...r
	});
}
//#endregion
//#region src/components/StepSlider/StepSlider.tsx
var X = (e, t) => t < 2 ? "50%" : e === 0 ? "var(--step-inset)" : e === t - 1 ? "calc(100% - var(--step-inset))" : `${e / (t - 1) * 100}%`, se = (e, t) => t < 2 ? "50%" : `${e / (t - 1) * 100}%`;
function ce({ steps: e, value: t, onChange: n, disabled: r = !1, selectOnNarrow: i = !1, className: a, ...o }) {
	let s = e.length, c = e.findIndex((e) => e.value === t), d = c < 0 ? 0 : c, [f, h] = u(null), g = l(null), v = (e) => {
		g.current = e, h(e);
	}, y = f ?? d, b = l(null), x = l(null), S = o["aria-label"], C = e[y]?.colour, w = C ? { "--step-color": C } : void 0, T = (t) => {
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
		g.current !== null && v(E(e.clientX));
	}, A = () => {
		let e = g.current;
		e !== null && (v(null), T(e));
	}, j = /* @__PURE__ */ m("div", {
		ref: x,
		role: "slider",
		tabIndex: r ? void 0 : 0,
		"aria-valuemin": 0,
		"aria-valuemax": s - 1,
		"aria-valuenow": y,
		"aria-valuetext": e[y]?.label,
		"aria-disabled": r || void 0,
		className: _("tenon-step-slider", r && "tenon-step-slider--disabled", f !== null && "tenon-step-slider--dragging", !i && a),
		onKeyDown: r ? void 0 : D,
		...i ? { "aria-label": S } : o,
		children: [/* @__PURE__ */ m("div", {
			ref: b,
			className: "tenon-step-slider__track",
			onPointerDown: r ? void 0 : O,
			onPointerMove: k,
			onPointerUp: A,
			onPointerCancel: A,
			children: [
				/* @__PURE__ */ p("div", {
					className: "tenon-step-slider__fill",
					style: {
						...w,
						width: y === 0 ? "0%" : `calc(${X(y, s)} + var(--step-cap))`
					}
				}),
				e.map((e, t) => /* @__PURE__ */ p("span", {
					className: "tenon-step-slider__tick",
					style: { left: se(t, s) }
				}, e.value)),
				/* @__PURE__ */ p("div", {
					className: "tenon-step-slider__handle",
					style: {
						...w,
						left: X(y, s)
					}
				})
			]
		}), /* @__PURE__ */ p("div", {
			className: "tenon-step-slider__stops",
			children: e.map((e, t) => /* @__PURE__ */ p("span", {
				"data-i": t,
				className: _("tenon-step-slider__stop", t === y && "tenon-step-slider__stop--on"),
				style: {
					left: se(t, s),
					maxWidth: `${(100 / s).toFixed(3)}%`
				},
				onClick: r ? void 0 : () => T(t),
				children: e.label
			}, e.value))
		})]
	});
	return i ? /* @__PURE__ */ m("div", {
		className: _("tenon-step-slider-pick", a),
		...o,
		"aria-label": void 0,
		children: [j, /* @__PURE__ */ p("select", {
			className: "tenon-step-slider__select",
			"aria-label": S,
			disabled: r,
			value: d,
			onChange: (e) => T(Number(e.target.value)),
			children: e.map((e, t) => /* @__PURE__ */ p("option", {
				value: t,
				children: e.label
			}, e.value))
		})]
	}) : j;
}
//#endregion
//#region src/components/TagChip/TagChip.tsx
function Z({ label: e, value: t = "", tone: n = "neutral", readOnly: r = !1, onCommit: i, className: a }) {
	let [s, c] = u(!1), d = l(null), f = l(!1);
	o(() => {
		s && (d.current?.focus(), d.current?.select());
	}, [s]);
	let h = _("tenon-tag-chip", n === "warning" && "tenon-tag-chip--warning", r && "tenon-tag-chip--readonly", a);
	if (!s) return /* @__PURE__ */ p("button", {
		type: "button",
		className: h,
		disabled: r,
		onClick: () => {
			f.current = !1, c(!0);
		},
		children: t ? `${e}: ${t}` : e
	});
	let g = (e) => {
		c(!1), e && d.current && i(d.current.value.trim());
	};
	return /* @__PURE__ */ m("span", {
		className: h,
		children: [
			e,
			":",
			" ",
			/* @__PURE__ */ p("input", {
				ref: d,
				type: "text",
				defaultValue: t,
				"aria-label": e,
				className: "tenon-tag-chip__input",
				onBlur: () => {
					f.current || g(!0);
				},
				onKeyDown: (e) => {
					e.key === "Enter" ? (e.preventDefault(), g(!0)) : e.key === "Escape" && (e.preventDefault(), f.current = !0, g(!1));
				}
			})
		]
	});
}
function le({ onAdd: e, onRefuse: t, className: n }) {
	let [r, i] = u(!1), a = l(null), s = l(null), c = l(!1);
	o(() => {
		r && a.current?.focus();
	}, [r]);
	let d = _("tenon-tag-chip", "tenon-tag-chip--add", n);
	if (!r) return /* @__PURE__ */ p("button", {
		type: "button",
		className: d,
		onClick: () => {
			c.current = !1, i(!0);
		},
		children: "+ Add tag"
	});
	let f = () => {
		c.current = !0, i(!1);
	}, h = () => {
		if (c.current) return;
		let n = a.current.value.trim(), r = s.current.value.trim();
		if (!n && !r) {
			f();
			return;
		}
		if (!n || !r) {
			t?.("A tag needs both a key and a value."), a.current.focus();
			return;
		}
		let o = e(n, r);
		if (typeof o == "string") {
			t?.(o), a.current.focus();
			return;
		}
		c.current = !0, i(!1);
	}, g = (e) => {
		e.key === "Enter" ? (e.preventDefault(), h()) : e.key === "Escape" && (e.preventDefault(), f());
	}, v = () => setTimeout(() => {
		document.activeElement !== a.current && document.activeElement !== s.current && h();
	}, 0);
	return /* @__PURE__ */ m("span", {
		className: d,
		children: [
			/* @__PURE__ */ p("input", {
				ref: a,
				type: "text",
				placeholder: "key",
				"aria-label": "New tag key",
				className: "tenon-tag-chip__input",
				onKeyDown: g,
				onBlur: v
			}),
			": ",
			/* @__PURE__ */ p("input", {
				ref: s,
				type: "text",
				placeholder: "value",
				"aria-label": "New tag value",
				className: "tenon-tag-chip__input",
				onKeyDown: g,
				onBlur: v
			})
		]
	});
}
//#endregion
//#region src/components/Calendar/Calendar.tsx
var ue = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
], de = [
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
function fe(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function pe(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	return t ? new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])) : null;
}
function me({ value: e, onChange: t, today: n, bare: r = !1, className: i, ...a }) {
	let o = n ?? fe(/* @__PURE__ */ new Date()), s = pe(e) ?? pe(o) ?? /* @__PURE__ */ new Date(), [c, l] = u(new Date(s.getFullYear(), s.getMonth(), 1)), d = c.getFullYear(), f = c.getMonth(), h = (new Date(d, f, 1).getDay() + 6) % 7, g = new Date(d, f + 1, 0).getDate(), v = (e) => l(new Date(d, f + e, 1));
	return /* @__PURE__ */ m("div", {
		className: _("tenon-calendar", i),
		...a,
		children: [
			/* @__PURE__ */ m("div", {
				className: "tenon-calendar__head",
				children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "tenon-calendar__nav",
						title: "Previous month",
						"aria-label": "Previous month",
						onClick: () => v(-1),
						children: "‹"
					}),
					/* @__PURE__ */ m("strong", { children: [
						de[f],
						" ",
						d
					] }),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "tenon-calendar__nav",
						title: "Next month",
						"aria-label": "Next month",
						onClick: () => v(1),
						children: "›"
					})
				]
			}),
			/* @__PURE__ */ m("div", {
				className: "tenon-calendar__grid",
				children: [
					ue.map((e) => /* @__PURE__ */ p("span", {
						className: "tenon-calendar__weekday",
						title: e,
						children: e[0]
					}, e)),
					Array.from({ length: h }, (e, t) => /* @__PURE__ */ p("span", { className: "tenon-calendar__day tenon-calendar__day--pad" }, `p${t}`)),
					Array.from({ length: g }, (n, r) => {
						let i = fe(new Date(d, f, r + 1));
						return /* @__PURE__ */ p("button", {
							type: "button",
							"data-day": i,
							"aria-pressed": i === e,
							className: _("tenon-calendar__day", i === e && "tenon-calendar__day--on", i === o && "tenon-calendar__day--today"),
							onClick: () => t(i),
							children: r + 1
						}, i);
					})
				]
			}),
			!r && /* @__PURE__ */ m("div", {
				className: "tenon-calendar__foot",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					className: "tenon-calendar__small",
					"data-day": o,
					onClick: () => t(o),
					children: "Today"
				}), /* @__PURE__ */ p("button", {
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
function he({ empty: e = !1, open: t = !1, className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ p("button", {
		type: r,
		"aria-expanded": t,
		className: _("tenon-date-button", e && "tenon-date-button--empty", n),
		...i
	});
}
//#endregion
//#region src/components/Dropdown/Dropdown.tsx
function ge({ options: e, value: t, onChange: n, disabled: r = !1, className: i, "aria-label": a, ...s }) {
	let [c, d] = u(!1), f = l(null), h = e.find((e) => e.value === t);
	o(() => {
		if (!c) return;
		let e = (e) => {
			f.current?.contains(e.target) || d(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [c]);
	let g = () => Array.from(f.current?.querySelectorAll("[role=menuitemradio]") ?? []), v = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), d(!1), f.current?.querySelector("button")?.focus();
			return;
		}
		let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
		if (!t) return;
		if (e.preventDefault(), !c) {
			d(!0);
			return;
		}
		let n = g();
		n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
	}, y;
	return /* @__PURE__ */ m("div", {
		ref: f,
		className: _("tenon-dropdown", c && "tenon-dropdown--open", i),
		onKeyDown: v,
		...s,
		children: [/* @__PURE__ */ m("button", {
			type: "button",
			className: "tenon-dropdown__button",
			"aria-haspopup": "menu",
			"aria-expanded": c,
			"aria-label": a,
			disabled: r,
			onClick: () => d(!c),
			children: [h?.icon, /* @__PURE__ */ p("span", { children: h?.label ?? "" })]
		}), c && !r && /* @__PURE__ */ p("div", {
			className: "tenon-dropdown__panel",
			role: "menu",
			"aria-label": a,
			children: e.map((e) => {
				let r = e.group !== void 0 && e.group !== y ? e.group : null;
				return y = e.group, /* @__PURE__ */ m("div", {
					className: "tenon-dropdown__entry",
					children: [r && /* @__PURE__ */ p("div", {
						className: "tenon-dropdown__heading",
						children: r
					}), /* @__PURE__ */ m("button", {
						type: "button",
						role: "menuitemradio",
						"aria-checked": e.value === t,
						"data-value": e.value,
						className: _("tenon-dropdown__item", e.value === t && "tenon-dropdown__item--on"),
						onClick: () => {
							d(!1), e.value !== t && n(e.value);
						},
						children: [e.icon, /* @__PURE__ */ p("span", { children: e.label })]
					})]
				}, e.value);
			})
		})]
	});
}
//#endregion
//#region src/components/Menu/Menu.tsx
var _e = n(() => {});
function ve({ trigger: e, triggerLabel: t, triggerVariant: n = "secondary", triggerSize: r = "md", align: i = "start", disabled: a = !1, className: s, children: c, ...d }) {
	let [f, h] = u(!1), g = l(null), y = () => Array.from(g.current?.querySelectorAll("[role=menuitem]:not(:disabled)") ?? []), b = () => {
		h(!1), g.current?.querySelector("button")?.focus();
	};
	return o(() => {
		if (!f) return;
		let e = (e) => {
			g.current?.contains(e.target) || h(!1);
		};
		return document.addEventListener("mousedown", e), y()[0]?.focus(), () => document.removeEventListener("mousedown", e);
	}, [f]), /* @__PURE__ */ m("div", {
		ref: g,
		className: _("tenon-menu", s),
		onKeyDown: (e) => {
			if (e.key === "Escape" && f) {
				e.preventDefault(), b();
				return;
			}
			let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
			if (!t) return;
			if (e.preventDefault(), !f) {
				h(!0);
				return;
			}
			let n = y();
			n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
		},
		...d,
		children: [/* @__PURE__ */ p(v, {
			variant: n,
			size: r,
			"aria-haspopup": "menu",
			"aria-expanded": f,
			"aria-label": t,
			disabled: a,
			onClick: () => h(!f),
			children: e
		}), f && !a && /* @__PURE__ */ p(_e.Provider, {
			value: b,
			children: /* @__PURE__ */ p("div", {
				className: _("tenon-menu__panel", i === "end" && "tenon-menu__panel--end"),
				role: "menu",
				"aria-label": t,
				children: c
			})
		})]
	});
}
function ye({ onSelect: e, onClick: t, className: n, children: r, ...i }) {
	let o = a(_e);
	return /* @__PURE__ */ p("button", {
		type: "button",
		role: "menuitem",
		className: _("tenon-menu__item", n),
		onClick: (n) => {
			t?.(n), !n.defaultPrevented && (o(), e?.());
		},
		...i,
		children: r
	});
}
function be({ label: e, className: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		role: "separator",
		className: _("tenon-menu__divider", t),
		...n,
		children: e ? /* @__PURE__ */ p("span", {
			className: "tenon-menu__label",
			children: e
		}) : null
	});
}
ve.Item = ye, ve.Divider = be;
//#endregion
//#region src/components/Toast/Toast.tsx
var xe = [], Se = 1, Ce = /* @__PURE__ */ new Set(), we = () => {
	for (let e of Ce) e();
}, Te = (e) => {
	xe = e, we();
};
function Ee(e, { tone: t = "default", duration: n = 4e3 } = {}) {
	let r = Se++;
	Te([...xe, {
		id: r,
		text: e,
		tone: t,
		leaving: !1
	}]);
	let i = () => {
		xe.some((e) => e.id === r && !e.leaving) && (Te(xe.map((e) => e.id === r ? {
			...e,
			leaving: !0
		} : e)), setTimeout(() => Te(xe.filter((e) => e.id !== r)), 150));
	};
	return setTimeout(i, n), i;
}
var De = (e) => (Ce.add(e), () => {
	Ce.delete(e);
}), Oe = () => xe;
function ke({ className: e, ...t }) {
	let n = d(De, Oe, Oe);
	return /* @__PURE__ */ p("div", {
		className: _("tenon-toaster", e),
		...t,
		children: n.map((e) => /* @__PURE__ */ p("div", {
			role: e.tone === "error" ? "alert" : "status",
			className: _("tenon-toast", e.tone !== "default" && `tenon-toast--${e.tone}`, e.leaving && "tenon-toast--leaving"),
			children: e.text
		}, e.id))
	});
}
//#endregion
//#region src/components/AppHeader/AppHeader.tsx
var Ae = "/auth/logout", je = ({ tab: e, className: t, current: n, children: r }) => /* @__PURE__ */ p("a", {
	href: e.to,
	className: t,
	"aria-current": n ? "page" : void 0,
	children: r
});
function Me({ brand: e, tabs: t, renderLink: n = je, search: r, actions: i, signOut: a, className: o }) {
	let s = a ? typeof a == "object" && a.action || Ae : null;
	return /* @__PURE__ */ m("header", {
		className: _("tenon-app-header", o),
		children: [
			e && /* @__PURE__ */ p("div", {
				className: "tenon-app-header__brand",
				children: e
			}),
			t && t.length > 0 && /* @__PURE__ */ p("nav", {
				"aria-label": "Main",
				children: /* @__PURE__ */ p("ul", {
					className: "tenon-app-header__tabs",
					children: t.map((e) => /* @__PURE__ */ p("li", { children: n({
						tab: e,
						className: "tenon-app-header__tab",
						current: !!e.current,
						children: e.label
					}) }, e.to))
				})
			}),
			/* @__PURE__ */ p("div", { className: "tenon-app-header__gap" }),
			r && /* @__PURE__ */ p("div", {
				className: "tenon-app-header__search",
				children: r
			}),
			(i || s) && /* @__PURE__ */ m("div", {
				className: "tenon-app-header__actions",
				children: [i, s && /* @__PURE__ */ p("form", {
					className: "tenon-app-header__sign-out",
					method: "post",
					action: s,
					children: /* @__PURE__ */ p(v, {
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
var Ne = (e, t, n) => Math.round(Math.min(Math.max(e, t), Math.max(t, n)));
function Pe(e) {
	if (e) try {
		let t = parseInt(globalThis.localStorage?.getItem(e) ?? "", 10);
		return t > 0 ? t : void 0;
	} catch {
		return;
	}
}
function Fe(e, t) {
	if (e) try {
		globalThis.localStorage?.setItem(e, String(t));
	} catch {}
}
function Ie(e, t, n, r) {
	let i = Ne(t, n.min, n.max);
	return e.parentElement?.style.setProperty("--tenon-drawer-width", `${i}px`), e.setAttribute("aria-valuenow", String(i)), r && (Fe(n.storageKey, i), n.onChange?.(i)), i;
}
var Le = (e, t) => {
	let n = Number(e.getAttribute("aria-valuenow"));
	return Number.isFinite(n) && n > 0 ? n : t.reset;
}, Re = null;
function ze() {
	Re?.();
}
function Be(e) {
	return {
		onPointerDown(t) {
			if (t.button !== 0) return;
			t.preventDefault();
			let n = t.currentTarget, r = n.parentElement;
			if (!r) return;
			n.setPointerCapture?.(t.pointerId), n.classList.add("tenon-drawer__grip--active"), document.body.classList.add("tenon-drawer-resizing");
			let i = Le(n, e), a = i, o = () => {
				document.removeEventListener("pointermove", s), document.removeEventListener("pointerup", c), document.removeEventListener("pointercancel", c), n.classList.remove("tenon-drawer__grip--active"), document.body.classList.remove("tenon-drawer-resizing"), Re === o && (Re = null);
			}, s = (t) => {
				if (!n.isConnected) {
					o();
					return;
				}
				a = Ie(n, r.getBoundingClientRect().right - t.clientX, e, !1);
			}, c = () => {
				o(), a !== i && n.isConnected && Ie(n, a, e, !0);
			};
			Re?.(), Re = o, document.addEventListener("pointermove", s), document.addEventListener("pointerup", c), document.addEventListener("pointercancel", c);
		},
		onDoubleClick(t) {
			Ie(t.currentTarget, e.reset, e, !0);
		},
		onKeyDown(t) {
			let n = t.currentTarget, r = t.shiftKey ? 64 : 16, i = Le(n, e), a = t.key === "ArrowLeft" ? i + r : t.key === "ArrowRight" ? i - r : t.key === "Home" ? e.min : t.key === "End" ? e.max : t.key === "Enter" ? e.reset : null;
			a !== null && (t.preventDefault(), Ie(n, a, e, !0));
		}
	};
}
//#endregion
//#region src/components/Drawer/Drawer.tsx
var Ve = 440, He = n(void 0), Ue = () => a(He), We = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex=\"-1\"])";
function Ge({ open: e, title: t, onClose: n, actions: r, children: i, returnFocus: a, className: c, caption: d, closeLabel: g = "Close", width: y, resizable: b, defaultWidth: x, minWidth: S = 340, maxWidth: C = 1200, storageKey: w, onWidthChange: T, resizeLabel: E = "Resize the panel" }) {
	let D = l(null), O = l(null), k = s(), [A, j] = u(null), M = l(n);
	M.current = n;
	let N = l(a);
	if (N.current = a, o(() => {
		if (!e) return;
		O.current = document.activeElement;
		let t = document.documentElement, n = t.style.overflow;
		t.style.overflow = "hidden", D.current?.focus();
		let r = () => {
			let e = Array.from(D.current?.querySelectorAll(We) ?? []).filter((e) => !e.closest("[inert]")), t = e.filter((e) => e.getClientRects().length > 0);
			return t.length > 0 ? t : e;
		}, i = (e) => {
			if (e.defaultPrevented || e.isComposing || document.querySelector(".tenon-modal")) return;
			if (e.key === "Escape") {
				e.preventDefault(), M.current();
				return;
			}
			if (e.key !== "Tab" || !D.current) return;
			let t = r();
			if (t.length === 0) {
				e.preventDefault(), D.current.focus();
				return;
			}
			let n = t[0], i = t[t.length - 1], a = document.activeElement, o = D.current.contains(a);
			e.shiftKey && (!o || a === D.current || a === n) ? (e.preventDefault(), i.focus()) : !e.shiftKey && (!o || a === i) && (e.preventDefault(), n.focus());
		};
		return document.addEventListener("keydown", i), () => {
			document.removeEventListener("keydown", i), ze(), t.style.overflow = n, [N.current?.(), O.current].find((e) => e?.isConnected)?.focus();
		};
	}, [e]), !e) return null;
	let P = Ne(x ?? Ve, S, C), F = y ?? (b ? Pe(w) : void 0) ?? x, I = b ? Ne(F ?? P, S, C) : F, L = I === void 0 ? void 0 : {
		"--tenon-drawer-width": `${I}px`,
		...b ? { "--tenon-drawer-min-width": `${S}px` } : null
	};
	return h(/* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		className: "tenon-drawer__scrim",
		"data-testid": "drawer-scrim",
		"aria-hidden": "true",
		onClick: () => M.current()
	}), /* @__PURE__ */ m("div", {
		ref: D,
		className: _("tenon-drawer", b && "tenon-drawer--resizable", c),
		style: L,
		"data-drawer": !0,
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": k,
		tabIndex: -1,
		children: [
			/* @__PURE__ */ m("div", {
				className: _("tenon-drawer__head", d != null && d !== !1 && "tenon-drawer__head--captioned"),
				children: [
					/* @__PURE__ */ p("h2", {
						id: k,
						className: "tenon-drawer__title",
						children: t
					}),
					d != null && d !== !1 ? /* @__PURE__ */ p("span", {
						className: "tenon-drawer__caption",
						children: d
					}) : null,
					/* @__PURE__ */ p("div", {
						className: "tenon-drawer__tools",
						ref: j
					}),
					/* @__PURE__ */ m("div", {
						className: "tenon-drawer__actions",
						children: [r, /* @__PURE__ */ p(v, {
							size: "sm",
							variant: "ghost",
							onClick: () => M.current(),
							children: g
						})]
					})
				]
			}),
			/* @__PURE__ */ p(He.Provider, {
				value: A,
				children: /* @__PURE__ */ p("div", {
					className: "tenon-drawer__body",
					children: i
				})
			}),
			b ? /* @__PURE__ */ p("div", {
				className: "tenon-drawer__grip",
				role: "separator",
				"aria-orientation": "vertical",
				"aria-label": E,
				"aria-valuenow": I,
				"aria-valuemin": S,
				"aria-valuemax": C,
				tabIndex: 0,
				title: "Drag to resize, double-click to reset",
				...Be({
					min: S,
					max: C,
					reset: P,
					storageKey: w,
					onChange: T
				})
			}) : null
		]
	})] }), document.body);
}
//#endregion
//#region src/components/DrawerSection/DrawerSection.tsx
var Ke = (t) => e.toArray(t).some((e) => e !== ""), qe = /* @__PURE__ */ new WeakMap();
function Je(e, t) {
	return (n) => {
		let r = n.currentTarget, i = qe.has(r) ? qe.get(r) : e;
		qe.set(r, r.open), r.open !== i && t(r.open);
	};
}
function Ye(e) {
	let t = e.target;
	t?.closest?.(".tenon-drawer-section__action") && !t.closest("a[href], input, select, textarea, label") && e.preventDefault();
}
function Xe({ title: e, titleAs: t = "h3", count: n, action: r, collapsible: i = !0, open: a, collapseKey: o, onToggle: s, sub: c, layout: l = "list", empty: u, className: d, children: h, ...g }) {
	let v = Ke(h), y = v ? h : u == null ? null : /* @__PURE__ */ p("p", {
		className: "tenon-drawer-section__empty",
		children: u
	}), b = i && !(c && !v && u != null), x = _("tenon-drawer-section", c && "tenon-drawer-section--sub", l === "form" && "tenon-drawer-section--form", !b && "tenon-drawer-section--static", d), S = /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p("span", {
			className: "tenon-drawer-section__caret",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ p(t, {
			className: "tenon-drawer-section__title",
			children: e
		}),
		n != null && n !== !1 ? /* @__PURE__ */ p("span", {
			className: "tenon-drawer-section__count",
			children: n
		}) : null,
		r ? /* @__PURE__ */ p("span", {
			className: "tenon-drawer-section__action",
			children: r
		}) : null
	] }), C = y == null ? null : /* @__PURE__ */ p("div", {
		className: "tenon-drawer-section__body",
		children: y
	});
	return b ? /* @__PURE__ */ m("details", {
		className: x,
		"data-drawer-collapse": o,
		open: a !== !1,
		onToggle: s ? Je(a !== !1, s) : void 0,
		...g,
		children: [/* @__PURE__ */ p("summary", {
			className: "tenon-drawer-section__head",
			onClick: r ? Ye : void 0,
			children: S
		}), C]
	}) : /* @__PURE__ */ m("section", {
		className: x,
		"data-drawer-collapse": o,
		...g,
		children: [/* @__PURE__ */ p("div", {
			className: "tenon-drawer-section__head",
			children: S
		}), C]
	});
}
//#endregion
//#region src/components/DrawerFields/DrawerFields.tsx
function Ze({ side: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-drawer-fields", t),
		...r,
		children: /* @__PURE__ */ m("div", {
			className: "tenon-drawer-fields__cols",
			children: [/* @__PURE__ */ p("div", {
				className: "tenon-drawer-fields__col tenon-drawer-fields__col--main",
				children: n
			}), e != null && e !== !1 ? /* @__PURE__ */ p("div", {
				className: "tenon-drawer-fields__col tenon-drawer-fields__col--side",
				children: e
			}) : null]
		})
	});
}
function Qe({ label: e, htmlFor: t, hint: n, action: r, className: i, children: a, ...o }) {
	let s = t ? /* @__PURE__ */ p("label", {
		className: "tenon-field__label",
		htmlFor: t,
		children: e
	}) : /* @__PURE__ */ p("span", {
		className: "tenon-field__label",
		children: e
	});
	return /* @__PURE__ */ m("div", {
		className: _("tenon-field", "tenon-drawer-field", i),
		...o,
		children: [
			r ? /* @__PURE__ */ m("div", {
				className: "tenon-drawer-field__head",
				children: [s, /* @__PURE__ */ p("span", {
					className: "tenon-drawer-field__action",
					children: r
				})]
			}) : s,
			a,
			n ? /* @__PURE__ */ p("span", {
				className: "tenon-field__note",
				id: t ? `${t}-note` : void 0,
				children: n
			}) : null
		]
	});
}
function $e({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-drawer-field-row", e),
		...n,
		children: t
	});
}
//#endregion
//#region src/components/BottomSheet/BottomSheet.tsx
var et = (e) => {
	let t = e.currentTarget, n = t.parentElement;
	t.dataset.swipeFrom = n && n.scrollTop > 0 ? "" : String(e.touches[0].clientY), t.dataset.swipeBy = "0";
}, tt = (e) => {
	let t = e.currentTarget;
	t.dataset.swipeFrom && (t.dataset.swipeBy = String(e.touches[0].clientY - Number(t.dataset.swipeFrom)));
};
function nt({ open: e, onClose: t, title: n, subtitle: r, footer: i, className: a, children: o }) {
	return /* @__PURE__ */ p(ee, {
		open: e,
		onClose: t,
		title: n,
		subtitle: r,
		footer: i,
		size: "sm",
		className: _("tenon-bottom-sheet", a),
		children: /* @__PURE__ */ p("div", {
			className: "tenon-bottom-sheet__inner",
			onTouchStart: et,
			onTouchMove: tt,
			onTouchEnd: (e) => {
				let n = e.currentTarget, r = n.dataset.swipeFrom && Number(n.dataset.swipeBy) > 60;
				n.dataset.swipeFrom = "", r && t();
			},
			children: o
		})
	});
}
//#endregion
//#region src/components/FilterBar/FilterBar.tsx
var rt = (e, t) => t > 0 ? `${e}, ${t} ${t === 1 ? "filter" : "filters"} on` : e;
function it({ label: e, done: t, count: n, onClearAll: r, clearLabel: i, children: a }) {
	let [o, s] = u(!1);
	return /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m(v, {
		className: "tenon-filter-bar__sheet-button",
		"aria-haspopup": "dialog",
		"aria-label": rt(e, n),
		onClick: () => s(!0),
		children: [e, /* @__PURE__ */ p(C, {
			count: n,
			"aria-hidden": "true"
		})]
	}), /* @__PURE__ */ p(nt, {
		open: o,
		onClose: () => s(!1),
		title: e,
		footer: /* @__PURE__ */ m(f, { children: [n > 0 && r && /* @__PURE__ */ m(v, {
			variant: "ghost",
			"aria-label": rt(i, n),
			onClick: r,
			children: [i, /* @__PURE__ */ p(C, {
				count: n,
				tone: "neutral",
				"aria-hidden": "true"
			})]
		}), /* @__PURE__ */ p(v, {
			onClick: () => s(!1),
			children: t
		})] }),
		children: /* @__PURE__ */ p("div", {
			className: "tenon-filter-bar__sheet",
			children: a
		})
	})] });
}
var at = (e) => e != null && e !== !1;
function ot({ left: e, center: t, search: n, right: r, top: i, sticky: a = !0, activeCount: o = 0, onClearAll: s, clearLabel: c = "Clear all", narrowStart: l, narrowEnd: u, sheet: d, sheetLabel: f = "Filters", doneLabel: h = "Done", className: g, style: y, "aria-label": b, ...x }) {
	let S = at(l) || at(u) || at(d), w = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : i, T = o > 0 && s ? /* @__PURE__ */ m(v, {
		variant: "ghost",
		className: "tenon-filter-bar__clear",
		"aria-label": rt(c, o),
		onClick: s,
		children: [c, /* @__PURE__ */ p(C, {
			count: o,
			tone: "neutral",
			"aria-hidden": "true"
		})]
	}) : null;
	return /* @__PURE__ */ m("div", {
		role: "search",
		"aria-label": b,
		className: _("tenon-filter-bar", !a && "tenon-filter-bar--static", S && "tenon-filter-bar--collapses", g),
		style: w === void 0 ? y : {
			...y,
			top: w
		},
		...x,
		children: [
			/* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__left",
				children: e
			}),
			at(t) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__center",
				children: t
			}),
			(T || at(n) || at(r)) && /* @__PURE__ */ m("div", {
				className: "tenon-filter-bar__right",
				children: [
					T,
					at(n) && /* @__PURE__ */ p("div", {
						className: "tenon-filter-bar__search",
						children: n
					}),
					r
				]
			}),
			at(l) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__narrow-start",
				children: l
			}),
			at(d) && /* @__PURE__ */ p(it, {
				label: f,
				done: h,
				count: o,
				onClearAll: s,
				clearLabel: c,
				children: d
			}),
			at(u) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__narrow-end",
				children: u
			})
		]
	});
}
//#endregion
//#region src/components/FilterBar/OwnerFilter.tsx
function st(e) {
	if (e.avatar) return /* @__PURE__ */ p("span", {
		className: "tenon-owner-filter__face",
		"aria-hidden": "true",
		children: e.avatar
	});
	if (e.initial) return /* @__PURE__ */ p("span", {
		className: "tenon-owner-filter__face tenon-owner-filter__face--initial",
		"aria-hidden": "true",
		children: e.initial
	});
}
function ct(e, t, n, r, i) {
	let a = e.me ? e.owners.find((t) => t.key === e.me) : void 0, o = [{
		value: "",
		label: t,
		count: e.total
	}];
	a && o.push({
		value: a.key,
		label: n,
		face: st(a),
		count: a.count
	});
	for (let t of e.owners) t !== a && o.push({
		value: t.key,
		label: t.label,
		face: st(t),
		count: t.count
	});
	return e.unassigned && o.push({
		value: i,
		label: r,
		count: typeof e.unassigned == "number" ? e.unassigned : void 0
	}), e.value && !o.some((t) => t.value === e.value) && o.push({
		value: e.value,
		label: e.value === i ? r : e.value === e.me ? n : e.value
	}), o;
}
function lt(e) {
	let { value: t, onChange: n, unassignedValue: r = "none", everyoneLabel: i = "Everyone", meLabel: a = "Me", unassignedLabel: o = "Unassigned", form: s = "auto", segmentedMax: c = 4, "aria-label": l = "Owner", className: u } = e, d = ct(e, i, a, o, r);
	return s === "segmented" || s === "auto" && d.length <= c ? /* @__PURE__ */ p(q, {
		"aria-label": l,
		className: _("tenon-owner-filter", u),
		value: t,
		onChange: n,
		options: d.map((e) => ({
			value: e.value,
			label: /* @__PURE__ */ m("span", {
				className: "tenon-owner-filter__choice",
				children: [
					e.face,
					/* @__PURE__ */ p("span", { children: e.label }),
					e.count !== void 0 && /* @__PURE__ */ p("span", {
						className: "tenon-owner-filter__count",
						children: e.count
					})
				]
			})
		}))
	}) : /* @__PURE__ */ p(ge, {
		"aria-label": l,
		className: _("tenon-owner-filter", "tenon-owner-filter--dropdown", u),
		value: t,
		onChange: n,
		options: d.map((e) => ({
			value: e.value,
			label: e.count === void 0 ? e.label : `${e.label} ${e.count}`,
			icon: e.face
		}))
	});
}
//#endregion
//#region src/components/FilterBar/FilterSearch.tsx
var ut = ".tenon-filter-search";
function dt({ className: e }) {
	return /* @__PURE__ */ p("svg", {
		className: e,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ p("path", { d: "M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" })
	});
}
var ft = (e) => {
	let t = e.currentTarget.closest(ut);
	t?.setAttribute("data-open", ""), t?.querySelector("input")?.focus();
}, pt = (e, t) => {
	let n = e.closest(ut);
	t(""), n?.removeAttribute("data-open"), n?.querySelector(".tenon-filter-search__open")?.focus();
};
function mt({ value: e, onChange: t, cancelLabel: n = "Cancel", "aria-label": r, className: i, placeholder: a, onKeyDown: o, ...s }) {
	return /* @__PURE__ */ m("div", {
		className: _("tenon-filter-search", e && "tenon-filter-search--active", i),
		children: [
			/* @__PURE__ */ m("span", {
				className: "tenon-filter-search__field",
				children: [/* @__PURE__ */ p(dt, { className: "tenon-filter-search__icon" }), /* @__PURE__ */ p(B, {
					type: "search",
					size: "sm",
					className: "tenon-filter-search__input",
					"aria-label": r,
					placeholder: a,
					value: e,
					onChange: (e) => t(e.target.value),
					onKeyDown: (e) => {
						o?.(e), e.key === "Escape" && e.currentTarget.closest(ut)?.hasAttribute("data-open") && (e.preventDefault(), pt(e.currentTarget, t));
					},
					...s
				})]
			}),
			/* @__PURE__ */ p(v, {
				iconOnly: !0,
				className: "tenon-filter-search__open",
				"aria-label": e ? `${r}, searching for ${e}` : r,
				onClick: ft,
				children: /* @__PURE__ */ p(dt, { className: "tenon-filter-search__glyph" })
			}),
			/* @__PURE__ */ p(v, {
				variant: "ghost",
				className: "tenon-filter-search__cancel",
				onClick: (e) => pt(e.currentTarget, t),
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/Window/Window.tsx
var ht = 24, gt = 260, _t = "cubic-bezier(0.4, 0, 0.2, 1)", vt = [
	"left",
	"top",
	"width",
	"height"
].map((e) => `${e} ${gt}ms ${_t}`).join(", "), yt = [
	"n",
	"s",
	"e",
	"w",
	"ne",
	"nw",
	"se",
	"sw"
], bt = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function xt(e) {
	let t = l(e);
	return t.current = e, t;
}
function St({ open: e, onClose: t, title: n, subtitle: r, headEnd: a, footer: d, rect: f, onRectLive: g, onRectChange: y, growFrom: b, zIndex: x, active: S = !0, peeked: C = !1, onFocus: w, closeButton: T = !0, bare: E = !1, minWidth: D = 420, maxWidth: O = 800, minHeight: k = 320, className: A, children: j, ...M }) {
	let N = l(null), P = s(), [F, I] = u(null), [L, R] = u(!1), [ee, te] = u(!1), [z, B] = u(!1), V = l(null), ne = xt(t), H = xt(g), U = xt(y), W = xt(w), re = xt(S), G = xt(b), ie = xt(ee), ae = l({
		title: n,
		subtitle: r,
		headEnd: a,
		footer: d,
		children: j,
		rect: f ?? null,
		bare: E,
		className: A,
		rest: M
	});
	e && (ae.current = {
		title: n,
		subtitle: r,
		headEnd: a,
		footer: d,
		children: j,
		rect: f ?? null,
		bare: E,
		className: A,
		rest: M
	});
	let K = ae.current, oe = l({
		minWidth: D,
		maxWidth: O,
		minHeight: k
	});
	oe.current = {
		minWidth: D,
		maxWidth: O,
		minHeight: k
	};
	let q = i((e) => {
		let t = oe.current, n = Math.max(t.minWidth, Math.min(t.maxWidth, e.width)), r = Math.max(t.minHeight, e.height);
		return {
			width: n,
			height: Math.min(r, window.innerHeight - ht),
			x: Math.max(-n + 120, Math.min(e.x, window.innerWidth - 120)),
			y: Math.max(38, Math.min(e.y, window.innerHeight - 60))
		};
	}, []);
	if (o(() => {
		ie.current || I(null);
	}, [f]), e && !V.current) {
		let e = Math.min(O, window.innerWidth - 48), t = Math.min(680, window.innerHeight - 48 - 40);
		V.current = {
			x: Math.round((window.innerWidth - e) / 2),
			y: Math.round((window.innerHeight - t) / 2) + 12,
			width: e,
			height: t
		};
	}
	o(() => {
		if (!e) {
			R(!1);
			return;
		}
		let t = requestAnimationFrame(() => R(!0));
		return () => cancelAnimationFrame(t);
	}, [e]), c(() => {
		let t = N.current, n = G.current;
		if (!e || !t || !n || bt()) return;
		let r = t.getBoundingClientRect();
		r.width && r.height && t.animate([{
			transform: `translate(${n.left - r.left}px,${n.top - r.top}px) scale(${n.width / r.width},${n.height / r.height})`,
			opacity: .5
		}, {
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}], {
			duration: gt,
			easing: _t,
			fill: "both"
		});
	}, [e]);
	let [J, Y] = u(e);
	e !== J && (Y(e), B(!e && !!G.current && !bt())), c(() => {
		let e = N.current, t = G.current;
		if (!z || !e || !t) return;
		let n = e.getBoundingClientRect(), r = !1, i = () => {
			r || (r = !0, B(!1));
		}, a = e.animate([{
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}, {
			transform: `translate(${t.left - n.left}px,${t.top - n.top}px) scale(${t.width / n.width},${t.height / n.height})`,
			opacity: .5
		}], {
			duration: gt,
			easing: _t,
			fill: "both"
		});
		a.onfinish = i, a.oncancel = i;
		let o = setTimeout(i, 410);
		return () => clearTimeout(o);
	}, [z]), o(() => {
		!e && !z && (V.current = null);
	}, [e, z]), o(() => {
		if (!e) return;
		let t = (e) => {
			e.key === "Escape" && re.current && (e.target?.closest?.("[data-tenon-editing]") || (e.stopPropagation(), ne.current()));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]), o(() => {
		let t = N.current;
		e && t && !t.contains(document.activeElement) && t.focus({ preventScroll: !0 });
	}, [e]);
	let X = F ?? K.rect ?? V.current ?? {
		x: 0,
		y: 0,
		width: D,
		height: k
	}, se = xt(X), ce = (e, t) => {
		t.preventDefault();
		let n = {
			x: t.clientX,
			y: t.clientY,
			rect: { ...se.current }
		};
		te(!0);
		let r = n.rect, i = oe.current, a = (t) => {
			let a = t.clientX - n.x, o = t.clientY - n.y, s = n.rect, c;
			if (e === "move") c = q({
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
				c = q(c);
			}
			r = c, I(c), H.current?.(c);
		}, o = () => {
			window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), r !== n.rect && U.current?.(r), requestAnimationFrame(() => te(!1));
		};
		window.addEventListener("pointermove", a), window.addEventListener("pointerup", o);
	};
	return !e && !z ? null : h(/* @__PURE__ */ p("div", {
		className: "tenon-window-layer",
		style: { zIndex: x },
		children: /* @__PURE__ */ m("div", {
			ref: N,
			role: "dialog",
			"aria-labelledby": P,
			tabIndex: -1,
			className: _("tenon-window", C && "tenon-window--peeked", K.className),
			style: {
				left: X.x,
				top: X.y,
				width: X.width,
				height: X.height,
				transition: ee || !L ? "none" : vt
			},
			onPointerDownCapture: () => W.current?.(),
			...K.rest,
			children: [
				/* @__PURE__ */ m("div", {
					className: "tenon-modal__head tenon-window__head",
					onPointerDown: (e) => {
						e.target.closest("button,a,input,textarea,[contenteditable=\"true\"]") || ce("move", e);
					},
					children: [
						/* @__PURE__ */ m("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ p("h2", {
								id: P,
								className: "tenon-modal__title",
								children: K.title
							}), K.subtitle && /* @__PURE__ */ p("div", {
								className: "tenon-modal__subtitle",
								children: K.subtitle
							})]
						}),
						K.headEnd,
						T && /* @__PURE__ */ p(v, {
							variant: "ghost",
							size: "sm",
							iconOnly: !0,
							"aria-label": "Close",
							onClick: () => ne.current(),
							children: "×"
						})
					]
				}),
				/* @__PURE__ */ p("div", {
					className: _("tenon-modal__body", K.bare && "tenon-modal__body--bare"),
					children: K.children
				}),
				K.footer && /* @__PURE__ */ p("div", {
					className: _("tenon-modal__footer", K.bare && "tenon-modal__footer--bare"),
					children: K.footer
				}),
				yt.map((e) => /* @__PURE__ */ p("div", {
					className: _("tenon-window__grip", `tenon-window__grip--${e}`),
					"data-edge": e,
					onPointerDown: (t) => ce(e, t)
				}, e))
			]
		})
	}), document.body);
}
//#endregion
//#region src/components/Markdown/Markdown.tsx
var Ct = /\[([^[\]\n]+)\]\(([^()\s]+)\)|(https?:\/\/[^\s<>"')\]]+)|\[([^[\]\n]+)\]/g, wt = [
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
function Tt(e, t) {
	for (let { re: n, tag: r, lead: i } of wt) {
		let a = n.exec(e);
		if (!a) continue;
		let o = i ? a[1] : "", s = i ? a[2] : a[1], c = r;
		return [
			...Tt(e.slice(0, a.index) + o, `${t}a`),
			/* @__PURE__ */ p(c, { children: Tt(s, `${t}i`) }, `${t}m`),
			...Tt(e.slice(a.index + a[0].length), `${t}z`)
		];
	}
	return e ? [e] : [];
}
function Et(e, t) {
	let n = [], r = 0;
	for (let i of e.matchAll(Ct)) {
		let [a, o, s, c] = i;
		if (n.push(...Tt(e.slice(r, i.index), `${t}t${r}`)), s !== void 0) n.push(/* @__PURE__ */ p("a", {
			href: s,
			className: "tenon-markdown__link",
			children: o
		}, `${t}l${i.index}`)), r = i.index + a.length;
		else if (c !== void 0) {
			let e = c, o = "";
			for (; /[.,;:!?]$/.test(e);) o = e.slice(-1) + o, e = e.slice(0, -1);
			n.push(/* @__PURE__ */ p("a", {
				href: e,
				className: "tenon-markdown__link",
				children: e
			}, `${t}l${i.index}`)), r = i.index + a.length - o.length;
		} else n.push(/* @__PURE__ */ p("em", {
			className: "tenon-markdown__placeholder",
			children: a
		}, `${t}h${i.index}`)), r = i.index + a.length;
	}
	return n.push(...Tt(e.slice(r), `${t}e`)), n;
}
function Dt(e) {
	return e.split(/(`[^`]+`)/).flatMap((e, t) => t % 2 ? [/* @__PURE__ */ p("code", { children: e.slice(1, -1) }, `c${t}`)] : Et(e, `p${t}`));
}
function Ot(e) {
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
function kt({ children: e, inline: n = !1, className: r }) {
	return n ? /* @__PURE__ */ p("span", {
		className: _("tenon-markdown", r),
		children: Dt(e)
	}) : /* @__PURE__ */ p("div", {
		className: _("tenon-markdown", r),
		children: Ot(String(e)).map((e, n) => {
			if (e.kind === "code") return /* @__PURE__ */ p("pre", { children: /* @__PURE__ */ p("code", { children: e.text }) }, n);
			if (e.kind === "h") return /* @__PURE__ */ p("p", {
				className: "tenon-markdown__heading",
				children: Dt(e.text)
			}, n);
			if (e.kind === "list") {
				let t = e.ordered ? "ol" : "ul";
				return /* @__PURE__ */ p(t, { children: e.items.map((e, t) => /* @__PURE__ */ p("li", { children: Dt(e) }, t)) }, n);
			}
			return /* @__PURE__ */ p("p", { children: e.lines.map((e, n) => /* @__PURE__ */ m(t, { children: [n > 0 && /* @__PURE__ */ p("br", {}), Dt(e)] }, n)) }, n);
		})
	});
}
//#endregion
//#region src/components/EditableText/EditableText.tsx
function At({ value: e, onCommit: t, hint: n = "Double-click to rename", className: r }) {
	let i = l(null), [a, s] = u(!1), [c, d] = u(e);
	return o(() => {
		a || d(e);
	}, [e, a]), /* @__PURE__ */ p("span", {
		ref: i,
		className: _("tenon-editable", a && "tenon-editable--editing", r),
		title: a ? void 0 : n,
		contentEditable: a,
		suppressContentEditableWarning: !0,
		spellCheck: !1,
		"data-tenon-editing": a ? "" : void 0,
		onDoubleClick: () => {
			s(!0), requestAnimationFrame(() => {
				let e = i.current;
				e && (e.focus(), window.getSelection()?.selectAllChildren?.(e));
			});
		},
		onKeyDown: (t) => {
			(t.key === "Enter" || t.key === "Escape") && (t.preventDefault(), t.stopPropagation(), t.key === "Escape" && i.current && (i.current.textContent = e), i.current?.blur());
		},
		onBlur: a ? () => {
			let n = i.current;
			if (s(!1), !n) return;
			let r = (n.textContent || "").trim();
			r && r !== e ? t(r) : n.textContent = e;
		} : void 0,
		onPointerDown: (e) => {
			a && e.stopPropagation();
		},
		children: c
	});
}
//#endregion
//#region src/components/Disclosure/Disclosure.tsx
function jt({ summary: e, open: t, defaultOpen: n = !1, onOpenChange: r, className: i, children: a }) {
	let [o, s] = u(n), c = t ?? o;
	return /* @__PURE__ */ m("div", {
		className: _("tenon-disclosure", c && "tenon-disclosure--open", i),
		children: [/* @__PURE__ */ m("button", {
			type: "button",
			className: "tenon-disclosure__head",
			"aria-expanded": c,
			onClick: () => {
				t === void 0 && s(!c), r?.(!c);
			},
			children: [/* @__PURE__ */ p("span", {
				className: "tenon-disclosure__twist",
				"aria-hidden": "true",
				children: c ? "⌄" : "›"
			}), e]
		}), c && /* @__PURE__ */ p("div", {
			className: "tenon-disclosure__panel",
			children: a
		})]
	});
}
//#endregion
//#region src/components/Reorder/reorderCore.ts
var Mt = "data-tenon-reorder", Nt = "data-tenon-drop", Pt = "data-tenon-dragging", Ft = "data-tenon-axis", It = "data-tenon-grip", Lt = (e, t) => e === t || !!e && !!t && e.key === t.key && e.after === t.after;
function Rt(e, t, n, r) {
	let i = e.getBoundingClientRect();
	return r === "x" ? t > i.left + i.width / 2 : n > i.top + i.height / 2;
}
function zt(e, t, n) {
	if (!n.after) return n.key;
	let r = e.filter((e) => e !== t), i = r.indexOf(n.key);
	return i + 1 < r.length ? r[i + 1] : null;
}
function Bt(e, t, n) {
	let r = e.dataTransfer;
	if (r && (r.effectAllowed = "move", r.setData("text/plain", t), n)) {
		let t = n.getBoundingClientRect();
		r.setDragImage(n, e.clientX - t.left, e.clientY - t.top);
	}
}
var Vt = (e) => {
	setTimeout(e, 0);
};
function Q(e) {
	e.preventDefault(), e.stopPropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "move");
}
//#endregion
//#region src/components/Reorder/useReorder.ts
function Ht(e, t, n) {
	let r = e.filter((e) => e !== t), i = n == null ? r.length : Math.max(0, r.indexOf(n));
	return r.splice(i, 0, t), r;
}
function Ut(e, t, n) {
	if (!n.length) return e;
	let r = new Map(n.map((e, t) => [e, t]));
	return e.map((e, i) => ({
		item: e,
		r: r.get(t(e)) ?? n.length + i
	})).sort((e, t) => e.r - t.r).map((e) => e.item);
}
function Wt({ keys: e, onMove: t, axis: n = "y" }) {
	let [r, i] = u(null), [a, o] = u(null), s = l(null), c = l(null), d = (e) => {
		Lt(c.current, e) || (c.current = e, o(e));
	}, f = () => {
		s.current = null, c.current = null, i(null), o(null);
	}, p = () => {
		let n = s.current, r = c.current;
		n && r && r.key !== n && t(n, zt(e, n, r)), f();
	}, m = (e) => Rt(e.currentTarget, e.clientX, e.clientY, n);
	return {
		item: (e) => {
			let t = r && r !== e && a && a.key === e ? a.after ? "after" : "before" : null;
			return {
				dragging: r === e,
				drop: t,
				handleProps: {
					draggable: !0,
					onDragStart: (t) => {
						t.stopPropagation(), Bt(t, e, t.currentTarget.closest("[data-tenon-reorder]")), s.current = e, Vt(() => {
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
						s.current && (Q(t), d(s.current === e ? null : {
							key: e,
							after: m(t)
						}));
					},
					onDrop: (t) => {
						s.current && (Q(t), s.current !== e && d({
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
				s.current && Q(e);
			},
			onDrop: (e) => {
				s.current && (Q(e), p());
			}
		},
		dragging: r
	};
}
//#endregion
//#region src/components/Reorder/bindReorder.ts
function Gt(e, t) {
	let { onMove: n, axis: r = "y", grip: i = `[${It}]`, item: a = `[${Mt}]`, keyOf: o = (e) => e.getAttribute("data-tenon-reorder") ?? "" } = t;
	e.setAttribute(Ft, r);
	let s = null, c = null, l = (t) => {
		let n = t instanceof Element ? t.closest(a) : null;
		for (; n && n.parentElement?.closest("[data-tenon-axis]") !== e;) n = n.parentElement?.closest(a) ?? null;
		return n;
	}, u = () => Array.from(e.querySelectorAll(a)).filter((t) => t.parentElement?.closest(`[${Ft}]`) === e).map(o), d = (e) => {
		Lt(c, e) && c?.el === e?.el || (c?.el.removeAttribute(Nt), c = e, e && e.el.setAttribute(Nt, e.after ? "after" : "before"));
	}, f = () => {
		s?.el.removeAttribute(Pt), d(null), s = null;
	}, p = (t) => {
		let n = t.target instanceof Element ? t.target.closest(i) : null;
		n && e.contains(n) && l(n) && (n.draggable = !0);
	}, m = (e) => {
		let t = e.target instanceof Element ? e.target.closest(i) : null, n = t && l(t);
		if (!n) return;
		e.stopPropagation();
		let r = o(n);
		Bt(e, r, n);
		let a = {
			key: r,
			el: n
		};
		s = a, e.target.addEventListener("dragend", f, { once: !0 }), Vt(() => {
			s === a && n.setAttribute(Pt, "");
		});
	}, h = (e) => {
		if (!s) return;
		Q(e);
		let t = l(e.target);
		if (!t) return;
		let n = o(t);
		d(n === s.key ? null : {
			key: n,
			el: t,
			after: Rt(t, e.clientX, e.clientY, r)
		});
	}, g = (e) => {
		if (!s) return;
		Q(e);
		let t = l(e.target);
		t && o(t) !== s.key && d({
			key: o(t),
			el: t,
			after: Rt(t, e.clientX, e.clientY, r)
		});
		let i = s.key, a = c, p = u();
		f(), a && a.key !== i && n(i, zt(p, i, a));
	}, _ = (e) => {
		s && Q(e);
	};
	return e.addEventListener("pointerdown", p), e.addEventListener("dragstart", m), e.addEventListener("dragenter", _), e.addEventListener("dragover", h), e.addEventListener("drop", g), e.addEventListener("dragend", f), () => {
		f(), e.removeAttribute(Ft), e.removeEventListener("pointerdown", p), e.removeEventListener("dragstart", m), e.removeEventListener("dragenter", _), e.removeEventListener("dragover", h), e.removeEventListener("drop", g), e.removeEventListener("dragend", f);
	};
}
//#endregion
//#region src/components/Reorder/DragHandle.tsx
function Kt({ className: e, ...t }) {
	return /* @__PURE__ */ p("span", {
		className: _("tenon-draghandle", e),
		"aria-hidden": "true",
		"data-tenon-grip": "",
		...t,
		children: /* @__PURE__ */ m("svg", {
			viewBox: "0 0 10 16",
			fill: "currentColor",
			"aria-hidden": "true",
			draggable: !1,
			children: [
				/* @__PURE__ */ p("circle", {
					cx: "3",
					cy: "3",
					r: "1.3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "7",
					cy: "3",
					r: "1.3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "3",
					cy: "8",
					r: "1.3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "7",
					cy: "8",
					r: "1.3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "3",
					cy: "13",
					r: "1.3"
				}),
				/* @__PURE__ */ p("circle", {
					cx: "7",
					cy: "13",
					r: "1.3"
				})
			]
		})
	});
}
function qt(e) {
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
function Jt({ className: e, ...t }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-dropline", e),
		"aria-hidden": "true",
		...t
	});
}
//#endregion
//#region src/components/ViewStatus/ViewStatus.tsx
function Yt({ status: e }) {
	return e == null || e === "" ? null : typeof e == "string" ? /* @__PURE__ */ p(ie, { children: e }) : /* @__PURE__ */ p(ie, {
		tone: e.tone,
		children: e.label
	});
}
function Xt(e, t) {
	return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
//#endregion
//#region src/components/BoardView/boardState.ts
function Zt(e, t, n, r) {
	let i = [];
	for (let a of e) r(a) === t && i.push(n(a));
	return i;
}
function Qt(e, t, n, r, i) {
	if (!t.settled) return !0;
	let a = n.find((t) => r(t) === e);
	if (a === void 0 || i(a) !== t.was) return !1;
	if (t.to !== t.was) return !0;
	let o = Zt(n, t.was, r, i);
	return o.length === t.order.length && o.every((e, n) => e === t.order[n]);
}
function $t(e, t) {
	return (n) => {
		n ? e.set(t, n) : e.delete(t);
	};
}
//#endregion
//#region src/components/BoardView/BoardView.tsx
function en(e, t, n, r, i) {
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
function tn(e, t, n, r, i) {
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
function nn(e, t, n) {
	let r = 0;
	return e.querySelectorAll(":scope > [data-tenon-board-item]").forEach((e) => {
		if (e.dataset.tenonBoardItem === n) return;
		let i = e.getBoundingClientRect();
		t > i.top + i.height / 2 && (r += 1);
	}), r;
}
var rn = "a[href], button, input, select, textarea, summary, iframe, [contenteditable=\"\"], [contenteditable=\"true\"], [tabindex]", an = "a[href], button, [role=\"button\"], [role=\"link\"]", on = (e) => /^dimension-\d+$/.test(e) ? `var(--tenon-${e})` : e;
function sn(e) {
	if (e.grow === void 0 && e.minWidth === void 0) return;
	let t = {};
	return e.grow !== void 0 && (t["--tenon-board-grow"] = e.grow), e.minWidth !== void 0 && (t["--tenon-board-min"] = on(e.minWidth)), t;
}
var cn = (e) => !!e && typeof e.then == "function", ln = (e) => {
	let t = e?.closest?.("[data-board-column]");
	return !!t && t.tagName === "DETAILS" && !t.open;
};
function un({ columns: e, items: t, getKey: n, getColumn: r, onMove: i, canDrop: a, renderCard: d, getTitle: h, getMeta: g, getStatus: v, onOpen: y, reorder: b = !0, locked: S = !1, columnTitleAs: C = "h2", columnTabs: w = !1, layout: D = "fixed", className: O, onScroll: k, ...A }) {
	let j = s(), M = l(null), N = l(null), [P, F] = u(0), [I, L] = u(null), [R, ee] = u(null), [te, z] = u(() => /* @__PURE__ */ new Map()), [B, V] = u(null), [ne, H] = u(""), U = l(null), W = l(null), re = l(/* @__PURE__ */ new Map()), G = l(null), ie = [], ae = /* @__PURE__ */ new Map();
	te.forEach((e, i) => {
		Qt(i, e, t, n, r) ? ae.set(i, e) : ie.push(i);
	});
	let K = (e) => ae.get(e)?.settled === !1, oe = new Map(ae);
	B && oe.set(B.key, B);
	let q = en(e, t, n, r, oe), J = new Map(t.map((e) => [n(e), e])), Y = (e) => {
		let t = J.get(e);
		return t && h ? Xt(h(t), e) : e;
	}, X = (t) => Xt(e.find((e) => e.key === t)?.label, t), se = (e, t) => (q.get(e) ?? []).filter((e) => n(e) !== t), ce = (e, t, n) => {
		let r = J.get(e);
		return !!r && (!a || n === t || a(r, n, t));
	}, Z = ie.join("\0");
	o(() => {
		Z && z((e) => {
			let i = [...e].filter(([e, i]) => Qt(e, i, t, n, r));
			return i.length === e.size ? e : new Map(i);
		});
	}, [Z]);
	let le = !S || !!y, ue = [...q].map(([e, t]) => `${e}:${t.map(n).join(",")}`).join("|");
	o(() => {
		le && re.current.forEach((e) => {
			let t = e.firstElementChild;
			t instanceof HTMLElement && t.matches(rn) && t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
		});
	}, [ue, le]), c(() => {
		let e = G.current;
		if (!e) return;
		let t = re.current.get(e.key);
		if (!t || !t.isConnected) return;
		let n = e.inner == null ? t : t.querySelectorAll(rn)[e.inner] ?? t;
		document.activeElement !== n && n.focus(), G.current = null;
	});
	let de = (e) => {
		let t = W.current;
		t === e || t && e && t.column === e.column && t.index === e.index && t.allowed === e.allowed || (W.current = e, ee(e));
	}, fe = () => {
		U.current = null, W.current = null, L(null), ee(null);
	}, pe = (e, a, o, s, c) => {
		let l = J.get(e);
		if (!l) return;
		let u = se(o, e), d = Math.max(0, Math.min(s, u.length)), f = (q.get(a) ?? []).findIndex((t) => n(t) === e);
		if (o === a && d === f) {
			c === "keyboard" && H(`${Y(e)} stayed in ${X(a)}.`);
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
			c === "keyboard" && (G.current = { key: e }), H(`${Y(e)} stayed in ${X(a)}.`);
			return;
		}
		let h = r(l), g = {
			to: o,
			index: d,
			settled: !cn(m),
			via: c,
			was: h,
			order: Zt(t, h, n, r)
		};
		if (z((t) => new Map(t).set(e, g)), c === "keyboard" && (G.current = { key: e }), !cn(m)) {
			H(`${Y(e)} moved to ${X(o)}.`);
			return;
		}
		H(`${Y(e)} dropped on ${X(o)}, waiting.`);
		let _ = (t) => {
			z((n) => {
				if (n.get(e) !== g) return n;
				let r = new Map(n);
				return t ? r.set(e, {
					...g,
					settled: !0
				}) : r.delete(e), r;
			}), c === "keyboard" && (G.current = { key: e }), H(t ? `${Y(e)} moved to ${X(o)}.` : `${Y(e)} went back to ${X(a)}.`);
		};
		m.then((e) => _(e !== !1), () => _(!1));
	}, me = (e, t) => ({
		draggable: !0,
		onDragStart: (n) => {
			n.stopPropagation(), Bt(n, e, n.currentTarget), U.current = {
				key: e,
				from: t
			}, Vt(() => {
				U.current?.key === e && L(e);
			});
		},
		onDragEnd: fe
	}), he = (e) => ({
		onDragOver: (t) => {
			let n = U.current;
			if (!n || ln(t.currentTarget)) return;
			Q(t);
			let r = ce(n.key, n.from, e) && (b || e !== n.from);
			!r && t.dataTransfer && (t.dataTransfer.dropEffect = "none");
			let i = r ? b ? nn(t.currentTarget, t.clientY, n.key) : se(e, n.key).length : -1;
			de({
				column: e,
				index: i,
				allowed: r
			});
		},
		onDragLeave: (t) => {
			t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || W.current?.column === e && de(null);
		},
		onDrop: (t) => {
			let n = U.current;
			if (!n || ln(t.currentTarget)) return;
			Q(t);
			let r = W.current;
			fe(), r && r.column === e && r.allowed && pe(n.key, n.from, e, r.index, "drag");
		}
	}), ge = (e) => {
		if (e.body !== void 0) return !1;
		let t = xe().find((t) => t.dataset.boardColumn === e.key);
		return t ? !ln(t) : !(e.collapsible && e.open === !1);
	}, _e = (e, t, n) => `${X(t)}, ${n + 1} of ${se(t, e).length + 1}`, ve = (t, r, i) => {
		if (t.target !== t.currentTarget) return;
		let a = J.get(r);
		if (!a) return;
		if (!B || B.key !== r) {
			if (t.key === "Enter") {
				let e = t.currentTarget.firstElementChild;
				y ? (t.preventDefault(), y(a)) : e instanceof HTMLElement && e.matches(an) && (t.preventDefault(), e.click());
				return;
			}
			if (t.key !== " " || S || K(r)) return;
			t.preventDefault();
			let e = (q.get(i) ?? []).findIndex((e) => n(e) === r);
			V({
				key: r,
				from: i,
				to: i,
				index: e
			}), H(`Picked up ${Y(r)}. ${_e(r, i, e)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
			return;
		}
		let o = e.filter((e) => e.key === B.from || ge(e)).map((e) => e.key), s = (e, t) => {
			G.current = { key: r }, V({
				...B,
				to: e,
				index: t
			});
			let n = !ce(r, B.from, e);
			H(n ? `${X(e)} does not take ${Y(r)}.` : _e(r, e, t));
		};
		switch (t.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				t.preventDefault();
				let e = o[o.indexOf(B.to) + (t.key === "ArrowLeft" ? -1 : 1)];
				if (!e) return;
				let i = se(e, r).length, a = e === B.from && !b ? (q.get(B.from) ?? []).findIndex((e) => n(e) === r) : b ? Math.min(B.index, i) : i;
				s(e, Math.max(0, a));
				return;
			}
			case "ArrowUp":
			case "ArrowDown": {
				if (t.preventDefault(), !b) return;
				let e = B.index + (t.key === "ArrowUp" ? -1 : 1);
				if (e < 0 || e > se(B.to, r).length) return;
				s(B.to, e);
				return;
			}
			case " ":
			case "Enter": {
				if (t.preventDefault(), !ce(r, B.from, B.to)) {
					H(`${X(B.to)} does not take ${Y(r)}.`);
					return;
				}
				let e = B;
				if (V(null), G.current = { key: r }, e.to === e.from && !b) {
					H(`${Y(r)} stayed in ${X(e.from)}.`);
					return;
				}
				pe(r, e.from, e.to, e.index, "keyboard");
				return;
			}
			case "Escape":
				t.preventDefault(), t.stopPropagation(), G.current = { key: r }, V(null), H(`${Y(r)} put back in ${X(B.from)}.`);
				return;
		}
	}, ye = (e, t) => {
		if (e.target !== e.currentTarget || !B || B.key !== t || !e.relatedTarget) return;
		let n = e.relatedTarget;
		e.currentTarget.contains(n) && (G.current = {
			key: t,
			inner: [...e.currentTarget.querySelectorAll(rn)].indexOf(n)
		}), V(null), H(`${Y(t)} put back in ${X(B.from)}.`);
	}, be = (e, t) => {
		B && !e.currentTarget.open && (B.to === t || B.from === t) && (G.current = { key: B.key }, V(null), H(`${Y(B.key)} put back in ${X(B.from)}.`));
	}, xe = () => Array.from(M.current?.querySelectorAll(":scope > [data-board-column]") ?? []), Se = () => {
		let e = M.current;
		if (!e) return;
		let t = e.getBoundingClientRect().left, n = 0, r = Infinity;
		xe().forEach((e, i) => {
			let a = Math.abs(e.getBoundingClientRect().left - t);
			a < r && (r = a, n = i);
		}), F(n);
	}, Ce = (e) => {
		let t = M.current, n = xe()[e];
		if (!t || !n) return;
		let r = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollTo({
			left: t.scrollLeft + n.getBoundingClientRect().left - t.getBoundingClientRect().left,
			behavior: r ? "auto" : "smooth"
		}), F(e);
	};
	o(() => {
		let e = N.current, t = e?.children[P];
		if (!e || !t) return;
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		r.left < n.left ? e.scrollLeft -= n.left - r.left : r.right > n.right && (e.scrollLeft += r.right - n.right);
	}, [P, w]);
	let we = (e) => /* @__PURE__ */ p(x, {
		title: h ? h(e) : n(e),
		meta: g?.(e),
		footer: v ? /* @__PURE__ */ p(Yt, { status: v(e) }) : void 0,
		interactive: !!y,
		onClick: y ? () => y(e) : void 0
	}), Te = /* @__PURE__ */ m("div", {
		ref: M,
		className: _("tenon-board", D === "fill" && "tenon-board--fill", O),
		onScroll: w ? (e) => {
			Se(), k?.(e);
		} : k,
		...A,
		children: [
			e.map((e) => {
				let t = q.get(e.key) ?? [], r = e.body !== void 0, i = B?.to === e.key ? B : null, a;
				R?.column === e.key && U.current ? a = R.allowed ? U.current.from === e.key ? void 0 : "accept" : U.current.from === e.key ? void 0 : "deny" : i && i.to !== i.from && (a = ce(i.key, i.from, e.key) ? "accept" : "deny");
				let o = U.current?.key ?? null, s = R?.column === e.key && R.allowed && b ? R.index : -1;
				s >= 0 && U.current?.from === e.key && t.findIndex((e) => n(e) === o) === s && (s = -1);
				let c = [], l = 0;
				for (let i of r ? [] : t) {
					let t = n(i);
					t !== o && (l === s && c.push(/* @__PURE__ */ p(Jt, {}, "tenon-board-dropline")), l += 1);
					let r = {
						column: e.key,
						dragging: t === I,
						pending: K(t),
						held: B?.key === t
					}, a = !S && !r.pending;
					c.push(/* @__PURE__ */ p("div", {
						ref: $t(re.current, t),
						className: _("tenon-board__item", a && "tenon-board__item--draggable", r.pending && "tenon-board__item--pending", r.held && "tenon-board__item--held"),
						"data-tenon-board-item": t,
						"data-tenon-dragging": r.dragging ? "" : void 0,
						role: "listitem",
						tabIndex: S && !y ? void 0 : 0,
						"aria-describedby": S ? void 0 : j,
						"aria-busy": r.pending || void 0,
						onKeyDown: (n) => ve(n, t, e.key),
						onBlur: (e) => ye(e, t),
						...a ? me(t, e.key) : {},
						children: d ? d(i, r) : we(i)
					}, t));
				}
				return s >= 0 && l === s && c.push(/* @__PURE__ */ p(Jt, {}, "tenon-board-dropline")), /* @__PURE__ */ p(T, {
					title: e.label,
					titleAs: C,
					desc: e.description,
					count: e.count === void 0 ? t.length : e.count,
					sort: e.sort,
					action: e.action,
					filters: e.filters,
					footer: e.footer,
					tone: e.tone,
					muted: e.muted,
					dashed: e.dashed,
					dropState: a,
					collapsible: e.collapsible,
					open: e.open,
					collapseKey: e.collapseKey,
					onToggle: e.collapsible ? (t) => be(t, e.key) : void 0,
					style: D === "fill" ? sn(e) : void 0,
					className: e.className,
					bodyClassName: e.bodyClassName,
					id: e.id,
					"data-board-column": e.key,
					bodyProps: r ? void 0 : {
						role: t.length ? "list" : void 0,
						...S ? {} : he(e.key)
					},
					children: r ? typeof e.body == "function" ? e.body(t) : e.body : t.length ? c : /* @__PURE__ */ m(f, { children: [s === 0 && /* @__PURE__ */ p(Jt, {}, "tenon-board-dropline"), /* @__PURE__ */ p(E, { children: e.empty ?? "Nothing here" })] })
				}, e.key);
			}),
			!S && /* @__PURE__ */ p("span", {
				id: j,
				className: "tenon-board__hint",
				hidden: !0,
				children: "Space picks the card up. Arrow keys move it, Space puts it down, Escape puts it back."
			}),
			/* @__PURE__ */ p("div", {
				className: "tenon-board__live",
				role: "status",
				"aria-live": "polite",
				children: ne
			})
		]
	});
	return w ? /* @__PURE__ */ m("div", {
		className: "tenon-board-frame",
		children: [/* @__PURE__ */ p("div", {
			ref: N,
			className: "tenon-board__tabs",
			role: "group",
			"aria-label": "Columns",
			children: e.map((e, t) => /* @__PURE__ */ p("button", {
				type: "button",
				className: "tenon-board__tab",
				"aria-current": t === P ? "true" : void 0,
				"data-board-tab": e.key,
				onClick: () => Ce(t),
				children: e.label
			}, e.key))
		}), Te]
	}) : Te;
}
//#endregion
//#region src/components/CalendarView/calendarDrag.ts
function dn(e, t) {
	return !e.settled || t === e.was;
}
var fn = (e) => String(e).padStart(2, "0");
function pn(e, t) {
	let [n, r, i] = e.split("-").map(Number), a = new Date(n, r - 1, i + t);
	return `${a.getFullYear()}-${fn(a.getMonth() + 1)}-${fn(a.getDate())}`;
}
function mn(e, t, n) {
	let r = e.indexOf(t);
	if (r < 0) return null;
	if (n === "ArrowLeft" || n === "ArrowRight") return e[r + (n === "ArrowLeft" ? -1 : 1)] ?? null;
	if (n === "ArrowUp" || n === "ArrowDown") {
		let r = pn(t, n === "ArrowUp" ? -7 : 7);
		return e.includes(r) ? r : null;
	}
	return null;
}
//#endregion
//#region src/components/CalendarView/CalendarView.tsx
var hn = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
], gn = [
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
], _n = "a[href], button, input, select, textarea, summary, iframe, [contenteditable=\"\"], [contenteditable=\"true\"], [tabindex]", vn = "a[href], button, [role=\"button\"], [role=\"link\"]", yn = (e) => !!e && typeof e.then == "function";
function $(e) {
	let [t, n, r] = e.split("-").map(Number);
	return `${hn[(new Date(t, n - 1, r).getDay() + 6) % 7]} ${r} ${gn[n - 1]} ${t}`;
}
function bn(e) {
	let t = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(e ?? "");
	return t ? {
		date: t[1],
		time: t[2] ?? ""
	} : null;
}
function xn(e, t) {
	let n = (new Date(e, t, 1).getDay() + 6) % 7, r = new Date(e, t + 1, 0).getDate(), i = Math.ceil((n + r) / 7) * 7, a = [];
	for (let r = 0; r < i; r += 1) r % 7 == 0 && a.push([]), a[a.length - 1].push(fe(new Date(e, t, 1 - n + r)));
	return a;
}
function Sn(e, t) {
	let n = [], [r, i] = e.split("-").map(Number), [a, o] = t.split("-").map(Number);
	for (; r < a || r === a && i <= o;) n.push(`${r}-${String(i).padStart(2, "0")}`), i += 1, i > 12 && (i = 1, r += 1);
	return n;
}
function Cn({ items: e, getKey: t, getDate: n, getTime: r, renderItem: i, getTitle: a, getStatus: d, onOpen: h, months: g, today: v, layout: y = "grid", outsideDays: b = "muted", monthTitleAs: x = "h2", maxPerDay: S, seeAllLabel: C = (e) => `See all (${e})`, showFewerLabel: w = "Show fewer", onMoveItem: T, className: E, ...D }) {
	let O = s(), k = `${O}-hint`, A = !!T, j = v ?? fe(/* @__PURE__ */ new Date()), M = S != null && S >= 1 ? Math.floor(S) : Infinity, [N, P] = u(() => /* @__PURE__ */ new Set()), F = (e) => P((t) => {
		let n = new Set(t);
		return n.delete(e) || n.add(e), n;
	}), [I, L] = u(null), [R, ee] = u(null), [te, z] = u(() => /* @__PURE__ */ new Map()), [B, V] = u(null), [ne, H] = u(""), U = l(null), W = l(null), re = l(/* @__PURE__ */ new Map()), G = l(null), ie = e.map((e, t) => ({
		item: e,
		order: t,
		at: bn(n(e))
	})), ae = /* @__PURE__ */ new Map();
	ie.forEach(({ item: e, at: n }) => {
		n && ae.set(t(e), n.date);
	});
	let K = /* @__PURE__ */ new Map(), oe = [];
	te.forEach((e, t) => {
		dn(e, ae.get(t)) ? K.set(t, e) : oe.push(t);
	});
	let q = (e) => K.get(e)?.settled === !1, J = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Map();
	ie.forEach(({ item: e, order: n, at: i }) => {
		if (!i) return;
		let a = t(e);
		Y.set(a, e);
		let o = B?.key === a ? B.to : K.get(a)?.to ?? i.date, s = r?.(e) || i.time, c = J.get(o) ?? [];
		c.push({
			item: e,
			date: o,
			time: s,
			order: n
		}), J.set(o, c);
	}), J.forEach((e) => e.sort((e, t) => (e.time === t.time ? 0 : e.time ? t.time && e.time < t.time ? -1 : 1 : -1) || e.order - t.order));
	let X = [...new Set(ae.values())].sort(), se = g ?? (X.length ? Sn(X[0].slice(0, 7), X[X.length - 1].slice(0, 7)) : [j.slice(0, 7)]), ce = A ? se.flatMap((e) => {
		let [t, n] = e.split("-").map(Number);
		return xn(t, n - 1).flat().filter((t) => t.slice(0, 7) === e);
	}) : [], Z = (e) => {
		let t = Y.get(e);
		return t && a ? Xt(a(t), e) : e;
	}, le = oe.join("\0");
	o(() => {
		le && z((r) => {
			let i = [...r].filter(([r, i]) => {
				let a = e.find((e) => t(e) === r);
				return dn(i, a === void 0 ? void 0 : bn(n(a))?.date);
			});
			return i.length === r.size ? r : new Map(i);
		});
	}, [le]);
	let ue = A ? [...J].map(([e, n]) => `${e}:${n.map((e) => t(e.item)).join(",")}`).join("|") : "";
	o(() => {
		A && re.current.forEach((e) => {
			let t = e.firstElementChild;
			t instanceof HTMLElement && t.matches(_n) && t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
		});
	}, [ue, A]), c(() => {
		let e = G.current;
		if (!e) return;
		let t = re.current.get(e.key);
		if (!t || !t.isConnected) return;
		let n = e.inner == null ? t : t.querySelectorAll(_n)[e.inner] ?? t;
		document.activeElement !== n && n.focus(), G.current = null;
	});
	let de = (e) => {
		W.current !== e && (W.current = e, ee(e));
	}, pe = () => {
		U.current = null, W.current = null, L(null), ee(null);
	}, me = (e, n, r, i) => {
		let a = Y.get(e);
		if (!a || !T) return;
		if (i === "keyboard" && (G.current = { key: e }), r === n) {
			i === "keyboard" && H(`${Z(e)} stayed on ${$(n)}.`);
			return;
		}
		let o;
		try {
			o = T(a, r);
		} catch {
			H(`${Z(e)} stayed on ${$(n)}.`);
			return;
		}
		let s = {
			to: r,
			was: ae.get(e) ?? n,
			settled: !yn(o)
		};
		if (z((t) => new Map(t).set(e, s)), (J.get(r) ?? []).filter((n) => t(n.item) !== e).length + 1 > M && P((e) => e.has(r) ? e : new Set(e).add(r)), !yn(o)) {
			H(`${Z(e)} moved to ${$(r)}.`);
			return;
		}
		H(`${Z(e)} dropped on ${$(r)}, waiting.`);
		let c = (t) => {
			z((n) => {
				if (n.get(e) !== s) return n;
				let r = new Map(n);
				return t ? r.set(e, {
					...s,
					settled: !0
				}) : r.delete(e), r;
			}), i === "keyboard" && (G.current = { key: e }), H(t ? `${Z(e)} moved to ${$(r)}.` : `${Z(e)} went back to ${$(n)}.`);
		};
		o.then(() => c(!0), () => c(!1));
	}, he = (e, t) => ({
		draggable: !0,
		onDragStart: (n) => {
			n.stopPropagation(), Bt(n, e, n.currentTarget), U.current = {
				key: e,
				from: t
			}, Vt(() => {
				U.current?.key === e && L(e);
			});
		},
		onDragEnd: pe
	}), ge = (e) => ({
		onDragOver: (t) => {
			let n = U.current;
			if (n) {
				if (Q(t), e === n.from) {
					t.dataTransfer && (t.dataTransfer.dropEffect = "none"), de(null);
					return;
				}
				de(e);
			}
		},
		onDragLeave: (t) => {
			t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || W.current === e && de(null);
		},
		onDrop: (t) => {
			let n = U.current;
			n && (Q(t), pe(), e !== n.from && me(n.key, n.from, e, "drag"));
		}
	}), _e = (e, t, n) => {
		if (e.target !== e.currentTarget) return;
		let r = Y.get(t);
		if (r) {
			if (!B || B.key !== t) {
				if (e.key === "Enter") {
					let t = e.currentTarget.firstElementChild;
					h ? (e.preventDefault(), h(r)) : t instanceof HTMLElement && t.matches(vn) && (e.preventDefault(), t.click());
					return;
				}
				if (e.key !== " " || q(t)) return;
				e.preventDefault(), V({
					key: t,
					from: n,
					to: n
				}), H(`Picked up ${Z(t)}, on ${$(n)}. Arrow keys move it a day or a week, Space puts it down, Escape puts it back.`);
				return;
			}
			switch (e.key) {
				case "ArrowLeft":
				case "ArrowRight":
				case "ArrowUp":
				case "ArrowDown": {
					e.preventDefault();
					let n = mn(ce, B.to, e.key);
					if (!n) return;
					G.current = { key: t }, V({
						...B,
						to: n
					}), H(n === B.from ? `${$(n)}, where it was.` : $(n));
					return;
				}
				case " ":
				case "Enter": {
					e.preventDefault();
					let n = B;
					V(null), me(t, n.from, n.to, "keyboard");
					return;
				}
				case "Escape":
					e.preventDefault(), e.stopPropagation(), G.current = { key: t }, V(null), H(`${Z(t)} put back on ${$(B.from)}.`);
					return;
			}
		}
	}, ve = (e, t) => {
		if (e.target !== e.currentTarget || !B || B.key !== t || !e.relatedTarget) return;
		let n = e.relatedTarget;
		e.currentTarget.contains(n) && (G.current = {
			key: t,
			inner: [...e.currentTarget.querySelectorAll(_n)].indexOf(n)
		}), V(null), H(`${Z(t)} put back on ${$(B.from)}.`);
	}, ye = (e) => {
		let n = t(e.item);
		if (i) return i(e.item, {
			date: e.date,
			time: e.time,
			dragging: n === I,
			pending: q(n),
			held: B?.key === n
		});
		let r = /* @__PURE__ */ m(f, { children: [
			e.time && /* @__PURE__ */ p("time", {
				className: "tenon-calendar-view__time",
				dateTime: `${e.date}T${e.time}`,
				children: e.time
			}),
			/* @__PURE__ */ p("span", {
				className: "tenon-calendar-view__entry-title",
				children: a ? a(e.item) : t(e.item)
			}),
			d && /* @__PURE__ */ p(Yt, { status: d(e.item) })
		] });
		return h ? /* @__PURE__ */ p("button", {
			type: "button",
			className: "tenon-calendar-view__entry tenon-calendar-view__entry--button",
			onClick: () => h(e.item),
			children: r
		}) : /* @__PURE__ */ p("div", {
			className: "tenon-calendar-view__entry",
			children: r
		});
	};
	return /* @__PURE__ */ m("div", {
		className: _("tenon-calendar-view", `tenon-calendar-view--${y}`, E),
		...D,
		children: [se.map((e) => {
			let [n, r] = e.split("-").map(Number), i = `${O}-${e}`;
			return /* @__PURE__ */ m("section", {
				className: "tenon-calendar-view__month",
				"aria-labelledby": i,
				"data-month": e,
				children: [/* @__PURE__ */ m(x, {
					id: i,
					className: "tenon-calendar-view__title",
					children: [
						gn[r - 1],
						" ",
						n
					]
				}), /* @__PURE__ */ m("table", {
					className: "tenon-calendar-view__table",
					"aria-labelledby": i,
					children: [/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: hn.map((e) => /* @__PURE__ */ p("th", {
						scope: "col",
						abbr: e,
						children: e.slice(0, 3)
					}, e)) }) }), /* @__PURE__ */ p("tbody", { children: xn(n, r - 1).map((n) => /* @__PURE__ */ p("tr", { children: n.map((n) => {
						let r = n.slice(0, 7) !== e, i = r ? [] : J.get(n) ?? [], a = i.length > M, o = a && N.has(n), s = `${O}-${n}`, c = a && !o ? i.filter((e, n) => n < M || B?.key === t(e.item) || q(t(e.item))) : i, l = A && !r && (R === n || B?.to === n && B.from !== n);
						return /* @__PURE__ */ m("td", {
							"data-day": n,
							"aria-current": n === j && !r ? "date" : void 0,
							className: _("tenon-calendar-view__day", r && "tenon-calendar-view__day--outside", n === j && !r && "tenon-calendar-view__day--today", l && "tenon-calendar-view__day--drop"),
							...A && !r ? ge(n) : {},
							children: [
								r && b === "blank" ? null : /* @__PURE__ */ p("time", {
									className: "tenon-calendar-view__date",
									dateTime: n,
									children: Number(n.slice(8))
								}),
								i.length > 0 && /* @__PURE__ */ p("ul", {
									id: a ? s : void 0,
									className: "tenon-calendar-view__items",
									children: c.map((e) => {
										let n = t(e.item);
										if (!A) return /* @__PURE__ */ p("li", { children: ye(e) }, n);
										let r = q(n);
										return /* @__PURE__ */ p("li", {
											ref: $t(re.current, n),
											className: _("tenon-calendar-view__item", !r && "tenon-calendar-view__item--draggable", r && "tenon-calendar-view__item--pending", B?.key === n && "tenon-calendar-view__item--held"),
											"data-calendar-item": n,
											"data-tenon-dragging": n === I ? "" : void 0,
											tabIndex: 0,
											"aria-describedby": k,
											"aria-busy": r || void 0,
											onKeyDown: (t) => _e(t, n, e.date),
											onBlur: (e) => ve(e, n),
											...r ? {} : he(n, e.date),
											children: ye(e)
										}, n);
									})
								}),
								a && /* @__PURE__ */ p("button", {
									type: "button",
									className: "tenon-calendar-view__more",
									"aria-expanded": o,
									"aria-controls": s,
									onClick: () => F(n),
									children: o ? w : C(i.length)
								})
							]
						}, n);
					}) }, n[0])) })]
				})]
			}, e);
		}), A && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
			id: k,
			className: "tenon-calendar-view__hint",
			hidden: !0,
			children: "Space picks the item up. Arrow keys move it a day or a week, Space puts it down, Escape puts it back."
		}), /* @__PURE__ */ p("div", {
			className: "tenon-calendar-view__live",
			role: "status",
			"aria-live": "polite",
			children: ne
		})] })]
	});
}
//#endregion
//#region src/components/ListView/ListView.tsx
function wn(e, t, n = [], { sort: r, sortGroups: i, showEmpty: a = !1 } = {}) {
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
function Tn({ items: e, getKey: t, groupBy: n, groups: r, sortGroups: i, sort: a, renderRow: o, getTitle: c, getMeta: l, getStatus: u, onOpen: d, showEmptyGroups: f = !1, emptyGroup: h, empty: g, groupTitleAs: v = "h2", className: y, ...b }) {
	let x = s(), S = wn(e, n, r, {
		sort: a,
		sortGroups: i,
		showEmpty: f
	}), C = (e, n) => {
		if (o) return o(e, n);
		let r = c ? c(e) : t(e), i = l?.(e);
		return /* @__PURE__ */ m("div", {
			className: "tenon-list-view__line",
			children: [/* @__PURE__ */ m("div", {
				className: "tenon-list-view__main",
				children: [d ? /* @__PURE__ */ p("button", {
					type: "button",
					className: "tenon-list-view__title tenon-list-view__title--button",
					onClick: () => d(e),
					children: r
				}) : /* @__PURE__ */ p("span", {
					className: "tenon-list-view__title",
					children: r
				}), i != null && i !== "" && /* @__PURE__ */ p("span", {
					className: "tenon-list-view__meta",
					children: i
				})]
			}), u && /* @__PURE__ */ p("span", {
				className: "tenon-list-view__end",
				children: /* @__PURE__ */ p(Yt, { status: u(e) })
			})]
		});
	}, w = (e) => /* @__PURE__ */ p("ul", {
		className: "tenon-list-view__rows",
		children: e.rows.map((n, r) => /* @__PURE__ */ p("li", {
			className: "tenon-list-view__row",
			children: C(n, {
				group: e.key,
				index: r
			})
		}, t(n)))
	});
	return S.reduce((e, t) => e + t.rows.length, 0) === 0 && !(n && f && S.length) ? /* @__PURE__ */ p("div", {
		className: _("tenon-list-view", y),
		...b,
		children: /* @__PURE__ */ p("p", {
			className: "tenon-list-view__empty",
			children: g ?? "Nothing here"
		})
	}) : /* @__PURE__ */ p("div", {
		className: _("tenon-list-view", y),
		...b,
		children: n ? S.map((e, t) => {
			let n = `${x}-${t}`;
			return /* @__PURE__ */ m("section", {
				className: "tenon-list-view__group",
				"aria-labelledby": n,
				"data-group": e.key,
				children: [/* @__PURE__ */ m("div", {
					className: "tenon-list-view__head",
					children: [/* @__PURE__ */ m(v, {
						id: n,
						className: "tenon-list-view__heading",
						children: [e.label, /* @__PURE__ */ p("span", {
							className: "tenon-list-view__count",
							children: e.rows.length
						})]
					}), e.description && /* @__PURE__ */ p("p", {
						className: "tenon-list-view__desc",
						children: e.description
					})]
				}), e.rows.length ? w(e) : /* @__PURE__ */ p("p", {
					className: "tenon-list-view__empty",
					children: h ?? "Nothing here"
				})]
			}, e.key);
		}) : w(S[0])
	});
}
//#endregion
//#region src/components/TableView/TableView.tsx
var En = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }), Dn = new Intl.Collator("en", {
	numeric: !0,
	sensitivity: "base"
}), On = (e) => e == null || e === "" || typeof e == "number" && Number.isNaN(e);
function kn(e, t) {
	if (e.value) return e.value(t);
	if (e.status) {
		let n = e.status(t);
		return n == null ? null : typeof n == "string" ? n : Xt(n.label, "");
	}
	return null;
}
var An = (e) => e.sortable ?? !!(e.value || e.status);
function jn(e, t, n) {
	let r = n && t.find((e) => e.key === n.key);
	if (!n || !r) return e;
	let i = n.dir === "ascending" ? 1 : -1;
	return e.map((e, t) => ({
		item: e,
		i: t,
		v: kn(r, e)
	})).sort((e, t) => {
		let n = On(e.v), r = On(t.v);
		return n || r ? n === r ? e.i - t.i : n ? 1 : -1 : (typeof e.v == "number" && typeof t.v == "number" ? e.v - t.v : Dn.compare(String(e.v), String(t.v))) * i || e.i - t.i;
	}).map((e) => e.item);
}
function Mn(e, t) {
	let n = e.summary;
	if (!n) return null;
	if (typeof n == "function") return n(t);
	if (n === "count") return t.length;
	let r = t.map((t) => kn(e, t)).filter((e) => typeof e == "number" && !Number.isNaN(e));
	if (!r.length) return null;
	let i = r.reduce((e, t) => e + t, 0);
	return n === "sum" ? i : i / r.length;
}
function Nn({ items: e, getKey: t, columns: n, caption: r, defaultSort: i, sort: a, onSortChange: o, summary: s, summaryGroups: c, empty: l, blank: d = "–", maxHeight: f, className: h, style: g, ...v }) {
	let [y, b] = u(i ?? null), x = a === void 0 ? y : a, S = jn(e, n, x), C = (e) => {
		let t = x?.key === e.key ? x.dir === "ascending" ? "descending" : "ascending" : e.numeric ? "descending" : "ascending", n = {
			key: e.key,
			dir: t
		};
		a === void 0 && b(n), o?.(n);
	}, w = (e, t) => t == null || t === "" ? d : typeof t == "number" ? e.format ? e.format(t) : En.format(t) : t, T = (e, t) => {
		if (e.render) return e.render(t);
		if (e.status) {
			let n = e.status(t);
			return n == null || n === "" ? d : /* @__PURE__ */ p(Yt, { status: n });
		}
		return w(e, e.value?.(t));
	}, E = (e, t) => _(t, e.numeric && "tenon-table-view__cell--numeric", e.nowrap && "tenon-table-view__cell--nowrap", e.className), D = [];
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
	let O = f ? {
		maxHeight: f,
		...g
	} : g;
	return /* @__PURE__ */ p("div", {
		className: _("tenon-table-view", f && "tenon-table-view--capped", h),
		style: O,
		...v,
		children: /* @__PURE__ */ m("table", {
			className: "tenon-table-view__table",
			children: [
				r && /* @__PURE__ */ p("caption", {
					className: "tenon-table-view__caption",
					children: r
				}),
				/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: n.map((e) => {
					let t = x?.key === e.key ? x.dir : void 0;
					return /* @__PURE__ */ p("th", {
						scope: "col",
						"aria-sort": t,
						className: E(e, "tenon-table-view__head"),
						children: An(e) ? /* @__PURE__ */ m("button", {
							type: "button",
							className: _("tenon-table-view__sort", t && "tenon-table-view__sort--on"),
							onClick: () => C(e),
							children: [e.label, /* @__PURE__ */ p("span", {
								className: "tenon-table-view__arrow",
								"aria-hidden": "true",
								children: t === "ascending" ? "▲" : t === "descending" ? "▼" : ""
							})]
						}) : e.label
					}, e.key);
				}) }) }),
				/* @__PURE__ */ p("tbody", { children: S.length ? S.map((e) => /* @__PURE__ */ p("tr", {
					"data-key": t(e),
					children: n.map((t) => /* @__PURE__ */ p("td", {
						className: E(t, "tenon-table-view__cell"),
						children: T(t, e)
					}, t.key))
				}, t(e))) : /* @__PURE__ */ p("tr", { children: /* @__PURE__ */ p("td", {
					colSpan: n.length,
					className: "tenon-table-view__empty",
					children: l ?? "Nothing here"
				}) }) }),
				D.length > 0 && S.length > 0 && /* @__PURE__ */ p("tfoot", { children: D.map((e) => /* @__PURE__ */ p("tr", {
					className: _("tenon-table-view__summary", e.overall && "tenon-table-view__summary--all"),
					children: n.map((t, n) => n === 0 ? /* @__PURE__ */ p("th", {
						scope: "row",
						className: E(t, "tenon-table-view__cell"),
						children: e.label
					}, t.key) : /* @__PURE__ */ p("td", {
						className: E(t, "tenon-table-view__cell"),
						children: t.summary === "count" ? En.format(e.items.length) : t.summary ? w(t, Mn(t, e.items)) : null
					}, t.key))
				}, e.key)) })
			]
		})
	});
}
//#endregion
//#region src/components/TimelineView/timelineDates.ts
var Pn = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
], Fn = 864e5;
function In(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
}
function Ln(e, t) {
	return Math.round((In(t).getTime() - In(e).getTime()) / Fn);
}
function Rn(e, t) {
	let n = In(e);
	return n.setDate(n.getDate() + t), fe(n);
}
function zn(e) {
	let [t, n, r] = e.split("-").map(Number), i = new Date(Date.UTC(t, n - 1, r));
	i.setUTCDate(i.getUTCDate() - (i.getUTCDay() + 6) % 7 + 3);
	let a = new Date(Date.UTC(i.getUTCFullYear(), 0, 4));
	return a.setUTCDate(a.getUTCDate() - (a.getUTCDay() + 6) % 7 + 3), 1 + Math.round((i.getTime() - a.getTime()) / (7 * Fn));
}
function Bn({ dates: e = [], today: t, from: n, to: r, minDays: i = 56 }) {
	let a = t, o = t;
	for (let t of e) t < a && (a = t), t > o && (o = t);
	let s = n ?? Rn(a, -3), c = r ?? Rn(o, 4);
	!r && Ln(s, c) + 1 < i && (c = Rn(s, i - 1));
	let l = Math.max(1, Ln(s, c) + 1), u = [], d = [], f = [];
	for (let e = 0; e < l; e += 1) {
		let t = Rn(s, e), n = In(t).getDay();
		t.endsWith("-01") && u.push({
			offset: e,
			label: `${Pn[Number(t.slice(5, 7)) - 1]} ${t.slice(0, 4)}`
		}), n === 1 && d.push({
			offset: e,
			n: zn(t)
		}), n === 6 && f.push({
			offset: e,
			days: Math.min(2, l - e)
		});
	}
	let p = Ln(s, t);
	return {
		start: s,
		end: Rn(s, l - 1),
		days: l,
		months: u,
		weeks: d,
		weekends: f,
		today: p >= 0 && p < l ? p + .5 : null
	};
}
function Vn(e, t, n) {
	let r = (e) => Ln(n.start, e), i = n.days - 1;
	if (e && t) {
		let n = Math.min(r(e), r(t)), a = Math.max(r(e), r(t));
		if (a < 0 || n > i) return null;
		let o = Math.max(0, n);
		return {
			kind: "bar",
			offset: o,
			span: Math.min(i, a) - o + 1,
			clippedStart: n < 0,
			clippedEnd: a > i
		};
	}
	let a = t || e;
	if (!a) return null;
	let o = r(a);
	return o < 0 || o > i ? null : {
		kind: t ? "end" : "start",
		offset: o,
		span: 1,
		clippedStart: !1,
		clippedEnd: !1
	};
}
function Hn(e, t, n) {
	let { start: r, end: i } = e;
	if (r && i && r > i && ([r, i] = [i, r]), t === "move") return {
		start: r && Rn(r, n),
		end: i && Rn(i, n)
	};
	let a = t === "start" ? r || i : i || r;
	if (!a) return {
		start: r,
		end: i
	};
	let o = Rn(a, n);
	return t === "start" ? {
		start: i && o > i ? i : o,
		end: i
	} : {
		start: r,
		end: r && o < r ? r : o
	};
}
function Un(e, t = !0) {
	let n = `${Number(e.slice(8, 10))} ${Pn[Number(e.slice(5, 7)) - 1]}`;
	return t ? `${n} ${e.slice(0, 4)}` : n;
}
function Wn({ start: e, end: t }, n = !0) {
	if (e && t) {
		let [r, i] = e <= t ? [e, t] : [t, e];
		return `${Un(r, n)} to ${Un(i, n)}`;
	}
	return t ? `Ends ${Un(t, n)}` : e ? `Starts ${Un(e, n)}, no end date` : "No dates";
}
//#endregion
//#region src/components/TimelineView/timelineDrag.ts
var Gn = 400, Kn = 8, qn = 3, Jn = 3e3, Yn = "tenon-timeline__mark--lifted", Xn = /* @__PURE__ */ new WeakMap();
function Zn(e, t) {
	t.classList.add(Yn);
	let n = Hn(e.dates, "move", 0);
	return {
		target: e,
		mark: t,
		from: n,
		current: n,
		ghost: null,
		label: null
	};
}
function Qn(e) {
	let { target: t, mark: n, current: r } = e, i = Vn(r.start, r.end, t.scale);
	e.ghost || (e.ghost = document.createElement("span"), e.ghost.setAttribute("aria-hidden", "true"), n.parentElement?.appendChild(e.ghost)), e.ghost.hidden = !i, i && (e.ghost.className = [
		"tenon-timeline__mark",
		`tenon-timeline__mark--${i.kind}`,
		"tenon-timeline__mark--ghost",
		t.chartClass,
		i.clippedStart ? "tenon-timeline__mark--clipped-start" : "",
		i.clippedEnd ? "tenon-timeline__mark--clipped-end" : ""
	].filter(Boolean).join(" "), e.ghost.style.left = `${i.offset * t.dayWidth}px`, e.ghost.style.width = `${i.span * t.dayWidth}px`);
	let a = n.closest(".tenon-timeline");
	if (!e.label && a && (e.label = document.createElement("span"), e.label.className = "tenon-timeline__drag-label", e.label.setAttribute("aria-hidden", "true"), a.appendChild(e.label)), e.label) {
		e.label.textContent = Wn(r, !1);
		let t = (i ? e.ghost : n).getBoundingClientRect();
		e.label.style.left = `${t.left + t.width / 2}px`, e.label.style.top = `${t.top}px`;
	}
}
function $n(e, t) {
	let n = e.closest(".tenon-timeline")?.querySelector(".tenon-timeline__live");
	n && (n.textContent = t);
}
var er = (e, t) => e.start === t.start && e.end === t.end;
function tr(e, t, n) {
	e.label?.remove();
	let r = t && !er(e.current, e.from), i = () => {
		e.ghost?.remove(), e.mark.classList.remove(Yn);
	};
	if (!r) {
		i();
		return;
	}
	let a = new MutationObserver(() => {
		a.disconnect(), clearTimeout(o), i();
	});
	a.observe(e.mark, {
		attributes: !0,
		attributeFilter: [
			"style",
			"data-start",
			"data-end"
		]
	});
	let o = setTimeout(() => {
		a.disconnect(), i();
	}, Jn);
	e.target.commit({
		start: e.current.start || null,
		end: e.current.end || null,
		previous: {
			start: e.from.start || null,
			end: e.from.end || null
		},
		via: n
	});
}
function nr(e, t) {
	if (e.button !== 0 || !e.isPrimary) return;
	let n = e.currentTarget, r = Xn.get(n);
	r && (Xn.delete(n), tr(r, !1, "keyboard"));
	let i = e.target.closest("[data-drag]")?.dataset.drag ?? "move", { pointerId: a, clientX: o, clientY: s } = e, c = e.pointerType === "touch", l = !c, u = !1, d = null, f, p = (e) => e.preventDefault(), m = () => {
		d || (d = Zn(t, n), Qn(d));
	}, h = (e) => {
		if (e.pointerId !== a) return;
		let n = e.clientX - o;
		if (!l) {
			Math.hypot(n, e.clientY - s) > Kn && y(!1);
			return;
		}
		!u && Math.abs(n) < qn || (u = !0, e.preventDefault(), m(), d.current = Hn(d.from, i, Math.round(n / t.dayWidth)), Qn(d));
	}, g = (e) => {
		e.pointerId === a && y(!0);
	}, _ = (e) => {
		e.pointerId === a && y(!1);
	}, v = (e) => {
		e.key === "Escape" && (e.preventDefault(), y(!1));
	};
	function y(e) {
		clearTimeout(f), window.removeEventListener("pointermove", h), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", _), window.removeEventListener("keydown", v, !0), window.removeEventListener("touchmove", p), window.removeEventListener("contextmenu", p, !0), d && tr(d, e, "pointer");
	}
	if (window.addEventListener("pointermove", h), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", _), window.addEventListener("keydown", v, !0), c) f = setTimeout(() => {
		l = !0, window.addEventListener("touchmove", p, { passive: !1 }), window.addEventListener("contextmenu", p, !0), m();
	}, Gn);
	else try {
		n.setPointerCapture(a);
	} catch {}
}
function rr(e, t) {
	let n = e.currentTarget, r = Xn.get(n), i = e.key === "ArrowLeft" ? -1 : +(e.key === "ArrowRight");
	i ? (e.preventDefault(), r || (r = Zn(t, n), Xn.set(n, r)), r.current = Hn(r.current, e.shiftKey ? "end" : e.altKey ? "start" : "move", i), Qn(r), $n(n, `${t.name}: ${Wn(r.current)}. Enter to keep, Escape to undo.`)) : r && (e.key === "Enter" || e.key === " ") ? (e.preventDefault(), Xn.delete(n), $n(n, `${t.name}: ${er(r.current, r.from) ? "unchanged" : Wn(r.current)}.`), tr(r, !0, "keyboard")) : r && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), Xn.delete(n), $n(n, `${t.name}: put back, ${Wn(r.from)}.`), tr(r, !1, "keyboard"));
}
function ir(e) {
	let t = Xn.get(e.currentTarget);
	t && (Xn.delete(e.currentTarget), $n(t.mark, `${t.target.name}: put back, ${Wn(t.from)}.`), tr(t, !1, "keyboard"));
}
//#endregion
//#region src/components/TimelineView/TimelineView.tsx
var ar = (e) => bn(e)?.date ?? "", or = (e) => `tenon-timeline__chart-${((Math.round(e) - 1) % 10 + 10) % 10 + 1}`;
function sr({ items: e, getKey: t, getStart: n, getEnd: r, groupBy: i, lanes: a, sortLanes: o, sort: s, getTitle: c, renderLabel: l, onOpen: u, getChart: d, collapsed: h, onLaneToggle: g, from: v, to: y, today: b, dayWidth: x = 28, minDays: S = 56, showEmptyLanes: C = !1, empty: w, laneTitleAs: T = "h2", label: E = "Timeline", onChangeDates: D, locked: O = !1, className: k, ...A }) {
	let j = !!D && !O, M = b ?? fe(/* @__PURE__ */ new Date()), N = wn(e, i, a, {
		sort: s,
		sortGroups: o,
		showEmpty: C
	});
	if (N.reduce((e, t) => e + t.rows.length, 0) === 0 && !(i && C && N.length)) return /* @__PURE__ */ p("div", {
		className: _("tenon-timeline", k),
		...A,
		children: /* @__PURE__ */ p("p", {
			className: "tenon-timeline__empty",
			children: w ?? "Nothing here"
		})
	});
	let P = /* @__PURE__ */ new Map();
	for (let t of e) P.set(t, {
		start: ar(n?.(t)),
		end: ar(r?.(t))
	});
	let F = Bn({
		dates: [...P.values()].flatMap((e) => [e.start, e.end]).filter(Boolean),
		today: M,
		from: v,
		to: y,
		minDays: S
	}), I = (e) => `${e * x}px`, L = I(F.days), R = new Set(h ?? []), ee = new Map((a ?? []).map((e) => [e.key, e])), te = (e, n, r) => {
		let { start: i, end: a } = P.get(e), o = Vn(i, a, F), s = c ? c(e) : t(e), f = o ? Wn({
			start: i,
			end: a
		}) : i || a ? "Outside the dates shown" : "No dates", h = d?.(e), g = or(h ?? r), v = Xt(s, t(e)), y = j && o ? {
			dates: {
				start: i,
				end: a
			},
			scale: F,
			dayWidth: x,
			name: v,
			chartClass: g,
			commit: (t) => D(e, t)
		} : null;
		return /* @__PURE__ */ m("li", {
			className: "tenon-timeline__row",
			"data-item": t(e),
			children: [/* @__PURE__ */ p("div", {
				className: "tenon-timeline__label",
				children: l ? l(e, {
					lane: n,
					start: i,
					end: a
				}) : u ? /* @__PURE__ */ p("button", {
					type: "button",
					className: "tenon-timeline__title tenon-timeline__title--button",
					onClick: () => u(e),
					children: s
				}) : /* @__PURE__ */ p("span", {
					className: "tenon-timeline__title",
					children: s
				})
			}), /* @__PURE__ */ m("div", {
				className: "tenon-timeline__track",
				style: { width: L },
				children: [o && /* @__PURE__ */ m("span", {
					className: _("tenon-timeline__mark", `tenon-timeline__mark--${o.kind}`, o.clippedStart && "tenon-timeline__mark--clipped-start", o.clippedEnd && "tenon-timeline__mark--clipped-end", g, y && "tenon-timeline__mark--editable"),
					style: {
						left: I(o.offset),
						width: I(o.span)
					},
					"data-start": i || void 0,
					"data-end": a || void 0,
					title: `${v}: ${f}`,
					...y ? {
						tabIndex: 0,
						role: "button",
						"aria-label": `${v}: ${f}`,
						onPointerDown: (e) => nr(e, y),
						onKeyDown: (e) => rr(e, y),
						onBlur: ir
					} : {},
					children: [y && !o.clippedStart && /* @__PURE__ */ p("span", {
						className: "tenon-timeline__handle tenon-timeline__handle--start",
						"data-drag": "start"
					}), y && !o.clippedEnd && /* @__PURE__ */ p("span", {
						className: "tenon-timeline__handle tenon-timeline__handle--end",
						"data-drag": "end"
					})]
				}), /* @__PURE__ */ p("span", {
					className: "tenon-timeline__dates",
					children: f
				})]
			})]
		}, t(e));
	};
	return /* @__PURE__ */ m("div", {
		className: _("tenon-timeline", !i && "tenon-timeline--flat", k),
		...A,
		children: [j && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("p", {
			className: "tenon-timeline__hint",
			children: "Each bar and diamond can be dragged to new dates, or by either end. With one focused, the arrow keys move it a day, Shift with an arrow moves its end and Alt with an arrow its start; Enter keeps the change and Escape undoes it."
		}), /* @__PURE__ */ p("div", {
			className: "tenon-timeline__live",
			"aria-live": "polite"
		})] }), /* @__PURE__ */ p("div", {
			className: "tenon-timeline__scroll",
			role: "region",
			"aria-label": E,
			tabIndex: 0,
			children: /* @__PURE__ */ m("div", {
				className: "tenon-timeline__body",
				children: [
					/* @__PURE__ */ m("div", {
						className: "tenon-timeline__row tenon-timeline__row--head",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ p("div", { className: "tenon-timeline__label" }), /* @__PURE__ */ m("div", {
							className: "tenon-timeline__track",
							style: { width: L },
							children: [
								F.months.map((e) => /* @__PURE__ */ p("span", {
									className: "tenon-timeline__month",
									style: { left: I(e.offset) },
									children: e.label
								}, `m${e.offset}`)),
								F.weeks.map((e) => /* @__PURE__ */ m("span", {
									className: "tenon-timeline__week",
									style: { left: I(e.offset) },
									children: ["W", e.n]
								}, `w${e.offset}`)),
								F.today != null && /* @__PURE__ */ p("span", {
									className: "tenon-timeline__today-label",
									style: { left: I(F.today) },
									children: "Today"
								})
							]
						})]
					}),
					/* @__PURE__ */ m("div", {
						className: "tenon-timeline__grid",
						style: { width: L },
						"aria-hidden": "true",
						children: [
							F.weekends.map((e) => /* @__PURE__ */ p("span", {
								className: "tenon-timeline__weekend",
								style: {
									left: I(e.offset),
									width: I(e.days)
								}
							}, `e${e.offset}`)),
							F.weeks.map((e) => /* @__PURE__ */ p("span", {
								className: "tenon-timeline__weekline",
								style: { left: I(e.offset) }
							}, `l${e.offset}`)),
							F.today != null && /* @__PURE__ */ p("span", {
								className: "tenon-timeline__today",
								style: { left: I(F.today) },
								"data-day": M
							})
						]
					}),
					i ? N.map((e, t) => {
						let n = ee.get(e.key)?.chart ?? t % 10 + 1;
						return /* @__PURE__ */ m("details", {
							className: "tenon-timeline__lane",
							"data-lane": e.key,
							open: !R.has(e.key),
							onToggle: g ? (t) => g(e.key, t.currentTarget.open) : void 0,
							children: [/* @__PURE__ */ m("summary", {
								className: "tenon-timeline__row tenon-timeline__row--lane",
								children: [/* @__PURE__ */ m("div", {
									className: "tenon-timeline__label",
									children: [
										/* @__PURE__ */ p("span", {
											className: "tenon-timeline__chevron",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ p("span", {
											className: _("tenon-timeline__dot", or(n)),
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ m(T, {
											className: "tenon-timeline__lane-title",
											children: [e.label, /* @__PURE__ */ p("span", {
												className: "tenon-timeline__count",
												children: e.rows.length
											})]
										})
									]
								}), /* @__PURE__ */ p("div", {
									className: "tenon-timeline__track",
									style: { width: L }
								})]
							}), e.rows.length > 0 && /* @__PURE__ */ p("ul", {
								className: "tenon-timeline__rows",
								children: e.rows.map((t) => te(t, e.key, n))
							})]
						}, e.key);
					}) : /* @__PURE__ */ p("ul", {
						className: "tenon-timeline__rows",
						children: N[0].rows.map((e) => te(e, "", 1))
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/components/Sparkline/Sparkline.tsx
var cr = 3, lr = 4, ur = (e) => Math.round(e * 10) / 10;
function dr({ points: e, width: t = 150, height: n = 40, xMax: r, yMax: i, xScale: a = "linear", marks: o = [], dots: s = !0, label: c, className: l, ...u }) {
	let d = a === "sqrt" ? (e) => Math.sqrt(Math.max(0, e)) : (e) => e, f = d(r ?? Math.max(0, ...e.map((e) => e.x))) || 1, h = (i ?? Math.max(0, ...e.map((e) => e.y))) || 1, g = (e) => ur(cr + (t - 6) * d(Math.min(e, r ?? e)) / f), v = (e) => ur(n - lr - (n - 8) * e / h);
	return /* @__PURE__ */ m("svg", {
		className: _("tenon-sparkline", l),
		viewBox: `0 0 ${t} ${n}`,
		width: t,
		height: n,
		role: "img",
		"aria-label": c,
		...u,
		children: [
			o.map((e) => /* @__PURE__ */ p("line", {
				className: "tenon-sparkline__mark",
				x1: g(e),
				x2: g(e),
				y1: lr,
				y2: n - lr
			}, e)),
			e.length > 1 && /* @__PURE__ */ p("polyline", {
				className: "tenon-sparkline__line",
				points: e.map((e) => `${g(e.x)},${v(e.y)}`).join(" "),
				fill: "none"
			}),
			s && e.map((e, t) => /* @__PURE__ */ p("circle", {
				className: "tenon-sparkline__dot",
				cx: g(e.x),
				cy: v(e.y),
				r: 2.2,
				children: e.label && /* @__PURE__ */ p("title", { children: e.label })
			}, t))
		]
	});
}
//#endregion
export { K as Alert, Me as AppHeader, C as Badge, un as BoardView, nt as BottomSheet, v as Button, me as Calendar, Cn as CalendarView, x as Card, T as Column, D as ColumnAdd, E as ColumnEmpty, k as ColumnFilter, O as ColumnSort, he as DateButton, jt as Disclosure, Kt as DragHandle, Ge as Drawer, Qe as DrawerField, $e as DrawerFieldRow, Ze as DrawerFields, Xe as DrawerSection, Jt as DropLine, ge as Dropdown, At as EditableText, P as Field, ot as FilterBar, mt as FilterSearch, B as Input, y as LinkButton, Tn as ListView, kt as Markdown, ve as Menu, ee as Modal, te as ModalPane, lt as OwnerFilter, ie as Pill, j as Progress, q as SegmentedControl, N as Select, dr as Sparkline, G as Spinner, A as Stat, ce as StepSlider, oe as Switch, Nn as TableView, w as Tag, Z as TagChip, le as TagChipAdd, z as Textarea, sr as TimelineView, ke as Toaster, Y as ToggleChip, J as ToggleGroup, St as Window, Ut as applySavedOrder, Gt as bindReorder, _ as cx, Ln as daysBetween, qt as dragHandleHTML, wn as groupItems, Dt as inlineNodes, zn as isoWeek, xn as monthWeeks, tn as moveBoardItem, Hn as moveDates, Ht as reorderKeys, jn as sortItems, Mn as summarize, Vn as timelineMark, Bn as timelineScale, fe as toIsoDate, Ee as toast, Ue as useDrawerTools, Wt as useReorder };
