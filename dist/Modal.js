import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { RiCloseLine } from '@remixicon/react';
import { cn } from './cn.js';
import { Button } from './Button.js';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from './Dialog.js';
/** Where each open box's focus goes back to, by its popup element. */
const records = new WeakMap();
const OpenerContext = React.createContext(null);
function Modal({ open, ...props }) {
    const record = React.useRef({ opener: null, fallback: null });
    const wasOpen = React.useRef(false);
    // Read while rendering, before the popup mounts and an autoFocus field inside takes focus.
    if (open && !wasOpen.current) {
        const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const host = active?.closest('[data-slot="dialog-content"]');
        record.current = { opener: active, fallback: host ? records.get(host)?.opener ?? null : null };
    }
    wasOpen.current = !!open;
    return (_jsx(OpenerContext.Provider, { value: record, children: _jsx(Dialog, { open: open, ...props }) }));
}
/** A field you type prose into. A checkbox, a select or a button is not one. */
const TEXT_INPUT = ['text', 'search', 'url', 'email', 'tel', 'password', 'number', 'date'];
function isTextField(el) {
    if (!(el instanceof HTMLElement))
        return false;
    if (el instanceof HTMLTextAreaElement || el.isContentEditable)
        return true;
    return el instanceof HTMLInputElement && TEXT_INPUT.includes((el.type || 'text').toLowerCase());
}
const TABBABLE = 'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),summary,[tabindex]';
/** The last thing Tab reaches in a box: what Shift+Tab from the box itself goes to. A side panel can use it too. */
function lastTabbable(box) {
    const all = Array.from(box.querySelectorAll(TABBABLE)).filter((el) => el.tabIndex >= 0 && !el.hasAttribute('data-base-ui-focus-guard') && el.getAttribute('aria-hidden') !== 'true');
    // jsdom lays nothing out, so when no control reports a box the test is skipped.
    const shown = all.filter((el) => el.getClientRects().length > 0);
    const list = shown.length ? shown : all;
    return list[list.length - 1];
}
const SIZES = {
    sm: 'sm:max-w-[400px]',
    md: 'sm:max-w-[560px]',
    // Wider than the narrowest window these start at, so they keep the margin a phone has.
    lg: 'sm:max-w-[min(760px,calc(100%-2rem))]',
    xl: 'sm:max-w-[min(912px,calc(100%-2rem))]',
};
const ModalContent = React.forwardRef(function ModalContent({ className, size = 'md', initialFocus = 'box', onSubmitKey, onKeyDown, children, ...props }, ref) {
    const record = React.useContext(OpenerContext);
    const box = React.useRef(null);
    const setBox = React.useCallback((el) => {
        if (box.current)
            records.delete(box.current);
        box.current = el;
        if (el && record)
            records.set(el, record.current);
        if (typeof ref === 'function')
            ref(el);
        else if (ref)
            ref.current = el;
    }, [record, ref]);
    return (_jsx(DialogContent, { ref: setBox, showCloseButton: false, className: cn('flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0', SIZES[size], className), initialFocus: initialFocus !== 'box' && initialFocus !== 'footer' ? initialFocus : () => {
            // A field that focused itself as it mounted keeps it.
            const active = document.activeElement;
            if (box.current && active instanceof HTMLElement && active !== box.current && box.current.contains(active))
                return active;
            const first = initialFocus === 'footer' && box.current?.querySelector('[data-slot="dialog-footer"] button:not([disabled])');
            return first || box.current;
        }, finalFocus: () => {
            const r = record?.current;
            return [r?.opener, r?.fallback].find((el) => el?.isConnected) ?? false;
        }, onKeyDown: (e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented)
                return;
            if (e.key === 'Tab' && e.shiftKey && e.target === box.current) {
                const last = lastTabbable(box.current);
                if (last) {
                    e.preventDefault();
                    last.focus();
                }
                return;
            }
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && onSubmitKey && isTextField(e.target)) {
                e.preventDefault();
                onSubmitKey();
            }
        }, ...props, children: children }));
});
/** The head: the title, a quieter subtitle under it, whatever sits at its end, and the close button. */
function ModalHeader({ title, subtitle, end, closeButton = true, className, ...props }) {
    return (_jsxs("div", { "data-slot": "dialog-header", className: cn('flex items-start gap-2 px-6 pt-6 pb-4', className), ...props, children: [_jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1.5 self-center", children: [_jsx(DialogTitle, { className: "[overflow-wrap:anywhere]", children: title }), subtitle && _jsx(DialogDescription, { render: _jsx("div", {}), children: subtitle })] }), end, closeButton && (_jsx(DialogClose, { render: _jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Close", className: "-mt-1 -mr-2 bg-secondary" }), children: _jsx(RiCloseLine, {}) }))] }));
}
function ModalBody({ className, ...props }) {
    return _jsx("div", { "data-slot": "dialog-body", className: cn('min-h-0 flex-1 overflow-y-auto px-6 pb-6', className), ...props });
}
/** Pinned under the body, right-aligned, so the answer never scrolls away. */
function ModalFooter({ className, ...props }) {
    return (_jsx("div", { "data-slot": "dialog-footer", className: cn('flex flex-wrap items-end justify-end gap-2 border-t bg-muted/50 px-6 py-4', className), ...props }));
}
export { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, lastTabbable };
