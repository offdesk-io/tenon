import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, useState } from 'react'
import { window } from './dom.mjs'

// jsdom has no DragEvent, and without one an event carries no place.
window.DragEvent ??= class DragEvent extends window.MouseEvent {}
const { act, cleanup, createEvent, fireEvent, render, screen } = await import('@testing-library/react')
const { useCardDrag } = await import('../dist/index.js')
afterEach(cleanup)

/* The page is a column 400px high: a head of 100, then the list, then a foot from 300. Each card is 40 and the gap 10, so
 * card n runs from 100 + 50n. jsdom draws nothing, so the boxes are worked out here from the elements that are there. */
const GAP = 10
let scrolled = 0
const box = (top, height) => ({ top, height, bottom: top + height, left: 0, right: 200, width: 200 })
window.HTMLElement.prototype.getBoundingClientRect = function () {
  if (this.dataset.column) return box(0, 400)
  if (this.dataset.list) return box(100, 200)
  if (!this.dataset.card && this.dataset.slot !== 'drop-ghost') return box(0, 0)
  const height = (el) => (el.previousElementSibling?.hasAttribute('data-own') ? -GAP : el.dataset.slot === 'drop-ghost' ? parseFloat(el.style.height) : Number(el.dataset.height ?? 40))
  let top = 100 - scrolled
  for (let el = this.previousElementSibling; el; el = el.previousElementSibling) top += height(el) + GAP
  return box(top, height(this))
}

const START = { a: ['a1', 'a2', 'a3'], b: ['b1', 'b2', 'b3'], none: [] }
const heard = []
function Board({ start = START, tall = {}, ...options }) {
  const [columns, setColumns] = useState(start)
  const drag = useCardDrag({
    onDrop: (drop) => {
      heard.push(drop)
      if (drop.after === null) return
      setColumns((prev) => {
        const next = Object.fromEntries(Object.entries(prev).map(([k, list]) => [k, list.filter((c) => c !== drop.card)]))
        next[drop.to].splice(drop.after ? next[drop.to].indexOf(drop.after) + 1 : 0, 0, drop.card)
        return next
      })
    },
    ...options,
  })
  return Object.entries(columns).map(([key, cards]) => {
    const list = drag.withGhost(key, cards.map((c) => h('article', {
      key: c, 'data-card': c, 'data-height': tall[c], className: drag.dragging === c ? 'dragging' : undefined, ...drag.cardProps(c, key),
    }, c)), 'hook')
    return h('section', { key, 'data-column': key, 'data-over': drag.over?.to === key ? (drag.over.refused ? 'no' : 'yes') : undefined, ...drag.columnProps(key) },
      h('header', null, `head of ${key}`),
      h('div', { 'data-list': key }, list.length ? list : 'Nothing here'),
      h('footer', null, `foot of ${key}`))
  })
}
const board = (props) => { heard.length = 0; scrolled = 0; return render(h(Board, props)) }
const list = (key) => document.querySelector(`[data-list="${key}"]`)
const shown = (key) => [...list(key).children].map((el) => (el.dataset.slot ? `[${el.hasAttribute('data-own') ? 'own' : 'ghost'}]` : el.textContent)).join(' ')
const dt = () => ({ setData(type, value) { this[type] = value }, setDragImage() {}, dropEffect: '', effectAllowed: '' })
const at = (y, more) => ({ clientX: 50, clientY: y, dataTransfer: dt(), ...more })
const pick = (card) => fireEvent.dragStart(screen.getByText(card), at(0))
const over = (key, y) => fireEvent.dragOver(list(key), at(y))
const drop = (key, y) => fireEvent.drop(list(key), at(y))

test('the ghost shows where the card will land, as tall as the card, and the drop lands there', () => {
  board({ tall: { a1: 70 } })
  pick('a1')
  for (const [y, looks] of [[110, '[ghost] b1 b2 b3'], [205, 'b1 [ghost] b2 b3'], [255, 'b1 b2 [ghost] b3'], [305, 'b1 b2 b3 [ghost]'], [200, 'b1 b2 [ghost] b3']]) {
    over('b', y)
    assert.equal(shown('b'), looks, `at ${y}`)
    const ghost = list('b').querySelector('[data-slot="drop-ghost"]')
    assert.deepEqual([ghost.style.height, ghost.className, ghost.getAttribute('aria-hidden')], ['70px', 'hook', 'true'])
    assert.equal(document.querySelectorAll('[data-slot="drop-ghost"]').length, 1)
  }
  drop('b', 200)
  assert.deepEqual(heard, [{ card: 'a1', from: 'a', to: 'b', after: 'b2' }])
  assert.deepEqual([shown('a'), shown('b')], ['a2 a3', 'b1 b2 a1 b3'])
})

test('a pointer that is still keeps its place, at every height, though the ghost pushes the cards down', () => {
  board({ tall: { a1: 90, b2: 25 } })
  // Entering at that height, and coming to it from above and from below.
  for (const back of [0, 60]) for (const from of [null, 100, 300]) for (let y = 95; y <= 305; y++) {
    pick('a1')
    scrolled = back
    if (from) over('b', from)
    over('b', y)
    const still = shown('b')
    over('b', y)
    assert.equal(shown('b'), still, `at ${y} from ${from}, scrolled ${back}`)
    // A hand that shakes by a pixel may cross a middle once, and never goes back and forth over it.
    const shake = () => { for (const near of [y - 1, y, y + 1, y]) over('b', near); return shown('b') }
    const settled = shake()
    for (const near of [y - 1, y, y + 1, y]) { over('b', near); assert.equal(shown('b'), settled, `shaking at ${y} from ${from}, scrolled ${back}`) }
    fireEvent.dragEnd(screen.getByText('a1'))
  }
})

test('in its own column the ghost stands in for the card, and a drop there lands in the same place', () => {
  board()
  pick('a2')
  over('a', 170)
  assert.equal(shown('a'), 'a1 [own] a2 a3')
  over('a', 130)
  assert.equal(shown('a'), 'a1 [own] a2 a3')
  over('a', 110)
  assert.equal(shown('a'), '[ghost] a1 a2 a3')
  over('a', 290)
  assert.equal(shown('a'), 'a1 a2 a3 [ghost]')
  over('a', 170)
  drop('a', 170)
  assert.deepEqual(heard, [{ card: 'a2', from: 'a', to: 'a', after: 'a1' }])
  assert.equal(shown('a'), 'a1 a2 a3')
})

test('the head is the top and the foot the end, however far the list is scrolled', () => {
  board()
  pick('a1')
  const head = screen.getByText('head of b')
  const foot = screen.getByText('foot of b')
  scrolled = 120
  list('b').scrollTop = 120
  fireEvent.dragOver(head, at(50))
  assert.equal(shown('b'), '[ghost] b1 b2 b3')
  assert.equal(list('b').scrollTop, 0)
  fireEvent.dragOver(foot, at(350))
  assert.equal(shown('b'), 'b1 b2 b3 [ghost]')
  fireEvent.drop(foot, at(350))
  assert.deepEqual(heard.map((d) => d.after), ['b3'])
})

test('an empty column shows the ghost alone', () => {
  board()
  pick('a1')
  over('none', 200)
  assert.equal(shown('none'), '[ghost]')
  assert.doesNotMatch(list('none').textContent, /Nothing/)
  drop('none', 200)
  assert.deepEqual([shown('none'), shown('a')], ['a1', 'a2 a3'])
})

test('a flick lands: no dragover at all, one, or a dragleave just before the drop', () => {
  const leave = () => fireEvent.dragLeave(document.querySelector('[data-column="b"]'), at(-5))
  // With the ghost at the top, b1 is drawn 50 lower.
  for (const [before, after] of [[() => {}, 'b2'], [() => over('b', 110), 'b1'], [() => { over('b', 110); leave() }, 'b2']]) {
    board()
    pick('a1')
    before()
    drop('b', 180)
    assert.deepEqual(heard, [{ card: 'a1', from: 'a', to: 'b', after }])
    cleanup()
  }
  // Dropped where the ghost was last seen, though it has just gone.
  board()
  pick('a1')
  over('b', 110)
  over('b', 165)
  assert.equal(shown('b'), '[ghost] b1 b2 b3')
  leave()
  drop('b', 165)
  assert.equal(heard[0].after, '')
})

test('dragenter is taken on everything in the column, with a card in the air or not', () => {
  board()
  for (const lift of [() => {}, () => pick('a1')]) {
    lift()
    for (const el of [document.querySelector('[data-column="b"]'), list('b'), screen.getByText('b1'), screen.getByText('foot of b')]) {
      assert.equal(fireEvent.dragEnter(el, at(180)), false)
    }
  }
  // Something the board did not pick up is not its to take.
  cleanup()
  board()
  assert.equal(over('b', 180), true)
  assert.equal(document.querySelector('[data-slot="drop-ghost"]'), null)
})

test('leaving clears the column, and going on to a card inside it does not', () => {
  board()
  pick('a1')
  over('b', 180)
  const column = document.querySelector('[data-column="b"]')
  fireEvent.dragLeave(column, at(180, { relatedTarget: screen.getByText('b1') }))
  assert.equal(column.dataset.over, 'yes')
  // Safari says nothing of where it went.
  fireEvent.dragLeave(column, at(180))
  assert.equal(column.dataset.over, 'yes')
  fireEvent.dragLeave(column, at(180, { relatedTarget: document.body }))
  assert.equal(column.dataset.over, undefined)
  assert.equal(shown('b'), 'b1 b2 b3')
})

test('a column that refuses the card says so with no ghost, and a drop there does nothing', () => {
  board({ canDrop: ({ to }) => to !== 'b' })
  pick('a1')
  const e = createEvent.dragOver(list('b'), at(180))
  fireEvent(list('b'), e)
  assert.equal(e.dataTransfer.dropEffect, 'none')
  assert.equal(document.querySelector('[data-column="b"]').dataset.over, 'no')
  assert.equal(shown('b'), 'b1 b2 b3')
  drop('b', 180)
  assert.deepEqual(heard, [])
  assert.equal(document.querySelector('[data-over]'), null)
})

test('the app may place the card elsewhere, or nowhere in particular', () => {
  board({ place: ({ to, after }) => (to === 'b' ? 'b1' : to === 'none' ? null : after) })
  pick('a1')
  over('b', 290)
  assert.equal(shown('b'), 'b1 [ghost] b2 b3')
  over('none', 200)
  assert.equal(document.querySelector('[data-slot="drop-ghost"]'), null)
  assert.equal(document.querySelector('[data-column="none"]').dataset.over, 'yes')
  over('a', 290)
  assert.equal(shown('a'), 'a1 a2 a3 [ghost]')
  drop('none', 200)
  assert.deepEqual(heard, [{ card: 'a1', from: 'a', to: 'none', after: null }])
})

test('cards that do not count are passed over, and the top is above the first that does', () => {
  // Two buckets on one board, x before y, each a run of its own.
  const start = { a: ['y1'], b: ['x1', 'x2', 'y2', 'y3'], none: ['x3'] }
  board({ start, counts: (other, card) => other[0] === card[0] })
  pick('y1')
  over('b', 110)
  assert.equal(shown('b'), 'x1 x2 [ghost] y2 y3')
  over('b', 275)
  assert.equal(shown('b'), 'x1 x2 y2 [ghost] y3')
  over('none', 110)
  assert.equal(shown('none'), 'x3 [ghost]')
  drop('b', 110)
  assert.equal(heard[0].after, '')
})

const frame = () => act(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done))))
test('the card fades a frame after it is picked up, and never once the drag is over', async () => {
  board()
  pick('a1')
  assert.equal(screen.getByText('a1').className, '')
  await frame()
  assert.equal(screen.getByText('a1').className, 'dragging')
  fireEvent.dragEnd(screen.getByText('a1'))
  assert.equal(screen.getByText('a1').className, '')
  // Dropped inside that frame.
  pick('a1')
  drop('b', 180)
  await frame()
  assert.equal(document.querySelector('.dragging'), null)
})

test('the end is told once, after the drop, and Escape or a drop outside clears everything', () => {
  const said = []
  board({ onStart: (c) => said.push(`start ${c}`), onEnd: (c) => said.push(`end ${c}, ${heard.length} dropped`) })
  pick('a1')
  over('b', 180)
  fireEvent.dragEnd(screen.getByText('a1'))
  assert.equal(document.querySelector('[data-slot="drop-ghost"], [data-over]'), null)
  pick('a1')
  drop('b', 180)
  fireEvent.dragEnd(screen.getByText('a1'))
  assert.deepEqual(said, ['start a1', 'end a1, 0 dropped', 'start a1', 'end a1, 1 dropped'])
})

test('a drag whose card has left the page ends when the pointer next moves', () => {
  board()
  pick('a1')
  over('b', 180)
  act(() => window.dispatchEvent(new window.PointerEvent('pointermove', { buttons: 1 })))
  assert.equal(shown('b'), 'b1 b2 [ghost] b3')
  act(() => window.dispatchEvent(new window.PointerEvent('pointermove', { buttons: 0 })))
  assert.equal(shown('b'), 'b1 b2 b3')
})
