import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn.js';
function Rows({ as: List = 'ul', className, ...props }) {
    return (_jsx(List, { "data-slot": "rows", className: cn('m-0 flex list-none flex-col gap-3 p-0', '[&>li]:min-w-0 [&>li]:[overflow-wrap:anywhere]', className), ...props }));
}
export { Rows };
