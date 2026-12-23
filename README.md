# Tenon

Tenon 1 is a theme for apps built on [shadcn/ui](https://ui.shadcn.com) and Tailwind 4. It is plain CSS: the variables
shadcn components read, the fonts they draw in, and the rules that give shadcn's own parts their look. Two or more apps
can load it and look like one family, and a color changed here changes in all of them.

## Why it is only a theme

shadcn components are copied into an app and edited there, so each app owns its markup. What the apps have in common is
the look, and a look can travel as CSS alone. Shipping no components means Tenon asks nothing of an app's React version
or its choice of primitives, and it needs no build step: the files in `css/` are the source and the thing you install.

Parts an app makes for itself stay in that app. Tenon reaches only the `data-slot` names shadcn gives its own parts, so
an app styles its own pieces in its own stylesheet, with Tenon's variables.

## Installing it

```json
"dependencies": {
  "@tiagopedras/tenon": "github:tiagopedras/tenon#v1.0.0"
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

## Running it beside version 0

Version 0 was a different thing, a token set with its own React components, and it stays available at its tags. Nothing
in version 1 replaces it by name, so an app can move across one screen at a time with both installed. Give version 1 an
alias:

```json
"dependencies": {
  "@tiagopedras/tenon": "github:tiagopedras/tenon#v0.29.0",
  "@tiagopedras/tenon-v1": "github:tiagopedras/tenon#v1.0.0"
}
```

Then import `@tiagopedras/tenon-v1/theme.css`. A packed file works the same way, as
`"@tiagopedras/tenon-v1": "file:<path>.tgz"`. Version 0's tokens all start with `--tenon-`, so the two sets do not
collide.

## Changing it

`npm test` packs the theme, installs it in throwaway apps and compiles it through Tailwind, then checks that every
variable read is defined, that OFFDESK's light and dark sets match, and that no app's own parts have crept in. A new
color goes in `:root` and `.dark` in `base.css` first, then in each theme that wants its own.

MIT licensed. The fonts keep their own licenses, in their packages.
