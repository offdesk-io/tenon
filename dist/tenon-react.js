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
function re(e) {
	let t = e.trim().match(/^#([0-9a-f]{6})$/i);
	if (!t) return null;
	let n = parseInt(t[1], 16);
	return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255;
}
function ie(e, t) {
	let [n, r] = u({ theme: "auto" });
	return o(() => {
		let n = e.current;
		if (!t || !n || typeof getComputedStyle != "function") return;
		let i = () => {
			let e = getComputedStyle(n), t = re(e.getPropertyValue("--tenon-background-default")), i = t === null ? "auto" : t < .5 ? "dark" : "light", a = t === null ? void 0 : e.color;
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
function W({ size: e = "md", label: t = "Working", variant: n = "orb", state: r = "solving", className: i, ...a }) {
	let s = l(null), c = ie(s, n === "orb"), [d, f] = u(0);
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
function ae({ tone: e = "neutral", dot: t = !1, caps: n = !1, className: r, children: i, ...a }) {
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
var oe = {
	neutral: "status",
	info: "status",
	success: "status",
	warning: "alert",
	error: "alert"
};
function G({ tone: e = "neutral", title: t, actions: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ m("div", {
		role: oe[e],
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
var se = r(function({ checked: e, onChange: t, className: n, onClick: r, type: i = "button", ...a }, o) {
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
function K({ options: e, value: t, onChange: n, className: r, ...i }) {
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
function ce({ options: e, value: t, onToggle: n, className: r, ...i }) {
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
function q({ pressed: e, className: t, type: n = "button", ...r }) {
	return /* @__PURE__ */ p("button", {
		type: n,
		"aria-pressed": e,
		className: _("tenon-toggle-chip", e && "tenon-toggle-chip--on", t),
		...r
	});
}
//#endregion
//#region src/components/StepSlider/StepSlider.tsx
var J = (e, t) => t < 2 ? "50%" : e === 0 ? "var(--step-inset)" : e === t - 1 ? "calc(100% - var(--step-inset))" : `${e / (t - 1) * 100}%`, le = (e, t) => t < 2 ? "50%" : `${e / (t - 1) * 100}%`;
function ue({ steps: e, value: t, onChange: n, disabled: r = !1, selectOnNarrow: i = !1, className: a, ...o }) {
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
						width: y === 0 ? "0%" : `calc(${J(y, s)} + var(--step-cap))`
					}
				}),
				e.map((e, t) => /* @__PURE__ */ p("span", {
					className: "tenon-step-slider__tick",
					style: { left: le(t, s) }
				}, e.value)),
				/* @__PURE__ */ p("div", {
					className: "tenon-step-slider__handle",
					style: {
						...w,
						left: J(y, s)
					}
				})
			]
		}), /* @__PURE__ */ p("div", {
			className: "tenon-step-slider__stops",
			children: e.map((e, t) => /* @__PURE__ */ p("span", {
				"data-i": t,
				className: _("tenon-step-slider__stop", t === y && "tenon-step-slider__stop--on"),
				style: {
					left: le(t, s),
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
function de({ label: e, value: t = "", tone: n = "neutral", readOnly: r = !1, onCommit: i, className: a }) {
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
function fe({ onAdd: e, onRefuse: t, className: n }) {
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
var pe = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
], me = [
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
function Y(e) {
	return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
}
function he(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	return t ? new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])) : null;
}
function ge({ value: e, onChange: t, today: n, bare: r = !1, className: i, ...a }) {
	let o = n ?? Y(/* @__PURE__ */ new Date()), s = he(e) ?? he(o) ?? /* @__PURE__ */ new Date(), [c, l] = u(new Date(s.getFullYear(), s.getMonth(), 1)), d = c.getFullYear(), f = c.getMonth(), h = (new Date(d, f, 1).getDay() + 6) % 7, g = new Date(d, f + 1, 0).getDate(), v = (e) => l(new Date(d, f + e, 1));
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
						me[f],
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
					pe.map((e) => /* @__PURE__ */ p("span", {
						className: "tenon-calendar__weekday",
						title: e,
						children: e[0]
					}, e)),
					Array.from({ length: h }, (e, t) => /* @__PURE__ */ p("span", { className: "tenon-calendar__day tenon-calendar__day--pad" }, `p${t}`)),
					Array.from({ length: g }, (n, r) => {
						let i = Y(new Date(d, f, r + 1));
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
function _e({ empty: e = !1, open: t = !1, className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ p("button", {
		type: r,
		"aria-expanded": t,
		className: _("tenon-date-button", e && "tenon-date-button--empty", n),
		...i
	});
}
//#endregion
//#region src/components/Dropdown/Dropdown.tsx
function ve({ options: e, value: t, onChange: n, disabled: r = !1, className: i, "aria-label": a, ...s }) {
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
var ye = n(() => {});
function be({ trigger: e, triggerLabel: t, triggerVariant: n = "secondary", triggerSize: r = "md", align: i = "start", disabled: a = !1, className: s, children: c, ...d }) {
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
		}), f && !a && /* @__PURE__ */ p(ye.Provider, {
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
function xe({ onSelect: e, onClick: t, className: n, children: r, ...i }) {
	let o = a(ye);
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
function Se({ label: e, className: t, ...n }) {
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
be.Item = xe, be.Divider = Se;
//#endregion
//#region src/components/Toast/Toast.tsx
var X = [], Ce = 1, we = /* @__PURE__ */ new Set(), Te = () => {
	for (let e of we) e();
}, Ee = (e) => {
	X = e, Te();
};
function De(e, { tone: t = "default", duration: n = 4e3 } = {}) {
	let r = Ce++;
	Ee([...X, {
		id: r,
		text: e,
		tone: t,
		leaving: !1
	}]);
	let i = () => {
		X.some((e) => e.id === r && !e.leaving) && (Ee(X.map((e) => e.id === r ? {
			...e,
			leaving: !0
		} : e)), setTimeout(() => Ee(X.filter((e) => e.id !== r)), 150));
	};
	return setTimeout(i, n), i;
}
var Oe = (e) => (we.add(e), () => {
	we.delete(e);
}), ke = () => X;
function Ae({ className: e, ...t }) {
	let n = d(Oe, ke, ke);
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
var je = "/auth/logout", Me = ({ tab: e, className: t, current: n, children: r }) => /* @__PURE__ */ p("a", {
	href: e.to,
	className: t,
	"aria-current": n ? "page" : void 0,
	children: r
});
function Ne({ brand: e, tabs: t, renderLink: n = Me, search: r, actions: i, signOut: a, className: o }) {
	let s = a ? typeof a == "object" && a.action || je : null;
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
//#endregion
//#region src/components/Drawer/Drawer.tsx
var Pe = n(void 0), Fe = () => a(Pe), Ie = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex=\"-1\"])";
function Le({ open: e, title: t, onClose: n, actions: r, children: i, returnFocus: a, className: c }) {
	let d = l(null), g = l(null), y = s(), [b, x] = u(null), S = l(n);
	S.current = n;
	let C = l(a);
	return C.current = a, o(() => {
		if (!e) return;
		g.current = document.activeElement;
		let t = document.documentElement, n = t.style.overflow;
		t.style.overflow = "hidden", d.current?.focus();
		let r = () => {
			let e = Array.from(d.current?.querySelectorAll(Ie) ?? []).filter((e) => !e.closest("[inert]")), t = e.filter((e) => e.getClientRects().length > 0);
			return t.length > 0 ? t : e;
		}, i = (e) => {
			if (e.defaultPrevented || e.isComposing || document.querySelector(".tenon-modal")) return;
			if (e.key === "Escape") {
				e.preventDefault(), S.current();
				return;
			}
			if (e.key !== "Tab" || !d.current) return;
			let t = r();
			if (t.length === 0) {
				e.preventDefault(), d.current.focus();
				return;
			}
			let n = t[0], i = t[t.length - 1], a = document.activeElement, o = d.current.contains(a);
			e.shiftKey && (!o || a === d.current || a === n) ? (e.preventDefault(), i.focus()) : !e.shiftKey && (!o || a === i) && (e.preventDefault(), n.focus());
		};
		return document.addEventListener("keydown", i), () => {
			document.removeEventListener("keydown", i), t.style.overflow = n, [C.current?.(), g.current].find((e) => e?.isConnected)?.focus();
		};
	}, [e]), e ? h(/* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		className: "tenon-drawer__scrim",
		"data-testid": "drawer-scrim",
		"aria-hidden": "true",
		onClick: () => S.current()
	}), /* @__PURE__ */ m("div", {
		ref: d,
		className: _("tenon-drawer", c),
		"data-drawer": !0,
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": y,
		tabIndex: -1,
		children: [/* @__PURE__ */ m("div", {
			className: "tenon-drawer__head",
			children: [
				/* @__PURE__ */ p("h2", {
					id: y,
					className: "tenon-drawer__title",
					children: t
				}),
				/* @__PURE__ */ p("div", {
					className: "tenon-drawer__tools",
					ref: x
				}),
				/* @__PURE__ */ m("div", {
					className: "tenon-drawer__actions",
					children: [r, /* @__PURE__ */ p(v, {
						size: "sm",
						variant: "ghost",
						onClick: () => S.current(),
						children: "Close"
					})]
				})
			]
		}), /* @__PURE__ */ p(Pe.Provider, {
			value: b,
			children: /* @__PURE__ */ p("div", {
				className: "tenon-drawer__body",
				children: i
			})
		})]
	})] }), document.body) : null;
}
//#endregion
//#region src/components/DrawerSection/DrawerSection.tsx
var Re = (t) => e.toArray(t).some((e) => e !== "");
function ze(e) {
	let t = e.target;
	t?.closest?.(".tenon-drawer-section__action") && !t.closest("a[href], input, select, textarea, label") && e.preventDefault();
}
function Be({ title: e, titleAs: t = "h3", count: n, action: r, collapsible: i = !0, open: a, collapseKey: o, onToggle: s, sub: c, layout: l = "list", empty: u, className: d, children: h, ...g }) {
	let v = Re(h), y = v ? h : u == null ? null : /* @__PURE__ */ p("p", {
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
		onToggle: s ? (e) => s(e.currentTarget.open) : void 0,
		...g,
		children: [/* @__PURE__ */ p("summary", {
			className: "tenon-drawer-section__head",
			onClick: r ? ze : void 0,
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
function Ve({ side: e, className: t, children: n, ...r }) {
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
function He({ label: e, htmlFor: t, hint: n, action: r, className: i, children: a, ...o }) {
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
function Ue({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-drawer-field-row", e),
		...n,
		children: t
	});
}
//#endregion
//#region src/components/BottomSheet/BottomSheet.tsx
var We = (e) => {
	let t = e.currentTarget, n = t.parentElement;
	t.dataset.swipeFrom = n && n.scrollTop > 0 ? "" : String(e.touches[0].clientY), t.dataset.swipeBy = "0";
}, Ge = (e) => {
	let t = e.currentTarget;
	t.dataset.swipeFrom && (t.dataset.swipeBy = String(e.touches[0].clientY - Number(t.dataset.swipeFrom)));
};
function Ke({ open: e, onClose: t, title: n, subtitle: r, footer: i, className: a, children: o }) {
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
			onTouchStart: We,
			onTouchMove: Ge,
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
var qe = (e, t) => t > 0 ? `${e}, ${t} ${t === 1 ? "filter" : "filters"} on` : e;
function Je({ label: e, done: t, count: n, onClearAll: r, clearLabel: i, children: a }) {
	let [o, s] = u(!1);
	return /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m(v, {
		className: "tenon-filter-bar__sheet-button",
		"aria-haspopup": "dialog",
		"aria-label": qe(e, n),
		onClick: () => s(!0),
		children: [e, /* @__PURE__ */ p(C, {
			count: n,
			"aria-hidden": "true"
		})]
	}), /* @__PURE__ */ p(Ke, {
		open: o,
		onClose: () => s(!1),
		title: e,
		footer: /* @__PURE__ */ m(f, { children: [n > 0 && r && /* @__PURE__ */ m(v, {
			variant: "ghost",
			"aria-label": qe(i, n),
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
var Z = (e) => e != null && e !== !1;
function Ye({ left: e, center: t, search: n, right: r, top: i, sticky: a = !0, activeCount: o = 0, onClearAll: s, clearLabel: c = "Clear all", narrowStart: l, narrowEnd: u, sheet: d, sheetLabel: f = "Filters", doneLabel: h = "Done", className: g, style: y, "aria-label": b, ...x }) {
	let S = Z(l) || Z(u) || Z(d), w = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : i, T = o > 0 && s ? /* @__PURE__ */ m(v, {
		variant: "ghost",
		className: "tenon-filter-bar__clear",
		"aria-label": qe(c, o),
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
			Z(t) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__center",
				children: t
			}),
			(T || Z(n) || Z(r)) && /* @__PURE__ */ m("div", {
				className: "tenon-filter-bar__right",
				children: [
					T,
					Z(n) && /* @__PURE__ */ p("div", {
						className: "tenon-filter-bar__search",
						children: n
					}),
					r
				]
			}),
			Z(l) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__narrow-start",
				children: l
			}),
			Z(d) && /* @__PURE__ */ p(Je, {
				label: f,
				done: h,
				count: o,
				onClearAll: s,
				clearLabel: c,
				children: d
			}),
			Z(u) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__narrow-end",
				children: u
			})
		]
	});
}
//#endregion
//#region src/components/FilterBar/OwnerFilter.tsx
function Xe(e) {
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
function Ze(e, t, n, r, i) {
	let a = e.me ? e.owners.find((t) => t.key === e.me) : void 0, o = [{
		value: "",
		label: t,
		count: e.total
	}];
	a && o.push({
		value: a.key,
		label: n,
		face: Xe(a),
		count: a.count
	});
	for (let t of e.owners) t !== a && o.push({
		value: t.key,
		label: t.label,
		face: Xe(t),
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
function Qe(e) {
	let { value: t, onChange: n, unassignedValue: r = "none", everyoneLabel: i = "Everyone", meLabel: a = "Me", unassignedLabel: o = "Unassigned", form: s = "auto", segmentedMax: c = 4, "aria-label": l = "Owner", className: u } = e, d = Ze(e, i, a, o, r);
	return s === "segmented" || s === "auto" && d.length <= c ? /* @__PURE__ */ p(K, {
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
	}) : /* @__PURE__ */ p(ve, {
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
var $e = ".tenon-filter-search";
function et({ className: e }) {
	return /* @__PURE__ */ p("svg", {
		className: e,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ p("path", { d: "M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" })
	});
}
var tt = (e) => {
	let t = e.currentTarget.closest($e);
	t?.setAttribute("data-open", ""), t?.querySelector("input")?.focus();
}, nt = (e, t) => {
	let n = e.closest($e);
	t(""), n?.removeAttribute("data-open"), n?.querySelector(".tenon-filter-search__open")?.focus();
};
function rt({ value: e, onChange: t, cancelLabel: n = "Cancel", "aria-label": r, className: i, placeholder: a, onKeyDown: o, ...s }) {
	return /* @__PURE__ */ m("div", {
		className: _("tenon-filter-search", e && "tenon-filter-search--active", i),
		children: [
			/* @__PURE__ */ m("span", {
				className: "tenon-filter-search__field",
				children: [/* @__PURE__ */ p(et, { className: "tenon-filter-search__icon" }), /* @__PURE__ */ p(B, {
					type: "search",
					size: "sm",
					className: "tenon-filter-search__input",
					"aria-label": r,
					placeholder: a,
					value: e,
					onChange: (e) => t(e.target.value),
					onKeyDown: (e) => {
						o?.(e), e.key === "Escape" && e.currentTarget.closest($e)?.hasAttribute("data-open") && (e.preventDefault(), nt(e.currentTarget, t));
					},
					...s
				})]
			}),
			/* @__PURE__ */ p(v, {
				iconOnly: !0,
				className: "tenon-filter-search__open",
				"aria-label": e ? `${r}, searching for ${e}` : r,
				onClick: tt,
				children: /* @__PURE__ */ p(et, { className: "tenon-filter-search__glyph" })
			}),
			/* @__PURE__ */ p(v, {
				variant: "ghost",
				className: "tenon-filter-search__cancel",
				onClick: (e) => nt(e.currentTarget, t),
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/Window/Window.tsx
var it = 24, at = 260, ot = "cubic-bezier(0.4, 0, 0.2, 1)", st = [
	"left",
	"top",
	"width",
	"height"
].map((e) => `${e} ${at}ms ${ot}`).join(", "), ct = [
	"n",
	"s",
	"e",
	"w",
	"ne",
	"nw",
	"se",
	"sw"
], lt = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function ut(e) {
	let t = l(e);
	return t.current = e, t;
}
function dt({ open: e, onClose: t, title: n, subtitle: r, headEnd: a, footer: d, rect: f, onRectLive: g, onRectChange: y, growFrom: b, zIndex: x, active: S = !0, peeked: C = !1, onFocus: w, closeButton: T = !0, bare: E = !1, minWidth: D = 420, maxWidth: O = 800, minHeight: k = 320, className: A, children: j, ...M }) {
	let N = l(null), P = s(), [F, I] = u(null), [L, R] = u(!1), [ee, te] = u(!1), [z, B] = u(!1), V = l(null), ne = ut(t), H = ut(g), U = ut(y), re = ut(w), ie = ut(S), W = ut(b), ae = ut(ee), oe = l({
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
	e && (oe.current = {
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
	let G = oe.current, se = l({
		minWidth: D,
		maxWidth: O,
		minHeight: k
	});
	se.current = {
		minWidth: D,
		maxWidth: O,
		minHeight: k
	};
	let K = i((e) => {
		let t = se.current, n = Math.max(t.minWidth, Math.min(t.maxWidth, e.width)), r = Math.max(t.minHeight, e.height);
		return {
			width: n,
			height: Math.min(r, window.innerHeight - it),
			x: Math.max(-n + 120, Math.min(e.x, window.innerWidth - 120)),
			y: Math.max(38, Math.min(e.y, window.innerHeight - 60))
		};
	}, []);
	if (o(() => {
		ae.current || I(null);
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
		let t = N.current, n = W.current;
		if (!e || !t || !n || lt()) return;
		let r = t.getBoundingClientRect();
		r.width && r.height && t.animate([{
			transform: `translate(${n.left - r.left}px,${n.top - r.top}px) scale(${n.width / r.width},${n.height / r.height})`,
			opacity: .5
		}, {
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}], {
			duration: at,
			easing: ot,
			fill: "both"
		});
	}, [e]);
	let [ce, q] = u(e);
	e !== ce && (q(e), B(!e && !!W.current && !lt())), c(() => {
		let e = N.current, t = W.current;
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
			duration: at,
			easing: ot,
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
			e.key === "Escape" && ie.current && (e.target?.closest?.("[data-tenon-editing]") || (e.stopPropagation(), ne.current()));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]), o(() => {
		let t = N.current;
		e && t && !t.contains(document.activeElement) && t.focus({ preventScroll: !0 });
	}, [e]);
	let J = F ?? G.rect ?? V.current ?? {
		x: 0,
		y: 0,
		width: D,
		height: k
	}, le = ut(J), ue = (e, t) => {
		t.preventDefault();
		let n = {
			x: t.clientX,
			y: t.clientY,
			rect: { ...le.current }
		};
		te(!0);
		let r = n.rect, i = se.current, a = (t) => {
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
			className: _("tenon-window", C && "tenon-window--peeked", G.className),
			style: {
				left: J.x,
				top: J.y,
				width: J.width,
				height: J.height,
				transition: ee || !L ? "none" : st
			},
			onPointerDownCapture: () => re.current?.(),
			...G.rest,
			children: [
				/* @__PURE__ */ m("div", {
					className: "tenon-modal__head tenon-window__head",
					onPointerDown: (e) => {
						e.target.closest("button,a,input,textarea,[contenteditable=\"true\"]") || ue("move", e);
					},
					children: [
						/* @__PURE__ */ m("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ p("h2", {
								id: P,
								className: "tenon-modal__title",
								children: G.title
							}), G.subtitle && /* @__PURE__ */ p("div", {
								className: "tenon-modal__subtitle",
								children: G.subtitle
							})]
						}),
						G.headEnd,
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
					className: _("tenon-modal__body", G.bare && "tenon-modal__body--bare"),
					children: G.children
				}),
				G.footer && /* @__PURE__ */ p("div", {
					className: _("tenon-modal__footer", G.bare && "tenon-modal__footer--bare"),
					children: G.footer
				}),
				ct.map((e) => /* @__PURE__ */ p("div", {
					className: _("tenon-window__grip", `tenon-window__grip--${e}`),
					"data-edge": e,
					onPointerDown: (t) => ue(e, t)
				}, e))
			]
		})
	}), document.body);
}
//#endregion
//#region src/components/Markdown/Markdown.tsx
var ft = /\[([^[\]\n]+)\]\(([^()\s]+)\)|(https?:\/\/[^\s<>"')\]]+)|\[([^[\]\n]+)\]/g, pt = [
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
function mt(e, t) {
	for (let { re: n, tag: r, lead: i } of pt) {
		let a = n.exec(e);
		if (!a) continue;
		let o = i ? a[1] : "", s = i ? a[2] : a[1], c = r;
		return [
			...mt(e.slice(0, a.index) + o, `${t}a`),
			/* @__PURE__ */ p(c, { children: mt(s, `${t}i`) }, `${t}m`),
			...mt(e.slice(a.index + a[0].length), `${t}z`)
		];
	}
	return e ? [e] : [];
}
function ht(e, t) {
	let n = [], r = 0;
	for (let i of e.matchAll(ft)) {
		let [a, o, s, c] = i;
		if (n.push(...mt(e.slice(r, i.index), `${t}t${r}`)), s !== void 0) n.push(/* @__PURE__ */ p("a", {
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
	return n.push(...mt(e.slice(r), `${t}e`)), n;
}
function gt(e) {
	return e.split(/(`[^`]+`)/).flatMap((e, t) => t % 2 ? [/* @__PURE__ */ p("code", { children: e.slice(1, -1) }, `c${t}`)] : ht(e, `p${t}`));
}
function _t(e) {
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
function vt({ children: e, inline: n = !1, className: r }) {
	return n ? /* @__PURE__ */ p("span", {
		className: _("tenon-markdown", r),
		children: gt(e)
	}) : /* @__PURE__ */ p("div", {
		className: _("tenon-markdown", r),
		children: _t(String(e)).map((e, n) => {
			if (e.kind === "code") return /* @__PURE__ */ p("pre", { children: /* @__PURE__ */ p("code", { children: e.text }) }, n);
			if (e.kind === "h") return /* @__PURE__ */ p("p", {
				className: "tenon-markdown__heading",
				children: gt(e.text)
			}, n);
			if (e.kind === "list") {
				let t = e.ordered ? "ol" : "ul";
				return /* @__PURE__ */ p(t, { children: e.items.map((e, t) => /* @__PURE__ */ p("li", { children: gt(e) }, t)) }, n);
			}
			return /* @__PURE__ */ p("p", { children: e.lines.map((e, n) => /* @__PURE__ */ m(t, { children: [n > 0 && /* @__PURE__ */ p("br", {}), gt(e)] }, n)) }, n);
		})
	});
}
//#endregion
//#region src/components/EditableText/EditableText.tsx
function yt({ value: e, onCommit: t, hint: n = "Double-click to rename", className: r }) {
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
function bt({ summary: e, open: t, defaultOpen: n = !1, onOpenChange: r, className: i, children: a }) {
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
var xt = "data-tenon-reorder", St = "data-tenon-drop", Ct = "data-tenon-dragging", wt = "data-tenon-axis", Tt = "data-tenon-grip", Et = (e, t) => e === t || !!e && !!t && e.key === t.key && e.after === t.after;
function Dt(e, t, n, r) {
	let i = e.getBoundingClientRect();
	return r === "x" ? t > i.left + i.width / 2 : n > i.top + i.height / 2;
}
function Ot(e, t, n) {
	if (!n.after) return n.key;
	let r = e.filter((e) => e !== t), i = r.indexOf(n.key);
	return i + 1 < r.length ? r[i + 1] : null;
}
function kt(e, t, n) {
	let r = e.dataTransfer;
	if (r && (r.effectAllowed = "move", r.setData("text/plain", t), n)) {
		let t = n.getBoundingClientRect();
		r.setDragImage(n, e.clientX - t.left, e.clientY - t.top);
	}
}
var At = (e) => {
	setTimeout(e, 0);
};
function Q(e) {
	e.preventDefault(), e.stopPropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "move");
}
//#endregion
//#region src/components/Reorder/useReorder.ts
function jt(e, t, n) {
	let r = e.filter((e) => e !== t), i = n == null ? r.length : Math.max(0, r.indexOf(n));
	return r.splice(i, 0, t), r;
}
function Mt(e, t, n) {
	if (!n.length) return e;
	let r = new Map(n.map((e, t) => [e, t]));
	return e.map((e, i) => ({
		item: e,
		r: r.get(t(e)) ?? n.length + i
	})).sort((e, t) => e.r - t.r).map((e) => e.item);
}
function Nt({ keys: e, onMove: t, axis: n = "y" }) {
	let [r, i] = u(null), [a, o] = u(null), s = l(null), c = l(null), d = (e) => {
		Et(c.current, e) || (c.current = e, o(e));
	}, f = () => {
		s.current = null, c.current = null, i(null), o(null);
	}, p = () => {
		let n = s.current, r = c.current;
		n && r && r.key !== n && t(n, Ot(e, n, r)), f();
	}, m = (e) => Dt(e.currentTarget, e.clientX, e.clientY, n);
	return {
		item: (e) => {
			let t = r && r !== e && a && a.key === e ? a.after ? "after" : "before" : null;
			return {
				dragging: r === e,
				drop: t,
				handleProps: {
					draggable: !0,
					onDragStart: (t) => {
						t.stopPropagation(), kt(t, e, t.currentTarget.closest("[data-tenon-reorder]")), s.current = e, At(() => {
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
function Pt(e, t) {
	let { onMove: n, axis: r = "y", grip: i = `[${Tt}]`, item: a = `[${xt}]`, keyOf: o = (e) => e.getAttribute("data-tenon-reorder") ?? "" } = t;
	e.setAttribute(wt, r);
	let s = null, c = null, l = (t) => {
		let n = t instanceof Element ? t.closest(a) : null;
		for (; n && n.parentElement?.closest("[data-tenon-axis]") !== e;) n = n.parentElement?.closest(a) ?? null;
		return n;
	}, u = () => Array.from(e.querySelectorAll(a)).filter((t) => t.parentElement?.closest(`[${wt}]`) === e).map(o), d = (e) => {
		Et(c, e) && c?.el === e?.el || (c?.el.removeAttribute(St), c = e, e && e.el.setAttribute(St, e.after ? "after" : "before"));
	}, f = () => {
		s?.el.removeAttribute(Ct), d(null), s = null;
	}, p = (t) => {
		let n = t.target instanceof Element ? t.target.closest(i) : null;
		n && e.contains(n) && l(n) && (n.draggable = !0);
	}, m = (e) => {
		let t = e.target instanceof Element ? e.target.closest(i) : null, n = t && l(t);
		if (!n) return;
		e.stopPropagation();
		let r = o(n);
		kt(e, r, n);
		let a = {
			key: r,
			el: n
		};
		s = a, e.target.addEventListener("dragend", f, { once: !0 }), At(() => {
			s === a && n.setAttribute(Ct, "");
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
			after: Dt(t, e.clientX, e.clientY, r)
		});
	}, g = (e) => {
		if (!s) return;
		Q(e);
		let t = l(e.target);
		t && o(t) !== s.key && d({
			key: o(t),
			el: t,
			after: Dt(t, e.clientX, e.clientY, r)
		});
		let i = s.key, a = c, p = u();
		f(), a && a.key !== i && n(i, Ot(p, i, a));
	}, _ = (e) => {
		s && Q(e);
	};
	return e.addEventListener("pointerdown", p), e.addEventListener("dragstart", m), e.addEventListener("dragenter", _), e.addEventListener("dragover", h), e.addEventListener("drop", g), e.addEventListener("dragend", f), () => {
		f(), e.removeAttribute(wt), e.removeEventListener("pointerdown", p), e.removeEventListener("dragstart", m), e.removeEventListener("dragenter", _), e.removeEventListener("dragover", h), e.removeEventListener("drop", g), e.removeEventListener("dragend", f);
	};
}
//#endregion
//#region src/components/Reorder/DragHandle.tsx
function Ft({ className: e, ...t }) {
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
function It(e) {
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
function Lt({ className: e, ...t }) {
	return /* @__PURE__ */ p("div", {
		className: _("tenon-dropline", e),
		"aria-hidden": "true",
		...t
	});
}
//#endregion
//#region src/components/ViewStatus/ViewStatus.tsx
function Rt({ status: e }) {
	return e == null || e === "" ? null : typeof e == "string" ? /* @__PURE__ */ p(ae, { children: e }) : /* @__PURE__ */ p(ae, {
		tone: e.tone,
		children: e.label
	});
}
function zt(e, t) {
	return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
//#endregion
//#region src/components/BoardView/boardState.ts
function Bt(e, t, n, r) {
	let i = [];
	for (let a of e) r(a) === t && i.push(n(a));
	return i;
}
function Vt(e, t, n, r, i) {
	if (!t.settled) return !0;
	let a = n.find((t) => r(t) === e);
	if (a === void 0 || i(a) !== t.was) return !1;
	if (t.to !== t.was) return !0;
	let o = Bt(n, t.was, r, i);
	return o.length === t.order.length && o.every((e, n) => e === t.order[n]);
}
function Ht(e, t) {
	return (n) => {
		n ? e.set(t, n) : e.delete(t);
	};
}
//#endregion
//#region src/components/BoardView/BoardView.tsx
function Ut(e, t, n, r, i) {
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
function Wt(e, t, n, r, i) {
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
function Gt(e, t, n) {
	let r = 0;
	return e.querySelectorAll(":scope > [data-tenon-board-item]").forEach((e) => {
		if (e.dataset.tenonBoardItem === n) return;
		let i = e.getBoundingClientRect();
		t > i.top + i.height / 2 && (r += 1);
	}), r;
}
var Kt = "a[href], button, input, select, textarea, summary, iframe, [contenteditable=\"\"], [contenteditable=\"true\"], [tabindex]", qt = "a[href], button, [role=\"button\"], [role=\"link\"]", Jt = (e) => /^dimension-\d+$/.test(e) ? `var(--tenon-${e})` : e;
function Yt(e) {
	if (e.grow === void 0 && e.minWidth === void 0) return;
	let t = {};
	return e.grow !== void 0 && (t["--tenon-board-grow"] = e.grow), e.minWidth !== void 0 && (t["--tenon-board-min"] = Jt(e.minWidth)), t;
}
var Xt = (e) => !!e && typeof e.then == "function", Zt = (e) => {
	let t = e?.closest?.("[data-board-column]");
	return !!t && t.tagName === "DETAILS" && !t.open;
};
function Qt({ columns: e, items: t, getKey: n, getColumn: r, onMove: i, canDrop: a, renderCard: d, getTitle: h, getMeta: g, getStatus: v, onOpen: y, reorder: b = !0, locked: S = !1, columnTitleAs: C = "h2", columnTabs: w = !1, layout: D = "fixed", className: O, onScroll: k, ...A }) {
	let j = s(), M = l(null), N = l(null), [P, F] = u(0), [I, L] = u(null), [R, ee] = u(null), [te, z] = u(() => /* @__PURE__ */ new Map()), [B, V] = u(null), [ne, H] = u(""), U = l(null), re = l(null), ie = l(/* @__PURE__ */ new Map()), W = l(null), ae = [], oe = /* @__PURE__ */ new Map();
	te.forEach((e, i) => {
		Vt(i, e, t, n, r) ? oe.set(i, e) : ae.push(i);
	});
	let G = (e) => oe.get(e)?.settled === !1, se = new Map(oe);
	B && se.set(B.key, B);
	let K = Ut(e, t, n, r, se), ce = new Map(t.map((e) => [n(e), e])), q = (e) => {
		let t = ce.get(e);
		return t && h ? zt(h(t), e) : e;
	}, J = (t) => zt(e.find((e) => e.key === t)?.label, t), le = (e, t) => (K.get(e) ?? []).filter((e) => n(e) !== t), ue = (e, t, n) => {
		let r = ce.get(e);
		return !!r && (!a || n === t || a(r, n, t));
	}, de = ae.join("\0");
	o(() => {
		de && z((e) => {
			let i = [...e].filter(([e, i]) => Vt(e, i, t, n, r));
			return i.length === e.size ? e : new Map(i);
		});
	}, [de]);
	let fe = !S || !!y, pe = [...K].map(([e, t]) => `${e}:${t.map(n).join(",")}`).join("|");
	o(() => {
		fe && ie.current.forEach((e) => {
			let t = e.firstElementChild;
			t instanceof HTMLElement && t.matches(Kt) && t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
		});
	}, [pe, fe]), c(() => {
		let e = W.current;
		if (!e) return;
		let t = ie.current.get(e.key);
		if (!t || !t.isConnected) return;
		let n = e.inner == null ? t : t.querySelectorAll(Kt)[e.inner] ?? t;
		document.activeElement !== n && n.focus(), W.current = null;
	});
	let me = (e) => {
		let t = re.current;
		t === e || t && e && t.column === e.column && t.index === e.index && t.allowed === e.allowed || (re.current = e, ee(e));
	}, Y = () => {
		U.current = null, re.current = null, L(null), ee(null);
	}, he = (e, a, o, s, c) => {
		let l = ce.get(e);
		if (!l) return;
		let u = le(o, e), d = Math.max(0, Math.min(s, u.length)), f = (K.get(a) ?? []).findIndex((t) => n(t) === e);
		if (o === a && d === f) {
			c === "keyboard" && H(`${q(e)} stayed in ${J(a)}.`);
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
			c === "keyboard" && (W.current = { key: e }), H(`${q(e)} stayed in ${J(a)}.`);
			return;
		}
		let h = r(l), g = {
			to: o,
			index: d,
			settled: !Xt(m),
			via: c,
			was: h,
			order: Bt(t, h, n, r)
		};
		if (z((t) => new Map(t).set(e, g)), c === "keyboard" && (W.current = { key: e }), !Xt(m)) {
			H(`${q(e)} moved to ${J(o)}.`);
			return;
		}
		H(`${q(e)} dropped on ${J(o)}, waiting.`);
		let _ = (t) => {
			z((n) => {
				if (n.get(e) !== g) return n;
				let r = new Map(n);
				return t ? r.set(e, {
					...g,
					settled: !0
				}) : r.delete(e), r;
			}), c === "keyboard" && (W.current = { key: e }), H(t ? `${q(e)} moved to ${J(o)}.` : `${q(e)} went back to ${J(a)}.`);
		};
		m.then((e) => _(e !== !1), () => _(!1));
	}, ge = (e, t) => ({
		draggable: !0,
		onDragStart: (n) => {
			n.stopPropagation(), kt(n, e, n.currentTarget), U.current = {
				key: e,
				from: t
			}, At(() => {
				U.current?.key === e && L(e);
			});
		},
		onDragEnd: Y
	}), _e = (e) => ({
		onDragOver: (t) => {
			let n = U.current;
			if (!n || Zt(t.currentTarget)) return;
			Q(t);
			let r = ue(n.key, n.from, e) && (b || e !== n.from);
			!r && t.dataTransfer && (t.dataTransfer.dropEffect = "none");
			let i = r ? b ? Gt(t.currentTarget, t.clientY, n.key) : le(e, n.key).length : -1;
			me({
				column: e,
				index: i,
				allowed: r
			});
		},
		onDragLeave: (t) => {
			t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || re.current?.column === e && me(null);
		},
		onDrop: (t) => {
			let n = U.current;
			if (!n || Zt(t.currentTarget)) return;
			Q(t);
			let r = re.current;
			Y(), r && r.column === e && r.allowed && he(n.key, n.from, e, r.index, "drag");
		}
	}), ve = (e) => {
		if (e.body !== void 0) return !1;
		let t = X().find((t) => t.dataset.boardColumn === e.key);
		return t ? !Zt(t) : !(e.collapsible && e.open === !1);
	}, ye = (e, t, n) => `${J(t)}, ${n + 1} of ${le(t, e).length + 1}`, be = (t, r, i) => {
		if (t.target !== t.currentTarget) return;
		let a = ce.get(r);
		if (!a) return;
		if (!B || B.key !== r) {
			if (t.key === "Enter") {
				let e = t.currentTarget.firstElementChild;
				y ? (t.preventDefault(), y(a)) : e instanceof HTMLElement && e.matches(qt) && (t.preventDefault(), e.click());
				return;
			}
			if (t.key !== " " || S || G(r)) return;
			t.preventDefault();
			let e = (K.get(i) ?? []).findIndex((e) => n(e) === r);
			V({
				key: r,
				from: i,
				to: i,
				index: e
			}), H(`Picked up ${q(r)}. ${ye(r, i, e)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
			return;
		}
		let o = e.filter((e) => e.key === B.from || ve(e)).map((e) => e.key), s = (e, t) => {
			W.current = { key: r }, V({
				...B,
				to: e,
				index: t
			});
			let n = !ue(r, B.from, e);
			H(n ? `${J(e)} does not take ${q(r)}.` : ye(r, e, t));
		};
		switch (t.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				t.preventDefault();
				let e = o[o.indexOf(B.to) + (t.key === "ArrowLeft" ? -1 : 1)];
				if (!e) return;
				let i = le(e, r).length, a = e === B.from && !b ? (K.get(B.from) ?? []).findIndex((e) => n(e) === r) : b ? Math.min(B.index, i) : i;
				s(e, Math.max(0, a));
				return;
			}
			case "ArrowUp":
			case "ArrowDown": {
				if (t.preventDefault(), !b) return;
				let e = B.index + (t.key === "ArrowUp" ? -1 : 1);
				if (e < 0 || e > le(B.to, r).length) return;
				s(B.to, e);
				return;
			}
			case " ":
			case "Enter": {
				if (t.preventDefault(), !ue(r, B.from, B.to)) {
					H(`${J(B.to)} does not take ${q(r)}.`);
					return;
				}
				let e = B;
				if (V(null), W.current = { key: r }, e.to === e.from && !b) {
					H(`${q(r)} stayed in ${J(e.from)}.`);
					return;
				}
				he(r, e.from, e.to, e.index, "keyboard");
				return;
			}
			case "Escape":
				t.preventDefault(), t.stopPropagation(), W.current = { key: r }, V(null), H(`${q(r)} put back in ${J(B.from)}.`);
				return;
		}
	}, xe = (e, t) => {
		if (e.target !== e.currentTarget || !B || B.key !== t || !e.relatedTarget) return;
		let n = e.relatedTarget;
		e.currentTarget.contains(n) && (W.current = {
			key: t,
			inner: [...e.currentTarget.querySelectorAll(Kt)].indexOf(n)
		}), V(null), H(`${q(t)} put back in ${J(B.from)}.`);
	}, Se = (e, t) => {
		B && !e.currentTarget.open && (B.to === t || B.from === t) && (W.current = { key: B.key }, V(null), H(`${q(B.key)} put back in ${J(B.from)}.`));
	}, X = () => Array.from(M.current?.querySelectorAll(":scope > [data-board-column]") ?? []), Ce = () => {
		let e = M.current;
		if (!e) return;
		let t = e.getBoundingClientRect().left, n = 0, r = Infinity;
		X().forEach((e, i) => {
			let a = Math.abs(e.getBoundingClientRect().left - t);
			a < r && (r = a, n = i);
		}), F(n);
	}, we = (e) => {
		let t = M.current, n = X()[e];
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
	let Te = (e) => /* @__PURE__ */ p(x, {
		title: h ? h(e) : n(e),
		meta: g?.(e),
		footer: v ? /* @__PURE__ */ p(Rt, { status: v(e) }) : void 0,
		interactive: !!y,
		onClick: y ? () => y(e) : void 0
	}), Ee = /* @__PURE__ */ m("div", {
		ref: M,
		className: _("tenon-board", D === "fill" && "tenon-board--fill", O),
		onScroll: w ? (e) => {
			Ce(), k?.(e);
		} : k,
		...A,
		children: [
			e.map((e) => {
				let t = K.get(e.key) ?? [], r = e.body !== void 0, i = B?.to === e.key ? B : null, a;
				R?.column === e.key && U.current ? a = R.allowed ? U.current.from === e.key ? void 0 : "accept" : U.current.from === e.key ? void 0 : "deny" : i && i.to !== i.from && (a = ue(i.key, i.from, e.key) ? "accept" : "deny");
				let o = U.current?.key ?? null, s = R?.column === e.key && R.allowed && b ? R.index : -1;
				s >= 0 && U.current?.from === e.key && t.findIndex((e) => n(e) === o) === s && (s = -1);
				let c = [], l = 0;
				for (let i of r ? [] : t) {
					let t = n(i);
					t !== o && (l === s && c.push(/* @__PURE__ */ p(Lt, {}, "tenon-board-dropline")), l += 1);
					let r = {
						column: e.key,
						dragging: t === I,
						pending: G(t),
						held: B?.key === t
					}, a = !S && !r.pending;
					c.push(/* @__PURE__ */ p("div", {
						ref: Ht(ie.current, t),
						className: _("tenon-board__item", a && "tenon-board__item--draggable", r.pending && "tenon-board__item--pending", r.held && "tenon-board__item--held"),
						"data-tenon-board-item": t,
						"data-tenon-dragging": r.dragging ? "" : void 0,
						role: "listitem",
						tabIndex: S && !y ? void 0 : 0,
						"aria-describedby": S ? void 0 : j,
						"aria-busy": r.pending || void 0,
						onKeyDown: (n) => be(n, t, e.key),
						onBlur: (e) => xe(e, t),
						...a ? ge(t, e.key) : {},
						children: d ? d(i, r) : Te(i)
					}, t));
				}
				return s >= 0 && l === s && c.push(/* @__PURE__ */ p(Lt, {}, "tenon-board-dropline")), /* @__PURE__ */ p(T, {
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
					onToggle: e.collapsible ? (t) => Se(t, e.key) : void 0,
					style: D === "fill" ? Yt(e) : void 0,
					className: e.className,
					bodyClassName: e.bodyClassName,
					id: e.id,
					"data-board-column": e.key,
					bodyProps: r ? void 0 : {
						role: t.length ? "list" : void 0,
						...S ? {} : _e(e.key)
					},
					children: r ? typeof e.body == "function" ? e.body(t) : e.body : t.length ? c : /* @__PURE__ */ m(f, { children: [s === 0 && /* @__PURE__ */ p(Lt, {}, "tenon-board-dropline"), /* @__PURE__ */ p(E, { children: e.empty ?? "Nothing here" })] })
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
				onClick: () => we(t),
				children: e.label
			}, e.key))
		}), Ee]
	}) : Ee;
}
//#endregion
//#region src/components/CalendarView/CalendarView.tsx
var $t = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
], en = [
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
function tn(e) {
	let t = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(e ?? "");
	return t ? {
		date: t[1],
		time: t[2] ?? ""
	} : null;
}
function nn(e, t) {
	let n = (new Date(e, t, 1).getDay() + 6) % 7, r = new Date(e, t + 1, 0).getDate(), i = Math.ceil((n + r) / 7) * 7, a = [];
	for (let r = 0; r < i; r += 1) r % 7 == 0 && a.push([]), a[a.length - 1].push(Y(new Date(e, t, 1 - n + r)));
	return a;
}
function rn(e, t) {
	let n = [], [r, i] = e.split("-").map(Number), [a, o] = t.split("-").map(Number);
	for (; r < a || r === a && i <= o;) n.push(`${r}-${String(i).padStart(2, "0")}`), i += 1, i > 12 && (i = 1, r += 1);
	return n;
}
function an({ items: e, getKey: t, getDate: n, getTime: r, renderItem: i, getTitle: a, getStatus: o, onOpen: c, months: l, today: u, layout: d = "grid", outsideDays: h = "muted", monthTitleAs: g = "h2", className: v, ...y }) {
	let b = s(), x = u ?? Y(/* @__PURE__ */ new Date()), S = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		let i = tn(n(e));
		if (!i) return;
		let a = r?.(e) || i.time, o = S.get(i.date) ?? [];
		o.push({
			item: e,
			date: i.date,
			time: a,
			order: t
		}), S.set(i.date, o);
	}), S.forEach((e) => e.sort((e, t) => (e.time === t.time ? 0 : e.time ? t.time && e.time < t.time ? -1 : 1 : -1) || e.order - t.order));
	let C = [...S.keys()].sort(), w = l ?? (C.length ? rn(C[0].slice(0, 7), C[C.length - 1].slice(0, 7)) : [x.slice(0, 7)]), T = (e) => {
		if (i) return i(e.item, {
			date: e.date,
			time: e.time
		});
		let n = /* @__PURE__ */ m(f, { children: [
			e.time && /* @__PURE__ */ p("time", {
				className: "tenon-calendar-view__time",
				dateTime: `${e.date}T${e.time}`,
				children: e.time
			}),
			/* @__PURE__ */ p("span", {
				className: "tenon-calendar-view__entry-title",
				children: a ? a(e.item) : t(e.item)
			}),
			o && /* @__PURE__ */ p(Rt, { status: o(e.item) })
		] });
		return c ? /* @__PURE__ */ p("button", {
			type: "button",
			className: "tenon-calendar-view__entry tenon-calendar-view__entry--button",
			onClick: () => c(e.item),
			children: n
		}) : /* @__PURE__ */ p("div", {
			className: "tenon-calendar-view__entry",
			children: n
		});
	};
	return /* @__PURE__ */ p("div", {
		className: _("tenon-calendar-view", `tenon-calendar-view--${d}`, v),
		...y,
		children: w.map((e) => {
			let [n, r] = e.split("-").map(Number), i = `${b}-${e}`;
			return /* @__PURE__ */ m("section", {
				className: "tenon-calendar-view__month",
				"aria-labelledby": i,
				"data-month": e,
				children: [/* @__PURE__ */ m(g, {
					id: i,
					className: "tenon-calendar-view__title",
					children: [
						en[r - 1],
						" ",
						n
					]
				}), /* @__PURE__ */ m("table", {
					className: "tenon-calendar-view__table",
					"aria-labelledby": i,
					children: [/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: $t.map((e) => /* @__PURE__ */ p("th", {
						scope: "col",
						abbr: e,
						children: e.slice(0, 3)
					}, e)) }) }), /* @__PURE__ */ p("tbody", { children: nn(n, r - 1).map((n) => /* @__PURE__ */ p("tr", { children: n.map((n) => {
						let r = n.slice(0, 7) !== e, i = r ? [] : S.get(n) ?? [];
						return /* @__PURE__ */ m("td", {
							"data-day": n,
							"aria-current": n === x && !r ? "date" : void 0,
							className: _("tenon-calendar-view__day", r && "tenon-calendar-view__day--outside", n === x && !r && "tenon-calendar-view__day--today"),
							children: [r && h === "blank" ? null : /* @__PURE__ */ p("time", {
								className: "tenon-calendar-view__date",
								dateTime: n,
								children: Number(n.slice(8))
							}), i.length > 0 && /* @__PURE__ */ p("ul", {
								className: "tenon-calendar-view__items",
								children: i.map((e) => /* @__PURE__ */ p("li", { children: T(e) }, t(e.item)))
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
function on(e, t, n = [], { sort: r, sortGroups: i, showEmpty: a = !1 } = {}) {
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
function sn({ items: e, getKey: t, groupBy: n, groups: r, sortGroups: i, sort: a, renderRow: o, getTitle: c, getMeta: l, getStatus: u, onOpen: d, showEmptyGroups: f = !1, emptyGroup: h, empty: g, groupTitleAs: v = "h2", className: y, ...b }) {
	let x = s(), S = on(e, n, r, {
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
				children: /* @__PURE__ */ p(Rt, { status: u(e) })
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
var cn = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }), ln = new Intl.Collator("en", {
	numeric: !0,
	sensitivity: "base"
}), un = (e) => e == null || e === "" || typeof e == "number" && Number.isNaN(e);
function dn(e, t) {
	if (e.value) return e.value(t);
	if (e.status) {
		let n = e.status(t);
		return n == null ? null : typeof n == "string" ? n : zt(n.label, "");
	}
	return null;
}
var fn = (e) => e.sortable ?? !!(e.value || e.status);
function pn(e, t, n) {
	let r = n && t.find((e) => e.key === n.key);
	if (!n || !r) return e;
	let i = n.dir === "ascending" ? 1 : -1;
	return e.map((e, t) => ({
		item: e,
		i: t,
		v: dn(r, e)
	})).sort((e, t) => {
		let n = un(e.v), r = un(t.v);
		return n || r ? n === r ? e.i - t.i : n ? 1 : -1 : (typeof e.v == "number" && typeof t.v == "number" ? e.v - t.v : ln.compare(String(e.v), String(t.v))) * i || e.i - t.i;
	}).map((e) => e.item);
}
function mn(e, t) {
	let n = e.summary;
	if (!n) return null;
	if (typeof n == "function") return n(t);
	if (n === "count") return t.length;
	let r = t.map((t) => dn(e, t)).filter((e) => typeof e == "number" && !Number.isNaN(e));
	if (!r.length) return null;
	let i = r.reduce((e, t) => e + t, 0);
	return n === "sum" ? i : i / r.length;
}
function hn({ items: e, getKey: t, columns: n, caption: r, defaultSort: i, sort: a, onSortChange: o, summary: s, summaryGroups: c, empty: l, blank: d = "–", maxHeight: f, className: h, style: g, ...v }) {
	let [y, b] = u(i ?? null), x = a === void 0 ? y : a, S = pn(e, n, x), C = (e) => {
		let t = x?.key === e.key ? x.dir === "ascending" ? "descending" : "ascending" : e.numeric ? "descending" : "ascending", n = {
			key: e.key,
			dir: t
		};
		a === void 0 && b(n), o?.(n);
	}, w = (e, t) => t == null || t === "" ? d : typeof t == "number" ? e.format ? e.format(t) : cn.format(t) : t, T = (e, t) => {
		if (e.render) return e.render(t);
		if (e.status) {
			let n = e.status(t);
			return n == null || n === "" ? d : /* @__PURE__ */ p(Rt, { status: n });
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
						children: fn(e) ? /* @__PURE__ */ m("button", {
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
						children: t.summary === "count" ? cn.format(e.items.length) : t.summary ? w(t, mn(t, e.items)) : null
					}, t.key))
				}, e.key)) })
			]
		})
	});
}
//#endregion
//#region src/components/TimelineView/timelineDates.ts
var gn = [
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
], _n = 864e5;
function vn(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
}
function yn(e, t) {
	return Math.round((vn(t).getTime() - vn(e).getTime()) / _n);
}
function bn(e, t) {
	let n = vn(e);
	return n.setDate(n.getDate() + t), Y(n);
}
function xn(e) {
	let [t, n, r] = e.split("-").map(Number), i = new Date(Date.UTC(t, n - 1, r));
	i.setUTCDate(i.getUTCDate() - (i.getUTCDay() + 6) % 7 + 3);
	let a = new Date(Date.UTC(i.getUTCFullYear(), 0, 4));
	return a.setUTCDate(a.getUTCDate() - (a.getUTCDay() + 6) % 7 + 3), 1 + Math.round((i.getTime() - a.getTime()) / (7 * _n));
}
function Sn({ dates: e = [], today: t, from: n, to: r, minDays: i = 56 }) {
	let a = t, o = t;
	for (let t of e) t < a && (a = t), t > o && (o = t);
	let s = n ?? bn(a, -3), c = r ?? bn(o, 4);
	!r && yn(s, c) + 1 < i && (c = bn(s, i - 1));
	let l = Math.max(1, yn(s, c) + 1), u = [], d = [], f = [];
	for (let e = 0; e < l; e += 1) {
		let t = bn(s, e), n = vn(t).getDay();
		t.endsWith("-01") && u.push({
			offset: e,
			label: `${gn[Number(t.slice(5, 7)) - 1]} ${t.slice(0, 4)}`
		}), n === 1 && d.push({
			offset: e,
			n: xn(t)
		}), n === 6 && f.push({
			offset: e,
			days: Math.min(2, l - e)
		});
	}
	let p = yn(s, t);
	return {
		start: s,
		end: bn(s, l - 1),
		days: l,
		months: u,
		weeks: d,
		weekends: f,
		today: p >= 0 && p < l ? p + .5 : null
	};
}
function Cn(e, t, n) {
	let r = (e) => yn(n.start, e), i = n.days - 1;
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
function wn(e, t, n) {
	let { start: r, end: i } = e;
	if (r && i && r > i && ([r, i] = [i, r]), t === "move") return {
		start: r && bn(r, n),
		end: i && bn(i, n)
	};
	let a = t === "start" ? r || i : i || r;
	if (!a) return {
		start: r,
		end: i
	};
	let o = bn(a, n);
	return t === "start" ? {
		start: i && o > i ? i : o,
		end: i
	} : {
		start: r,
		end: r && o < r ? r : o
	};
}
function Tn(e, t = !0) {
	let n = `${Number(e.slice(8, 10))} ${gn[Number(e.slice(5, 7)) - 1]}`;
	return t ? `${n} ${e.slice(0, 4)}` : n;
}
function En({ start: e, end: t }, n = !0) {
	if (e && t) {
		let [r, i] = e <= t ? [e, t] : [t, e];
		return `${Tn(r, n)} to ${Tn(i, n)}`;
	}
	return t ? `Ends ${Tn(t, n)}` : e ? `Starts ${Tn(e, n)}, no end date` : "No dates";
}
//#endregion
//#region src/components/TimelineView/timelineDrag.ts
var Dn = 400, On = 8, kn = 3, An = 3e3, jn = "tenon-timeline__mark--lifted", $ = /* @__PURE__ */ new WeakMap();
function Mn(e, t) {
	t.classList.add(jn);
	let n = wn(e.dates, "move", 0);
	return {
		target: e,
		mark: t,
		from: n,
		current: n,
		ghost: null,
		label: null
	};
}
function Nn(e) {
	let { target: t, mark: n, current: r } = e, i = Cn(r.start, r.end, t.scale);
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
		e.label.textContent = En(r, !1);
		let t = (i ? e.ghost : n).getBoundingClientRect();
		e.label.style.left = `${t.left + t.width / 2}px`, e.label.style.top = `${t.top}px`;
	}
}
function Pn(e, t) {
	let n = e.closest(".tenon-timeline")?.querySelector(".tenon-timeline__live");
	n && (n.textContent = t);
}
var Fn = (e, t) => e.start === t.start && e.end === t.end;
function In(e, t, n) {
	e.label?.remove();
	let r = t && !Fn(e.current, e.from), i = () => {
		e.ghost?.remove(), e.mark.classList.remove(jn);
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
	}, An);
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
function Ln(e, t) {
	if (e.button !== 0 || !e.isPrimary) return;
	let n = e.currentTarget, r = $.get(n);
	r && ($.delete(n), In(r, !1, "keyboard"));
	let i = e.target.closest("[data-drag]")?.dataset.drag ?? "move", { pointerId: a, clientX: o, clientY: s } = e, c = e.pointerType === "touch", l = !c, u = !1, d = null, f, p = (e) => e.preventDefault(), m = () => {
		d || (d = Mn(t, n), Nn(d));
	}, h = (e) => {
		if (e.pointerId !== a) return;
		let n = e.clientX - o;
		if (!l) {
			Math.hypot(n, e.clientY - s) > On && y(!1);
			return;
		}
		!u && Math.abs(n) < kn || (u = !0, e.preventDefault(), m(), d.current = wn(d.from, i, Math.round(n / t.dayWidth)), Nn(d));
	}, g = (e) => {
		e.pointerId === a && y(!0);
	}, _ = (e) => {
		e.pointerId === a && y(!1);
	}, v = (e) => {
		e.key === "Escape" && (e.preventDefault(), y(!1));
	};
	function y(e) {
		clearTimeout(f), window.removeEventListener("pointermove", h), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", _), window.removeEventListener("keydown", v, !0), window.removeEventListener("touchmove", p), window.removeEventListener("contextmenu", p, !0), d && In(d, e, "pointer");
	}
	if (window.addEventListener("pointermove", h), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", _), window.addEventListener("keydown", v, !0), c) f = setTimeout(() => {
		l = !0, window.addEventListener("touchmove", p, { passive: !1 }), window.addEventListener("contextmenu", p, !0), m();
	}, Dn);
	else try {
		n.setPointerCapture(a);
	} catch {}
}
function Rn(e, t) {
	let n = e.currentTarget, r = $.get(n), i = e.key === "ArrowLeft" ? -1 : +(e.key === "ArrowRight");
	i ? (e.preventDefault(), r || (r = Mn(t, n), $.set(n, r)), r.current = wn(r.current, e.shiftKey ? "end" : e.altKey ? "start" : "move", i), Nn(r), Pn(n, `${t.name}: ${En(r.current)}. Enter to keep, Escape to undo.`)) : r && (e.key === "Enter" || e.key === " ") ? (e.preventDefault(), $.delete(n), Pn(n, `${t.name}: ${Fn(r.current, r.from) ? "unchanged" : En(r.current)}.`), In(r, !0, "keyboard")) : r && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), $.delete(n), Pn(n, `${t.name}: put back, ${En(r.from)}.`), In(r, !1, "keyboard"));
}
function zn(e) {
	let t = $.get(e.currentTarget);
	t && ($.delete(e.currentTarget), Pn(t.mark, `${t.target.name}: put back, ${En(t.from)}.`), In(t, !1, "keyboard"));
}
//#endregion
//#region src/components/TimelineView/TimelineView.tsx
var Bn = (e) => tn(e)?.date ?? "", Vn = (e) => `tenon-timeline__chart-${((Math.round(e) - 1) % 10 + 10) % 10 + 1}`;
function Hn({ items: e, getKey: t, getStart: n, getEnd: r, groupBy: i, lanes: a, sortLanes: o, sort: s, getTitle: c, renderLabel: l, onOpen: u, getChart: d, collapsed: h, onLaneToggle: g, from: v, to: y, today: b, dayWidth: x = 28, minDays: S = 56, showEmptyLanes: C = !1, empty: w, laneTitleAs: T = "h2", label: E = "Timeline", onChangeDates: D, locked: O = !1, className: k, ...A }) {
	let j = !!D && !O, M = b ?? Y(/* @__PURE__ */ new Date()), N = on(e, i, a, {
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
		start: Bn(n?.(t)),
		end: Bn(r?.(t))
	});
	let F = Sn({
		dates: [...P.values()].flatMap((e) => [e.start, e.end]).filter(Boolean),
		today: M,
		from: v,
		to: y,
		minDays: S
	}), I = (e) => `${e * x}px`, L = I(F.days), R = new Set(h ?? []), ee = new Map((a ?? []).map((e) => [e.key, e])), te = (e, n, r) => {
		let { start: i, end: a } = P.get(e), o = Cn(i, a, F), s = c ? c(e) : t(e), f = o ? En({
			start: i,
			end: a
		}) : i || a ? "Outside the dates shown" : "No dates", h = d?.(e), g = Vn(h ?? r), v = zt(s, t(e)), y = j && o ? {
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
						onPointerDown: (e) => Ln(e, y),
						onKeyDown: (e) => Rn(e, y),
						onBlur: zn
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
											className: _("tenon-timeline__dot", Vn(n)),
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
var Un = 3, Wn = 4, Gn = (e) => Math.round(e * 10) / 10;
function Kn({ points: e, width: t = 150, height: n = 40, xMax: r, yMax: i, xScale: a = "linear", marks: o = [], dots: s = !0, label: c, className: l, ...u }) {
	let d = a === "sqrt" ? (e) => Math.sqrt(Math.max(0, e)) : (e) => e, f = d(r ?? Math.max(0, ...e.map((e) => e.x))) || 1, h = (i ?? Math.max(0, ...e.map((e) => e.y))) || 1, g = (e) => Gn(Un + (t - 6) * d(Math.min(e, r ?? e)) / f), v = (e) => Gn(n - Wn - (n - 8) * e / h);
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
				y1: Wn,
				y2: n - Wn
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
export { G as Alert, Ne as AppHeader, C as Badge, Qt as BoardView, Ke as BottomSheet, v as Button, ge as Calendar, an as CalendarView, x as Card, T as Column, D as ColumnAdd, E as ColumnEmpty, k as ColumnFilter, O as ColumnSort, _e as DateButton, bt as Disclosure, Ft as DragHandle, Le as Drawer, He as DrawerField, Ue as DrawerFieldRow, Ve as DrawerFields, Be as DrawerSection, Lt as DropLine, ve as Dropdown, yt as EditableText, P as Field, Ye as FilterBar, rt as FilterSearch, B as Input, y as LinkButton, sn as ListView, vt as Markdown, be as Menu, ee as Modal, te as ModalPane, Qe as OwnerFilter, ae as Pill, j as Progress, K as SegmentedControl, N as Select, Kn as Sparkline, W as Spinner, A as Stat, ue as StepSlider, se as Switch, hn as TableView, w as Tag, de as TagChip, fe as TagChipAdd, z as Textarea, Hn as TimelineView, Ae as Toaster, q as ToggleChip, ce as ToggleGroup, dt as Window, Mt as applySavedOrder, Pt as bindReorder, _ as cx, yn as daysBetween, It as dragHandleHTML, on as groupItems, gt as inlineNodes, xn as isoWeek, nn as monthWeeks, Wt as moveBoardItem, wn as moveDates, jt as reorderKeys, pn as sortItems, mn as summarize, Cn as timelineMark, Sn as timelineScale, Y as toIsoDate, De as toast, Fe as useDrawerTools, Nt as useReorder };
