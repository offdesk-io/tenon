import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn.js'

export interface AppTab {
  /** Where the tab goes. Also its key, so two tabs never share one. */
  to: string
  label: string
  /** Match the address exactly, for a tab at "/". Passed on to `renderLink`. */
  end?: boolean
  /** The tab of the view on screen. The default link marks it `aria-current="page"`. */
  current?: boolean
}

export interface AppHeaderLinkProps {
  tab: AppTab
  /** The tab's class. Put it on the link, or the tab style is lost. */
  className: string
  current: boolean
  children: ReactNode
}

export interface AppHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The wordmark, usually a link home. */
  brand?: ReactNode
  tabs?: AppTab[]
  /** Draws a tab's link, for a router's own link or for attributes and classes an app adds. */
  renderLink?: (props: AppHeaderLinkProps) => ReactNode
  /** Between the tabs and the actions, pushed right. On a phone it takes a row of its own. */
  search?: ReactNode
  actions?: ReactNode
}

const TAB = cn(
  'relative inline-flex h-[calc(100%-1px)] items-center justify-center px-3 text-sm font-medium whitespace-nowrap text-foreground/60 no-underline transition-colors outline-none',
  'hover:text-foreground hover:no-underline focus-visible:rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-muted-foreground dark:hover:text-foreground',
  'aria-[current=page]:text-foreground',
  'after:absolute after:inset-x-0 after:bottom-[-5px] after:h-0.5 after:bg-foreground after:opacity-0 after:transition-opacity aria-[current=page]:after:opacity-100',
)

const plainLink = ({ tab, className, current, children }: AppHeaderLinkProps) => (
  <a href={tab.to} className={className} aria-current={current ? 'page' : undefined}>{children}</a>
)

/**
 * The bar at the top of an app: brand, the views as line tabs with the current one underlined, a search slot and
 * actions. It is one row. Below 768px a bar with `search` wraps, and the search takes the second row. At the top of a
 * phone's screen it is padded clear of the notch. base.css gives its height as `--tenon-app-header-height`, so a change
 * to the padding or the rows here changes it there.
 */
export const AppHeader = forwardRef<HTMLElement, AppHeaderProps>(function AppHeader(
  { brand, tabs, renderLink = plainLink, search, actions, className, ...props },
  ref,
) {
  return (
    <header
      ref={ref}
      data-slot="app-header"
      className={cn(
        'sticky top-0 z-20 flex items-center gap-x-4 gap-y-2 border-b bg-background px-4 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] pb-2 text-sm text-foreground',
        search ? 'flex-wrap md:flex-nowrap' : '',
        className,
      )}
      {...props}
    >
      {brand && <div className="flex shrink-0 items-center [&_a]:flex">{brand}</div>}
      {tabs && tabs.length > 0 && (
        <nav aria-label="Main" className="min-w-0 flex-1 overflow-x-auto">
          <ul className="m-0 flex h-8 w-max list-none items-center gap-1 p-[3px]">
            {tabs.map((t) => <li key={t.to} className="h-full">{renderLink({ tab: t, className: TAB, current: !!t.current, children: t.label })}</li>)}
          </ul>
        </nav>
      )}
      {!tabs?.length && <div className="flex-1 max-md:hidden" />}
      {search && <div data-slot="app-header-search" className="order-last min-w-0 flex-[1_1_100%] md:order-none md:w-56 md:flex-none">{search}</div>}
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </header>
  )
})
