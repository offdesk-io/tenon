import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, useState } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen, within, fireEvent } = await import('@testing-library/react')
const { Board, BoardColumn, ColumnAdd } = await import('../dist/index.js')
afterEach(cleanup)

const START = [
  { id: '1', name: 'Acme', col: 'lead' },
  { id: '2', name: 'Bolt', col: 'lead' },
  { id: '3', name: 'Cobalt', col: 'contacted' },
]
const COLUMNS = [
  { key: 'lead', label: 'Lead', footer: h(ColumnAdd, { 'aria-label': 'Add to Lead' }, 'Add lead') },
  { key: 'contacted', label: 'Contacted' },
  { key: 'won', label: 'Won', empty: 'No clients won yet', muted: true },
]

function Harness() {
  const [items, setItems] = useState(START)
  return h(Board, {
    'aria-label': 'Board',
    columns: COLUMNS,
    items,
    getKey: (i) => i.id,
    getColumn: (i) => i.col,
    canDrop: (_i, to, from) => from === to || from !== 'won',
    onMove: (m) => setItems((list) => list.map((i) => (i.id === m.key ? { ...i, col: m.to } : i))),
    renderCard: (i) => h('div', null, i.name),
  })
}

test('one column per key with its title, count, cards, footer and empty line', () => {
  const { container } = render(h(Harness))
  const cols = [...container.querySelectorAll('[data-slot="board-column"]')]
  assert.equal(cols.length, 3)
  assert.ok(within(cols[0]).getByText('Lead'))
  assert.ok(within(cols[0]).getByText('2')) // count
  assert.ok(within(cols[0]).getByText('Acme'))
  assert.ok(within(cols[0]).getByText('Bolt'))
  assert.ok(within(cols[0]).getByRole('button', { name: 'Add to Lead' })) // footer
  assert.ok(within(cols[2]).getByText('No clients won yet')) // empty
})

test('Space picks a card up, Right carries it to the next column, Space puts it down there', async () => {
  const { container } = render(h(Harness))
  const card = screen.getByText('Acme').closest('[data-slot="board-item"]')
  card.focus()
  await act(async () => { fireEvent.keyDown(card, { key: ' ' }) })
  assert.ok(card.hasAttribute('data-held'))
  await act(async () => { fireEvent.keyDown(card, { key: 'ArrowRight' }) })
  await act(async () => { fireEvent.keyDown(card, { key: ' ' }) })
  const cols = [...container.querySelectorAll('[data-slot="board-column"]')]
  assert.ok(within(cols[1]).getByText('Acme'), 'card landed in Contacted')
  assert.ok(!within(cols[0]).queryByText('Acme'))
})
