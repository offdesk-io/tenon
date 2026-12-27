import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useState } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { SegmentedControl, SegmentedToggles } = await import('../dist/index.js')
afterEach(cleanup)

const OPTIONS = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'cal', label: 'Calendar', disabled: true },
  { value: 'map', label: 'Map' },
]
const setup = () => userEvent.setup({ document })
const radio = (name) => screen.getByRole('radio', { name })
const checked = () => screen.queryAllByRole('radio', { checked: true }).map((r) => r.textContent)
const focused = () => document.activeElement.textContent

function Kept({ start = 'board', clear, calls = [] }) {
  const [value, setValue] = useState(start)
  return h('form', { onSubmit: (e) => { e.preventDefault(); calls.push('submit') } },
    h('button', { type: 'button' }, 'Before'),
    h(SegmentedControl, {
      'aria-label': 'View', options: OPTIONS, value, onChange: (v) => { setValue(v); calls.push(v) },
      onClear: clear && (() => { setValue(''); calls.push('clear') }),
    }),
    h('button', { type: 'button' }, 'After'))
}

test('one of a few is a radiogroup of radios, the chosen one checked', () => {
  const { container } = render(h(Kept))
  assert.ok(screen.getByRole('radiogroup', { name: 'View' }))
  assert.deepEqual(screen.getAllByRole('radio').map((r) => r.textContent), ['List', 'Board', 'Calendar', 'Map'])
  assert.deepEqual(checked(), ['Board'])
  assert.equal(container.querySelector('input'), null)
})

test('Tab lands on the chosen segment, and the arrows move and choose, skipping a disabled one and going round', async () => {
  const user = setup()
  const calls = []
  render(h(Kept, { calls }))
  await user.tab()
  await user.tab()
  assert.equal(focused(), 'Board')
  for (const [key, name] of [['ArrowRight', 'Map'], ['ArrowDown', 'List'], ['ArrowLeft', 'Map'], ['ArrowUp', 'Board']]) {
    await user.keyboard(`{${key}}`)
    assert.deepEqual([focused(), ...checked()], [name, name])
  }
  assert.deepEqual(calls, ['map', 'list', 'map', 'board'])
  await user.keyboard('{Home}{End}{PageDown}{Shift>}{ArrowRight}{/Shift}{Enter}')
  assert.deepEqual([calls.length, focused()], [4, 'Board'])
  await user.tab()
  assert.equal(focused(), 'After')
  await user.tab({ shift: true })
  assert.equal(focused(), 'Board')
})

test('a click chooses without submitting a form, and clicking the chosen one again changes nothing', async () => {
  const user = setup()
  const calls = []
  render(h(Kept, { calls }))
  await user.click(radio('List'))
  await user.click(radio('List'))
  await user.click(radio('Calendar'))
  assert.deepEqual(calls, ['list'])
})

test('onClear unpicks the chosen one by click or Space, and Tab still finds the group', async () => {
  const user = setup()
  const calls = []
  render(h(Kept, { calls, clear: true }))
  await user.click(radio('Board'))
  assert.deepEqual(checked(), [])
  await user.keyboard(' ')
  assert.deepEqual(checked(), ['Board'])
  await user.keyboard(' ')
  assert.deepEqual(calls, ['clear', 'board', 'clear'])
  await user.tab()
  await user.tab({ shift: true })
  assert.equal(focused(), 'Board')
})

test('with nothing chosen, Tab lands on the first segment that can be', async () => {
  const user = setup()
  render(h(SegmentedControl, { 'aria-label': 'View', value: '', onChange: () => {}, options: [{ ...OPTIONS[0], disabled: true }, OPTIONS[1], OPTIONS[3]] }))
  await user.tab()
  assert.equal(focused(), 'Board')
  await user.tab()
  assert.equal(document.activeElement, document.body)
})

const BUCKETS = [
  { value: 'all', label: 'All', count: 7, className: 'taball' },
  { value: 'work', label: 'Work', count: 4, colour: 'rgb(36, 64, 168)', title: 'Open tasks', className: 'hook hook--on', 'data-key': 'w' },
  { value: 'home', label: 'Home', count: 0, colour: 'var(--tag-1)' },
]

test('any number of a few is a group of toggle buttons, and the app gets the one pressed', async () => {
  const user = setup()
  const calls = []
  render(h(SegmentedToggles, { 'aria-label': 'Buckets', options: BUCKETS, values: ['work', 'home'], onToggle: (v) => calls.push(v) }))
  assert.ok(screen.getByRole('group', { name: 'Buckets' }))
  assert.deepEqual(screen.getAllByRole('button').map((b) => b.getAttribute('aria-pressed')), ['false', 'true', 'true'])
  // A Tab stop each.
  const stops = []
  for (let i = 0; i < 3; i++) { await user.tab(); stops.push(focused()) }
  assert.deepEqual(stops, ['All7', 'Work4', 'Home0'])
  await user.keyboard(' {Enter}')
  await user.click(screen.getByRole('button', { name: /All/ }))
  assert.deepEqual(calls, ['home', 'home', 'all'])
})

test('a segment carries its dot, count, title, class and data attributes, in both controls', () => {
  const props = { 'aria-label': 'Buckets', options: BUCKETS }
  for (const el of [
    h(SegmentedToggles, { ...props, values: ['work'], onToggle: () => {} }),
    h(SegmentedControl, { ...props, value: 'work', onChange: () => {} }),
  ]) {
    render(el)
    const [all, work, home] = document.querySelectorAll('[data-slot="segmented-control"] > button')
    assert.deepEqual([all, work, home].map((b) => [b.dataset.value, b.dataset.state]), [['all', 'unchecked'], ['work', 'checked'], ['home', 'unchecked']])
    assert.deepEqual([work.title, work.dataset.key, work.classList.contains('hook--on')], ['Open tasks', 'w', true])
    assert.equal(work.querySelector('[data-slot="segment-dot"]').style.backgroundColor, 'rgb(36, 64, 168)')
    assert.deepEqual([all, home].map((b) => b.querySelector('[data-slot="segment-dot"]') !== null), [false, true])
    assert.deepEqual([all, home].map((b) => b.querySelector('[data-slot="segment-count"]').textContent), ['7', '0'])
    cleanup()
  }
})

test('the value on the button is the option\'s own, whatever its data attributes say', () => {
  render(h(SegmentedToggles, { 'aria-label': 'x', values: [], onToggle: () => {}, options: [{ value: 'a', label: 'A', key: 'k', 'data-value': 'b', 'data-state': 'c' }] }))
  const button = screen.getByRole('button')
  assert.deepEqual([button.dataset.value, button.dataset.state, button.getAttribute('key')], ['a', 'unchecked', null])
})

test('the strip takes a ref, a class and attributes', () => {
  const ref = createRef()
  render(h(SegmentedControl, { ref, id: 'v', className: 'h-auto', variant: 'outline', 'aria-label': 'View', options: OPTIONS, value: 'map', onChange: () => {} }))
  const strip = screen.getByRole('radiogroup')
  assert.equal(strip, ref.current)
  assert.deepEqual([strip.id, strip.dataset.slot, strip.dataset.variant, strip.classList.contains('h-8')], ['v', 'segmented-control', 'outline', false])
})

test('a segment that comes on or takes focus scrolls into view, by moving the row alone', async () => {
  const rect = window.Element.prototype.getBoundingClientRect
  // Eight segments of 100px in a view of 300px.
  window.Element.prototype.getBoundingClientRect = function () {
    if (this.dataset.slot === 'segmented-control-scroll') return { left: 0, right: 300 }
    const left = [...this.parentElement.children].indexOf(this) * 100 - this.closest('[data-slot="segmented-control-scroll"]').scrollLeft
    return { left, right: left + 100 }
  }
  try {
    const options = Array.from({ length: 8 }, (_, i) => ({ value: `${i}`, label: `${i}` }))
    const toggles = (values) => h(SegmentedToggles, { 'aria-label': 'x', options, values, onToggle: () => {} })
    const { container, rerender } = render(toggles(['5']))
    const row = container.firstElementChild
    assert.equal(row.scrollLeft, 324)
    rerender(toggles(['5', '1']))
    assert.equal(row.scrollLeft, 76)
    // Already in view, and one going off: nothing moves.
    rerender(toggles(['5', '1', '2']))
    rerender(toggles(['5']))
    assert.equal(row.scrollLeft, 76)
    const user = setup()
    for (let i = 0; i < 5; i++) await user.tab()
    assert.deepEqual([focused(), row.scrollLeft], ['4', 224])
  } finally { window.Element.prototype.getBoundingClientRect = rect }
})
