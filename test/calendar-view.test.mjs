import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, useState } from 'react'
import './dom.mjs'
const { act, cleanup, fireEvent, render, screen, within } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { CalendarView } = await import('../dist/index.js')
afterEach(cleanup)

// Binder's calendar-view.test.tsx, over Tenon's built part. The fixture data is invented.

const START = [
  { id: 'a', title: 'Call the printer', date: '2031-04-10' },
  { id: 'b', title: 'Lunch', date: '2031-04-10T12:30' },
  { id: 'c', title: 'Write', date: '2031-04-10T09:00' },
  { id: 'd', title: 'Send', date: '2031-04-10' },
]

function Harness({ onMove, maxPerDay }) {
  const [items, setItems] = useState(START)
  return h(CalendarView, {
    items,
    months: ['2031-04'],
    today: '2031-04-15',
    maxPerDay,
    getKey: (i) => i.id,
    getDate: (i) => i.date,
    onMoveItem: (i, day) => {
      const answer = onMove?.(i, day)
      if (answer) return answer
      setItems((list) => list.map((x) => (x.id === i.id ? { ...x, date: day + x.date.slice(10) } : x)))
    },
    renderItem: (i, ctx) => h('span', null, ctx.time && `${ctx.time} `, i.title),
  })
}

const day = (d) => document.querySelector(`td[data-day="${d}"]`)
const item = (title) => screen.getByText(title, { exact: false }).closest('li')
const dt = () => ({ setData: () => {}, setDragImage: () => {}, effectAllowed: '', dropEffect: '' })
const status = () => screen.getByRole('status').textContent

test('a month as a table, Monday first, with the days either side marked and today current', () => {
  render(h(Harness))
  assert.ok(screen.getByRole('heading', { level: 2, name: 'April 2031' }))
  const table = screen.getByRole('table', { name: 'April 2031' })
  assert.deepEqual(within(table).getAllByRole('columnheader').map((c) => c.textContent), ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
  assert.ok(day('2031-03-31').hasAttribute('data-outside'))
  assert.ok(!day('2031-04-01').hasAttribute('data-outside'))
  assert.equal(day('2031-04-15').getAttribute('aria-current'), 'date')
  assert.equal(day('2031-04-15').dataset.today, '')
})

test('a day lists its untimed items first, then by the clock', () => {
  render(h(Harness))
  assert.deepEqual(within(day('2031-04-10')).getAllByRole('listitem').map((li) => li.textContent), ['Call the printer', 'Send', '09:00 Write', '12:30 Lunch'])
})

test('past maxPerDay a day folds behind See all, which opens and folds it again', async () => {
  const user = userEvent.setup({ document })
  render(h(Harness, { maxPerDay: 2 }))
  assert.equal(within(day('2031-04-10')).getAllByRole('listitem').length, 2)
  await user.click(screen.getByRole('button', { name: 'See all (4)' }))
  assert.equal(within(day('2031-04-10')).getAllByRole('listitem').length, 4)
  assert.equal(screen.getByRole('button', { name: 'Show fewer' }).getAttribute('aria-expanded'), 'true')
})

test('Space picks an item up, the arrows carry it a day or a week, and Space puts it down', async () => {
  const user = userEvent.setup({ document })
  const calls = []
  render(h(Harness, { onMove: (i, d) => calls.push([i.id, d]) }))
  item('Call the printer').focus()
  await user.keyboard(' ')
  assert.match(status(), /Picked up a, on Thursday 10 April 2031\./)
  await user.keyboard('{ArrowDown}')
  assert.ok(day('2031-04-17').hasAttribute('data-drop'))
  assert.ok(within(day('2031-04-17')).getByText('Call the printer'))
  assert.equal(document.activeElement, item('Call the printer'))
  await user.keyboard('{ArrowRight}')
  assert.match(status(), /Friday 18 April 2031/)
  await user.keyboard('{ArrowUp}{ArrowLeft}')
  assert.match(status(), /Thursday 10 April 2031, where it was\./)
  await user.keyboard('{ArrowDown}{Escape}')
  assert.ok(within(day('2031-04-10')).getByText('Call the printer'))
  await user.keyboard(' {ArrowRight} ')
  assert.deepEqual(calls, [['a', '2031-04-11']])
  assert.match(status(), /a moved to Friday 11 April 2031\./)
})

test('Up stops at the edge of the month shown', async () => {
  const user = userEvent.setup({ document })
  render(h(Harness))
  item('Call the printer').focus()
  await user.keyboard(' {ArrowUp}{ArrowUp}')
  assert.ok(within(day('2031-04-03')).getByText('Call the printer'))
})

test('a drag lights the day it is over and a drop moves the item there', () => {
  const calls = []
  render(h(Harness, { onMove: (i, d) => calls.push([i.id, d]) }))
  fireEvent.dragStart(item('Lunch'), { dataTransfer: dt() })
  fireEvent.dragOver(day('2031-04-12'), { dataTransfer: dt() })
  assert.ok(day('2031-04-12').hasAttribute('data-drop'))
  fireEvent.dragOver(day('2031-04-10'), { dataTransfer: dt() })
  assert.ok(!day('2031-04-10').hasAttribute('data-drop'))
  fireEvent.dragOver(day('2031-04-12'), { dataTransfer: dt() })
  fireEvent.drop(day('2031-04-12'), { dataTransfer: dt() })
  assert.deepEqual(calls, [['b', '2031-04-12']])
  assert.ok(!day('2031-04-12').hasAttribute('data-drop'))
})

test('a promise holds the item on its new day, faded, and a rejection puts it back', async () => {
  let fail
  render(h(Harness, { onMove: () => new Promise((_, reject) => { fail = () => reject(new Error('no')) }) }))
  fireEvent.dragStart(item('Lunch'), { dataTransfer: dt() })
  fireEvent.dragOver(day('2031-04-12'), { dataTransfer: dt() })
  fireEvent.drop(day('2031-04-12'), { dataTransfer: dt() })
  assert.ok(within(day('2031-04-12')).getByText('Lunch', { exact: false }))
  assert.equal(item('Lunch').getAttribute('aria-busy'), 'true')
  await act(async () => { fail() })
  assert.ok(within(day('2031-04-10')).getByText('Lunch', { exact: false }))
  assert.match(status(), /b went back to Thursday 10 April 2031\./)
})

test('with one month, a day outside it draws its items, takes a drop and passes one on by keyboard', async () => {
  const user = userEvent.setup({ document })
  const calls = []
  render(h(Harness, { onMove: (i, d) => calls.push([i.id, d]) }))
  // By pointer, onto the Monday of March that starts April's first week, and back.
  const data = dt()
  fireEvent.dragStart(item('Lunch'), { dataTransfer: data })
  fireEvent.dragOver(day('2031-03-31'), { dataTransfer: data })
  assert.ok(day('2031-03-31').hasAttribute('data-drop'))
  fireEvent.drop(day('2031-03-31'), { dataTransfer: data })
  assert.deepEqual(calls.at(-1), ['b', '2031-03-31'])
  assert.ok(within(day('2031-03-31')).getByText(/Lunch/))
  // By keyboard, from there across the month's edge and back over it.
  item('Lunch').focus()
  await user.keyboard(' {ArrowRight}{ArrowLeft} ')
  assert.equal(calls.length, 1)
  item('Lunch').focus()
  await user.keyboard(' {ArrowRight} ')
  assert.deepEqual(calls.at(-1), ['b', '2031-04-01'])
  item('Lunch').focus()
  await user.keyboard(' {ArrowLeft} ')
  assert.deepEqual(calls.at(-1), ['b', '2031-03-31'])
})

test('with several months, a day outside its month stays bare, so nothing shows twice', () => {
  const calls = []
  render(h(CalendarView, {
    items: [{ id: 'a', title: 'Edge', date: '2031-04-01' }], months: ['2031-03', '2031-04'],
    getKey: (i) => i.id, getDate: (i) => i.date, onMoveItem: (i, d) => calls.push([i.id, d]),
    renderItem: (i) => h('span', null, i.title),
  }))
  assert.equal(screen.getAllByText('Edge').length, 1)
  const [inMarch, inApril] = [...document.querySelectorAll('td[data-day="2031-04-01"]')]
  assert.ok(inMarch.hasAttribute('data-outside'))
  assert.equal(inMarch.textContent, '1')
  const data = dt()
  fireEvent.dragStart(within(inApril).getByText('Edge').closest('li'), { dataTransfer: data })
  fireEvent.dragOver(inMarch, { dataTransfer: data })
  assert.ok(!inMarch.hasAttribute('data-drop'))
})
