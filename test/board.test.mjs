import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, useState } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen, within, fireEvent } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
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

/* ---- pageSize: a cut column and its "See more" ---- */

const many = (col, n) => Array.from({ length: n }, (_, i) => ({ id: `${col}${i + 1}`, name: `Card ${col}${i + 1}`, col }))
const board = (props) => h(Board, {
  'aria-label': 'Board',
  getKey: (i) => i.id,
  getColumn: (i) => i.col,
  onMove: () => {},
  renderCard: (i) => h('div', null, i.name),
  ...props,
})
const columnOf = (container, key) => container.querySelector(`[data-board-column="${key}"]`)
const cardsOf = (col) => [...col.querySelectorAll('[data-slot="board-item"]')]

test('without a pageSize every card is drawn and there is no See more button', () => {
  const { container } = render(board({ columns: [{ key: 'lead', label: 'Lead' }], items: many('lead', 25) }))
  const col = columnOf(container, 'lead')
  assert.equal(cardsOf(col).length, 25)
  assert.equal(within(col).queryByRole('button', { name: /See more/ }), null)
  assert.ok(within(col).getByText('25'))
})

test('with pageSize 10 a column draws its first 10 cards, and See more draws 10 more per press while the head counts them all', async () => {
  const user = userEvent.setup({ document })
  const { container } = render(board({ columns: [{ key: 'lead', label: 'Lead' }], items: many('lead', 25), pageSize: 10 }))
  const col = columnOf(container, 'lead')
  assert.equal(cardsOf(col).length, 10)
  assert.deepEqual(cardsOf(col).map((c) => c.textContent), many('lead', 10).map((i) => i.name))
  assert.ok(within(col).getByText('25')) // the head's count counts every card
  const more = within(col).getByRole('button', { name: 'See more (15)' })
  assert.equal(more.dataset.slot, 'board-more')
  assert.ok(col.querySelector('[data-slot="board-column-body"]').contains(more), 'inside the scrolling body, below the cards')
  assert.ok(cardsOf(col).at(-1).compareDocumentPosition(more) & Node.DOCUMENT_POSITION_FOLLOWING)
  await user.click(more)
  assert.equal(cardsOf(col).length, 20)
  await user.click(within(col).getByRole('button', { name: 'See more (5)' }))
  assert.equal(cardsOf(col).length, 25)
  assert.equal(within(col).queryByRole('button', { name: /See more/ }), null)
  assert.ok(within(col).getByText('25'))
})

test('a column\'s own pageSize overrides the board\'s, and 0 draws every card', async () => {
  const user = userEvent.setup({ document })
  const columns = [{ key: 'a', label: 'A', pageSize: 2 }, { key: 'b', label: 'B', pageSize: 0 }]
  const { container } = render(board({ columns, items: [...many('a', 5), ...many('b', 3)], pageSize: 4 }))
  const [a, b] = [columnOf(container, 'a'), columnOf(container, 'b')]
  assert.equal(cardsOf(a).length, 2)
  assert.ok(within(a).getByRole('button', { name: 'See more (3)' }))
  assert.equal(cardsOf(b).length, 3, 'pageSize 0 draws every card')
  assert.equal(within(b).queryByRole('button', { name: /See more/ }), null)
  await user.click(within(a).getByRole('button', { name: 'See more (3)' }))
  assert.equal(cardsOf(a).length, 4, 'that many more per press, by the column\'s own pageSize')
  assert.ok(within(a).getByText('5'), 'the head still counts all five')
})

test('a card carried into a cut column stays drawn past the cut, and lands at the index the visible cards give', async () => {
  const moves = []
  const columns = [{ key: 'a', label: 'A', pageSize: 2 }, { key: 'b', label: 'B' }]
  const items = [...many('a', 4), { id: 'b1', name: 'Card b1', col: 'b' }]
  const { container } = render(board({ columns, items, onMove: (m) => moves.push(m) }))
  const colA = columnOf(container, 'a')
  assert.equal(cardsOf(colA).length, 2)
  assert.ok(within(colA).getByText('4'), 'the head counts every card, hidden ones included')
  const card = screen.getByText('Card b1').closest('[data-slot="board-item"]')
  card.focus()
  await act(async () => { fireEvent.keyDown(card, { key: ' ' }) })
  await act(async () => { fireEvent.keyDown(card, { key: 'ArrowLeft' }) })
  // Held over column a, the card is drawn there even past its cut of 2.
  const heldCard = within(colA).getByText('Card b1').closest('[data-slot="board-item"]')
  assert.ok(heldCard.hasAttribute('data-held'))
  assert.equal(cardsOf(colA).length, 3)
  await act(async () => { fireEvent.keyDown(heldCard, { key: ' ' }) })
  assert.equal(moves.length, 1)
  assert.deepEqual([moves[0].to, moves[0].index, moves[0].before, moves[0].after], ['a', 2, null, 'a2'])
  // Held by the drop until the items catch up, the card stays drawn past the cut.
  assert.equal(cardsOf(colA).length, 3)
})
