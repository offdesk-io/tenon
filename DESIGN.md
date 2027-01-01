# DESIGN — Tenon v1, the OFFDESK theme

The first file to open before building or changing a screen in an app on Tenon v1. The
[README](README.md) is the reference for each part's props; [docs/ui-rules.md](docs/ui-rules.md)
is the rules every screen follows; [docs/layout.md](docs/layout.md) is how wide a page is and how it sits on the grid. This file says what the OFFDESK theme looks like in words and
gives one recipe per kind of screen, each with its page width, a screenshot and the Binder file to copy. It
covers the OFFDESK theme only, in light and dark.

Screenshots in `docs/screenshots/` were taken from Binder with invented data only.

## The look in words

- **Type.** Archivo Variable everywhere, headings in the same family at weight 600; the page
  title (`main h1`) is stretched to 112% width. Machine-ish labels (table heads, tab labels,
  anything with `data-mono`) are IBM Plex Mono, 10.5px, weight 500, uppercase, 0.1em tracking,
  in the muted color. `data-figure` on such a label keeps the case, for figures with units.
- **Corners.** Square. `--radius` is 0.
- **Borders and surfaces.** One hairline per box: panels, cards, dialogs, sheets, popovers and
  dropdowns carry a single 1px line edge in `--border`; never a box inside a box. There are no
  shadows anywhere. The page sits on `--background` (warm light grey in light, near-black in dark);
  cards and panels are `--card` (white in light, dark grey in dark).
- **Buttons.** One solid primary button per view, filled with `--primary` (near-black in light,
  near-white in dark). Outline and secondary buttons are transparent with a `--border` line and
  fill `--hover` on hover. The selected tab or segment fills its whole cell the same way.
- **Fields.** Inputs, textareas, selects and checkboxes sit on the `--card` fill with a 1px
  `--field-line` border, square corners; an invalid field gets a `--destructive` border.
- **Focus.** A 2px orange outline (`--orange`, #e2481c), offset 2px, drawn flush inside menus,
  tabs and the top bar. Never removed.
- **Density.** A list page stacks its blocks with gap-3; inside one panel stack, gap-4. Panel
  content pads itself and spaces children with gap-2. A form spaces fields gap-3 and sections
  gap-4. In the record drawer, sections sit 24px apart with a hairline between.
- **Status color.** From the tokens, never a hex in a component: the `--success-text` /
  `--success-subtle` / `--success-border` triple for done or won, `--warning-text` /
  `--warning-subtle` / `--warning-border` for due soon, `--error-text` / `--error-subtle` /
  `--error-border` and `--destructive` for failed, `--info-text` / `--info-subtle` /
  `--info-border` for neutral information, `--running-text` / `--running-subtle` /
  `--running-border` for in progress. Overdue is `--due-over`, due soon is `--due-soon`. Tags
  take `--tag-1` through `--tag-10`. In the top bar, the current view is foreground text with an
  orange underline.

## Screen recipes

Each recipe lists its parts in order, the spacing, the states, the phone behavior, a screenshot,
and the file in Binder (the app that already has it right) to copy. Paths are relative to
Binder's repo.

### List page

Screenshots: `docs/screenshots/list-desktop-light.png`, `list-desktop-dark.png`,
`list-phone-light.png`. Copy: `web/src/pages/PartnersPage.tsx` and
`web/src/components/FilterBar.tsx`.

Width: Full, `Page width="full"`. The list and its filter bar run to the page margin.

1. A screen-reader-only `h1` naming the page.
2. The filter bar: Tenon's `FilterBar` with `start` holding the page's own controls (a
   `SegmentedControl` for the view or kind, extra `Dropdown`s), `search` holding a `SearchField`
   labelled `Filter <noun>`, `controls` holding the owner `Dropdown` labelled "Handled by"
   (`className="w-40 max-md:flex-1"`), and `action` holding one `Button` with an add icon reading
   "Add new" (`data-page-add`). The bar's own order is: page controls, filter box, Handled by,
   Add new alone at the far end.
3. One `section` per group (`flex flex-col gap-3`): a screen-reader-only `h2`, an optional
   destructive `Alert` for a failed move, an `EmptyNote` when empty, then the list or the board.

Page root is `flex flex-col gap-3`. States: loading is the app's `Loading` part, an error is an
`Alert` with `variant="destructive"` and the message in `AlertDescription`, empty says
"Nothing matches these filters." when a filter is set and "No <noun> yet." when the list is simply
empty. On a phone the bar's controls wrap and take `max-md:flex-1`, and a table's head row is
hidden in favor of one column.

Three list details the reference screens settle:

- A record's name is a medium-weight link (`LINK` in the spacing recipes below), and a marker
  icon, when there is one, sits before the text, not after it.
- Row actions are text-only outline small buttons
  (`buttonVariants({ variant: 'outline', size: 'sm' })`), no icons on them.
- A checklist or edit-in-place list is one compact row per record: name and destination, then
  inline inputs with placeholders (`placeholder="What"`) and a bare checkbox with its label. Not a
  card per record, and not a table.

### Board

Screenshots: `docs/screenshots/board-desktop-light.png`, `board-desktop-dark.png`,
`board-phone-light.png`. Copy: `web/src/components/ui/board.tsx` and
`web/src/pages/pipeline/PipelineColumns.tsx`.

Width: Full, `Page width="full"`. The columns keep their own width and the board scrolls sideways.

1. `Board`, horizontal scroll, one `BoardColumn` per stage.
2. Column head: the title, a count pill, an optional total, and a fold button when foldable.
3. Column body: one `ItemCard` per record (the app's own card wraps it and passes the rest
   through), or a dashed empty box reading "Nothing here".
4. Column footer: `ColumnAdd`, a ghost button reading "Add <noun> to <stage>".

**Card rule:** a card has no colored side stripe. Only a column has a colored top border, and
only when the column shows a status (a stage, a kind). The color travels as the column's own
inline style. `ItemCard` fills through its `eyebrow`, `title`, `summary`, `tags`, `meta` and
`footer` slots, and its `accent` sets `--card-accent`, which the OFFDESK theme reads as the
status dot's colour in the tags.

Spacing: the board root is a flex row with `overflow-x-auto`; columns are `w-80`, on a phone
`w-[calc(100%-2rem)]` with snap scrolling; the body spaces cards with gap-2. A column draws only its
first `pageSize` cards when one is set (the app opts in, e.g. `pageSize={10}`) — the board's or the
column's own, 0 drawing all — with a "See more (n)" button at the foot of the cards inside the
scrolling body, which draws that many more per press. The head's count counts every card; a card in the air is drawn even past the cut;
a drop on a cut column lands at the index the visible cards give. Drag states:
the dragged card dims, a pending card shows progress, a column that accepts a drop fills with
`--hover`. A folded column becomes a narrow rail with a vertical title. Keyboard: pick up and drop
with Space, move with the arrows, Esc puts back.

### Calendar

No screenshot yet. `CalendarView` is Tenon's; copy the page around it (the month's name in the
filter bar, the steps with no date) from Binder: `web/src/pages/CalendarPage.tsx`.

Width: Full, `Page width="full"`.

1. `FilterBar` over one hairline, with the month's name in `start` (`data-month-name` keeps the room
   of the longest) and the narrowing controls in `search` and `controls`.
2. `CalendarView`, one month per `section` with an `h2` ("April 2031"), or `labelledBy` to a heading
   elsewhere when one month is shown.
3. Each month is a table: weekdays as column heads (mono, muted), weeks as rows. A day is a `td` with
   `data-day`; a neighbour's day carries `data-outside`, today `data-today` and `aria-current="date"`.

Days split by hairlines with no box round them; today is an orange rule across the top of its day. Items
sit in the day, untimed first then by the clock. With `onMoveItem`, a dragged item dims and the day it is
over lights with a dashed outline (`data-drop`); by keyboard, Space picks an item up, the arrows carry it
a day or a week, Space puts it down, Escape puts it back. `maxPerDay` folds a busy day behind "See all".
From 1200px up, `fill` makes the weeks share the parent's height and a day's list scrolls inside itself.

### Record drawer

Screenshot: `docs/screenshots/drawer-desktop-light.png`. The panel, sections and
fields are Tenon's (`SheetPanel`, `SheetSection`, `SheetFields`); copy only the record's
own wiring from Binder: `web/src/components/OrgDrawer.tsx`.

1. `SheetPanel` on the right, resizable, default width 512, width remembered in storage.
2. Header: the record's name in the heading style, tools, and a close button.
3. Body: `flex flex-col gap-6`, padded, scrollable, with one `SheetSection` per group of facts.
4. A section: a head with the title (small, semibold, heading font), an optional count and an
   optional action, then its lines; sections are separated by a hairline and 24px.
5. Fields: `SheetFields` lays out in two columns once the sheet is 700px wide (main column wider
   than the side one), one column below; each `SheetField` is a muted small label over its
   control, gap-1.5.

States: loading while the record loads; an error shows a destructive `Alert` titled "Could not
open this record" with a Retry button; deleting closes the drawer. On a phone the sheet takes the
full width and the fields stack in one column.

### Form

Screenshot: `docs/screenshots/form-desktop-light.png`. Copy:
`web/src/components/OrgForm.tsx` and `web/src/components/StepModal.tsx`.

Width: Reading, `Page width="reading"`, when the form is a page of its own. In a `Modal` the box sets the width.

1. `Modal` > `ModalContent` with `size="md"`: `ModalHeader` with the title, `ModalBody` holding
   `form` with `flex flex-col gap-4`, `ModalFooter` with the actions.
2. Inside the form: an optional destructive `Alert` for the save error, then one
   non-collapsible section per group of fields, each section's fields spaced gap-3.
3. A field is `FormField` with one label (and a `hint` only when it saves a mistake); the
   hint line becomes the error message. Choices are `SegmentedControl` groups or `Dropdown`s.
4. Footer: delete (only when editing), a spacer, Cancel as an outline small button, Save as the
   single solid submit button tied to the form's id.

Validation copy is plain sentences ("Say what is next."). On a phone the sections stack and the
segmented controls wrap.

### Overview

Screenshots: `docs/screenshots/overview-desktop-light.png`, `overview-desktop-dark.png`. Copy:
`web/src/pages/HomePage.tsx` and `web/src/components/Trends.tsx`.

Width: Contained, `Page width="contained"`, with its grids on the layout grid.

1. The filter bar with only `start`: a `SegmentedControl` for the period.
2. A figures row: `grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3` of `Stat` tiles.
3. `Trends`: three `Panel`s in `grid items-start gap-3 lg:grid-cols-3`, each with a
   `TrendChart` and `SeriesToggles` to show or hide lines; straight lines, square marks, isolated
   points shown.
4. A panels grid (`md:grid-cols-2 xl:grid-cols-4`, or `lg:grid-cols-3` when there are three): each
   `Panel` has `PanelHeader` with `PanelTitle` and an optional `PanelCount` or `PanelAction` in
   the header, and `PanelContent` with the list.

Each panel has its own states: `Loading` while loading, a destructive `Alert` on error, an
`EmptyNote` when empty (boxed variant when there is nothing to act on), then its rows. A figure
with no real value is hidden, never shown as zero.

## Spacing recipes

From Binder's `web/src/lib/classes.ts` — copy these constants rather than re-deriving them:

- `STACK` = `flex flex-col gap-4` — a page's stack of blocks.
- `CLUSTER` = `flex flex-wrap items-center gap-2` — buttons and tags in a wrapping row.
- `TOOLBAR` = `flex flex-wrap items-center justify-between gap-x-4 gap-y-2` — a page's title row.
- `PAGE_TITLE` = `m-0 min-w-0 font-heading text-xl font-medium [overflow-wrap:anywhere]`.
- `SPLIT` = `grid items-start gap-4 lg:grid-cols-3` — main and side columns; `MAIN_COL` and
  `SIDE_COL` are the two columns.
- `CAPTION` = `text-xs text-muted-foreground` — captions, dates, who did it.
- `LINK` = `font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline` —
  a text link inside a panel or list.

## Which part do I use

In Tenon, imported from `@tiagopedras/tenon/react`: `Board`, `BoardColumn`, `ColumnAdd`,
`CalendarView`, `Stat`, `TrendChart`, `SeriesToggles`,
`SegmentedControl`, `SegmentedToggles`, `AppHeader`, `HeaderSearch`, `AccountMenu`, `FilterBar`,
`SearchField`, `Input`, `ItemCard`, `Button`, `buttonVariants`, `DropdownMenu` and its subparts, `Badge`,
`badgeVariants`, `ToneBadge`, `ToggleChip`, `Checkbox`, `Switch` (a setting that takes effect at once), `Textarea`, `Panel`, `PanelHeader`,
`PanelTitle`, `PanelContent`, `PanelAction`, `PanelCount`, `Tabs` and its subparts, `Dialog` and
its subparts, `Sheet` and its subparts, `SheetPanel`, `useSheetTools`, `SheetSection`, `SheetFields`,
`SheetField`, `SheetFieldRow`, `Alert`, `AlertTitle`, `AlertDescription`, `AlertActions`,
`Spinner`, `Modal`, `ModalContent`, `ModalHeader`, `ModalBody`, `ModalFooter`, `FormField`,
`FormFieldGroup`, `FormFieldLabel`, `FormFieldNote`, `DropGhost`, `useCardDrag`,
`Rows`, `Item` and its subparts, `Table` and its subparts, `Page` for a page's width and margin, and
`Bleed` for a site band.

Styled by the theme but kept as each app's own shadcn copy (Tenon's rules reach their
`data-slot` names): select, command.

Not exported yet, a prototype: the phone step slider in `src/StepSliderPhone.tsx` — try `demo/step-slider.html`, a 390px
demo page built from `dist/`.

Still only in Binder, copy from the files named above: `PipelineColumns`,
`OrgDrawer`, `OrgForm`, `StepModal`, `StageTable`, `StageGroup`, `OrgCard`,
`EmptyNote`, `Loading`, `KindTag`, `Star`, `Trends`, `Dropdown`.
