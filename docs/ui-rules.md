# UI rules

Rules for every agent that builds UI with Tenon. They come from Addy Osmani's LinkedIn post "How to unslop your UI"
(about 25 Dec 2026, crediting Gokhan Egri and Grant Evans, https://lnkd.in/p/ebwZMDkg) and from the `deslop-ui` skill in
github.com/gwevans/skills (MIT, read only, not installed). Both are credited here; the Tenon wording and examples are ours.

Where an app's own design rules conflict with these, follow the app. The last section lists where Tenon itself clashes. Known exceptions are listed in the last section.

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
- Use the project's page container. Add no extra `max-width` on text inside it.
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

## Where Tenon and our apps already break these rules

Each line names the clash and where it lives. Under each, a question for Tiago, since the answer changes either the rule
or the app.

**a. Mono capital labels in OFFDESK.** `css/offdesk.css:135-144` sets table heads, tabs (`data-slot="tabs-trigger"`) and anything with `data-mono` in 10.5px IBM Plex Mono, uppercase, wide letter spacing. The segmented control repeats it (`css/offdesk.css:217-230`). This breaks "no all caps" and "mono only for machine text". README line 68 calls it a feature of the theme.
Permanent exception, chosen by Tiago on 27 Dec 2026 as decoration: OFFDESK's small mono capital labels (table heads, tabs, segments, data-mono) stay.

**b. Zero-padded or separator text.** Nothing in `src/` or `css/` prints "01" or "word · word". Apps may; Bench's board columns were not read here. Settled by Tiago on 27 Dec 2026: no sweep of the apps for zero-padded numbers or dot separators. The rule applies to new work.

**c. Count badges.** `PanelCount` (`src/Panel.tsx:50`) is a filled chip beside every panel title, and `SegmentedControl` options take a `count` (`src/SegmentedControl.tsx:16`, drawn at line 142). A count on every panel and segment is the "N ITEMS" pattern, and it repeats what the list below already shows.
2. Should `PanelCount` stay for panels where the number is a decision aid (unread, overdue) and be dropped elsewhere, or should it go from the part?

**d. Stat as a tile.** `Stat` (`src/Stat.tsx`) is a ring-edged card with a 2xl figure. Used for every number on an overview, it is the KPI-tile pattern the rule discourages. The part is fine; the use is the question. It also takes an `eyebrow` prop, named after the label style the rules forbid, though it renders plain sentence case text.
3. Should overview pages show only the one or two figures people act on as `Stat`, with the rest in text? Should `eyebrow` be renamed `label`?

**e. Badges on default states.** `ToneBadge` has a `dot` and a tone for every status, including `success`, and the README's own example shows `<ToneBadge variant="success" dot>Active</ToneBadge>` on an ordinary row (README.md, "The shadcn parts"). That teaches the pattern rule 2 warns against.
4. Is the example changed to show a badge on the exception only, such as "Overdue"?

**f. Colored top rules on board columns.** Not in this repo. Bench's board draws a 3px colored rule on top of each column, which is the colored border rule applied to the top edge. I did not open the Bench files.
5. Should the board columns lose the colored rule, or does the color code the column's meaning enough to stay?

**g. Chart curves, fade and round marks.** `TrendChart` draws bezier curves (`src/TrendChart.tsx:142-149`), a gradient fade under the first line (`:233-239`) and round dots with `r="2.5"` (`:247`). The rules ask for straight lines, square marks and no gradients. A zero value is also left out of lines unless `showZeros` (`:138`), so a single zero point after a run of values never shows.
6. Does `TrendChart` move to straight segments, a flat or no area fill and square marks, which would be a visible change in every app that draws it?

**h. Shadows and glow in the plain theme.** `base.css` themes keep `shadow-xl` on `Dialog` and `Sheet`, `shadow-sm` on `Panel` and `Stat`, and a 3px `ring-ring/50` focus glow on `Badge`, `Tabs` and `AppHeader` links (`src/Dialog.tsx:55`, `src/Panel.tsx:14`, `src/AppHeader.tsx:36`). OFFDESK cancels shadows and swaps the ring for an outline; plain shadcn and unthemed apps keep them.
7. Is it enough that the two named themes remove them, or should the parts stop carrying them?

**i. Nested edges inside a Panel.** `ModalFooter` draws its own `border-t` and `bg-muted/50` (`src/Modal.tsx:172`), and OFFDESK clears only the dialog footer's fill (`css/offdesk.css:157`). A `Panel` with tables inside it gets row hairlines (`css/offdesk.css:160-162`) inside a bordered box. That is borders nested in borders.
8. Should the footer rule and the table hairlines inside a panel stay, since they separate rows and actions, or should the rule allow them as the exception?

**j. A highlight pill for the selected tab.** The plain theme gives `TabsTrigger` and `AppHeader` tabs rounded fills and a ring on focus. OFFDESK fills the whole selected cell with `--primary`. Neither changes weight, so the no-shift rule holds; the sizes stay fixed. No clash, noted so nobody fixes it.
