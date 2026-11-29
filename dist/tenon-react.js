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
function b({ title: e, eyebrow: t, eyebrowEnd: n, lead: r, action: i, tags: a, meta: o, summary: s, body: c, footer: l, accent: u, elevation: m = "flat", draggable: h, dragging: _, interactive: v, selected: b, done: S, onDoneChange: C, doneLabel: w = "Done", onDismiss: T, dismissLabel: E = "Dismiss", dismissed: D, onRestore: O, restoreLabel: k = "Restore", as: A = "article", titleAs: j = "div", className: ee, style: M, children: N, ...P }) {
	let F = u ? {
		"--tenon-card-accent": u,
		...M
	} : M, I = D && O ? /* @__PURE__ */ f("button", {
		type: "button",
		className: "tenon-card__restore",
		onClick: (e) => {
			e.stopPropagation(), O();
		},
		children: k
	}) : !D && T ? /* @__PURE__ */ f("button", {
		type: "button",
		className: "tenon-card__dismiss",
		onClick: (e) => {
			e.stopPropagation(), T();
		},
		children: E
	}) : null, L = (t) => /* @__PURE__ */ p(d, { children: [
		r ? /* @__PURE__ */ f("span", {
			className: "tenon-card__lead",
			children: r
		}) : null,
		e ? /* @__PURE__ */ f(j, {
			className: "tenon-card__title",
			id: t,
			children: e
		}) : null,
		i ? /* @__PURE__ */ f("span", {
			className: "tenon-card__action",
			children: i
		}) : null,
		I
	] });
	return /* @__PURE__ */ p(A, {
		className: g("tenon-card", `tenon-card--${m}`, u && "tenon-card--accent", h && "tenon-card--draggable", _ && "tenon-card--dragging", v && "tenon-card--interactive", b && "tenon-card--selected", S && "tenon-card--done", D && "tenon-card--dismissed", ee),
		style: F,
		draggable: h,
		...P,
		children: [
			!D && (t || n) && /* @__PURE__ */ p("div", {
				className: "tenon-card__eyebrow",
				children: [t && typeof t == "object" && "__html" in t ? /* @__PURE__ */ f("span", { dangerouslySetInnerHTML: t }) : t, n ? /* @__PURE__ */ f("span", {
					className: "tenon-card__eyebrow-end",
					children: n
				}) : null]
			}),
			C && !D ? /* @__PURE__ */ f(x, {
				done: !!S,
				onDoneChange: C,
				label: w,
				hasTitle: !!e,
				children: (e) => L(e)
			}) : (r || e || i || I) && /* @__PURE__ */ f("div", {
				className: "tenon-card__head",
				children: L()
			}),
			!D && /* @__PURE__ */ p(d, { children: [
				y("tenon-card__summary", s),
				y("tenon-card__tags", a),
				y("tenon-card__meta", o),
				c ? /* @__PURE__ */ f("div", {
					className: "tenon-card__body",
					children: c
				}) : null,
				y("tenon-card__footer", l),
				N
			] })
		]
	});
}
function x({ done: e, onDoneChange: t, label: n, hasTitle: r, children: i }) {
	let a = o();
	return /* @__PURE__ */ p("div", {
		className: "tenon-card__head",
		children: [/* @__PURE__ */ f("input", {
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
function S({ count: e, label: t, max: n = 99, tone: r = "accent", className: i, ...a }) {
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
function C({ tone: e = "neutral", chart: t, dot: n = !1, className: r, children: i, style: a, ...o }) {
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
function w({ title: e, titleAs: t = "h2", titleAfter: n, hint: r, sort: i, count: a, action: o, filters: s, desc: c, footer: l, layout: u = "stack", tone: m = "default", muted: h, dashed: _, dropState: v, collapsible: y, open: b, collapseKey: x, className: S, bodyClassName: C, bodyProps: w, children: T, ...E }) {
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
function T({ boxed: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ f("div", {
		className: g("tenon-column-empty", e && "tenon-column-empty--boxed", t),
		...r,
		children: n
	});
}
function E({ className: e, type: t = "button", children: n, ...r }) {
	return /* @__PURE__ */ p("button", {
		type: t,
		className: g("tenon-column-add", e),
		...r,
		children: [/* @__PURE__ */ f("span", {
			className: "tenon-column-add__plus",
			"aria-hidden": "true",
			children: "+"
		}), n]
	});
}
//#endregion
//#region src/components/Column/ColumnSort.tsx
function D({ on: e, onChange: t, label: n, className: r, type: i = "button", onClick: a, ...o }) {
	return /* @__PURE__ */ f("button", {
		type: i,
		className: g("tenon-column-sort", e && "tenon-column-sort--on", r),
		"aria-pressed": e,
		"aria-label": e ? void 0 : n,
		onClick: (n) => {
			a?.(n), n.defaultPrevented || t(!e);
		},
		...o,
		children: e ? n : /* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			children: "⇅"
		})
	});
}
//#endregion
//#region src/components/Column/ColumnFilter.tsx
function O({ value: e, total: t, options: n, onChange: r, allLabel: i = "All", className: o, "aria-label": s = "Narrow this column", ...u }) {
	let [d, m] = l(!1), h = c(null), _ = c(!1), v = n.find((t) => t.value === e), y = v ? `${v.label} ${v.count}` : `${i} ${t}`, b = () => Array.from(h.current?.querySelectorAll("[role=menuitemradio]") ?? []), x = () => h.current?.querySelector(".tenon-column-filter__button");
	a(() => {
		if (!d) return;
		_.current && (_.current = !1, (b().find((e) => e.getAttribute("aria-checked") === "true") ?? b()[0])?.focus());
		let e = (e) => {
			h.current?.contains(e.target) || m(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [d]);
	let S = (e) => {
		if (e.key === "Escape" && d) {
			e.preventDefault(), e.stopPropagation(), m(!1), x()?.focus();
			return;
		}
		let t = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
		if (!t) return;
		if (e.preventDefault(), !d) {
			_.current = !0, m(!0);
			return;
		}
		let n = b();
		n[(n.indexOf(document.activeElement) + t + n.length) % n.length]?.focus();
	}, C = (e) => {
		d && !(e.relatedTarget instanceof Node && h.current?.contains(e.relatedTarget)) && m(!1);
	}, w = (t) => {
		m(!1), x()?.focus(), t !== e && r(t);
	}, T = (t, n, r) => /* @__PURE__ */ p("button", {
		type: "button",
		role: "menuitemradio",
		"aria-checked": t === e,
		"data-value": t ?? void 0,
		className: g("tenon-column-filter__item", t === e && "tenon-column-filter__item--on"),
		onClick: () => w(t),
		children: [/* @__PURE__ */ f("span", { children: n }), /* @__PURE__ */ f("span", {
			className: "tenon-column-filter__count",
			children: r
		})]
	}, t ?? "\0all");
	return /* @__PURE__ */ p("div", {
		ref: h,
		className: g("tenon-column-filter", d && "tenon-column-filter--open", o),
		onKeyDown: S,
		onBlur: C,
		...u,
		children: [/* @__PURE__ */ f("button", {
			type: "button",
			className: "tenon-column-filter__button",
			"aria-haspopup": "menu",
			"aria-expanded": d,
			"aria-label": `${s}: ${y}`,
			onClick: () => m(!d),
			children: y
		}), d && /* @__PURE__ */ p("div", {
			className: "tenon-column-filter__panel",
			role: "menu",
			"aria-label": s,
			children: [T(null, i, t), n.map((e) => T(e.value, e.label, e.count))]
		})]
	});
}
//#endregion
//#region src/components/Stat/Stat.tsx
function k({ eyebrow: e, value: t, caption: n, tone: r = "default", size: i = "default", className: a, ...o }) {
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
//#region src/components/Progress/Progress.tsx
function A({ value: e, max: t, label: n, tone: r = "success", className: i, "aria-label": a, ...s }) {
	let c = o(), l = Math.max(0, Math.min(e, t)), u = t > 0 ? l / t * 100 : 0, d = n === void 0 ? `${e}/${t}` : n;
	return /* @__PURE__ */ p("div", {
		className: g("tenon-progress", r !== "success" && `tenon-progress--${r}`, i),
		...s,
		children: [d !== null && d !== !1 ? /* @__PURE__ */ f("span", {
			id: c,
			className: "tenon-progress__label",
			children: d
		}) : null, /* @__PURE__ */ f("span", {
			className: "tenon-progress__bar",
			role: "progressbar",
			"aria-valuemin": 0,
			"aria-valuemax": t,
			"aria-valuenow": l,
			"aria-valuetext": `${e} of ${t}`,
			"aria-label": a,
			"aria-labelledby": a || d === null || d === !1 ? void 0 : c,
			children: /* @__PURE__ */ f("span", {
				className: "tenon-progress__fill",
				style: { width: `${u}%` }
			})
		})]
	});
}
//#endregion
//#region src/components/Select/Select.tsx
function j() {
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
var ee = n(function({ invalid: e, className: t, children: n, ...r }, i) {
	return /* @__PURE__ */ p("span", {
		className: g("tenon-select", e && "tenon-select--invalid", t),
		children: [/* @__PURE__ */ f("select", {
			ref: i,
			"aria-invalid": e ? !0 : void 0,
			className: "tenon-select__control",
			...r,
			children: n
		}), /* @__PURE__ */ f(j, {})]
	});
});
//#endregion
//#region src/components/Field/Field.tsx
function M({ label: e, hint: t, error: n, required: r, className: i, ...a }) {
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
				children: [/* @__PURE__ */ f("select", { ...h }), /* @__PURE__ */ f(j, {})]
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
var N = "a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex=\"-1\"])", P = [
	"text",
	"search",
	"url",
	"email",
	"tel",
	"password",
	"number",
	"date"
];
function F(e) {
	return e instanceof HTMLElement ? e instanceof HTMLTextAreaElement || e.isContentEditable ? !0 : e instanceof HTMLInputElement && P.includes((e.type || "text").toLowerCase()) : !1;
}
function I(e) {
	try {
		let t = JSON.parse(localStorage.getItem(e) || "null");
		if (t && t.w > 0 && t.h > 0) return t;
	} catch {}
	return null;
}
function L({ open: e, onClose: t, title: n, subtitle: r, headEnd: i, footer: s, size: l = "md", layout: u = "stack", resizable: d = !1, resizeKey: h, closeButton: v = !0, bare: y = !1, initialFocus: b = "box", onSubmit: x, className: S, children: C }) {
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
				D.current && n.contains(e.target) && F(e.target) && (e.preventDefault(), D.current());
				return;
			}
			if (e.key !== "Tab") return;
			let t = Array.from(n.querySelectorAll(N));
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
		let t = w.current, n = I(h);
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
var R = n(function({ autoGrow: e = !1, invalid: t, className: n, onChange: i, value: a, rows: o = 1, ...l }, u) {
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
}), z = n(function({ type: e = "text", invalid: t, size: n = "md", className: r, ...i }, a) {
	return /* @__PURE__ */ f("input", {
		ref: a,
		type: e,
		"aria-invalid": t ? !0 : void 0,
		className: g("tenon-input", n === "sm" && "tenon-input--sm", t && "tenon-input--invalid", r),
		...i
	});
}), B = [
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
], ne = 110, V = {
	sm: 20,
	md: 20,
	lg: 64
};
function H() {
	return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function re(e) {
	let t = e.trim().match(/^#([0-9a-f]{6})$/i);
	if (!t) return null;
	let n = parseInt(t[1], 16);
	return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255;
}
function ie(e, t) {
	let [n, r] = l({ theme: "auto" });
	return a(() => {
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
function U({ size: e = "md", label: t = "Working", variant: n = "orb", state: r = "solving", className: i, ...o }) {
	let s = c(null), u = ie(s, n === "orb"), [d, m] = l(0);
	return a(() => {
		if (n !== "glyph" || H()) return;
		let e = setInterval(() => m((e) => (e + 1) % B.length), ne);
		return () => clearInterval(e);
	}, [n]), /* @__PURE__ */ p("span", {
		ref: s,
		role: "status",
		"aria-label": t,
		className: g("tenon-spinner", `tenon-spinner--${e}`, n !== "ring" && `tenon-spinner--${n}`, i),
		...o,
		children: [n === "glyph" && /* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			children: B[d]
		}), n === "orb" && /* @__PURE__ */ f(h, {
			state: r,
			size: V[e],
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
function W({ tone: e = "neutral", dot: t = !1, caps: n = !1, className: r, children: i, ...a }) {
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
var ae = {
	neutral: "status",
	info: "status",
	success: "status",
	warning: "alert",
	error: "alert"
};
function oe({ tone: e = "neutral", title: t, actions: n, className: r, children: i, ...a }) {
	return /* @__PURE__ */ p("div", {
		role: ae[e],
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
var G = n(function({ checked: e, onChange: t, className: n, onClick: r, type: i = "button", ...a }, o) {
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
function K({ options: e, value: t, onChange: n, className: r, ...i }) {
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
function se({ options: e, value: t, onToggle: n, className: r, ...i }) {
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
function q({ pressed: e, className: t, type: n = "button", ...r }) {
	return /* @__PURE__ */ f("button", {
		type: n,
		"aria-pressed": e,
		className: g("tenon-toggle-chip", e && "tenon-toggle-chip--on", t),
		...r
	});
}
//#endregion
//#region src/components/StepSlider/StepSlider.tsx
var J = (e, t) => t < 2 ? "50%" : e === 0 ? "var(--step-inset)" : e === t - 1 ? "calc(100% - var(--step-inset))" : `${e / (t - 1) * 100}%`, Y = (e, t) => t < 2 ? "50%" : `${e / (t - 1) * 100}%`;
function ce({ steps: e, value: t, onChange: n, disabled: r = !1, selectOnNarrow: i = !1, className: a, ...o }) {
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
						width: y === 0 ? "0%" : `calc(${J(y, s)} + var(--step-cap))`
					}
				}),
				e.map((e, t) => /* @__PURE__ */ f("span", {
					className: "tenon-step-slider__tick",
					style: { left: Y(t, s) }
				}, e.value)),
				/* @__PURE__ */ f("div", {
					className: "tenon-step-slider__handle",
					style: {
						...w,
						left: J(y, s)
					}
				})
			]
		}), /* @__PURE__ */ f("div", {
			className: "tenon-step-slider__stops",
			children: e.map((e, t) => /* @__PURE__ */ f("span", {
				"data-i": t,
				className: g("tenon-step-slider__stop", t === y && "tenon-step-slider__stop--on"),
				style: {
					left: Y(t, s),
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
function le({ label: e, value: t = "", tone: n = "neutral", readOnly: r = !1, onCommit: i, className: o }) {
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
function ue({ onAdd: e, onRefuse: t, className: n }) {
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
var de = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
], fe = [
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
function pe(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
	return t ? new Date(Number(t[1]), Number(t[2]) - 1, Number(t[3])) : null;
}
function me({ value: e, onChange: t, today: n, bare: r = !1, className: i, ...a }) {
	let o = n ?? X(/* @__PURE__ */ new Date()), s = pe(e) ?? pe(o) ?? /* @__PURE__ */ new Date(), [c, u] = l(new Date(s.getFullYear(), s.getMonth(), 1)), d = c.getFullYear(), m = c.getMonth(), h = (new Date(d, m, 1).getDay() + 6) % 7, _ = new Date(d, m + 1, 0).getDate(), v = (e) => u(new Date(d, m + e, 1));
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
						fe[m],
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
					de.map((e) => /* @__PURE__ */ f("span", {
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
function he({ empty: e = !1, open: t = !1, className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ f("button", {
		type: r,
		"aria-expanded": t,
		className: g("tenon-date-button", e && "tenon-date-button--empty", n),
		...i
	});
}
//#endregion
//#region src/components/Dropdown/Dropdown.tsx
function ge({ options: e, value: t, onChange: n, disabled: r = !1, className: i, "aria-label": o, ...s }) {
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
var _e = t(() => {});
function ve({ trigger: e, triggerLabel: t, triggerVariant: n = "secondary", triggerSize: r = "md", align: i = "start", disabled: o = !1, className: s, children: u, ...d }) {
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
		}), m && !o && /* @__PURE__ */ f(_e.Provider, {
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
function ye({ onSelect: e, onClick: t, className: n, children: r, ...a }) {
	let o = i(_e);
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
function be({ label: e, className: t, ...n }) {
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
ve.Item = ye, ve.Divider = be;
//#endregion
//#region src/components/Toast/Toast.tsx
var Z = [], xe = 1, Se = /* @__PURE__ */ new Set(), Ce = () => {
	for (let e of Se) e();
}, we = (e) => {
	Z = e, Ce();
};
function Te(e, { tone: t = "default", duration: n = 4e3 } = {}) {
	let r = xe++;
	we([...Z, {
		id: r,
		text: e,
		tone: t,
		leaving: !1
	}]);
	let i = () => {
		Z.some((e) => e.id === r && !e.leaving) && (we(Z.map((e) => e.id === r ? {
			...e,
			leaving: !0
		} : e)), setTimeout(() => we(Z.filter((e) => e.id !== r)), 150));
	};
	return setTimeout(i, n), i;
}
var Ee = (e) => (Se.add(e), () => {
	Se.delete(e);
}), De = () => Z;
function Oe({ className: e, ...t }) {
	let n = u(Ee, De, De);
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
var ke = "/auth/logout", Ae = ({ tab: e, className: t, current: n, children: r }) => /* @__PURE__ */ f("a", {
	href: e.to,
	className: t,
	"aria-current": n ? "page" : void 0,
	children: r
});
function je({ brand: e, tabs: t, renderLink: n = Ae, search: r, actions: i, signOut: a, className: o }) {
	let s = a ? typeof a == "object" && a.action || ke : null;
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
var Me = t(void 0), Ne = () => i(Me), Pe = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex=\"-1\"])";
function Fe({ open: e, title: t, onClose: n, actions: r, children: i, returnFocus: s, className: u }) {
	let h = c(null), v = c(null), y = o(), [b, x] = l(null), S = c(n);
	S.current = n;
	let C = c(s);
	return C.current = s, a(() => {
		if (!e) return;
		v.current = document.activeElement;
		let t = document.documentElement, n = t.style.overflow;
		t.style.overflow = "hidden", h.current?.focus();
		let r = () => {
			let e = Array.from(h.current?.querySelectorAll(Pe) ?? []).filter((e) => !e.closest("[inert]")), t = e.filter((e) => e.getClientRects().length > 0);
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
		}), /* @__PURE__ */ f(Me.Provider, {
			value: b,
			children: /* @__PURE__ */ f("div", {
				className: "tenon-drawer__body",
				children: i
			})
		})]
	})] }), document.body) : null;
}
//#endregion
//#region src/components/BottomSheet/BottomSheet.tsx
var Ie = (e) => {
	let t = e.currentTarget, n = t.parentElement;
	t.dataset.swipeFrom = n && n.scrollTop > 0 ? "" : String(e.touches[0].clientY), t.dataset.swipeBy = "0";
}, Le = (e) => {
	let t = e.currentTarget;
	t.dataset.swipeFrom && (t.dataset.swipeBy = String(e.touches[0].clientY - Number(t.dataset.swipeFrom)));
};
function Re({ open: e, onClose: t, title: n, subtitle: r, footer: i, className: a, children: o }) {
	return /* @__PURE__ */ f(L, {
		open: e,
		onClose: t,
		title: n,
		subtitle: r,
		footer: i,
		size: "sm",
		className: g("tenon-bottom-sheet", a),
		children: /* @__PURE__ */ f("div", {
			className: "tenon-bottom-sheet__inner",
			onTouchStart: Ie,
			onTouchMove: Le,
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
var ze = (e, t) => t > 0 ? `${e}, ${t} ${t === 1 ? "filter" : "filters"} on` : e;
function Be({ label: e, done: t, count: n, onClearAll: r, clearLabel: i, children: a }) {
	let [o, s] = l(!1);
	return /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ p(_, {
		className: "tenon-filter-bar__sheet-button",
		"aria-haspopup": "dialog",
		"aria-label": ze(e, n),
		onClick: () => s(!0),
		children: [e, /* @__PURE__ */ f(S, {
			count: n,
			"aria-hidden": "true"
		})]
	}), /* @__PURE__ */ f(Re, {
		open: o,
		onClose: () => s(!1),
		title: e,
		footer: /* @__PURE__ */ p(d, { children: [n > 0 && r && /* @__PURE__ */ p(_, {
			variant: "ghost",
			"aria-label": ze(i, n),
			onClick: r,
			children: [i, /* @__PURE__ */ f(S, {
				count: n,
				tone: "neutral",
				"aria-hidden": "true"
			})]
		}), /* @__PURE__ */ f(_, {
			onClick: () => s(!1),
			children: t
		})] }),
		children: /* @__PURE__ */ f("div", {
			className: "tenon-filter-bar__sheet",
			children: a
		})
	})] });
}
var Q = (e) => e != null && e !== !1;
function Ve({ left: e, center: t, search: n, right: r, top: i, sticky: a = !0, activeCount: o = 0, onClearAll: s, clearLabel: c = "Clear all", narrowStart: l, narrowEnd: u, sheet: d, sheetLabel: m = "Filters", doneLabel: h = "Done", className: v, style: y, "aria-label": b, ...x }) {
	let C = Q(l) || Q(u) || Q(d), w = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : i, T = o > 0 && s ? /* @__PURE__ */ p(_, {
		variant: "ghost",
		className: "tenon-filter-bar__clear",
		"aria-label": ze(c, o),
		onClick: s,
		children: [c, /* @__PURE__ */ f(S, {
			count: o,
			tone: "neutral",
			"aria-hidden": "true"
		})]
	}) : null;
	return /* @__PURE__ */ p("div", {
		role: "search",
		"aria-label": b,
		className: g("tenon-filter-bar", !a && "tenon-filter-bar--static", C && "tenon-filter-bar--collapses", v),
		style: w === void 0 ? y : {
			...y,
			top: w
		},
		...x,
		children: [
			/* @__PURE__ */ f("div", {
				className: "tenon-filter-bar__left",
				children: e
			}),
			Q(t) && /* @__PURE__ */ f("div", {
				className: "tenon-filter-bar__center",
				children: t
			}),
			(T || Q(n) || Q(r)) && /* @__PURE__ */ p("div", {
				className: "tenon-filter-bar__right",
				children: [
					T,
					Q(n) && /* @__PURE__ */ f("div", {
						className: "tenon-filter-bar__search",
						children: n
					}),
					r
				]
			}),
			Q(l) && /* @__PURE__ */ f("div", {
				className: "tenon-filter-bar__narrow-start",
				children: l
			}),
			Q(d) && /* @__PURE__ */ f(Be, {
				label: m,
				done: h,
				count: o,
				onClearAll: s,
				clearLabel: c,
				children: d
			}),
			Q(u) && /* @__PURE__ */ f("div", {
				className: "tenon-filter-bar__narrow-end",
				children: u
			})
		]
	});
}
//#endregion
//#region src/components/FilterBar/OwnerFilter.tsx
function He(e) {
	if (e.avatar) return /* @__PURE__ */ f("span", {
		className: "tenon-owner-filter__face",
		"aria-hidden": "true",
		children: e.avatar
	});
	if (e.initial) return /* @__PURE__ */ f("span", {
		className: "tenon-owner-filter__face tenon-owner-filter__face--initial",
		"aria-hidden": "true",
		children: e.initial
	});
}
function Ue(e, t, n, r, i) {
	let a = e.me ? e.owners.find((t) => t.key === e.me) : void 0, o = [{
		value: "",
		label: t,
		count: e.total
	}];
	a && o.push({
		value: a.key,
		label: n,
		face: He(a),
		count: a.count
	});
	for (let t of e.owners) t !== a && o.push({
		value: t.key,
		label: t.label,
		face: He(t),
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
function We(e) {
	let { value: t, onChange: n, unassignedValue: r = "none", everyoneLabel: i = "Everyone", meLabel: a = "Me", unassignedLabel: o = "Unassigned", form: s = "auto", segmentedMax: c = 4, "aria-label": l = "Owner", className: u } = e, d = Ue(e, i, a, o, r);
	return s === "segmented" || s === "auto" && d.length <= c ? /* @__PURE__ */ f(K, {
		"aria-label": l,
		className: g("tenon-owner-filter", u),
		value: t,
		onChange: n,
		options: d.map((e) => ({
			value: e.value,
			label: /* @__PURE__ */ p("span", {
				className: "tenon-owner-filter__choice",
				children: [
					e.face,
					/* @__PURE__ */ f("span", { children: e.label }),
					e.count !== void 0 && /* @__PURE__ */ f("span", {
						className: "tenon-owner-filter__count",
						children: e.count
					})
				]
			})
		}))
	}) : /* @__PURE__ */ f(ge, {
		"aria-label": l,
		className: g("tenon-owner-filter", "tenon-owner-filter--dropdown", u),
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
var Ge = ".tenon-filter-search";
function Ke({ className: e }) {
	return /* @__PURE__ */ f("svg", {
		className: e,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		focusable: "false",
		children: /* @__PURE__ */ f("path", { d: "M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" })
	});
}
var qe = (e) => {
	let t = e.currentTarget.closest(Ge);
	t?.setAttribute("data-open", ""), t?.querySelector("input")?.focus();
}, Je = (e, t) => {
	let n = e.closest(Ge);
	t(""), n?.removeAttribute("data-open"), n?.querySelector(".tenon-filter-search__open")?.focus();
};
function Ye({ value: e, onChange: t, cancelLabel: n = "Cancel", "aria-label": r, className: i, placeholder: a, onKeyDown: o, ...s }) {
	return /* @__PURE__ */ p("div", {
		className: g("tenon-filter-search", e && "tenon-filter-search--active", i),
		children: [
			/* @__PURE__ */ p("span", {
				className: "tenon-filter-search__field",
				children: [/* @__PURE__ */ f(Ke, { className: "tenon-filter-search__icon" }), /* @__PURE__ */ f(z, {
					type: "search",
					size: "sm",
					className: "tenon-filter-search__input",
					"aria-label": r,
					placeholder: a,
					value: e,
					onChange: (e) => t(e.target.value),
					onKeyDown: (e) => {
						o?.(e), e.key === "Escape" && e.currentTarget.closest(Ge)?.hasAttribute("data-open") && (e.preventDefault(), Je(e.currentTarget, t));
					},
					...s
				})]
			}),
			/* @__PURE__ */ f(_, {
				iconOnly: !0,
				className: "tenon-filter-search__open",
				"aria-label": e ? `${r}, searching for ${e}` : r,
				onClick: qe,
				children: /* @__PURE__ */ f(Ke, { className: "tenon-filter-search__glyph" })
			}),
			/* @__PURE__ */ f(_, {
				variant: "ghost",
				className: "tenon-filter-search__cancel",
				onClick: (e) => Je(e.currentTarget, t),
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/Window/Window.tsx
var Xe = 24, Ze = 260, Qe = "cubic-bezier(0.4, 0, 0.2, 1)", $e = [
	"left",
	"top",
	"width",
	"height"
].map((e) => `${e} ${Ze}ms ${Qe}`).join(", "), et = [
	"n",
	"s",
	"e",
	"w",
	"ne",
	"nw",
	"se",
	"sw"
], tt = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function nt(e) {
	let t = c(e);
	return t.current = e, t;
}
function rt({ open: e, onClose: t, title: n, subtitle: i, headEnd: u, footer: d, rect: h, onRectLive: v, onRectChange: y, growFrom: b, zIndex: x, active: S = !0, peeked: C = !1, onFocus: w, closeButton: T = !0, bare: E = !1, minWidth: D = 420, maxWidth: O = 800, minHeight: k = 320, className: A, children: j, ...ee }) {
	let M = c(null), N = o(), [P, F] = l(null), [I, L] = l(!1), [te, R] = l(!1), [z, B] = l(!1), ne = c(null), V = nt(t), H = nt(v), re = nt(y), ie = nt(w), U = nt(S), W = nt(b), ae = nt(te), oe = c({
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
	e && (oe.current = {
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
	let G = oe.current, K = c({
		minWidth: D,
		maxWidth: O,
		minHeight: k
	});
	K.current = {
		minWidth: D,
		maxWidth: O,
		minHeight: k
	};
	let se = r((e) => {
		let t = K.current, n = Math.max(t.minWidth, Math.min(t.maxWidth, e.width)), r = Math.max(t.minHeight, e.height);
		return {
			width: n,
			height: Math.min(r, window.innerHeight - Xe),
			x: Math.max(-n + 120, Math.min(e.x, window.innerWidth - 120)),
			y: Math.max(38, Math.min(e.y, window.innerHeight - 60))
		};
	}, []);
	if (a(() => {
		ae.current || F(null);
	}, [h]), e && !ne.current) {
		let e = Math.min(O, window.innerWidth - 48), t = Math.min(680, window.innerHeight - 48 - 40);
		ne.current = {
			x: Math.round((window.innerWidth - e) / 2),
			y: Math.round((window.innerHeight - t) / 2) + 12,
			width: e,
			height: t
		};
	}
	a(() => {
		if (!e) {
			L(!1);
			return;
		}
		let t = requestAnimationFrame(() => L(!0));
		return () => cancelAnimationFrame(t);
	}, [e]), s(() => {
		let t = M.current, n = W.current;
		if (!e || !t || !n || tt()) return;
		let r = t.getBoundingClientRect();
		r.width && r.height && t.animate([{
			transform: `translate(${n.left - r.left}px,${n.top - r.top}px) scale(${n.width / r.width},${n.height / r.height})`,
			opacity: .5
		}, {
			transform: "translate(0,0) scale(1,1)",
			opacity: 1
		}], {
			duration: Ze,
			easing: Qe,
			fill: "both"
		});
	}, [e]);
	let [q, J] = l(e);
	e !== q && (J(e), B(!e && !!W.current && !tt())), s(() => {
		let e = M.current, t = W.current;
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
			duration: Ze,
			easing: Qe,
			fill: "both"
		});
		a.onfinish = i, a.oncancel = i;
		let o = setTimeout(i, 410);
		return () => clearTimeout(o);
	}, [z]), a(() => {
		!e && !z && (ne.current = null);
	}, [e, z]), a(() => {
		if (!e) return;
		let t = (e) => {
			e.key === "Escape" && U.current && (e.target?.closest?.("[data-tenon-editing]") || (e.stopPropagation(), V.current()));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]), a(() => {
		let t = M.current;
		e && t && !t.contains(document.activeElement) && t.focus({ preventScroll: !0 });
	}, [e]);
	let Y = P ?? G.rect ?? ne.current ?? {
		x: 0,
		y: 0,
		width: D,
		height: k
	}, ce = nt(Y), le = (e, t) => {
		t.preventDefault();
		let n = {
			x: t.clientX,
			y: t.clientY,
			rect: { ...ce.current }
		};
		R(!0);
		let r = n.rect, i = K.current, a = (t) => {
			let a = t.clientX - n.x, o = t.clientY - n.y, s = n.rect, c;
			if (e === "move") c = se({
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
				c = se(c);
			}
			r = c, F(c), H.current?.(c);
		}, o = () => {
			window.removeEventListener("pointermove", a), window.removeEventListener("pointerup", o), r !== n.rect && re.current?.(r), requestAnimationFrame(() => R(!1));
		};
		window.addEventListener("pointermove", a), window.addEventListener("pointerup", o);
	};
	return !e && !z ? null : m(/* @__PURE__ */ f("div", {
		className: "tenon-window-layer",
		style: { zIndex: x },
		children: /* @__PURE__ */ p("div", {
			ref: M,
			role: "dialog",
			"aria-labelledby": N,
			tabIndex: -1,
			className: g("tenon-window", C && "tenon-window--peeked", G.className),
			style: {
				left: Y.x,
				top: Y.y,
				width: Y.width,
				height: Y.height,
				transition: te || !I ? "none" : $e
			},
			onPointerDownCapture: () => ie.current?.(),
			...G.rest,
			children: [
				/* @__PURE__ */ p("div", {
					className: "tenon-modal__head tenon-window__head",
					onPointerDown: (e) => {
						e.target.closest("button,a,input,textarea,[contenteditable=\"true\"]") || le("move", e);
					},
					children: [
						/* @__PURE__ */ p("div", {
							className: "tenon-modal__titles",
							children: [/* @__PURE__ */ f("h2", {
								id: N,
								className: "tenon-modal__title",
								children: G.title
							}), G.subtitle && /* @__PURE__ */ f("div", {
								className: "tenon-modal__subtitle",
								children: G.subtitle
							})]
						}),
						G.headEnd,
						T && /* @__PURE__ */ f(_, {
							variant: "ghost",
							size: "sm",
							iconOnly: !0,
							"aria-label": "Close",
							onClick: () => V.current(),
							children: "×"
						})
					]
				}),
				/* @__PURE__ */ f("div", {
					className: g("tenon-modal__body", G.bare && "tenon-modal__body--bare"),
					children: G.children
				}),
				G.footer && /* @__PURE__ */ f("div", {
					className: g("tenon-modal__footer", G.bare && "tenon-modal__footer--bare"),
					children: G.footer
				}),
				et.map((e) => /* @__PURE__ */ f("div", {
					className: g("tenon-window__grip", `tenon-window__grip--${e}`),
					"data-edge": e,
					onPointerDown: (t) => le(e, t)
				}, e))
			]
		})
	}), document.body);
}
//#endregion
//#region src/components/Markdown/Markdown.tsx
var it = /\[([^[\]\n]+)\]\(([^()\s]+)\)|(https?:\/\/[^\s<>"')\]]+)|\[([^[\]\n]+)\]/g, at = [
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
function ot(e, t) {
	for (let { re: n, tag: r, lead: i } of at) {
		let a = n.exec(e);
		if (!a) continue;
		let o = i ? a[1] : "", s = i ? a[2] : a[1], c = r;
		return [
			...ot(e.slice(0, a.index) + o, `${t}a`),
			/* @__PURE__ */ f(c, { children: ot(s, `${t}i`) }, `${t}m`),
			...ot(e.slice(a.index + a[0].length), `${t}z`)
		];
	}
	return e ? [e] : [];
}
function st(e, t) {
	let n = [], r = 0;
	for (let i of e.matchAll(it)) {
		let [a, o, s, c] = i;
		if (n.push(...ot(e.slice(r, i.index), `${t}t${r}`)), s !== void 0) n.push(/* @__PURE__ */ f("a", {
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
	return n.push(...ot(e.slice(r), `${t}e`)), n;
}
function ct(e) {
	return e.split(/(`[^`]+`)/).flatMap((e, t) => t % 2 ? [/* @__PURE__ */ f("code", { children: e.slice(1, -1) }, `c${t}`)] : st(e, `p${t}`));
}
function lt(e) {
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
function ut({ children: t, inline: n = !1, className: r }) {
	return n ? /* @__PURE__ */ f("span", {
		className: g("tenon-markdown", r),
		children: ct(t)
	}) : /* @__PURE__ */ f("div", {
		className: g("tenon-markdown", r),
		children: lt(String(t)).map((t, n) => {
			if (t.kind === "code") return /* @__PURE__ */ f("pre", { children: /* @__PURE__ */ f("code", { children: t.text }) }, n);
			if (t.kind === "h") return /* @__PURE__ */ f("p", {
				className: "tenon-markdown__heading",
				children: ct(t.text)
			}, n);
			if (t.kind === "list") {
				let e = t.ordered ? "ol" : "ul";
				return /* @__PURE__ */ f(e, { children: t.items.map((e, t) => /* @__PURE__ */ f("li", { children: ct(e) }, t)) }, n);
			}
			return /* @__PURE__ */ f("p", { children: t.lines.map((t, n) => /* @__PURE__ */ p(e, { children: [n > 0 && /* @__PURE__ */ f("br", {}), ct(t)] }, n)) }, n);
		})
	});
}
//#endregion
//#region src/components/EditableText/EditableText.tsx
function dt({ value: e, onCommit: t, hint: n = "Double-click to rename", className: r }) {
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
function ft({ summary: e, open: t, defaultOpen: n = !1, onOpenChange: r, className: i, children: a }) {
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
var pt = "data-tenon-reorder", mt = "data-tenon-drop", ht = "data-tenon-dragging", gt = "data-tenon-axis", _t = "data-tenon-grip", vt = (e, t) => e === t || !!e && !!t && e.key === t.key && e.after === t.after;
function yt(e, t, n, r) {
	let i = e.getBoundingClientRect();
	return r === "x" ? t > i.left + i.width / 2 : n > i.top + i.height / 2;
}
function bt(e, t, n) {
	if (!n.after) return n.key;
	let r = e.filter((e) => e !== t), i = r.indexOf(n.key);
	return i + 1 < r.length ? r[i + 1] : null;
}
function xt(e, t, n) {
	let r = e.dataTransfer;
	if (r && (r.effectAllowed = "move", r.setData("text/plain", t), n)) {
		let t = n.getBoundingClientRect();
		r.setDragImage(n, e.clientX - t.left, e.clientY - t.top);
	}
}
var St = (e) => {
	setTimeout(e, 0);
};
function $(e) {
	e.preventDefault(), e.stopPropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "move");
}
//#endregion
//#region src/components/Reorder/useReorder.ts
function Ct(e, t, n) {
	let r = e.filter((e) => e !== t), i = n == null ? r.length : Math.max(0, r.indexOf(n));
	return r.splice(i, 0, t), r;
}
function wt(e, t, n) {
	if (!n.length) return e;
	let r = new Map(n.map((e, t) => [e, t]));
	return e.map((e, i) => ({
		item: e,
		r: r.get(t(e)) ?? n.length + i
	})).sort((e, t) => e.r - t.r).map((e) => e.item);
}
function Tt({ keys: e, onMove: t, axis: n = "y" }) {
	let [r, i] = l(null), [a, o] = l(null), s = c(null), u = c(null), d = (e) => {
		vt(u.current, e) || (u.current = e, o(e));
	}, f = () => {
		s.current = null, u.current = null, i(null), o(null);
	}, p = () => {
		let n = s.current, r = u.current;
		n && r && r.key !== n && t(n, bt(e, n, r)), f();
	}, m = (e) => yt(e.currentTarget, e.clientX, e.clientY, n);
	return {
		item: (e) => {
			let t = r && r !== e && a && a.key === e ? a.after ? "after" : "before" : null;
			return {
				dragging: r === e,
				drop: t,
				handleProps: {
					draggable: !0,
					onDragStart: (t) => {
						t.stopPropagation(), xt(t, e, t.currentTarget.closest("[data-tenon-reorder]")), s.current = e, St(() => {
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
function Et(e, t) {
	let { onMove: n, axis: r = "y", grip: i = `[${_t}]`, item: a = `[${pt}]`, keyOf: o = (e) => e.getAttribute("data-tenon-reorder") ?? "" } = t;
	e.setAttribute(gt, r);
	let s = null, c = null, l = (t) => {
		let n = t instanceof Element ? t.closest(a) : null;
		for (; n && n.parentElement?.closest("[data-tenon-axis]") !== e;) n = n.parentElement?.closest(a) ?? null;
		return n;
	}, u = () => Array.from(e.querySelectorAll(a)).filter((t) => t.parentElement?.closest(`[${gt}]`) === e).map(o), d = (e) => {
		vt(c, e) && c?.el === e?.el || (c?.el.removeAttribute(mt), c = e, e && e.el.setAttribute(mt, e.after ? "after" : "before"));
	}, f = () => {
		s?.el.removeAttribute(ht), d(null), s = null;
	}, p = (t) => {
		let n = t.target instanceof Element ? t.target.closest(i) : null;
		n && e.contains(n) && l(n) && (n.draggable = !0);
	}, m = (e) => {
		let t = e.target instanceof Element ? e.target.closest(i) : null, n = t && l(t);
		if (!n) return;
		e.stopPropagation();
		let r = o(n);
		xt(e, r, n);
		let a = {
			key: r,
			el: n
		};
		s = a, e.target.addEventListener("dragend", f, { once: !0 }), St(() => {
			s === a && n.setAttribute(ht, "");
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
			after: yt(t, e.clientX, e.clientY, r)
		});
	}, g = (e) => {
		if (!s) return;
		$(e);
		let t = l(e.target);
		t && o(t) !== s.key && d({
			key: o(t),
			el: t,
			after: yt(t, e.clientX, e.clientY, r)
		});
		let i = s.key, a = c, p = u();
		f(), a && a.key !== i && n(i, bt(p, i, a));
	}, _ = (e) => {
		s && $(e);
	};
	return e.addEventListener("pointerdown", p), e.addEventListener("dragstart", m), e.addEventListener("dragenter", _), e.addEventListener("dragover", h), e.addEventListener("drop", g), e.addEventListener("dragend", f), () => {
		f(), e.removeAttribute(gt), e.removeEventListener("pointerdown", p), e.removeEventListener("dragstart", m), e.removeEventListener("dragenter", _), e.removeEventListener("dragover", h), e.removeEventListener("drop", g), e.removeEventListener("dragend", f);
	};
}
//#endregion
//#region src/components/Reorder/DragHandle.tsx
function Dt({ className: e, ...t }) {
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
function Ot(e) {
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
function kt({ className: e, ...t }) {
	return /* @__PURE__ */ f("div", {
		className: g("tenon-dropline", e),
		"aria-hidden": "true",
		...t
	});
}
//#endregion
//#region src/components/ViewStatus/ViewStatus.tsx
function At({ status: e }) {
	return e == null || e === "" ? null : typeof e == "string" ? /* @__PURE__ */ f(W, { children: e }) : /* @__PURE__ */ f(W, {
		tone: e.tone,
		children: e.label
	});
}
function jt(e, t) {
	return typeof e == "string" || typeof e == "number" ? String(e) : t;
}
//#endregion
//#region src/components/BoardView/boardState.ts
function Mt(e, t, n, r) {
	let i = [];
	for (let a of e) r(a) === t && i.push(n(a));
	return i;
}
function Nt(e, t, n, r, i) {
	if (!t.settled) return !0;
	let a = n.find((t) => r(t) === e);
	if (a === void 0 || i(a) !== t.was) return !1;
	if (t.to !== t.was) return !0;
	let o = Mt(n, t.was, r, i);
	return o.length === t.order.length && o.every((e, n) => e === t.order[n]);
}
function Pt(e, t) {
	return (n) => {
		n ? e.set(t, n) : e.delete(t);
	};
}
//#endregion
//#region src/components/BoardView/BoardView.tsx
function Ft(e, t, n, r, i) {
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
function It(e, t, n, r, i) {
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
function Lt(e, t, n) {
	let r = 0;
	return e.querySelectorAll(":scope > [data-tenon-board-item]").forEach((e) => {
		if (e.dataset.tenonBoardItem === n) return;
		let i = e.getBoundingClientRect();
		t > i.top + i.height / 2 && (r += 1);
	}), r;
}
var Rt = "a[href], button, input, select, textarea, summary, iframe, [contenteditable=\"\"], [contenteditable=\"true\"], [tabindex]", zt = "a[href], button, [role=\"button\"], [role=\"link\"]", Bt = (e) => !!e && typeof e.then == "function", Vt = (e) => {
	let t = e?.closest?.("[data-board-column]");
	return !!t && t.tagName === "DETAILS" && !t.open;
};
function Ht({ columns: e, items: t, getKey: n, getColumn: r, onMove: i, canDrop: u, renderCard: m, getTitle: h, getMeta: _, getStatus: v, onOpen: y, reorder: x = !0, locked: S = !1, columnTitleAs: C = "h2", columnTabs: E = !1, className: D, onScroll: O, ...k }) {
	let A = o(), j = c(null), ee = c(null), [M, N] = l(0), [P, F] = l(null), [I, L] = l(null), [te, R] = l(() => /* @__PURE__ */ new Map()), [z, B] = l(null), [ne, V] = l(""), H = c(null), re = c(null), ie = c(/* @__PURE__ */ new Map()), U = c(null), W = [], ae = /* @__PURE__ */ new Map();
	te.forEach((e, i) => {
		Nt(i, e, t, n, r) ? ae.set(i, e) : W.push(i);
	});
	let oe = (e) => ae.get(e)?.settled === !1, G = new Map(ae);
	z && G.set(z.key, z);
	let K = Ft(e, t, n, r, G), se = new Map(t.map((e) => [n(e), e])), q = (e) => {
		let t = se.get(e);
		return t && h ? jt(h(t), e) : e;
	}, J = (t) => jt(e.find((e) => e.key === t)?.label, t), Y = (e, t) => (K.get(e) ?? []).filter((e) => n(e) !== t), ce = (e, t, n) => {
		let r = se.get(e);
		return !!r && (!u || n === t || u(r, n, t));
	}, le = W.join("\0");
	a(() => {
		le && R((e) => {
			let i = [...e].filter(([e, i]) => Nt(e, i, t, n, r));
			return i.length === e.size ? e : new Map(i);
		});
	}, [le]);
	let ue = !S || !!y, de = [...K].map(([e, t]) => `${e}:${t.map(n).join(",")}`).join("|");
	a(() => {
		ue && ie.current.forEach((e) => {
			let t = e.firstElementChild;
			t instanceof HTMLElement && t.matches(Rt) && t.getAttribute("tabindex") !== "-1" && t.setAttribute("tabindex", "-1");
		});
	}, [de, ue]), s(() => {
		let e = U.current;
		if (!e) return;
		let t = ie.current.get(e.key);
		if (!t || !t.isConnected) return;
		let n = e.inner == null ? t : t.querySelectorAll(Rt)[e.inner] ?? t;
		document.activeElement !== n && n.focus(), U.current = null;
	});
	let fe = (e) => {
		let t = re.current;
		t === e || t && e && t.column === e.column && t.index === e.index && t.allowed === e.allowed || (re.current = e, L(e));
	}, X = () => {
		H.current = null, re.current = null, F(null), L(null);
	}, pe = (e, a, o, s, c) => {
		let l = se.get(e);
		if (!l) return;
		let u = Y(o, e), d = Math.max(0, Math.min(s, u.length)), f = (K.get(a) ?? []).findIndex((t) => n(t) === e);
		if (o === a && d === f) {
			c === "keyboard" && V(`${q(e)} stayed in ${J(a)}.`);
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
			c === "keyboard" && (U.current = { key: e }), V(`${q(e)} stayed in ${J(a)}.`);
			return;
		}
		let h = r(l), g = {
			to: o,
			index: d,
			settled: !Bt(m),
			via: c,
			was: h,
			order: Mt(t, h, n, r)
		};
		if (R((t) => new Map(t).set(e, g)), c === "keyboard" && (U.current = { key: e }), !Bt(m)) {
			V(`${q(e)} moved to ${J(o)}.`);
			return;
		}
		V(`${q(e)} dropped on ${J(o)}, waiting.`);
		let _ = (t) => {
			R((n) => {
				if (n.get(e) !== g) return n;
				let r = new Map(n);
				return t ? r.set(e, {
					...g,
					settled: !0
				}) : r.delete(e), r;
			}), c === "keyboard" && (U.current = { key: e }), V(t ? `${q(e)} moved to ${J(o)}.` : `${q(e)} went back to ${J(a)}.`);
		};
		m.then((e) => _(e !== !1), () => _(!1));
	}, me = (e, t) => ({
		draggable: !0,
		onDragStart: (n) => {
			n.stopPropagation(), xt(n, e, n.currentTarget), H.current = {
				key: e,
				from: t
			}, St(() => {
				H.current?.key === e && F(e);
			});
		},
		onDragEnd: X
	}), he = (e) => ({
		onDragOver: (t) => {
			let n = H.current;
			if (!n || Vt(t.currentTarget)) return;
			$(t);
			let r = ce(n.key, n.from, e) && (x || e !== n.from);
			!r && t.dataTransfer && (t.dataTransfer.dropEffect = "none");
			let i = r ? x ? Lt(t.currentTarget, t.clientY, n.key) : Y(e, n.key).length : -1;
			fe({
				column: e,
				index: i,
				allowed: r
			});
		},
		onDragLeave: (t) => {
			t.relatedTarget instanceof Node && t.currentTarget.contains(t.relatedTarget) || re.current?.column === e && fe(null);
		},
		onDrop: (t) => {
			let n = H.current;
			if (!n || Vt(t.currentTarget)) return;
			$(t);
			let r = re.current;
			X(), r && r.column === e && r.allowed && pe(n.key, n.from, e, r.index, "drag");
		}
	}), ge = (e) => {
		if (e.body !== void 0) return !1;
		let t = Z().find((t) => t.dataset.boardColumn === e.key);
		return t ? !Vt(t) : !(e.collapsible && e.open === !1);
	}, _e = (e, t, n) => `${J(t)}, ${n + 1} of ${Y(t, e).length + 1}`, ve = (t, r, i) => {
		if (t.target !== t.currentTarget) return;
		let a = se.get(r);
		if (!a) return;
		if (!z || z.key !== r) {
			if (t.key === "Enter") {
				let e = t.currentTarget.firstElementChild;
				y ? (t.preventDefault(), y(a)) : e instanceof HTMLElement && e.matches(zt) && (t.preventDefault(), e.click());
				return;
			}
			if (t.key !== " " || S || oe(r)) return;
			t.preventDefault();
			let e = (K.get(i) ?? []).findIndex((e) => n(e) === r);
			B({
				key: r,
				from: i,
				to: i,
				index: e
			}), V(`Picked up ${q(r)}. ${_e(r, i, e)}. Arrow keys move it, Space puts it down, Escape puts it back.`);
			return;
		}
		let o = e.filter((e) => e.key === z.from || ge(e)).map((e) => e.key), s = (e, t) => {
			U.current = { key: r }, B({
				...z,
				to: e,
				index: t
			});
			let n = !ce(r, z.from, e);
			V(n ? `${J(e)} does not take ${q(r)}.` : _e(r, e, t));
		};
		switch (t.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				t.preventDefault();
				let e = o[o.indexOf(z.to) + (t.key === "ArrowLeft" ? -1 : 1)];
				if (!e) return;
				let i = Y(e, r).length, a = e === z.from && !x ? (K.get(z.from) ?? []).findIndex((e) => n(e) === r) : x ? Math.min(z.index, i) : i;
				s(e, Math.max(0, a));
				return;
			}
			case "ArrowUp":
			case "ArrowDown": {
				if (t.preventDefault(), !x) return;
				let e = z.index + (t.key === "ArrowUp" ? -1 : 1);
				if (e < 0 || e > Y(z.to, r).length) return;
				s(z.to, e);
				return;
			}
			case " ":
			case "Enter": {
				if (t.preventDefault(), !ce(r, z.from, z.to)) {
					V(`${J(z.to)} does not take ${q(r)}.`);
					return;
				}
				let e = z;
				if (B(null), U.current = { key: r }, e.to === e.from && !x) {
					V(`${q(r)} stayed in ${J(e.from)}.`);
					return;
				}
				pe(r, e.from, e.to, e.index, "keyboard");
				return;
			}
			case "Escape":
				t.preventDefault(), t.stopPropagation(), U.current = { key: r }, B(null), V(`${q(r)} put back in ${J(z.from)}.`);
				return;
		}
	}, ye = (e, t) => {
		if (e.target !== e.currentTarget || !z || z.key !== t || !e.relatedTarget) return;
		let n = e.relatedTarget;
		e.currentTarget.contains(n) && (U.current = {
			key: t,
			inner: [...e.currentTarget.querySelectorAll(Rt)].indexOf(n)
		}), B(null), V(`${q(t)} put back in ${J(z.from)}.`);
	}, be = (e, t) => {
		z && !e.currentTarget.open && (z.to === t || z.from === t) && (U.current = { key: z.key }, B(null), V(`${q(z.key)} put back in ${J(z.from)}.`));
	}, Z = () => Array.from(j.current?.querySelectorAll(":scope > [data-board-column]") ?? []), xe = () => {
		let e = j.current;
		if (!e) return;
		let t = e.getBoundingClientRect().left, n = 0, r = Infinity;
		Z().forEach((e, i) => {
			let a = Math.abs(e.getBoundingClientRect().left - t);
			a < r && (r = a, n = i);
		}), N(n);
	}, Se = (e) => {
		let t = j.current, n = Z()[e];
		if (!t || !n) return;
		let r = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollTo({
			left: t.scrollLeft + n.getBoundingClientRect().left - t.getBoundingClientRect().left,
			behavior: r ? "auto" : "smooth"
		}), N(e);
	};
	a(() => {
		let e = ee.current, t = e?.children[M];
		if (!e || !t) return;
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		r.left < n.left ? e.scrollLeft -= n.left - r.left : r.right > n.right && (e.scrollLeft += r.right - n.right);
	}, [M, E]);
	let Ce = (e) => /* @__PURE__ */ f(b, {
		title: h ? h(e) : n(e),
		meta: _?.(e),
		footer: v ? /* @__PURE__ */ f(At, { status: v(e) }) : void 0,
		interactive: !!y,
		onClick: y ? () => y(e) : void 0
	}), we = /* @__PURE__ */ p("div", {
		ref: j,
		className: g("tenon-board", D),
		onScroll: E ? (e) => {
			xe(), O?.(e);
		} : O,
		...k,
		children: [
			e.map((e) => {
				let t = K.get(e.key) ?? [], r = e.body !== void 0, i = z?.to === e.key ? z : null, a;
				I?.column === e.key && H.current ? a = I.allowed ? H.current.from === e.key ? void 0 : "accept" : H.current.from === e.key ? void 0 : "deny" : i && i.to !== i.from && (a = ce(i.key, i.from, e.key) ? "accept" : "deny");
				let o = H.current?.key ?? null, s = I?.column === e.key && I.allowed && x ? I.index : -1;
				s >= 0 && H.current?.from === e.key && t.findIndex((e) => n(e) === o) === s && (s = -1);
				let c = [], l = 0;
				for (let i of r ? [] : t) {
					let t = n(i);
					t !== o && (l === s && c.push(/* @__PURE__ */ f(kt, {}, "tenon-board-dropline")), l += 1);
					let r = {
						column: e.key,
						dragging: t === P,
						pending: oe(t),
						held: z?.key === t
					}, a = !S && !r.pending;
					c.push(/* @__PURE__ */ f("div", {
						ref: Pt(ie.current, t),
						className: g("tenon-board__item", a && "tenon-board__item--draggable", r.pending && "tenon-board__item--pending", r.held && "tenon-board__item--held"),
						"data-tenon-board-item": t,
						"data-tenon-dragging": r.dragging ? "" : void 0,
						role: "listitem",
						tabIndex: S && !y ? void 0 : 0,
						"aria-describedby": S ? void 0 : A,
						"aria-busy": r.pending || void 0,
						onKeyDown: (n) => ve(n, t, e.key),
						onBlur: (e) => ye(e, t),
						...a ? me(t, e.key) : {},
						children: m ? m(i, r) : Ce(i)
					}, t));
				}
				return s >= 0 && l === s && c.push(/* @__PURE__ */ f(kt, {}, "tenon-board-dropline")), /* @__PURE__ */ f(w, {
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
					"data-board-column": e.key,
					bodyProps: r ? void 0 : {
						role: t.length ? "list" : void 0,
						...S ? {} : he(e.key)
					},
					children: r ? typeof e.body == "function" ? e.body(t) : e.body : t.length ? c : /* @__PURE__ */ p(d, { children: [s === 0 && /* @__PURE__ */ f(kt, {}, "tenon-board-dropline"), /* @__PURE__ */ f(T, { children: e.empty ?? "Nothing here" })] })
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
				children: ne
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
				onClick: () => Se(t),
				children: e.label
			}, e.key))
		}), we]
	}) : we;
}
//#endregion
//#region src/components/CalendarView/CalendarView.tsx
var Ut = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
], Wt = [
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
function Gt(e) {
	let t = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/.exec(e ?? "");
	return t ? {
		date: t[1],
		time: t[2] ?? ""
	} : null;
}
function Kt(e, t) {
	let n = (new Date(e, t, 1).getDay() + 6) % 7, r = new Date(e, t + 1, 0).getDate(), i = Math.ceil((n + r) / 7) * 7, a = [];
	for (let r = 0; r < i; r += 1) r % 7 == 0 && a.push([]), a[a.length - 1].push(X(new Date(e, t, 1 - n + r)));
	return a;
}
function qt(e, t) {
	let n = [], [r, i] = e.split("-").map(Number), [a, o] = t.split("-").map(Number);
	for (; r < a || r === a && i <= o;) n.push(`${r}-${String(i).padStart(2, "0")}`), i += 1, i > 12 && (i = 1, r += 1);
	return n;
}
function Jt({ items: e, getKey: t, getDate: n, getTime: r, renderItem: i, getTitle: a, getStatus: s, onOpen: c, months: l, today: u, layout: m = "grid", outsideDays: h = "muted", monthTitleAs: _ = "h2", className: v, ...y }) {
	let b = o(), x = u ?? X(/* @__PURE__ */ new Date()), S = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		let i = Gt(n(e));
		if (!i) return;
		let a = r?.(e) || i.time, o = S.get(i.date) ?? [];
		o.push({
			item: e,
			date: i.date,
			time: a,
			order: t
		}), S.set(i.date, o);
	}), S.forEach((e) => e.sort((e, t) => (e.time === t.time ? 0 : e.time ? t.time && e.time < t.time ? -1 : 1 : -1) || e.order - t.order));
	let C = [...S.keys()].sort(), w = l ?? (C.length ? qt(C[0].slice(0, 7), C[C.length - 1].slice(0, 7)) : [x.slice(0, 7)]), T = (e) => {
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
			s && /* @__PURE__ */ f(At, { status: s(e.item) })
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
						Wt[r - 1],
						" ",
						n
					]
				}), /* @__PURE__ */ p("table", {
					className: "tenon-calendar-view__table",
					"aria-labelledby": i,
					children: [/* @__PURE__ */ f("thead", { children: /* @__PURE__ */ f("tr", { children: Ut.map((e) => /* @__PURE__ */ f("th", {
						scope: "col",
						abbr: e,
						children: e.slice(0, 3)
					}, e)) }) }), /* @__PURE__ */ f("tbody", { children: Kt(n, r - 1).map((n) => /* @__PURE__ */ f("tr", { children: n.map((n) => {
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
function Yt(e, t, n = [], { sort: r, sortGroups: i, showEmpty: a = !1 } = {}) {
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
function Xt({ items: e, getKey: t, groupBy: n, groups: r, sortGroups: i, sort: a, renderRow: s, getTitle: c, getMeta: l, getStatus: u, onOpen: d, showEmptyGroups: m = !1, emptyGroup: h, empty: _, groupTitleAs: v = "h2", className: y, ...b }) {
	let x = o(), S = Yt(e, n, r, {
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
				children: /* @__PURE__ */ f(At, { status: u(e) })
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
var Zt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }), Qt = new Intl.Collator("en", {
	numeric: !0,
	sensitivity: "base"
}), $t = (e) => e == null || e === "" || typeof e == "number" && Number.isNaN(e);
function en(e, t) {
	if (e.value) return e.value(t);
	if (e.status) {
		let n = e.status(t);
		return n == null ? null : typeof n == "string" ? n : jt(n.label, "");
	}
	return null;
}
var tn = (e) => e.sortable ?? !!(e.value || e.status);
function nn(e, t, n) {
	let r = n && t.find((e) => e.key === n.key);
	if (!n || !r) return e;
	let i = n.dir === "ascending" ? 1 : -1;
	return e.map((e, t) => ({
		item: e,
		i: t,
		v: en(r, e)
	})).sort((e, t) => {
		let n = $t(e.v), r = $t(t.v);
		return n || r ? n === r ? e.i - t.i : n ? 1 : -1 : (typeof e.v == "number" && typeof t.v == "number" ? e.v - t.v : Qt.compare(String(e.v), String(t.v))) * i || e.i - t.i;
	}).map((e) => e.item);
}
function rn(e, t) {
	let n = e.summary;
	if (!n) return null;
	if (typeof n == "function") return n(t);
	if (n === "count") return t.length;
	let r = t.map((t) => en(e, t)).filter((e) => typeof e == "number" && !Number.isNaN(e));
	if (!r.length) return null;
	let i = r.reduce((e, t) => e + t, 0);
	return n === "sum" ? i : i / r.length;
}
function an({ items: e, getKey: t, columns: n, caption: r, defaultSort: i, sort: a, onSortChange: o, summary: s, summaryGroups: c, empty: u, blank: d = "–", maxHeight: m, className: h, style: _, ...v }) {
	let [y, b] = l(i ?? null), x = a === void 0 ? y : a, S = nn(e, n, x), C = (e) => {
		let t = x?.key === e.key ? x.dir === "ascending" ? "descending" : "ascending" : e.numeric ? "descending" : "ascending", n = {
			key: e.key,
			dir: t
		};
		a === void 0 && b(n), o?.(n);
	}, w = (e, t) => t == null || t === "" ? d : typeof t == "number" ? e.format ? e.format(t) : Zt.format(t) : t, T = (e, t) => {
		if (e.render) return e.render(t);
		if (e.status) {
			let n = e.status(t);
			return n == null || n === "" ? d : /* @__PURE__ */ f(At, { status: n });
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
						children: tn(e) ? /* @__PURE__ */ p("button", {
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
						children: t.summary === "count" ? Zt.format(e.items.length) : t.summary ? w(t, rn(t, e.items)) : null
					}, t.key))
				}, e.key)) })
			]
		})
	});
}
//#endregion
//#region src/components/TimelineView/timelineDates.ts
var on = [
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
], sn = 864e5;
function cn(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
}
function ln(e, t) {
	return Math.round((cn(t).getTime() - cn(e).getTime()) / sn);
}
function un(e, t) {
	let n = cn(e);
	return n.setDate(n.getDate() + t), X(n);
}
function dn(e) {
	let [t, n, r] = e.split("-").map(Number), i = new Date(Date.UTC(t, n - 1, r));
	i.setUTCDate(i.getUTCDate() - (i.getUTCDay() + 6) % 7 + 3);
	let a = new Date(Date.UTC(i.getUTCFullYear(), 0, 4));
	return a.setUTCDate(a.getUTCDate() - (a.getUTCDay() + 6) % 7 + 3), 1 + Math.round((i.getTime() - a.getTime()) / (7 * sn));
}
function fn({ dates: e = [], today: t, from: n, to: r, minDays: i = 56 }) {
	let a = t, o = t;
	for (let t of e) t < a && (a = t), t > o && (o = t);
	let s = n ?? un(a, -3), c = r ?? un(o, 4);
	!r && ln(s, c) + 1 < i && (c = un(s, i - 1));
	let l = Math.max(1, ln(s, c) + 1), u = [], d = [], f = [];
	for (let e = 0; e < l; e += 1) {
		let t = un(s, e), n = cn(t).getDay();
		t.endsWith("-01") && u.push({
			offset: e,
			label: `${on[Number(t.slice(5, 7)) - 1]} ${t.slice(0, 4)}`
		}), n === 1 && d.push({
			offset: e,
			n: dn(t)
		}), n === 6 && f.push({
			offset: e,
			days: Math.min(2, l - e)
		});
	}
	let p = ln(s, t);
	return {
		start: s,
		end: un(s, l - 1),
		days: l,
		months: u,
		weeks: d,
		weekends: f,
		today: p >= 0 && p < l ? p + .5 : null
	};
}
function pn(e, t, n) {
	let r = (e) => ln(n.start, e), i = n.days - 1;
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
function mn(e, t, n) {
	let { start: r, end: i } = e;
	if (r && i && r > i && ([r, i] = [i, r]), t === "move") return {
		start: r && un(r, n),
		end: i && un(i, n)
	};
	let a = t === "start" ? r || i : i || r;
	if (!a) return {
		start: r,
		end: i
	};
	let o = un(a, n);
	return t === "start" ? {
		start: i && o > i ? i : o,
		end: i
	} : {
		start: r,
		end: r && o < r ? r : o
	};
}
function hn(e, t = !0) {
	let n = `${Number(e.slice(8, 10))} ${on[Number(e.slice(5, 7)) - 1]}`;
	return t ? `${n} ${e.slice(0, 4)}` : n;
}
function gn({ start: e, end: t }, n = !0) {
	if (e && t) {
		let [r, i] = e <= t ? [e, t] : [t, e];
		return `${hn(r, n)} to ${hn(i, n)}`;
	}
	return t ? `Ends ${hn(t, n)}` : e ? `Starts ${hn(e, n)}, no end date` : "No dates";
}
//#endregion
//#region src/components/TimelineView/timelineDrag.ts
var _n = 400, vn = 8, yn = 3, bn = 3e3, xn = "tenon-timeline__mark--lifted", Sn = /* @__PURE__ */ new WeakMap();
function Cn(e, t) {
	t.classList.add(xn);
	let n = mn(e.dates, "move", 0);
	return {
		target: e,
		mark: t,
		from: n,
		current: n,
		ghost: null,
		label: null
	};
}
function wn(e) {
	let { target: t, mark: n, current: r } = e, i = pn(r.start, r.end, t.scale);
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
		e.label.textContent = gn(r, !1);
		let t = (i ? e.ghost : n).getBoundingClientRect();
		e.label.style.left = `${t.left + t.width / 2}px`, e.label.style.top = `${t.top}px`;
	}
}
function Tn(e, t) {
	let n = e.closest(".tenon-timeline")?.querySelector(".tenon-timeline__live");
	n && (n.textContent = t);
}
var En = (e, t) => e.start === t.start && e.end === t.end;
function Dn(e, t, n) {
	e.label?.remove();
	let r = t && !En(e.current, e.from), i = () => {
		e.ghost?.remove(), e.mark.classList.remove(xn);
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
	}, bn);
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
function On(e, t) {
	if (e.button !== 0 || !e.isPrimary) return;
	let n = e.currentTarget, r = Sn.get(n);
	r && (Sn.delete(n), Dn(r, !1, "keyboard"));
	let i = e.target.closest("[data-drag]")?.dataset.drag ?? "move", { pointerId: a, clientX: o, clientY: s } = e, c = e.pointerType === "touch", l = !c, u = !1, d = null, f, p = (e) => e.preventDefault(), m = () => {
		d || (d = Cn(t, n), wn(d));
	}, h = (e) => {
		if (e.pointerId !== a) return;
		let n = e.clientX - o;
		if (!l) {
			Math.hypot(n, e.clientY - s) > vn && y(!1);
			return;
		}
		!u && Math.abs(n) < yn || (u = !0, e.preventDefault(), m(), d.current = mn(d.from, i, Math.round(n / t.dayWidth)), wn(d));
	}, g = (e) => {
		e.pointerId === a && y(!0);
	}, _ = (e) => {
		e.pointerId === a && y(!1);
	}, v = (e) => {
		e.key === "Escape" && (e.preventDefault(), y(!1));
	};
	function y(e) {
		clearTimeout(f), window.removeEventListener("pointermove", h), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", _), window.removeEventListener("keydown", v, !0), window.removeEventListener("touchmove", p), window.removeEventListener("contextmenu", p, !0), d && Dn(d, e, "pointer");
	}
	if (window.addEventListener("pointermove", h), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", _), window.addEventListener("keydown", v, !0), c) f = setTimeout(() => {
		l = !0, window.addEventListener("touchmove", p, { passive: !1 }), window.addEventListener("contextmenu", p, !0), m();
	}, _n);
	else try {
		n.setPointerCapture(a);
	} catch {}
}
function kn(e, t) {
	let n = e.currentTarget, r = Sn.get(n), i = e.key === "ArrowLeft" ? -1 : +(e.key === "ArrowRight");
	i ? (e.preventDefault(), r || (r = Cn(t, n), Sn.set(n, r)), r.current = mn(r.current, e.shiftKey ? "end" : e.altKey ? "start" : "move", i), wn(r), Tn(n, `${t.name}: ${gn(r.current)}. Enter to keep, Escape to undo.`)) : r && (e.key === "Enter" || e.key === " ") ? (e.preventDefault(), Sn.delete(n), Tn(n, `${t.name}: ${En(r.current, r.from) ? "unchanged" : gn(r.current)}.`), Dn(r, !0, "keyboard")) : r && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), Sn.delete(n), Tn(n, `${t.name}: put back, ${gn(r.from)}.`), Dn(r, !1, "keyboard"));
}
function An(e) {
	let t = Sn.get(e.currentTarget);
	t && (Sn.delete(e.currentTarget), Tn(t.mark, `${t.target.name}: put back, ${gn(t.from)}.`), Dn(t, !1, "keyboard"));
}
//#endregion
//#region src/components/TimelineView/TimelineView.tsx
var jn = (e) => Gt(e)?.date ?? "", Mn = (e) => `tenon-timeline__chart-${((Math.round(e) - 1) % 10 + 10) % 10 + 1}`;
function Nn({ items: e, getKey: t, getStart: n, getEnd: r, groupBy: i, lanes: a, sortLanes: o, sort: s, getTitle: c, renderLabel: l, onOpen: u, getChart: m, collapsed: h, onLaneToggle: _, from: v, to: y, today: b, dayWidth: x = 28, minDays: S = 56, showEmptyLanes: C = !1, empty: w, laneTitleAs: T = "h2", label: E = "Timeline", onChangeDates: D, locked: O = !1, className: k, ...A }) {
	let j = !!D && !O, ee = b ?? X(/* @__PURE__ */ new Date()), M = Yt(e, i, a, {
		sort: s,
		sortGroups: o,
		showEmpty: C
	});
	if (M.reduce((e, t) => e + t.rows.length, 0) === 0 && !(i && C && M.length)) return /* @__PURE__ */ f("div", {
		className: g("tenon-timeline", k),
		...A,
		children: /* @__PURE__ */ f("p", {
			className: "tenon-timeline__empty",
			children: w ?? "Nothing here"
		})
	});
	let N = /* @__PURE__ */ new Map();
	for (let t of e) N.set(t, {
		start: jn(n?.(t)),
		end: jn(r?.(t))
	});
	let P = fn({
		dates: [...N.values()].flatMap((e) => [e.start, e.end]).filter(Boolean),
		today: ee,
		from: v,
		to: y,
		minDays: S
	}), F = (e) => `${e * x}px`, I = F(P.days), L = new Set(h ?? []), te = new Map((a ?? []).map((e) => [e.key, e])), R = (e, n, r) => {
		let { start: i, end: a } = N.get(e), o = pn(i, a, P), s = c ? c(e) : t(e), d = o ? gn({
			start: i,
			end: a
		}) : i || a ? "Outside the dates shown" : "No dates", h = m?.(e), _ = Mn(h ?? r), v = jt(s, t(e)), y = j && o ? {
			dates: {
				start: i,
				end: a
			},
			scale: P,
			dayWidth: x,
			name: v,
			chartClass: _,
			commit: (t) => D(e, t)
		} : null;
		return /* @__PURE__ */ p("li", {
			className: "tenon-timeline__row",
			"data-item": t(e),
			children: [/* @__PURE__ */ f("div", {
				className: "tenon-timeline__label",
				children: l ? l(e, {
					lane: n,
					start: i,
					end: a
				}) : u ? /* @__PURE__ */ f("button", {
					type: "button",
					className: "tenon-timeline__title tenon-timeline__title--button",
					onClick: () => u(e),
					children: s
				}) : /* @__PURE__ */ f("span", {
					className: "tenon-timeline__title",
					children: s
				})
			}), /* @__PURE__ */ p("div", {
				className: "tenon-timeline__track",
				style: { width: I },
				children: [o && /* @__PURE__ */ p("span", {
					className: g("tenon-timeline__mark", `tenon-timeline__mark--${o.kind}`, o.clippedStart && "tenon-timeline__mark--clipped-start", o.clippedEnd && "tenon-timeline__mark--clipped-end", _, y && "tenon-timeline__mark--editable"),
					style: {
						left: F(o.offset),
						width: F(o.span)
					},
					"data-start": i || void 0,
					"data-end": a || void 0,
					title: `${v}: ${d}`,
					...y ? {
						tabIndex: 0,
						role: "button",
						"aria-label": `${v}: ${d}`,
						onPointerDown: (e) => On(e, y),
						onKeyDown: (e) => kn(e, y),
						onBlur: An
					} : {},
					children: [y && !o.clippedStart && /* @__PURE__ */ f("span", {
						className: "tenon-timeline__handle tenon-timeline__handle--start",
						"data-drag": "start"
					}), y && !o.clippedEnd && /* @__PURE__ */ f("span", {
						className: "tenon-timeline__handle tenon-timeline__handle--end",
						"data-drag": "end"
					})]
				}), /* @__PURE__ */ f("span", {
					className: "tenon-timeline__dates",
					children: d
				})]
			})]
		}, t(e));
	};
	return /* @__PURE__ */ p("div", {
		className: g("tenon-timeline", !i && "tenon-timeline--flat", k),
		...A,
		children: [j && /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ f("p", {
			className: "tenon-timeline__hint",
			children: "Each bar and diamond can be dragged to new dates, or by either end. With one focused, the arrow keys move it a day, Shift with an arrow moves its end and Alt with an arrow its start; Enter keeps the change and Escape undoes it."
		}), /* @__PURE__ */ f("div", {
			className: "tenon-timeline__live",
			"aria-live": "polite"
		})] }), /* @__PURE__ */ f("div", {
			className: "tenon-timeline__scroll",
			role: "region",
			"aria-label": E,
			tabIndex: 0,
			children: /* @__PURE__ */ p("div", {
				className: "tenon-timeline__body",
				children: [
					/* @__PURE__ */ p("div", {
						className: "tenon-timeline__row tenon-timeline__row--head",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ f("div", { className: "tenon-timeline__label" }), /* @__PURE__ */ p("div", {
							className: "tenon-timeline__track",
							style: { width: I },
							children: [
								P.months.map((e) => /* @__PURE__ */ f("span", {
									className: "tenon-timeline__month",
									style: { left: F(e.offset) },
									children: e.label
								}, `m${e.offset}`)),
								P.weeks.map((e) => /* @__PURE__ */ p("span", {
									className: "tenon-timeline__week",
									style: { left: F(e.offset) },
									children: ["W", e.n]
								}, `w${e.offset}`)),
								P.today != null && /* @__PURE__ */ f("span", {
									className: "tenon-timeline__today-label",
									style: { left: F(P.today) },
									children: "Today"
								})
							]
						})]
					}),
					/* @__PURE__ */ p("div", {
						className: "tenon-timeline__grid",
						style: { width: I },
						"aria-hidden": "true",
						children: [
							P.weekends.map((e) => /* @__PURE__ */ f("span", {
								className: "tenon-timeline__weekend",
								style: {
									left: F(e.offset),
									width: F(e.days)
								}
							}, `e${e.offset}`)),
							P.weeks.map((e) => /* @__PURE__ */ f("span", {
								className: "tenon-timeline__weekline",
								style: { left: F(e.offset) }
							}, `l${e.offset}`)),
							P.today != null && /* @__PURE__ */ f("span", {
								className: "tenon-timeline__today",
								style: { left: F(P.today) },
								"data-day": ee
							})
						]
					}),
					i ? M.map((e, t) => {
						let n = te.get(e.key)?.chart ?? t % 10 + 1;
						return /* @__PURE__ */ p("details", {
							className: "tenon-timeline__lane",
							"data-lane": e.key,
							open: !L.has(e.key),
							onToggle: _ ? (t) => _(e.key, t.currentTarget.open) : void 0,
							children: [/* @__PURE__ */ p("summary", {
								className: "tenon-timeline__row tenon-timeline__row--lane",
								children: [/* @__PURE__ */ p("div", {
									className: "tenon-timeline__label",
									children: [
										/* @__PURE__ */ f("span", {
											className: "tenon-timeline__chevron",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ f("span", {
											className: g("tenon-timeline__dot", Mn(n)),
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ p(T, {
											className: "tenon-timeline__lane-title",
											children: [e.label, /* @__PURE__ */ f("span", {
												className: "tenon-timeline__count",
												children: e.rows.length
											})]
										})
									]
								}), /* @__PURE__ */ f("div", {
									className: "tenon-timeline__track",
									style: { width: I }
								})]
							}), e.rows.length > 0 && /* @__PURE__ */ f("ul", {
								className: "tenon-timeline__rows",
								children: e.rows.map((t) => R(t, e.key, n))
							})]
						}, e.key);
					}) : /* @__PURE__ */ f("ul", {
						className: "tenon-timeline__rows",
						children: M[0].rows.map((e) => R(e, "", 1))
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/components/Sparkline/Sparkline.tsx
var Pn = 3, Fn = 4, In = (e) => Math.round(e * 10) / 10;
function Ln({ points: e, width: t = 150, height: n = 40, xMax: r, yMax: i, xScale: a = "linear", marks: o = [], dots: s = !0, label: c, className: l, ...u }) {
	let d = a === "sqrt" ? (e) => Math.sqrt(Math.max(0, e)) : (e) => e, m = d(r ?? Math.max(0, ...e.map((e) => e.x))) || 1, h = (i ?? Math.max(0, ...e.map((e) => e.y))) || 1, _ = (e) => In(Pn + (t - 6) * d(Math.min(e, r ?? e)) / m), v = (e) => In(n - Fn - (n - 8) * e / h);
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
				y1: Fn,
				y2: n - Fn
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
export { oe as Alert, je as AppHeader, S as Badge, Ht as BoardView, Re as BottomSheet, _ as Button, me as Calendar, Jt as CalendarView, b as Card, w as Column, E as ColumnAdd, T as ColumnEmpty, O as ColumnFilter, D as ColumnSort, he as DateButton, ft as Disclosure, Dt as DragHandle, Fe as Drawer, kt as DropLine, ge as Dropdown, dt as EditableText, M as Field, Ve as FilterBar, Ye as FilterSearch, z as Input, v as LinkButton, Xt as ListView, ut as Markdown, ve as Menu, L as Modal, te as ModalPane, We as OwnerFilter, W as Pill, A as Progress, K as SegmentedControl, ee as Select, Ln as Sparkline, U as Spinner, k as Stat, ce as StepSlider, G as Switch, an as TableView, C as Tag, le as TagChip, ue as TagChipAdd, R as Textarea, Nn as TimelineView, Oe as Toaster, q as ToggleChip, se as ToggleGroup, rt as Window, wt as applySavedOrder, Et as bindReorder, g as cx, ln as daysBetween, Ot as dragHandleHTML, Yt as groupItems, ct as inlineNodes, dn as isoWeek, Kt as monthWeeks, It as moveBoardItem, mn as moveDates, Ct as reorderKeys, nn as sortItems, rn as summarize, pn as timelineMark, fn as timelineScale, X as toIsoDate, Te as toast, Ne as useDrawerTools, Tt as useReorder };
