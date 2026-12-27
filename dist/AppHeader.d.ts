import { type HTMLAttributes, type ReactNode } from 'react';
export interface AppTab {
    /** Where the tab goes. Also its key, so two tabs never share one. */
    to: string;
    label: string;
    /** Match the address exactly, for a tab at "/". Passed on to `renderLink`. */
    end?: boolean;
    /** The tab of the view on screen. The default link marks it `aria-current="page"`. */
    current?: boolean;
}
export interface AppHeaderLinkProps {
    tab: AppTab;
    /** The tab's class. Put it on the link, or the tab style is lost. */
    className: string;
    current: boolean;
    children: ReactNode;
}
export interface AppHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** The wordmark, usually a link home. */
    brand?: ReactNode;
    tabs?: AppTab[];
    /** Draws a tab's link, for a router's own link or for attributes and classes an app adds. */
    renderLink?: (props: AppHeaderLinkProps) => ReactNode;
    /** Between the tabs and the actions, pushed right. On a phone it takes a row of its own. */
    search?: ReactNode;
    actions?: ReactNode;
}
/**
 * The bar at the top of an app: brand, the views as line tabs with the current one underlined, a search slot and
 * actions. It is one row. Below 768px a bar with `search` wraps, and the search takes the second row. At the top of a
 * phone's screen it is padded clear of the notch. base.css gives its height as `--tenon-app-header-height`, so a change
 * to the padding or the rows here changes it there.
 */
export declare const AppHeader: import("react").ForwardRefExoticComponent<AppHeaderProps & import("react").RefAttributes<HTMLElement>>;
