import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { Rows, Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } = await import('../dist/index.js')
afterEach(cleanup)

test('Rows is a ul or an ol of lines, found by its slot, taking a class and attributes', () => {
  const ref = createRef()
  const { container, rerender } = render(h(Rows, { ref, className: 'mt-2', 'data-x': 'y' }, h('li', null, 'One'), h('li', null, 'Two')))
  const list = screen.getByRole('list')
  assert.ok(ref.current === list)
  assert.deepEqual([list.tagName, list.dataset.slot, list.dataset.x, list.classList.contains('mt-2')], ['UL', 'rows', 'y', true])
  assert.deepEqual([...list.children].map((li) => li.textContent), ['One', 'Two'])
  rerender(h(Rows, { as: 'ol' }, h('li', null, 'One')))
  assert.equal(screen.getByRole('list').tagName, 'OL')
  assert.ok(container.querySelector('ul') === null)
})

test('an item fills its slots and says its variant and size', () => {
  const { container } = render(
    h(ItemGroup, null,
      h(Item, { variant: 'outline', size: 'sm', 'data-x': 'i' },
        h(ItemMedia, { variant: 'icon' }, 'M'),
        h(ItemContent, null, h(ItemTitle, null, 'A name'), h(ItemDescription, null, 'A line')),
        h(ItemActions, null, 'Do'),
        h(ItemHeader, null, 'Head'),
        h(ItemFooter, null, 'Foot')),
      h(ItemSeparator),
      h(Item, { variant: 'muted' }, 'Plain')),
  )
  const items = [...container.querySelectorAll('[data-slot="item"]')]
  assert.equal(items.length, 2)
  assert.deepEqual([items[0].dataset.slot, items[0].dataset.variant, items[0].dataset.size, items[0].dataset.x], ['item', 'outline', 'sm', 'i'])
  assert.ok(items[1].className.includes('bg-muted/50'))
  assert.equal(container.querySelector('[data-slot="item-group"]').getAttribute('role'), 'list')
  assert.ok(container.querySelector('[data-slot="item-separator"]'))
  assert.ok(container.querySelector('[data-slot="item-media"]').dataset.variant, 'icon')
  for (const slot of ['item-content', 'item-title', 'item-description', 'item-actions', 'item-header', 'item-footer']) {
    assert.ok(container.querySelector(`[data-slot="${slot}"]`), slot)
  }
  assert.equal(screen.getByText('A name').dataset.slot, 'item-title')
})

test('a table draws its parts under the theme’s table slots', () => {
  const { container } = render(
    h(Table, { 'aria-label': 'People' },
      h(TableCaption, null, 'Everyone'),
      h(TableHeader, null, h(TableRow, null, h(TableHead, null, 'Name'), h(TableHead, null, 'Role'))),
      h(TableBody, null, h(TableRow, null, h(TableCell, null, 'Ana'), h(TableCell, null, 'Dev'))),
      h(TableFooter, null, h(TableRow, null, h(TableCell, null, '1 row')))),
  )
  assert.equal(screen.getByRole('table', { name: 'People' }).dataset.slot, 'table')
  assert.ok(container.querySelector('[data-slot="table-container"]'))
  assert.deepEqual(screen.getAllByRole('columnheader').map((c) => c.textContent), ['Name', 'Role'])
  assert.equal(screen.getByRole('cell', { name: 'Ana' }).dataset.slot, 'table-cell')
  assert.ok(screen.getByText('Everyone').dataset.slot, 'table-caption')
  assert.ok(container.querySelector('[data-slot="table-footer"]'))
  assert.equal(screen.getAllByRole('row').length, 3)
})
