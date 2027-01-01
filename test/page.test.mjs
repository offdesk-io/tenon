// Page gives a page one of the three widths of docs/layout.md and its margin; Bleed is the site's full-width band.
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { Bleed, Page } = await import('../dist/index.js')
afterEach(cleanup)

const classes = (el) => [...el.classList].join(' ')

test('a page and a band take a ref, a class and any attribute, and are found by their slot', () => {
  for (const [Part, slot, props] of [[Page, 'page', { width: 'full' }], [Page, 'page', { width: 'contained' }], [Bleed, 'bleed']]) {
    const ref = createRef()
    const { container, unmount } = render(h(Part, { ref, title: 'Mine', className: 'mb-9', ...props }, 'Hello'))
    const el = container.querySelector('.mb-9')
    assert.ok(ref.current === el, slot)
    assert.deepEqual([el.dataset.slot, el.title], [slot, 'Mine'])
    unmount()
  }
})

test('the page holds the margin; contained and reading cap their children in a box inside it, full does not', () => {
  for (const [width, cap] of [['full', null], ['contained', '--container'], ['reading', '--measure']]) {
    const { container, unmount } = render(h(Page, { width }, h('p', null, 'Body')))
    const page = container.firstElementChild
    assert.equal(page.dataset.width, width)
    assert.match(classes(page), /px-\(--page-margin/, `${width}: the margin comes from the token`)
    assert.doesNotMatch(classes(page), /max-w-/, `${width}: the margin box has no cap`)
    const box = page.querySelector('[data-slot="page-content"]')
    const text = screen.getByText('Body')
    if (cap) {
      assert.ok(text.parentElement === box, `${width}: the children sit in the content box`)
      assert.match(classes(box), new RegExp(`max-w-\\(${cap}`), `${width}: capped by ${cap}`)
    } else {
      assert.equal(box, null)
      assert.ok(text.parentElement === page, 'full: the children sit straight in the page')
    }
    unmount()
  }
})

test('a contained page centers its box; a reading page keeps it at the margin\'s edge', () => {
  const { container, rerender } = render(h(Page, { width: 'contained' }, 'x'))
  assert.ok(container.querySelector('[data-slot="page-content"]').classList.contains('mx-auto'))
  rerender(h(Page, { width: 'reading' }, 'x'))
  assert.ok(!container.querySelector('[data-slot="page-content"]').classList.contains('mx-auto'))
})

test('the site variant takes the site\'s margin set, the app one takes the apps\' back, and left out it inherits', () => {
  const { container, rerender } = render(h(Page, { width: 'full', variant: 'site' }, 'x'))
  const page = () => container.firstElementChild
  assert.equal(page().dataset.layout, 'site')
  // The site's margin grows at md and xl as well as lg, so its fallbacks do too.
  assert.match(classes(page()), /xl:px-\(--page-margin/)
  rerender(h(Page, { width: 'full', variant: 'app' }, 'x'))
  assert.equal(page().dataset.layout, 'app')
  assert.doesNotMatch(classes(page()), /xl:px-/)
  rerender(h(Page, { width: 'full' }, 'x'))
  assert.equal(page().getAttribute('data-layout'), null)
})

test('a page can be the main landmark', () => {
  render(h(Page, { width: 'contained', as: 'main', 'aria-label': 'Overview' }, 'x'))
  assert.equal(screen.getByRole('main', { name: 'Overview' }).dataset.slot, 'page')
})

test('a band runs full width with the site\'s margin, holds its content in the contained box, and pulls out with no negative margin', () => {
  const { container } = render(h(Bleed, { as: 'section', 'aria-label': 'Clients', className: 'bg-card py-16' }, h('p', null, 'Logos')))
  const band = screen.getByRole('region', { name: 'Clients' })
  assert.ok(band === container.firstElementChild)
  assert.equal(band.dataset.layout, 'site')
  assert.ok(band.classList.contains('w-full') && band.classList.contains('bg-card'))
  assert.match(classes(band), /px-\(--page-margin/)
  const box = band.querySelector('[data-slot="bleed-content"]')
  assert.ok(screen.getByText('Logos').parentElement === box)
  assert.match(classes(box), /mx-auto/)
  assert.match(classes(box), /max-w-\(--container/)
  for (const el of [band, box]) assert.doesNotMatch(classes(el), /(^|\s)-m[xsl]?-/)
})
