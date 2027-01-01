import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { after, before, test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import postcss from 'postcss'
import { build } from 'vite'
import { QUIET } from '../dist/cn.js'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const FILES = ['base', 'offdesk', '1984']
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const css = Object.fromEntries(FILES.map((f) => [f, postcss.parse(fs.readFileSync(path.join(ROOT, 'css', `${f}.css`), 'utf8'))]))

/** The variables a rule declares, by name. */
const vars = (file, selector) => {
  const found = {}
  css[file].walkRules(selector, (rule) => rule.each((d) => { if (d.prop?.startsWith('--')) found[d.prop] = d.value }))
  return found
}
/** Every variable read with var() and no fallback, less Tailwind's own. */
const reads = (node) => {
  const found = new Set()
  node.walkDecls((d) => { for (const [, name] of d.value.matchAll(/var\((--[\w-]+)\)/g)) found.add(name) })
  return [...found].filter((name) => !name.startsWith('--tw-'))
}

// The apps are built outside the repo, so nothing resolves from its node_modules by accident.
let tmp, tarball, packed
before(() => {
  tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'tenon-test-')))
  const [report] = JSON.parse(execFileSync('npm', ['pack', '--json', '--pack-destination', tmp], { cwd: ROOT, encoding: 'utf8' }))
  tarball = path.join(tmp, report.filename)
  packed = report.files.map((f) => f.path).sort()
})
after(() => fs.rmSync(tmp, { recursive: true, force: true }))

/** An app with the packed theme installed as `name`, its fonts beside it (hoisted) or inside it (nested). */
function app(folder, name, layout) {
  const root = path.join(tmp, folder)
  const modules = path.join(root, 'node_modules')
  const home = path.join(modules, name)
  const link = (dep, into) => {
    fs.mkdirSync(path.dirname(path.join(into, dep)), { recursive: true })
    fs.symlinkSync(path.join(ROOT, 'node_modules', dep), path.join(into, dep))
  }
  fs.mkdirSync(home, { recursive: true })
  execFileSync('tar', ['-xzf', tarball, '-C', home, '--strip-components', '1'])
  for (const dep of ['tailwindcss', 'tw-animate-css']) link(dep, modules)
  for (const dep of Object.keys(pkg.dependencies)) link(dep, layout === 'nested' ? path.join(home, 'node_modules') : modules)
  fs.writeFileSync(path.join(root, 'index.html'),
    '<html class="theme-offdesk light"><link rel="stylesheet" href="./app.css"><body class="bg-background text-muted-foreground dark:bg-card font-heading border-border-accent rounded-lg"></body></html>')
  fs.writeFileSync(path.join(root, 'app.css'), `@import "tailwindcss";\n@import "tw-animate-css";\n@import "${name}/theme.css";\n`)
  return root
}

for (const [layout, name] of [['hoisted', '@tiagopedras/tenon'], ['nested', '@tiagopedras/tenon-v1']]) {
  test(`an app compiles the theme, installed as ${name} with its fonts ${layout}`, async () => {
    const root = app(layout, name, layout)
    const { output } = await build({ root, configFile: false, logLevel: 'error', plugins: [tailwindcss()], build: { assetsInlineLimit: 0, minify: false } })
    const sheet = output.find((o) => o.fileName.endsWith('.css')).source.toString()

    assert.doesNotMatch(sheet, /@import|@theme|@apply|@custom-variant/)
    // A utility can compile into a selector list when another shares its declarations, so a list counts as a match.
    const rule = (selector) => {
      let body = ''
      postcss.parse(sheet).walkRules((r) => { if (r.selector.split(',').map((s) => s.trim()).includes(selector)) body += r.nodes.map(String).join(';') })
      return body
    }
    assert.match(rule('.bg-background'), /background-color: var\(--background\)/)
    assert.match(rule('.text-muted-foreground'), /color: var\(--muted-foreground\)/)
    assert.match(rule('.border-border-accent'), /border-color: var\(--focus-accent\)/)
    assert.match(rule('.font-heading'), /font-family: var\(--heading-font\)/)
    assert.match(sheet, /\.dark\\:bg-card[^}]*:is\(\.dark \*\)/)
    // Classes only the components use, so they come from the package and not from the app's page.
    assert.match(rule('.\\[vector-effect\\:non-scaling-stroke\\]'), /vector-effect: non-scaling-stroke/)
    assert.match(rule('.text-success-text'), /color: var\(--success-text\)/)
    assert.match(sheet, /bottom: -5px/)
    // Page's classes, whose fallback commas a selector list would split, so the declarations are looked for.
    assert.match(sheet, /padding-inline: var\(--page-margin, ?1rem\)/)
    assert.match(sheet, /max-width: var\(--container, ?80rem\)/)
    // The bar's height, for whatever sits under it.
    assert.match(rule(':root:has([data-slot="app-header"])'), /--tenon-app-header-height: calc\(3rem \+ 1px \+ env\(safe-area-inset-top, 0px\)\)/)

    const order = ['\n:root {\n  --background', '\n.dark {', '\n.theme-offdesk {', '\n.theme-offdesk.dark {', '\n.theme-1984 {'].map((s) => sheet.indexOf(s))
    assert.ok(order.every((at, i) => at > (order[i - 1] ?? -1)), `themes out of order: ${order}`)

    const assets = output.map((o) => o.fileName)
    for (const font of ['inter-latin', 'dm-sans-latin', 'archivo-latin', 'ibm-plex-mono-latin', 'fraunces-latin']) {
      assert.ok(assets.some((a) => a.includes(font) && a.endsWith('.woff2')), `${font} is not in the build`)
    }
  })
}

test('every export resolves from an app', async () => {
  const root = app('exports', '@tiagopedras/tenon', 'hoisted')
  const require = createRequire(path.join(root, 'app.js'))
  // Spelled out, so dropping an export fails here.
  const EXPORTS = {
    'theme.css': 'css/theme.css',
    'base.css': 'css/base.css',
    'offdesk.css': 'css/offdesk.css',
    '1984.css': 'css/1984.css',
    react: 'dist/index.js',
    'package.json': 'package.json',
  }
  assert.deepEqual(Object.keys(pkg.exports), Object.keys(EXPORTS).map((name) => `./${name}`))
  for (const [name, target] of Object.entries(EXPORTS)) {
    const file = require.resolve(`@tiagopedras/tenon/${name}`)
    assert.equal(file, path.join(root, 'node_modules/@tiagopedras/tenon', target))
  }
  // What the app itself brings.
  for (const dep of Object.keys(pkg.peerDependencies)) {
    const at = path.join(root, 'node_modules', dep)
    fs.mkdirSync(path.dirname(at), { recursive: true })
    fs.symlinkSync(path.join(ROOT, 'node_modules', dep), at)
  }
  const parts = await import(pathToFileURL(require.resolve('@tiagopedras/tenon/react')))
  assert.deepEqual(Object.keys(parts), ['AccountMenu', 'Alert', 'AlertActions', 'AlertDescription', 'AlertTitle', 'AppHeader', 'Badge', 'Bleed', 'Board', 'BoardColumn', 'Button', 'CalendarView', 'Checkbox', 'ColumnAdd',
    ...['', 'Close', 'Content', 'Description', 'Footer', 'Header', 'Overlay', 'Portal', 'Title', 'Trigger'].map((part) => `Dialog${part}`),
    'DropGhost', ...['', 'CheckboxItem', 'Content', 'Group', 'Item', 'Label', 'Portal', 'RadioGroup', 'RadioItem', 'Separator', 'Shortcut', 'Sub',
      'SubContent', 'SubTrigger', 'Trigger'].map((part) => `DropdownMenu${part}`),
    'FilterBar', 'FormField', 'FormFieldGroup', 'FormFieldLabel', 'FormFieldNote', 'HeaderSearch', 'Input',
    'Item', 'ItemActions', 'ItemCard', 'ItemContent', 'ItemDescription', 'ItemFooter', 'ItemGroup', 'ItemHeader', 'ItemMedia', 'ItemSeparator', 'ItemTitle',
    ...['', 'Body', 'Content', 'Footer', 'Header'].map((part) => `Modal${part}`), 'Page', ...['', 'Action', 'Content', 'Count', 'Header', 'Title'].map((part) => `Panel${part}`),
    'Rows', 'SearchField', 'SegmentedControl', 'SegmentedToggles', 'SeriesToggles',
    ...['', 'Close', 'Content', 'Description'].map((part) => `Sheet${part}`),
    'SheetField', 'SheetFieldRow', 'SheetFields', ...['Footer', 'Header', 'Panel', 'Section', 'Title', 'Trigger'].map((part) => `Sheet${part}`),
    'Spinner', 'Stat', 'Switch', 'Table', 'TableBody', 'TableCaption', 'TableCell', 'TableFooter', 'TableHead', 'TableHeader', 'TableRow', 'Tabs', 'TabsContent', 'TabsList', 'TabsTrigger', 'Textarea', 'ToggleChip', 'ToneBadge', 'TrendChart',
    'badgeVariant', 'badgeVariants', 'buttonVariants', 'lastTabbable', 'tabsListVariants', 'useCardDrag', 'useSheetTools'])
})

test('the tarball holds only what ships', () => {
  assert.deepEqual(packed, ['DESIGN.md', 'LICENSE', 'README.md', 'board.LICENSE', 'check.mjs', 'css/1984.css', 'css/base.css', 'css/offdesk.css', 'css/theme.css',
    ...['AccountMenu', 'Alert', 'AppHeader', 'Badge', 'Bleed', 'Board', 'Button', 'CalendarView', 'CardDrag', 'Checkbox', 'Dialog', 'DropdownMenu', 'FilterBar', 'FormField', 'HeaderSearch', 'Input', 'Item', 'ItemCard', 'Modal', 'Page', 'Panel', 'Rows', 'SegmentedControl',
      'SeriesToggles', 'Sheet', 'SheetFields', 'SheetPanel', 'SheetSection', 'Spinner', 'Stat', 'StepSliderPhone', 'Switch', 'Table', 'Tabs', 'Textarea', 'ToggleChip', 'ToneBadge', 'TrendChart', 'cn', 'index', 'sheet-resize', 'types'].flatMap((f) => [`dist/${f}.d.ts`, `dist/${f}.js`]),
    'docs/layout.md', 'docs/screenshots/board-desktop-dark.png', 'docs/screenshots/board-desktop-light.png', 'docs/screenshots/board-phone-light.png',
    'docs/screenshots/drawer-desktop-light.png', 'docs/screenshots/form-desktop-light.png', 'docs/screenshots/list-desktop-dark.png',
    'docs/screenshots/list-desktop-light.png', 'docs/screenshots/list-phone-light.png', 'docs/screenshots/overview-desktop-dark.png',
    'docs/screenshots/overview-desktop-light.png', 'docs/ui-rules.md', 'package.json'])
})

test('dist/ is what src/ builds to', () => {
  const fresh = path.join(tmp, 'dist')
  execFileSync(path.join(ROOT, 'node_modules/.bin/tsc'), ['-p', ROOT, '--outDir', fresh])
  const files = fs.readdirSync(fresh).sort()
  assert.deepEqual(fs.readdirSync(path.join(ROOT, 'dist')).sort(), files)
  for (const file of files) {
    assert.equal(fs.readFileSync(path.join(ROOT, 'dist', file), 'utf8'), fs.readFileSync(path.join(fresh, file), 'utf8'), `${file}: run npm run build`)
  }
})

test('every variable @theme reads is defined, in light and dark', () => {
  const root = vars('base', ':root')
  const dark = vars('base', '.dark')
  let read
  css.base.walkAtRules('theme', (at) => { read = reads(at) })
  assert.ok(read.length > 50)
  assert.deepEqual(read.filter((name) => !(name in root)), [])
  // Dark sets every color again. The corner and the two fonts are shared.
  assert.deepEqual(Object.keys(root).filter((name) => !(name in dark)), ['--radius', '--sans-font', '--heading-font'])
})

test('every variable a theme reads is defined', () => {
  const root = vars('base', ':root')
  for (const theme of ['offdesk', '1984']) {
    const own = vars(theme, `.theme-${theme}`)
    assert.deepEqual(reads(css[theme]).filter((name) => !(name in root) && !(name in own)), [], theme)
  }
})

test('the OFFDESK light and dark sets are complete', () => {
  const light = vars('offdesk', '.theme-offdesk')
  const dark = vars('offdesk', '.theme-offdesk.dark')
  // Light sets everything the base does, less the corner and the chart colors, which it takes from the base.
  assert.deepEqual(Object.keys(vars('base', ':root')).filter((name) => !(name in light) && !name.startsWith('--chart-')), ['--radius'])
  // Dark sets every color light spells out. The orange is the same in both.
  const spelled = Object.keys(light).filter((name) => light[name].startsWith('#') && name !== '--orange')
  assert.deepEqual(spelled.filter((name) => !(name in dark)), [])
  assert.deepEqual(Object.keys(dark).filter((name) => !(name in light)), [])
})

test('text that steps back reads 4.5:1 in every theme, and hover still darkens it', () => {
  const light = vars('base', ':root')
  const dark = { ...light, ...vars('base', '.dark') }
  const offdesk = { ...light, ...vars('offdesk', '.theme-offdesk') }
  const THEMES = {
    light, dark, offdesk, 'offdesk-dark': { ...dark, ...offdesk, ...vars('offdesk', '.theme-offdesk.dark') }, 1984: { ...dark, ...vars('1984', '.theme-1984') },
  }
  /** A color as red, green and blue from 0 to 1. The ones read here are hex or a gray in oklch. */
  const rgb = (theme, name) => {
    const value = theme[name]
    const [, to] = value.match(/^var\((--[\w-]+)\)$/) ?? []
    if (to) return rgb(theme, to)
    if (value.startsWith('#')) return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255)
    const linear = Number(value.match(/^oklch\(([\d.]+) 0 0\)$/)[1]) ** 3
    return Array(3).fill(linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055)
  }
  const luminance = (color) => {
    const [r, g, b] = color.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const contrast = (a, b) => {
    const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
    return (high + 0.05) / (low + 0.05)
  }
  const [, percent] = QUIET.match(/^text-foreground\/(\d+) dark:text-muted-foreground$/)
  for (const [name, theme] of Object.entries(THEMES)) {
    // The page, a segment's track, and a box over the page.
    for (const ground of ['--background', '--muted', '--card', '--popover']) {
      const under = rgb(theme, ground)
      const on = rgb(theme, '--foreground')
      const quiet = /dark|1984/.test(name) ? rgb(theme, '--muted-foreground') : on.map((v, i) => (v * percent + under[i] * (100 - percent)) / 100)
      const reads = contrast(quiet, under)
      assert.ok(reads >= 4.5, `${name} on ${ground}: ${reads.toFixed(2)}`)
      assert.ok(contrast(on, under) > reads * 1.5, `${name} on ${ground}: hover looks the same`)
    }
  }
})

test('the OFFDESK theme gives an unchosen segment a hover fill, and not the chosen one', () => {
  const hovers = []
  css.offdesk.walkRules((rule) => {
    if (rule.selector.startsWith('.theme-offdesk [data-slot="segmented-control"] > button') && rule.selector.includes(':hover')) hovers.push(rule)
  })
  assert.equal(hovers.length, 1, 'one hover rule for the segments')
  assert.ok(hovers[0].selector.includes(':not([data-state="checked"])'), 'the chosen segment keeps its own fill')
  assert.ok(hovers[0].selector.includes(':not(:disabled)'), 'a disabled segment does not light up')
  const fill = hovers[0].nodes.find((d) => d.prop === 'background-color')
  assert.equal(fill && fill.value, 'var(--hover)', 'the hover fill is the faint one rows and outline buttons use')
})

test('the rules reach only standard shadcn parts, Tenon\'s own and the documented hooks', () => {
  const SLOTS = ['button', 'card', 'checkbox', 'command-input', 'dialog-content', 'dialog-footer', 'dialog-title',
    'dropdown-menu-content', 'dropdown-menu-separator', 'dropdown-menu-sub-content', 'input', 'input-group',
    'input-group-control', 'popover-content', 'select-content', 'select-trigger', 'sheet-content', 'sheet-title',
    'table-body', 'table-head', 'table-row', 'tabs-list', 'tabs-trigger', 'textarea',
    'panel', 'form-field-control', 'stat', 'trend-tip', 'app-header', 'app-header-search', 'header-search', 'segmented-control', 'segment-count', 'segment-dot', 'drop-ghost',
    'badge', 'avatar', 'item-card', 'item-card-eyebrow', 'item-card-title', 'item-card-summary', 'item-card-tags', 'item-card-meta', 'item-card-footer',
    'sheet-section-head', 'sheet-section-title',
    'board', 'board-column', 'board-column-head', 'board-column-body', 'board-column-footer', 'board-count', 'board-total', 'board-fold', 'board-empty', 'board-item', 'board-more', 'column-add',
    'calendar', 'calendar-month', 'calendar-table', 'calendar-day', 'calendar-day-items', 'calendar-item', 'calendar-more', 'calendar-page',
    'filterbar', 'filterbar-start', 'filterbar-end', 'filterbar-action', 'search-field',
    'rows', 'item', 'item-group', 'item-separator', 'item-media', 'item-content', 'item-title', 'item-description', 'item-actions', 'item-header', 'item-footer',
    'table', 'table-container', 'table-header', 'table-footer', 'table-caption', 'table-cell',
    'step-slider-phone', 'step-slider-phone-rail', 'step-slider-phone-fill', 'step-slider-phone-tick', 'step-slider-phone-handle', 'step-slider-phone-stop', 'switch', 'switch-thumb']
  const ATTRIBUTES = ['data-slot', 'data-state', 'data-variant', 'data-active', 'data-checked', 'data-indeterminate', 'data-mono', 'data-figure', 'data-own', 'data-drop-over', 'data-open',
    'data-count-unit', 'data-folded', 'data-drop', 'data-held', 'data-outside', 'data-today', 'data-month-name', 'data-reached', 'data-chosen', 'data-pressed', 'data-disabled',
    'data-layout']
  for (const file of FILES) {
    css[file].walkRules(({ selector }) => {
      for (const [, slot] of selector.matchAll(/data-slot="([^"]+)"/g)) assert.ok(SLOTS.includes(slot), `${file}: ${slot}`)
      for (const [name] of selector.matchAll(/data-[a-z-]+(?=[\]=])/g)) assert.ok(ATTRIBUTES.includes(name), `${file}: ${name}`)
      assert.doesNotMatch(selector, /#[a-z]/i)
      if (file !== 'base') assert.ok(selector.startsWith(`.theme-${file}`), `${file}: ${selector} is outside its theme`)
    })
    css[file].walkDecls(/^--(stage|line)-/, (d) => assert.fail(`${file}: ${d.prop} belongs to an app`))
  }
})
