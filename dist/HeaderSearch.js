import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { RiCloseLine, RiSearchLine } from '@remixicon/react';
import { forwardRef, useId, useImperativeHandle, useRef, useState } from 'react';
import { Button } from './Button.js';
import { cn } from './cn.js';
import { SearchField } from './FilterBar.js';
const onPhone = () => window.matchMedia?.('(width < 48rem)').matches ?? false;
/**
 * An app's search, for AppHeader's `search`. From 768px it is a plain field. Below that it is an icon button that opens
 * the field across the bar. It stays open while it has the focus or any text, so a page whose search is already filled
 * starts with it open. The button, now an X, and Escape clear it and close it.
 */
export const HeaderSearch = forwardRef(function HeaderSearch({ value, onChange, onKeyDown, className, 'aria-label': label = 'Search', ...props }, ref) {
    const id = useId();
    const root = useRef(null);
    const field = useRef(null);
    const button = useRef(null);
    const [within, setWithin] = useState(false);
    const open = within || value !== '';
    const show = () => {
        // A phone brings its keyboard up only for a focus made during the tap, which is before React draws the field.
        root.current.setAttribute('data-open', '');
        setWithin(true);
        field.current.focus();
    };
    const close = () => {
        onChange('');
        setWithin(false);
        button.current.focus();
    };
    useImperativeHandle(ref, () => ({ focus: show }), []);
    return (_jsxs("div", { ref: root, "data-slot": "header-search", "data-open": open ? '' : undefined, 
        // The box keeps the icon's size while the field lies over the bar, so the bar keeps its height.
        className: "group/search max-md:size-8", onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget))
            setWithin(false); }, children: [_jsx(SearchField, { ...props, ref: field, id: id, "aria-label": label, value: value, className: cn('max-md:absolute max-md:right-14 max-md:bottom-2 max-md:left-4 max-md:hidden max-md:group-data-[open]/search:block', 'max-md:animate-in max-md:fade-in-0 max-md:slide-in-from-right-4 max-md:duration-150 motion-reduce:animate-none', 'max-md:[&_input::-webkit-search-cancel-button]:hidden', className), onChange: (e) => onChange(e.target.value), onFocus: (e) => {
                    setWithin(true);
                    props.onFocus?.(e);
                }, onKeyDown: (e) => {
                    onKeyDown?.(e);
                    if (e.key !== 'Escape' || e.nativeEvent.isComposing || e.defaultPrevented)
                        return;
                    if (onPhone())
                        close();
                    else
                        field.current.blur();
                } }), _jsx(Button, { ref: button, variant: "ghost", size: "icon", "aria-label": open ? `Close ${label.toLowerCase()}` : label, "aria-expanded": open, "aria-controls": id, 
                // Its icon is small, so a finger gets 44px.
                className: "after:absolute after:-inset-1.5 aria-expanded:bg-transparent max-md:relative max-md:group-data-[open]/search:absolute max-md:group-data-[open]/search:right-4 max-md:group-data-[open]/search:bottom-2 md:hidden", 
                // Left to itself the press takes the focus from an empty field, which closes it before the click lands.
                onMouseDown: (e) => { if (open)
                    e.preventDefault(); }, onClick: open ? close : show, children: open ? _jsx(RiCloseLine, { "aria-hidden": "true" }) : _jsx(RiSearchLine, { "aria-hidden": "true" }) })] }));
});
