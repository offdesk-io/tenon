import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, StrictMode, useState } from 'react'
import { window } from './dom.mjs'
const { act, cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { FilterBar, SearchField } = await import('../dist/index.js')
afterEach(() => { cleanup(); document.body.replaceChildren() })

const button = (name) => h('button', { type: 'button' }, name)

test('the bar runs from the page\'s own controls to the search, the other controls and the action', () => {
  const { container } = render(h(FilterBar, {
    start: button('List'), search: h(SearchField, { 'aria-label': 'Find' }), controls: button('Status'), action: button('Add'), id: 'bar', className: 'mine',
  }))
  const bar = container.firstChild
  assert.deepEqual([bar.dataset.slot, bar.id, bar.classList.contains('mine')], ['filterbar', 'bar', true])
  assert.deepEqual([...bar.querySelectorAll('button, input')].map((el) => el.ariaLabel ?? el.getAttribute('aria-label') ?? el.textContent), ['List', 'Find', 'Status', 'Add'])
  assert.equal(screen.getByRole('button', { name: 'Add' }).parentElement.dataset.slot, 'filterbar-action')
})

test('a slot left out draws nothing', () => {
  const { container, rerender } = render(h(FilterBar, { start: button('List') }))
  const slots = () => [...container.firstChild.children].map((el) => el.dataset.slot)
  assert.deepEqual(slots(), ['filterbar-start'])
  rerender(h(FilterBar, { search: h(SearchField, { 'aria-label': 'Find' }) }))
  assert.deepEqual(slots(), ['filterbar-end'])
  assert.equal(container.querySelector('[data-slot="filterbar-action"]'), null)
})

test('the search field is a searchbox that passes on what is typed, with the class on its box', async () => {
  const user = userEvent.setup({ document })
  const ref = createRef()
  function Kept() {
    const [text, setText] = useState('')
    return h(SearchField, { ref, 'aria-label': 'Find', className: 'mine', value: text, onChange: (e) => setText(e.target.value) })
  }
  render(h(Kept))
  const box = screen.getByRole('searchbox', { name: 'Find' })
  await user.type(box, 'acme')
  assert.equal(box.value, 'acme')
  assert.equal(ref.current, box)
  assert.deepEqual([box.dataset.slot, box.classList.contains('mine'), box.parentElement.classList.contains('mine')], ['input', false, true])
})

/** A field written in the page's own HTML, bound by a plain script before React loads. */
function pageField() {
  document.body.insertAdjacentHTML('beforeend', '<div id="old"><input type="search" id="q" class="theirs" aria-label="Filter tasks"></div><div id="root"></div>')
  const input = document.querySelector('#q')
  const heard = []
  input.oninput = (e) => heard.push(e.target.value)
  input.addEventListener('keydown', (e) => heard.push(e.key))
  return { input, heard, container: document.querySelector('#root') }
}

for (const [mode, wrap] of [['', (x) => x], [' in strict mode', (x) => h(StrictMode, null, x)]]) {
  test(`a field the page already has is moved in as it is, and stays through redraws${mode}`, async () => {
    const user = userEvent.setup({ document })
    const { input, heard, container } = pageField()
    await user.type(input, 'ab')
    input.setSelectionRange(1, 1)
    const bar = (n) => wrap(h(FilterBar, { start: button(`Drawn ${n}`), search: h(SearchField, { input, className: `n${n}` }) }))
    const { rerender } = render(bar(1), { container })
    const inside = () => document.querySelector('[data-slot="search-field"] input')
    assert.equal(inside(), input)
    assert.equal(document.querySelectorAll('input').length, 1)
    assert.deepEqual([document.activeElement, input.selectionStart], [input, 1])
    for (const n of [2, 3]) {
      rerender(bar(n))
      assert.ok(screen.getByRole('button', { name: `Drawn ${n}` }))
      assert.equal(document.querySelector('#q'), input)
      assert.deepEqual([inside(), input.value, document.activeElement], [input, 'ab', input])
    }
    heard.length = 0
    await user.type(input, 'c')
    assert.deepEqual(heard, ['c', input.value])
    assert.equal(input.value.length, 3)
    // A plain script can still set it and say so.
    act(() => { input.value = 'set'; input.dispatchEvent(new window.Event('input', { bubbles: true })) })
    assert.equal(heard.at(-1), 'set')
  })
}

test('the page\'s field looks like the drawn one, and keeps a class of its own', () => {
  const { input, container } = pageField()
  render(h('div', null, h(SearchField, { 'aria-label': 'Drawn' }), h(SearchField, { input })), { container })
  const drawn = screen.getByRole('searchbox', { name: 'Drawn' })
  assert.deepEqual([...input.classList].sort(), [...drawn.classList, 'theirs'].sort())
  assert.equal(input.dataset.slot, drawn.dataset.slot)
  assert.equal(input.closest('[data-slot="search-field"]').className, drawn.closest('[data-slot="search-field"]').className)
})

test('a field that is not there yet leaves the icon alone, and comes in when it is', () => {
  const { input, container } = pageField()
  const { rerender } = render(h(SearchField, { input: null }), { container })
  assert.equal(container.querySelector('input'), null)
  rerender(h(SearchField, { input }))
  assert.equal(container.querySelector('input'), input)
})

for (const [mode, wrap] of [['', (x) => x], [' in strict mode', (x) => h(StrictMode, null, x)]]) {
  test(`given another field, or none, it lets the first one go as it came${mode}`, () => {
    const { input, container } = pageField()
    const other = Object.assign(document.createElement('input'), { type: 'search', className: 'other' })
    other.dataset.slot = 'page-search'
    const ref = createRef()
    const field = (el) => wrap(h(SearchField, { input: el, ref }))
    const held = () => [...container.querySelectorAll('input')]
    const { rerender, unmount } = render(field(input), { container })
    assert.equal(ref.current, input)
    // A class the page adds meanwhile is its own to keep.
    input.classList.add('hit')

    rerender(field(other))
    assert.deepEqual([held(), ref.current], [[other], other])
    assert.deepEqual([input.isConnected, input.className, input.dataset.slot], [false, 'theirs hit', undefined])
    assert.ok(other.classList.contains('pl-8'))

    rerender(field(null))
    assert.deepEqual([held(), ref.current], [[], null])
    assert.deepEqual([other.className, other.dataset.slot], ['other', 'page-search'])

    rerender(field(input))
    assert.deepEqual([held(), ref.current], [[input], input])
    unmount()
    assert.deepEqual([input.className, ref.current], ['theirs hit', null])
  })
}
