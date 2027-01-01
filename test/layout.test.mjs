// The layout tokens of docs/layout.md sections 2 to 4, worked out at every breakpoint for the apps' set and the site's.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import postcss from 'postcss'

const sheet = postcss.parse(fs.readFileSync(new URL('../css/offdesk.css', import.meta.url), 'utf8'))
const REM = 16
const ROOT = '.theme-offdesk'
const BREAKPOINTS = { phone: 375, sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 }

const TOKEN = /^--(page-margin|gutter|container|measure|measure-wide)$/

/** The rules holding a layout token that a screen this wide applies, in source order. Only `(width >= Nrem)` queries
 * are read there; any other fails. */
function rulesAt(width) {
  const found = []
  sheet.walkRules((rule) => {
    if (!rule.some((d) => TOKEN.test(d.prop ?? ''))) return
    const media = rule.parent.type === 'atrule' && rule.parent.name === 'media' ? rule.parent.params : null
    if (media) {
      const [, min] = media.match(/^\(width >= ([\d.]+)rem\)$/) ?? assert.fail(`a media query the test cannot read: ${media}`)
      if (width < Number(min) * REM) return
    }
    found.push(rule)
  })
  return found
}

/** A variable's value on an element that `selector` matches, inside the theme's root, which holds the apps' set. An
 * element's own declaration beats what it inherits, so the root's rules count only where the element's own say nothing. */
function value(name, width, selector) {
  let own, inherited
  for (const rule of rulesAt(width)) {
    const selectors = rule.selectors.map((s) => s.trim())
    rule.each((d) => {
      if (d.prop !== name) return
      if (selectors.includes(ROOT)) inherited = d.value
      if (selector !== ROOT && selectors.includes(selector)) own = d.value
    })
  }
  return own ?? inherited
}

const px = (v) => (v?.endsWith('rem') ? Number(v.slice(0, -3)) * REM : Number(NaN))

// docs/layout.md section 3: page margin, apps 16/16/24/24 and site 16/24/40/64, from phone to xl and up.
const MARGIN = {
  app: { phone: 16, sm: 16, md: 16, lg: 24, xl: 24, '2xl': 24 },
  site: { phone: 16, sm: 16, md: 24, lg: 40, xl: 64, '2xl': 64 },
}
const SETS = { app: ROOT, site: `${ROOT} [data-layout="site"]` }

for (const [set, selector] of Object.entries(SETS)) {
  for (const [bp, width] of Object.entries(BREAKPOINTS)) {
    test(`${set} set at ${bp} (${width}px): page margin ${MARGIN[set][bp]}px, gutter 16px, container 80rem, measures 40rem and 48rem`, () => {
      assert.equal(px(value('--page-margin', width, selector)), MARGIN[set][bp])
      // Sections 2 to 4: the same everywhere, in apps and on the site.
      assert.equal(px(value('--gutter', width, selector)), 16)
      assert.equal(value('--container', width, selector), '80rem')
      assert.equal(value('--measure', width, selector), '40rem')
      assert.equal(value('--measure-wide', width, selector), '48rem')
    })
  }
}

test('data-layout="app" takes the apps\' margin back inside a site element', () => {
  for (const [bp, width] of Object.entries(BREAKPOINTS)) {
    assert.equal(px(value('--page-margin', width, `${ROOT} [data-layout="app"]`)), MARGIN.app[bp], bp)
  }
})
