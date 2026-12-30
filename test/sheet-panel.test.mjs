import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen, fireEvent } = await import('@testing-library/react')
const { SheetPanel, SheetSection, SheetFields, SheetField, SheetFieldRow } = await import('../dist/index.js')
// The jsdom harness puts storage on window only; the grip handlers read globalThis.localStorage, as a browser has it.
globalThis.localStorage ??= window.localStorage
afterEach(cleanup)

test('an open panel draws its head (title, tools, actions, Close) and its scrollable body', () => {
  render(h(SheetPanel, { open: true, title: 'Acme', onClose: () => {}, actions: h('button', null, 'Edit') }, h('p', null, 'Facts')))
  const panel = screen.getByRole('dialog', { name: 'Acme' })
  assert.equal(panel.dataset.slot, 'sheet-content')
  assert.ok(panel.querySelector('[data-slot="sheet-header"]'))
  assert.ok(panel.querySelector('[data-slot="sheet-tools"]'))
  assert.ok(panel.querySelector('[data-slot="sheet-actions"]'))
  assert.ok(screen.getByRole('button', { name: 'Edit' }))
  assert.ok(screen.getByRole('button', { name: 'Close' }))
  assert.equal(screen.getByText('Facts').closest('[data-slot="sheet-body"]') != null, true)
})

test('a closed panel draws nothing', () => {
  render(h(SheetPanel, { open: false, title: 'Acme', onClose: () => {} }, 'Facts'))
  assert.equal(screen.queryByRole('dialog'), null)
})

test('resizable draws the grip on the left edge with the width as its value; keys move it, Enter resets, and a settled move is kept', async () => {
  const widths = []
  render(
    h(SheetPanel, {
      open: true, title: 'Acme', onClose: () => {}, resizable: true, defaultWidth: 512, minWidth: 340, maxWidth: 1200,
      storageKey: 'test-drawer-width', onWidthChange: (w) => widths.push(w),
    }, 'Facts'),
  )
  const grip = screen.getByRole('dialog').querySelector('[data-slot="sheet-grip"]')
  assert.equal(grip.getAttribute('role'), 'separator')
  assert.equal(grip.getAttribute('aria-valuenow'), '512')
  assert.equal(grip.getAttribute('aria-valuemin'), '340')
  assert.equal(grip.getAttribute('aria-valuemax'), '1200')
  grip.focus()
  await act(async () => { fireEvent.keyDown(grip, { key: 'ArrowLeft' }) })
  assert.equal(grip.getAttribute('aria-valuenow'), '528') // Left widens the panel
  assert.deepEqual(widths, [528])
  assert.equal(window.localStorage.getItem('test-drawer-width'), '528')
  await act(async () => { fireEvent.keyDown(grip, { key: 'ArrowRight', shiftKey: true }) })
  assert.equal(grip.getAttribute('aria-valuenow'), '464') // Shift moves four steps
  await act(async () => { fireEvent.keyDown(grip, { key: 'Enter' }) })
  assert.equal(grip.getAttribute('aria-valuenow'), '512') // Enter puts the default back
  assert.equal(window.localStorage.getItem('test-drawer-width'), '512')
})

test('without resizable there is no grip and no width is drawn', () => {
  render(h(SheetPanel, { open: true, title: 'Acme', onClose: () => {} }, 'Facts'))
  assert.equal(screen.getByRole('dialog').querySelector('[data-slot="sheet-grip"]'), null)
})

test('a section folds as a details, open by default, with its title, count and action in the head', () => {
  const { container } = render(
    h(SheetSection, { title: 'Contact', count: 3, action: h('button', null, 'Add') }, h('p', null, 'Row')),
  )
  const el = container.querySelector('[data-slot="sheet-section"]')
  assert.equal(el.tagName, 'DETAILS')
  assert.equal(el.open, true)
  assert.equal(el.querySelector('[data-slot="sheet-section-title"]').tagName, 'H3')
  assert.equal(el.querySelector('[data-slot="sheet-section-title"]').textContent, 'Contact')
  assert.ok(screen.getByText('3'))
  assert.ok(el.querySelector('[data-slot="sheet-section-action"] button'))
  assert.equal(screen.getByText('Row').parentElement.className.includes('gap-2'), true) // list layout
})

test('a section that does not fold draws a section with the chevron kept invisible, and form layout spaces 12px', () => {
  const { container } = render(
    h(SheetSection, { title: 'Facts', collapsible: false, layout: 'form', collapseKey: 'facts' }, h('p', null, 'Row')),
  )
  const el = container.querySelector('[data-slot="sheet-section"]')
  assert.equal(el.tagName, 'SECTION')
  assert.equal(el.dataset.collapse, 'facts')
  assert.ok(el.querySelector('svg.invisible'))
  assert.equal(screen.getByText('Row').parentElement.className.includes('gap-3'), true)
})

test('shutting a section tells onToggle, once', async () => {
  const seen = []
  const { container } = render(h(SheetSection, { title: 'Contact', onToggle: (o) => seen.push(o) }, h('p', null, 'Row')))
  const el = container.querySelector('details')
  await act(async () => {
    el.open = false // jsdom's summary click flips the attribute but fires no toggle event, so the event is sent here
    fireEvent(el, new window.Event('toggle'))
  })
  assert.equal(el.open, false)
  assert.deepEqual(seen, [false])
})

test('fields lay out main and side, and draw no side column without one', () => {
  const { container, rerender } = render(h(SheetFields, { side: h('p', null, 'Side') }, h('p', null, 'Main')))
  assert.ok(container.querySelector('[data-slot="sheet-fields"]'))
  assert.equal(screen.getByText('Main').closest('[data-slot="sheet-fields-main"]') != null, true)
  assert.equal(screen.getByText('Side').closest('[data-slot="sheet-fields-side"]') != null, true)
  rerender(h(SheetFields, null, h('p', null, 'Main')))
  assert.equal(container.querySelector('[data-slot="sheet-fields-side"]'), null)
})

test('a field is a muted small label over its control; a row holds two to a line', () => {
  const { container } = render(
    h(SheetFieldRow, null, h(SheetField, { label: 'Email' }, h('a', { href: '#x' }, 'a@b.co'))),
  )
  const field = container.querySelector('[data-slot="sheet-field"]')
  assert.equal(field.querySelector('[data-slot="sheet-field-label"]').textContent, 'Email')
  assert.equal(screen.getByRole('link', { name: 'a@b.co' }).parentElement, field)
  assert.ok(container.querySelector('[data-slot="sheet-field-row"]').className.includes('grid-cols-2'))
})
