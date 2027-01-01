# Tenon

Tenon 1 is a theme for apps built on [shadcn/ui](https://ui.shadcn.com) and Tailwind 4. It is plain CSS: the variables
shadcn components read, the fonts they draw in, and the rules that give shadcn's own parts their look. Two or more apps
can load it and look like one family, and a color changed here changes in all of them. A few React components come with
it, for the parts those apps had each drawn for themselves.

## Why it is mostly a theme

shadcn components are copied into an app and edited there, so each app owns its markup. What the apps have in common is
the look, and a look can travel as CSS alone. An app that loads only the CSS needs no React for it, and the files in
`css/` are the source and the thing you install.

A component moves in here once two apps show the same one. Some are shadcn's own, such as `Button`, `Dialog` and
`Checkbox`: the apps' copies had stayed the same file, so one copy does. The rest of what an app makes for itself stays in
that app. Tenon's rules reach only the `data-slot` names of shadcn's parts and of its own, so an app
styles its own pieces in its own stylesheet, with Tenon's variables.

## Installing it

```json
"dependencies": {
  "@tiagopedras/tenon": "github:offdesk-io/tenon#v1.2.0"
}
```

The app brings Tailwind 4, `tw-animate-css` and `shadcn`. The fonts come with Tenon. Import it from the app's own CSS
file, after those three and before the app's own rules:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@tiagopedras/tenon/theme.css";
```

It has to be a CSS `@import` in the same file as Tailwind's. Tenon declares its utilities (`bg-background`,
`text-muted-foreground`, `font-heading`) in an `@theme` block, and Tailwind only sees a block that is part of the
stylesheet it is compiling. An import from JavaScript would be a stylesheet of its own.

`theme.css` loads three files in the order they need: `base.css`, `offdesk.css` and `1984.css`. Each is also exported
under its own name, for an app that wants fewer. `base.css` always comes first, because a theme overrides it at equal
weight and wins by being later.

## Choosing a theme

The theme is a class on `<html>`, and the app sets it. OFFDESK is the default to start from.

| Theme | Classes |
| --- | --- |
| OFFDESK, light | `theme-offdesk light` |
| OFFDESK, dark | `theme-offdesk dark` |
| 1984, dark only | `theme-1984 dark` |
| Plain shadcn, light | none, or `light` |
| Plain shadcn, dark | `dark` |

Both dark themes carry `dark` as well as their own class, so Tailwind's `dark:` variant works in them. Set the classes
before the first paint, in a small script in the page's head, or a dark page flashes light as it loads.

## Working with it

Beyond the shadcn set, every theme has variables for status (`--success-text`, `--success-subtle`, `--success-border`,
and the same for warning, error, info and running), due dates, ten tag colors, `--selected`, `--faint` and
`--focus-accent`. The status, due, selected and focus ones have utilities too, such as `text-success-text`,
`text-status-over` and `border-border-accent`. OFFDESK adds a few that exist only under its class: `--mono-font`,
`--field-line`, `--hover` and `--orange`.

OFFDESK prints its small labels in a monospaced capital. Table heads and tabs get it on their own, and `data-mono` on any
other label gives it the same type. Put `data-figure` on a label that holds a number with a unit, such as "7d", to keep
its case.

The two themes' rules are unlayered on purpose. shadcn sets its look with utilities on each element, and a rule inside a
layer would lose to them. It also means a utility cannot override a themed property, so an app that needs an exception
writes a rule of its own after the import. The selectors are kept light for that reason, mostly a class and an attribute
or two. When you group selectors in `:is(...)`, remember the whole group weighs as much as its heaviest member.

## The React parts

`Stat` is one figure with a label and a caption, `TrendChart` draws counts over time as lines or stacked bars, and
`SeriesToggles` is the row of chips that names a chart's lines and hides them. `AppHeader` and `AccountMenu` are the top
bar, `Page` and `Bleed` set a page's width, `SegmentedControl` and `SegmentedToggles` are rows of joined buttons, `FilterBar` is the row over a list, and `useCardDrag`
moves cards on a board, all described below. The CSS import above is all the setup there is: `base.css` tells Tailwind to read their classes.

They need React 18 or later, `@base-ui/react` 1.9.0 and `@remixicon/react` 4.9.0, which the app installs itself. Tenon
names them as peers so there is only ever one copy of each on the page. An app that takes just the CSS needs none of them.

```tsx
import { SeriesToggles, Stat, TrendChart } from '@tiagopedras/tenon/react'

const series = [
  { name: 'Calls', color: 'var(--tag-1)', values: [2, 3], hidden: hidden.includes('Calls') },
  { name: 'Emails', color: 'var(--tag-4)', values: [1, 3], hidden: hidden.includes('Emails') },
]

<Stat eyebrow="Calls" value={5} caption="Past two weeks" />
<TrendChart label="Messages, per week" points={[{ key: 'w1', label: '23 Nov' }, { key: 'w2', label: '30 Nov' }]} series={series} totals={[3, 6]} />
<SeriesToggles series={series} onToggle={toggle} showTotals />
```

The app keeps the state. It says which series are hidden and whether the chart is lines or bars, because an app may want
to remember either one, and the two parts can then sit wherever the page needs them. Colors are any CSS color, so an app
keeps its own palette. A `Stat` with `onClick` is a real button.

Pointing at a value or tabbing to it opens a tip, and Escape closes it. Lines often meet at the same count, and only the top one can be pointed
at, so the tip lists every line at that spot. `renderTip` writes it another way, and `hitProps` puts an app's own class
or `data-` attributes on the point itself. Points at zero are left out, since a quiet series would add a row of them to
tab through, and `showZeros` brings them back.

Each part takes a `className`, a `style`, a ref and any attribute its element does. `AccountMenu` is one exception, with
only the props shown below. The other is on React 18, where the smaller pieces of a menu, dialog, modal, sheet, panel,
alert or set of tabs (a title, a footer, a single tab) take no ref.

### The top bar

```tsx
import { AccountMenu, AppHeader, HeaderSearch } from '@tiagopedras/tenon/react'

<AppHeader
  brand={<a href="/">Acme</a>}
  tabs={[{ to: '/', label: 'Home', current: true }, { to: '/list', label: 'List' }]}
  search={<HeaderSearch value={text} onChange={setText} placeholder="Search" />}
  actions={<AccountMenu name="Ana" signOut="/auth/logout" theme={theme} themes={themes} onTheme={setTheme} />}
/>
```

A tab is a plain link unless `renderLink` draws it. That is where a router's link goes in, or an app's own classes and
`data-` attributes, as long as the link keeps the `className` it is given. `brand` and `actions` take any node and are
left alone between redraws, so an app can put an empty element in either one and move its existing page into it.

`HeaderSearch` is a plain field from 768px up. On a phone it is an icon beside the actions. A tap opens the field across
the bar with the cursor in it, and the X or Escape clears it and closes it. It stays open while there is text in it, so a
page whose search is already filled starts that way. Its `ref` has a `focus()`, which opens it first, for a shortcut such
as `/`. An app that leaves `search` out gets no icon.

The bar is one row at every width. In a page drawn up to the screen's edges (`viewport-fit=cover`) it is padded clear of a phone's notch. Its height, with that padding, is
`--tenon-app-header-height` on the root element, there only while a bar is, so anything sticky under it can sit at
`top: var(--tenon-app-header-height, 0px)` and add nothing for the notch. It counts 32px controls. An app that puts
taller ones in the bar sets the variable to its own height on `<body>`.

The names of the themes, their groups (`themes` is a list of lists) and remembering the choice all belong to the app.
`signOut` is the address Sign out posts to, and without it there is no Sign out.

### Page widths

```tsx
import { Bleed, Page } from '@tiagopedras/tenon/react'

<Page width="full" as="main">{board}</Page>
<Page width="contained">{overview}</Page>
<Page width="reading">{form}</Page>

<Page width="contained" variant="site">{hero}</Page>
<Bleed as="section" aria-label="Clients" className="bg-card py-16">{logos}</Bleed>
```

Every page takes one of the three widths in [docs/layout.md](docs/layout.md), and `Page` holds it with the page
margin, so nothing inside sets a page-wide `max-width` or side padding of its own. Full runs to the margin, for boards,
calendars and wide tables. Contained caps the content at 80rem and centers it. Reading holds the 40rem measure at the
margin's edge. The class and any attribute go on the outer element, which holds the margin; a contained or reading
page puts its children in a box inside it (`data-slot="page-content"`), which holds the cap.

The widths come from the layout tokens in the OFFDESK theme: `--page-margin`, `--gutter`, `--container`, `--measure`
and `--measure-wide`. `variant="site"` gives a page the site's wider margin, and so does `data-layout="site"` on any
element above it, such as `<body>`. In a theme without the tokens `Page` falls back to the same values, so it keeps its
shape in 1984 and plain light and dark.

`Bleed` is the site's band: its class, usually a background and some vertical padding, goes on an element the full
width of the screen, and its content sits in the Contained box at the site's margin. It goes straight in the page's
main, beside the `Page`s, never inside one. Apps don't use it. There is no grid part: lay out inside a page with
Tailwind's `grid-cols-*` and `col-span-*`, using the spans and recipes in docs/layout.md.

### Segmented buttons

```tsx
import { SegmentedControl, SegmentedToggles } from '@tiagopedras/tenon/react'

<SegmentedControl aria-label="View" value={view} onChange={setView} options={[{ value: 'board', label: 'Board' }, { value: 'list', label: 'List' }]} />
<SegmentedToggles
  aria-label="Buckets"
  values={on}
  onToggle={toggle}
  options={[{ value: 'work', label: 'Work', color: 'var(--tag-1)', count: 4, title: 'Open tasks', 'data-key': 'w' }]}
/>
```

They look alike and work differently. `SegmentedControl` picks one: Tab reaches it once and the arrow keys choose, and
with `onClear` the chosen one can be unpicked. `SegmentedToggles` has any number on: each segment is a toggle button with
its own Tab stop, and `onToggle` gets the value that was pressed. What a press changes is the app's to say, so an "All"
segment is an option like the rest.

An option can have a dot in any CSS color, a count, a `title`, a `className` and `data-` attributes, and its button always
carries `data-value`. A row too long for its place scrolls sideways, and brings the segment that is on or in focus into
view. Inside a flex row of the app's own, give the box round it `min-w-0`, or that box grows to fit the segments.

### The phone step slider (prototype, not exported yet)

The phone step slider is a prototype in `src/StepSliderPhone.tsx` — it is not on the package's exports until it is approved,
so nothing ships publicly with it. Try it on a phone or in a browser at `demo/step-slider.html` (a self-contained page built
from `dist/` with `node demo/build.mjs` after `npm run build`): a 390px phone frame holding two sliders with the stop lists
Binder's record page uses, no real names. `test/step-slider-phone.test.mjs` covers it, importing the built file directly.

When it is approved, it takes the shape below and joins the exports:

```tsx
import { StepSliderPhone } from '@tiagopedras/tenon/react'

<StepSliderPhone
  aria-label="Status"
  steps={[{ value: 'contacted', label: 'Contacted' }, { value: 'in_conversation', label: 'In conversation' }, /* … */]}
  value={status}
  onChange={setStatus}
/>
```

A fixed set of stops for a narrow screen: the handle stays fixed at the middle of the box and the belt — rail, fill, ticks
and labels — slides behind it while you drag, so a slider with many stops stays usable at 390px. `slotWidth` is one stop's
slot on the belt, 72px unless set. A drag reports once, when the pointer lifts, and the belt snaps to the stop under the
handle; the handle itself is the `role="slider"`, so the arrows, Home and End move and report too, and tapping a label
picks its stop. A stop's `data-` attributes land on its label. Stops carry no colour of their own: status colours are kept for messages.

### The filter bar

```tsx
import { FilterBar, SearchField } from '@tiagopedras/tenon/react'

<FilterBar
  start={<SegmentedControl aria-label="View" value={view} onChange={setView} options={views} />}
  search={<SearchField aria-label="Filter tasks" value={text} onChange={(e) => setText(e.target.value)} />}
  controls={<StatusMenu />}
  action={<Button onClick={add}>Add</Button>}
/>
```

The bar is a layout and the app fills it. It runs from the page's own controls to the search, then any other controls,
with the action alone at the far end. A slot left out takes no room. What does not fit goes on to the next row, unless
the bar is `oneRow`: then from 768px up it stays on one, and segmented buttons at the start scroll in the space the rest
leaves them. The bar sets the search's width, from 160px (224px with `oneRow`) to 256px, and the whole row on a phone.

A page may already have its search field, written in its HTML and bound by plain scripts before React loads. Pass that
element as `input` and `SearchField` moves it in and gives it the look:

```tsx
<SearchField input={document.querySelector<HTMLInputElement>('#q')} />
```

It is the same element throughout, so its id, its listeners, the focus and what is typed in it stay through every redraw.
Its placeholder, label and value stay the page's to set, and a `ref` on the `SearchField` is that same element. Pass
another element, or `null`, and the first one comes out of the page without the look.

### The board

```tsx
import { Board, BoardColumn, ColumnAdd } from '@tiagopedras/tenon/react'

<Board
  aria-label="Pipeline"
  columns={[{ key: 'lead', label: 'Lead', colour: 'var(--tag-1)' }, { key: 'won', label: 'Won' }]}
  items={orgs}
  getKey={(o) => o.id}
  getColumn={(o) => o.status}
  onMove={move}
  renderCard={(o) => <OrgCard org={o} />}
/>
```

`Board` draws one `BoardColumn` per `columns` entry: the head with the title, a count and an optional figure, the body
with the cards, and the footer. `foldable` adds a button that folds a column to a narrow rail, remembered per device
when `foldKey` is set. With a `pageSize` set, a column draws only its first `pageSize` cards — the board's, or the
column's own `pageSize` override, 0 drawing every card — and puts a "See more (n)" button at the foot of its
cards, inside the scrolling body, which draws that many more on each press. The head's `count` counts every card. A
card in the air is drawn even past the cut, and a drop on a cut column lands at the index its visible cards give.
`pageSize` is opt-in — unset draws every card, so nothing changes until a consumer passes one, e.g. `pageSize={10}`.

### Dragging cards

```tsx
import { useCardDrag } from '@tiagopedras/tenon/react'

const drag = useCardDrag({ onDrop: ({ card, to, after }) => move(card, to, after) })

columns.map((c) => (
  <section key={c.id} {...drag.columnProps(c.id)} data-over={drag.over?.to === c.id || undefined}>
    <h2>{c.name}</h2>
    <div>
      {drag.withGhost(c.id, c.cards.map((t) => (
        <article key={t.id} data-card={t.id} {...drag.cardProps(t.id, c.id)} data-faded={drag.dragging === t.id || undefined}>{t.title}</article>
      )))}
    </div>
  </section>
))
```

The hook does the dragging and the app keeps its own columns, cards, order and saving. While a card is in the air, a ghost as
tall as it sits in the list where it will land. `after` is the key of the card it lands under, or `''` for the top. The whole
column takes the drop: over its head the card goes to the top, and over its foot to the end. In its own place the ghost
stands in for the card, so the column keeps its height.

Give `columnProps` to the column's outermost element and `cardProps` to each card, whose element carries the card's key in
`data-card` (`cardAttribute` names another attribute). `withGhost` takes the cards with their keys on them, all children of
one element. Test what it returns before you draw an empty column's words, since the ghost takes their place.

Some boards decide the place themselves. `place` is asked with the pointer's own answer and says where the card will
really land, which is what a sorted column needs. It answers `null` for no ghost, and a drop there still counts. `counts` passes over cards the
dragged one is not ordered against. A column `canDrop` turns down shows no ghost and is `refused` in `drag.over`.

`onEnd` is called once however the drag ends, after `onDrop`. The ghost's look is in `base.css` and it has no class of its
own, so the class given to `withGhost` is the only one on it. It works with a mouse or a trackpad: browsers start no such drag from a finger.

### The calendar view

```tsx
import { CalendarView } from '@tiagopedras/tenon/react'

<CalendarView
  aria-label="April"
  items={steps}
  months={['2031-04']}
  today="2031-04-15"
  getKey={(s) => s.id}
  getDate={(s) => s.date}
  getTime={(s) => s.time}
  renderItem={(s, ctx) => <span>{ctx.time && `${ctx.time} `}{s.title}</span>}
  onMoveItem={(s, day) => move(s, day)}
/>
```

Month grids with things on their days: each month is a table, weeks as rows and weekdays as heads, Monday first, dates local
`YYYY-MM-DD`. `months` unset draws every month from the first item's to the last's, or this month. With one month shown,
the days of the months either side that fill its first and last weeks are live too; with several, such a day draws bare.
A day cell carries `data-day`, `data-outside` for a neighbour's day and `data-today`, and one lit as a drop target `data-drop`.

With `onMoveItem` every item is draggable to another day, by pointer or keyboard: Space picks it up, the arrows carry it a
day or a week, Space or Enter puts it down, Escape puts it back, each step said in a live region. The calendar never moves an
item itself — `onMoveItem` answers the drop, and a promise holds the item on its new day, faded, until it settles. `maxPerDay`
folds a busy day behind a "See all" button, and `fill` takes the parent's height from 1200px up.

### Rows, items and tables

```tsx
import { Rows, Item, ItemContent, ItemTitle, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@tiagopedras/tenon/react'

<Rows as="ol"><li>One line</li></Rows>

<Item variant="outline" size="sm">
  <ItemContent><ItemTitle>A name</ItemTitle><ItemDescription>A line</ItemDescription></ItemContent>
  <ItemActions><Button size="sm" variant="outline">Do</Button></ItemActions>
</Item>

<Table aria-label="People">
  <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
  <TableBody><TableRow><TableCell>Ana</TableCell></TableRow></TableBody>
</Table>
```

`Rows` is a `ul` (or `ol`) of lines spaced the way a panel spaces its own: activity, search hits, the timeline. `Item` and
its `ItemGroup`, `ItemSeparator`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemHeader`
and `ItemFooter` are one row's worth of a list, in `default`, `outline` or `muted` and `default`, `sm` or `xs`; `Item` can
also `render` another element. `Table` and its subparts are the table under the theme's `table-*` slots, so the OFFDESK
rules (mono heads, hairline rows) reach them wherever they are used.

### The shadcn parts

`Button`, `Input`, `Textarea`, `Checkbox`, `Switch`, `Badge`, `Tabs`, `Dialog`, `Sheet` and `DropdownMenu` are shadcn's, on Base UI,
with the props shadcn documents. Three more are drawn from the same pieces:

```tsx
import { Panel, PanelAction, PanelContent, PanelCount, PanelHeader, PanelTitle, ToggleChip, ToneBadge } from '@tiagopedras/tenon/react'

<Panel>
  <PanelHeader>
    <PanelTitle>People<PanelCount>4</PanelCount></PanelTitle>
    <PanelAction><ToggleChip pressed={mine} onClick={toggleMine}>Mine</ToggleChip></PanelAction>
  </PanelHeader>
  <PanelContent>Ana <ToneBadge variant="error" dot>Overdue</ToneBadge></PanelContent>
</Panel>
```

`Panel` is a titled section of a page, with an `h2` unless `PanelTitle` is given another `as`. `ToggleChip` is a filter
that is on or off by itself, where `SegmentedToggles` is a set of them. `ToneBadge` is a badge in a status tone, a due-date
tone (`urgent`, `soon`) or one of the ten tag colors (`chart-1` to `chart-10`).

`Tabs` with a `line` list are the sections of a page, underlined as the top bar's views are. The app holds the choice, so
it can turn a change down, and a strip whose sections are drawn elsewhere on the page needs no `TabsContent`:

```tsx
<Tabs value={section} onValueChange={(to) => { if (saved) setSection(to) }}>
  <TabsList variant="line" aria-label="Settings sections">
    <TabsTrigger value="memory" title="What it remembers">Memory</TabsTrigger>
  </TabsList>
</Tabs>
```

### Switches

```tsx
import { Switch } from '@tiagopedras/tenon/react'

<Switch label="Send automatically" checked={auto} onCheckedChange={setAuto} />
<Switch aria-label="Reminders" defaultChecked name="reminders" />
```

`Switch` is for a setting that takes effect the moment it changes. For a choice that waits for Save, use a `Checkbox`.
It is Base UI's switch, so Space and Enter work it, and it takes `checked` with `onCheckedChange`, or `defaultChecked`
alone, plus `disabled` and `name`, which sends `on` with a form. `label` puts text beside it that names it and toggles
it. Without one it needs an `aria-label`, or an `id` that a `<label htmlFor>` elsewhere points at. The ref and the class
go on the switch itself.

The plain themes draw shadcn's pill. OFFDESK draws the brand's square switch: 44 by 22, a line in the text colour, and a
14px thumb. Off, the track takes the ground colour and the thumb the text colour. On, the track turns orange and the
thumb white (`--orange-foreground`). It slides in 150ms, or at once with reduced motion.

### Forms, boxes and messages

```tsx
import {
  Alert, AlertActions, AlertDescription, AlertTitle, Button, FormField, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Spinner,
} from '@tiagopedras/tenon/react'

<Modal open={open} onOpenChange={(open) => { if (!open) close() }}>
  <ModalContent size="md" onSubmitKey={save}>
    <ModalHeader title="New person" subtitle="At Acme" />
    <ModalBody>
      {failed && <Alert variant="destructive"><AlertDescription>{failed}</AlertDescription></Alert>}
      <FormField label="Name" required error={nameError} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      <FormField label="Channel" select value={channel} onChange={(e) => setChannel(e.target.value)}><option>Email</option></FormField>
      <FormField label="Notes" multiline rows={3} hint="Only the team sees these" />
    </ModalBody>
    <ModalFooter><Button onClick={save} disabled={saving}>Save</Button></ModalFooter>
  </ModalContent>
</Modal>
```

`ModalContent` is 400, 560, 760 or 912px wide (`sm`, `md`, `lg`, `xl`), and on a phone it takes the width. Its body scrolls
between the head and the footer. The focus starts on the box, or on a field with `autoFocus`, and goes back on closing to
what opened it. For a question whose first answer is the safe one, `initialFocus="footer"` starts it on the footer's first
button. `onSubmitKey` is ⌘↵ or Ctrl↵ from a text field, never from a button.

The app decides what closes the box. For one that has to be answered, let `onOpenChange` do nothing and give
`ModalHeader` `closeButton={false}`: Escape and a click outside then leave it open. Mounted inside React's `flushSync`, the
box is on the page when the call returns, so a plain script can go straight to its nodes.

`FormField` is a label, a control and one line under it, which is the hint, or the error when there is one. The ref and any
other prop go on the control, and an `id` is used for the label and the note too. `FormFieldGroup`, `FormFieldLabel` and
`FormFieldNote` put the same label and note round a control of another kind.

`Alert` comes in `default`, `info`, `success`, `warning` and `destructive`, with an `AlertTitle`, an `AlertDescription` and
`AlertActions` for its buttons, each optional. `Spinner` is 12, 16 or 20px (`sm`, `md`, `lg`), and its `label` is what a
screen reader says, "Loading" unless it is set.

## Running it beside version 0

Version 0 was a different thing, a token set with its own React components, and it stays available at its tags. Nothing
in version 1 replaces it by name, so an app can move across one screen at a time with both installed. Give version 1 an
alias:

```json
"dependencies": {
  "@tiagopedras/tenon": "github:offdesk-io/tenon#v0.29.0",
  "@tiagopedras/tenon-v1": "github:offdesk-io/tenon#v1.2.0"
}
```

Then import `@tiagopedras/tenon-v1/theme.css`. A packed file works the same way, as
`"@tiagopedras/tenon-v1": "file:<path>.tgz"`. Version 0's tokens all start with `--tenon-`, so the two sets do not
collide. The one name they share is `--tenon-app-header-height`, where version 1's wins while its bar is on the page.

## Changing it

The components are in `src/`, and `npm run build` compiles them into `dist/`. The built files are committed. An install
from a git tag then needs no compiler and no install scripts, which some package managers refuse to run.

`npm test` packs the package, installs it in throwaway apps and compiles it through Tailwind, then checks that every
variable read is defined, that OFFDESK's light and dark sets match, and that no app's own parts have crept in. It tests
the components as built, and fails when `dist/` is behind `src/`. A new
color goes in `:root` and `.dark` in `base.css` first, then in each theme that wants its own.

MIT licensed. The fonts keep their own licenses, in their packages.
