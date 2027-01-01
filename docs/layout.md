# Layout rules

Rules for how wide a page is, where things sit on it and when it changes shape. They apply to every
surface OFFDESK builds: apps on Tenon (Binder, Bench, Desk, client software) and the OFFDESK site and
brand pages. Agreed by Tiago on 1 Jan 2027, from a proposal with three live examples (Full, Contained
with Bleed, Reading).

Read this with [DESIGN.md](../DESIGN.md), which gives the look and the screen recipes, and
[ui-rules.md](ui-rules.md), which gives the rules every screen follows. Where an older screen breaks a
rule here, new work follows this file, and the old screen moves over when it's next touched.

## 1. Breakpoints

One set, Tailwind's own, and nothing else: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.

- Phone is below `md` (768px). That replaces Bench's 640, the site's 700 and `AppHeader`'s 767.
- The calendar's 1200px fill becomes `xl`.
- A component never invents a breakpoint of its own. The one exception is a container query (the
  part reacting to its own width), for parts that live in drawers and panels of varying width, as
  `SheetFields` does.

## 2. Pick one of three page widths

Every page declares one width. The test: **would a wider screen show the user more things, or the
same things bigger?** More things is Full. The same things bigger is Contained. Sentences are Reading.

| Width | Content width | Use it for | Examples |
| --- | --- | --- | --- |
| **Full** | No cap, page margin only | Content scanned sideways, where more screen means more data: boards, calendars, tables with more than about six columns, timelines. Complex client software. | Binder pipeline and calendar, Bench board |
| **Contained** | 80rem (1280px), centered | Stacks of panels, records, search results, settings, every site section. Public site pages and simple interfaces like questionnaire forms. | Binder overview and contact page, site home, client questionnaire |
| **Reading** | 40rem (640px) measure | Prose longer than three lines, and pages that are one form. | A settings form, terms and conditions, docs on the web |

- **One cap for Contained, everywhere.** 80rem is the content width in apps and on the site. The page
  margin sits outside it. An app screen that wants more room is Full, not a wider Contained.
- **Reading in apps.** 40rem, left-aligned at the page margin. No container, no grid.
- **Reading on the site.** Inside the Contained container. The text starts on column 4. From `xl` it
  spans columns 4 to 9. Below `xl` it spans 4 to 12 and holds the 40rem measure. Below `lg` it takes
  the full width.
- **Table of contents.** A Reading page with contents puts them in a 3-column rail left of the text,
  sticky, from `lg`. Below `lg` they become a fold-out ("Contents") above the text.
- **Text is always flush left.** On the site, "centered" means the container is centered on the
  screen. The text inside it never is.

## 3. The grid

Contained pages, and Reading pages on the site, lay out on one grid. Full pages don't use it: a
board's columns and a table's columns size themselves.

| | Phone | `md` | `lg` | `xl` and up |
| --- | --- | --- | --- | --- |
| Columns | 4 | 8 | 12 | 12 |
| Gutter, apps and site | 16px | 16px | 16px | 16px |
| Page margin, apps | 16px | 16px | 24px | 24px |
| Page margin, site | 16px | 24px | 40px | 64px |

- The gutter is a flat 16px everywhere. Only the page margin grows with the screen.
- The grid lives inside `main`, so columns are fractions of the content area, never of the window.
  With a sidebar, the grid starts after it.

### Allowed spans

Use these, so screens stay consistent without anyone counting columns. Anything else needs a reason
written next to it in the code.

| Span | At `lg` and up | At `md` | Phone | For |
| --- | --- | --- | --- | --- |
| Full | 12 | 8 | 4 | One block across |
| Main + side | 8 + 4 | stacked | stacked | A record with a side column. Binder's `SPLIT` |
| Pair | 6 + 6 | 4 + 4 | stacked | Two-up sections |
| Thirds | 4 + 4 + 4 | 4 + 4, then 4 | stacked | Three panels. Wrapping two and one at `md` is fine |
| Quarters | 3 + 3 + 3 + 3 | 4 + 4 | stacked | Four panels |
| Figures | 2 × 6 | 2 × 4 | 2 × 2 | A row of `Stat` tiles |
| Editorial | 7 + 5 | stacked | stacked | Site only. Text leads, an image follows |

### Tailwind recipes

`Page` and `Bleed` (section 8) hold the page margin and the caps. Build the grid and its spans with these classes, and
any page not on Tenon yet.

- Page margin, apps: `px-4 lg:px-6`. Site: `px-4 md:px-6 lg:px-10 xl:px-16`.
- Contained: the page margin on the outer element, then `mx-auto w-full max-w-[80rem]` inside it.
- Reading in apps: `max-w-[40rem]` inside the page margin.
- Grid: `grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4`.
- Full: `col-span-full`. Main: `col-span-full lg:col-span-8`. Side: `col-span-full lg:col-span-4`.
- Pair: `col-span-full md:col-span-4 lg:col-span-6`. Thirds: `col-span-full md:col-span-4`.
  Quarters: `col-span-full md:col-span-4 lg:col-span-3`. Figures: `col-span-2`.
- Editorial: `col-span-full lg:col-span-7` and `col-span-full lg:col-span-5`.
- Site Reading text: `col-span-full lg:col-start-4 lg:col-span-9 xl:col-span-6`, with
  `max-w-[40rem] xl:max-w-none`. Contents rail: `col-span-full lg:col-span-3 lg:sticky`.

## 4. Rules that follow from the widths

- **The filter bar takes the width of the thing it filters.** A Full board gets a Full filter bar.
- **The top bar is always edge to edge.** In apps its contents run to the page margin on every page.
  On the site they align to the 80rem container, so the logo sits over the first column. Below `md`,
  app tabs move to a bottom tab bar.
- **Only the measure caps text.** The Reading width, or `--measure` (40rem) on a block inside a
  Contained page, is the only max-width allowed on text. A hero's headline and intro may use
  `--measure-wide` (48rem). Headline line breaks use `text-wrap: balance`, never a `ch` cap.

## 5. Full pages: boards

- Board columns are a fixed 320px, independent of the grid, with 16px between them. The board
  scrolls sideways.
- Below `md`, each column is the screen width minus 2rem, with snap scrolling.
- The record drawer (`SheetPanel`) lays over a Full page, so the board keeps its width. On a
  Contained page it pushes the content, which has room to give.

## 6. Bleed (site only)

A band whose background runs to both edges of the screen while its content stays on the Contained
grid. Build it as a full-width wrapper carrying the background, with the normal container and grid
inside it. Never pull a band out with negative margins: it stops short of the edges on a wide screen
and overflows the screen on a phone. Apps don't use Bleed.

## 7. App shell

- **Top bar**: always.
- **Sidebar**: optional, 15rem (240px), folds away below `lg`.
- **Main**: takes one of the three widths.
- **Drawer**: `SheetPanel` on the right, as section 5 says.

## 8. In Tenon

- Tokens in `css/offdesk.css`, under the OFFDESK theme: `--page-margin`, `--gutter`, `--container` (80rem),
  `--measure` (40rem) and `--measure-wide` (48rem). Only `--page-margin` changes with the screen. `data-layout="site"`
  on `<body>` or any element gives everything inside it the site's margins, and `data-layout="app"` gives back the
  apps'.
- `Page`, with `width="full" | "contained" | "reading"`, owns the page margin and the cap. `variant="site"` gives it the
  site's margin. In a theme without the tokens it falls back to the same values.
- `Bleed`, the site band. Its class, usually the background, goes on the full-width element, and its content sits in
  the Contained box at the site's margin.
- No `Grid` part: Tailwind's `grid-cols-*` and `col-span-*` do it, with the recipes in section 3.
- Each screen recipe in DESIGN.md names its width: list page Full, board Full, calendar Full, overview Contained,
  form Reading.

## 9. Not built yet

- The OFFDESK site (`ofd-brand.css`) still breaks at 700px and keeps its own `ofd-grid`. It moves to 768px and these
  values when it's next worked on.

## Open

- Tables sit between Full and Contained. The six-column line is a guess, and the first real table that
  breaks it settles it.
