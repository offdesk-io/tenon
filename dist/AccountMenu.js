import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { RiArrowDownSLine, RiUser3Line } from '@remixicon/react';
import { Fragment, useRef } from 'react';
import { Button } from './Button.js';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, } from './DropdownMenu.js';
/** The top bar's one menu for the person: who they are, the appearance, and Sign out. */
export function AccountMenu({ name, signOut, theme, themes, onTheme }) {
    // Outside the menu, whose content is gone once it closes.
    const form = useRef(null);
    return (_jsxs(_Fragment, { children: [_jsxs(DropdownMenu, { modal: false, children: [_jsxs(DropdownMenuTrigger, { render: _jsx(Button, { variant: "ghost", size: "sm", className: "h-8 gap-0.5 px-1.5 md:h-7", "aria-label": name ? `Account, ${name}` : 'Appearance' }), children: [_jsx(RiUser3Line, { "aria-hidden": "true", className: "size-4" }), _jsx(RiArrowDownSLine, { "aria-hidden": "true", className: "size-3.5 text-muted-foreground" })] }), _jsxs(DropdownMenuContent, { align: "end", className: "w-auto min-w-44 max-w-[min(18rem,calc(100vw-1rem))]", children: [name && (_jsxs(_Fragment, { children: [_jsx(DropdownMenuGroup, { children: _jsx(DropdownMenuLabel, { className: "truncate", title: name, children: name }) }), _jsx(DropdownMenuSeparator, {})] })), _jsxs(DropdownMenuGroup, { children: [_jsx(DropdownMenuLabel, { children: "Appearance" }), _jsx(DropdownMenuRadioGroup, { value: theme, onValueChange: (v) => onTheme(v), children: themes.map((group, i) => (_jsxs(Fragment, { children: [i > 0 && _jsx(DropdownMenuSeparator, {}), group.map((t) => _jsx(DropdownMenuRadioItem, { value: t.value, closeOnClick: true, children: t.name }, t.value))] }, i))) })] }), signOut && (_jsxs(_Fragment, { children: [_jsx(DropdownMenuSeparator, {}), _jsx(DropdownMenuItem, { onClick: () => form.current?.requestSubmit(), children: "Sign out" })] }))] })] }), signOut && _jsx("form", { ref: form, hidden: true, method: "post", action: signOut })] }));
}
