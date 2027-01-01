# UI rules

Rules for every agent that builds UI with Tenon. They come from Addy Osmani's LinkedIn post "How to unslop your UI"
(about 25 Dec 2026, crediting Gokhan Egri and Grant Evans, https://lnkd.in/p/ebwZMDkg) and from the `deslop-ui` skill in
github.com/gwevans/skills (MIT, read only, not installed). Both are credited here; the Tenon wording and examples are ours.

Where an app's own design rules conflict with these, follow the app. The Settled exceptions section lists where Tenon and our apps break these rules on purpose.

The test behind every rule: a screen is finished when you cannot delete anything more without the user losing something
they would act on.

## 1. Write less

- Delete any text the user can act without. Every extra line costs attention on every visit.
- Secondary explanations go in a `title` or a tooltip, as `SegmentedToggles` options do with `title`, or in the `hint` of a `FormField`.
- Use literal language. "Overdue tasks", not a clever header.
- One word per concept. If a thing is "Client" in the list, it is "Client" in the modal and the menu.
- No cute headers, zero-padded numbers ("01") or word separators ("word · word").
- Buttons name the action: `<Button>Create person</Button>`, never "Submit". `ModalFooter` holds that one button.
- No internal terms or jargon. A user who has never seen the code should read every label.
- Show each fact once per page. A `Stat` value that the `Panel` title count repeats is one too many.
- An input gets one label, through `FormField label=...`. Its one line underneath (`hint`) becomes the error when there is one, so use `hint` only when it saves a mistake.
- No slogans and no "X, not Y" copy.
- Never invent placeholder numbers. A `Stat` with no real value is hidden, not shown as "0" or "--".

## 2. Design less

- No decoration: glowing borders, gradients, pulsing dots. Tenon's themes already remove shadows (`--tw-shadow: 0 0 #0000` in `css/offdesk.css`); do not add them back.
- A tile earns its place only for a figure the user acts on. Unimportant KPIs go in a sentence or a table column, not a `Stat`.
- Minimal borders, never nested. A `Panel` carries one line edge (`box-shadow: 0 0 0 1px var(--border)` in the themes), so put no bordered box inside it. Separate its content with space.
- No colored left borders on rows or cards.
- Color and badges mean something or flag an exception. `ToneBadge variant="success"` on every row says nothing: if every row has a green badge, nobody reads them. Show the badge on the one row that differs, and leave the default state as plain text in `text-muted-foreground`.
- Status colors come from the tokens: `text-success-text`, `text-warning-text`, `text-error-text`, `text-status-over`. Never a hex value in a component.
- No sparkle icons and no emoji as icons. Icons come from `@remixicon/react`, as the parts here do (`RiSearchLine`, `RiCloseLine`), and only where the word alone would be slower.
- No eyebrow labels, all caps or decorative characters over a heading. `Stat`'s `eyebrow` is the label of a figure, so give it a real noun ("Open tasks"), not a category tag.

## 3. Space matters

- Proximity: things that belong together sit close, and groups sit apart. Use the gap between groups to say what belongs to what, before reaching for a line.
- A control sits next to what it controls. A filter for a list goes in the `FilterBar` right above that list; a panel's own action goes in `PanelAction`, not in the page header.
- One key element per view. If two things compete, one is in the wrong view.
- One primary (filled) button per view. Everything else is `variant="outline"` or `ghost`. In `FilterBar` the single `action` slot enforces this for the bar.
- Padding goes on the parent, not on each child. `PanelContent` already pads its children and spaces them with `gap-2`.
- One alignment per section, and siblings the same size. A row of `Stat` tiles shares a height.
- Main content sits above the fold on a 14-inch laptop. Put long secondary material in a second `Panel` below.
- Use the project's page container: one of the three widths in [layout.md](layout.md). Add no extra `max-width` on text inside it beyond the measure that file allows.
- Hide a section that does not apply. An empty state says what the user gets and appears only when the user can add the data themselves.

## 4. Make it easy to use

- Make the whole row clickable, with a cue before hover (a chevron, or the name styled as a link). A `Stat` with `onClick` is already a real `<button>`; a list row should do the same, or use a stretched link.
- Cap a long list and add "Show more". Never render two hundred rows.
- Keep tabs and filters in the URL so a view can be shared. `Tabs`, `SegmentedControl` and `FilterBar` hold no state themselves; the app reads the choice from the URL and passes it as `value`. `AppHeader` tabs take `to` and `current` for the same reason.
- No nested modals. A `Modal` that needs a second question closes into it or uses `Alert` inside the body.
- No layout movement on hover. Hover changes color only, as `hover:bg-muted` on `Stat` does. Never size, weight or padding.
- Never change font weight on selection. `SegmentedControl` and `Tabs` fill the selected cell instead.
- Reserve space for anything that loads. A `Spinner` sits in a box of the final size; one skeleton matching the final layout, never chained skeletons.
- Padding and borders for hover, selected and loading states exist from the start, so the page does not jump.
- Keep focus visible. Tenon draws it (`--focus-accent`, a 2px outline in OFFDESK); do not remove it.

## 5. Be consistent

- Reuse the part a sibling view uses. Two lists get one `FilterBar`, two sections get one `Panel`, and a second top bar is a bug.
- Monospace is strictly for machine-readable text: code and IDs. In OFFDESK, `data-mono` gives a label the mono capital type, so it belongs on an ID, a key or a hash. It does not belong on a heading or a word the user reads as language.
- Use `data-figure` when a mono label holds a figure with a unit ("7d") so the case is kept.
- One name for each part of the screen across apps: "panel", "filter bar", "top bar".
- Charts: straight lines, square marks, and every isolated point shown. `TrendChart` with `showZeros` brings zero points back; use it when a single dot would otherwise vanish. Name the lines with `SeriesToggles`, never a legend drawn by hand.

## Process

- For a large redesign, sketch about three structurally different options and wait for a choice before coding.
- Critique your own screen before showing it, and delete more. Then check the list above once more against what is left.
- When you remove UI, remove its zombie code too: the styles, the props, the empty state, the unused import.
- Look at the real thing in a browser at laptop width, in light and dark, before saying it is done.

## Settled exceptions

Tiago decided each of these on 27 Dec 2026. The rules above stand for new work; these stay as they are.

**a. Mono capital labels in OFFDESK.** `css/offdesk.css:135-144` sets table heads, tabs (`data-slot="tabs-trigger"`) and anything with `data-mono` in 10.5px IBM Plex Mono, uppercase, wide letter spacing. The segmented control repeats it (`css/offdesk.css:217-230`). Permanent exception, kept as decoration.

**b. Zero-padded numbers and dot separators.** Nothing in `src/` or `css/` prints "01" or "word · word". The apps are not swept for them. The rule applies to new work.

**c. Counts.** `PanelCount` (`src/Panel.tsx:50`) and the `SegmentedControl` option `count` (`src/SegmentedControl.tsx:16`, drawn at `:142`) stay everywhere. Exception.

**e. Badges on default states.** The README example for `ToneBadge` now shows a badge on the exception only (`<ToneBadge variant="error" dot>Overdue</ToneBadge>`). The rule in section 2 stands.

**f. Colored top line on board columns.** Bench's board draws a 3px colored rule on top of each column. It stays. Exception, living in Bench, not in this repo.

**g. TrendChart's look.** Bezier curves (`src/TrendChart.tsx:142-149`), a gradient fade under the first line (`:233-239`) and round dots (`:247`) stay. Exception. Zero points are still left out unless `showZeros` is set (`:138`).

**i. Borders inside a panel.** `ModalFooter` keeps its `border-t` and `bg-muted/50` (`src/Modal.tsx:172`), and table rows keep their hairlines inside a `Panel` (`css/offdesk.css:160-162`). Allowed exception, since they separate rows and actions.

**j. Selected tab.** `TabsTrigger` and `AppHeader` tabs use fills and OFFDESK fills the whole selected cell with `--primary`. Neither changes font weight, so the no-shift rule holds. Not a clash.

## Parked

- **d. `Stat` tiles.** `Stat` (`src/Stat.tsx`) is a ring-edged card with a 2xl figure, and used for every number on an overview it is the KPI-tile pattern. No change for now.
- **h. Shadows and focus glows.** `shadow-xl` on `Dialog` and `Sheet`, `shadow-sm` on `Panel` and `Stat`, and a 3px focus glow on `Badge`, `Tabs` and `AppHeader` links (`src/Dialog.tsx:55`, `src/Panel.tsx:14`, `src/AppHeader.tsx:36`). The themes handle it; no change for now.
