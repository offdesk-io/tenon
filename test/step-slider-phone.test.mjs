import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useState } from 'react'
import './dom.mjs'
const { cleanup, fireEvent, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { StepSliderPhone } = await import('../dist/StepSliderPhone.js')
afterEach(cleanup)

// The demo page Tiago tries: a 390px phone screen holding two real sliders, with the stop lists Binder's step slider
// uses in web/src/pages/org/OrgDetail.tsx — the kinds a company moves between, and a lead's statuses with their
// labels. No real names.
const KIND_STEPS = [
  { value: 'lead', label: 'Lead' },
  { value: 'partner', label: 'Partner' },
  { value: 'client', label: 'Client' },
]
const STATUS_STEPS = [
  { value: 'lead', label: 'Lead' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'in_conversation', label: 'In conversation' },
  { value: 'proposal_sent', label: 'Proposal sent' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
  { value: 'parked', label: 'Parked' },
  { value: 'dropped', label: 'Dropped' },
]

function Demo() {
  const [kind, setKind] = useState('partner')
  const [status, setStatus] = useState('in_conversation')
  return h('main', { style: { width: 390, padding: 16 } },
    h('h1', null, 'Step slider on a phone'),
    h('p', null, 'The handle stays in the middle. Drag the rail and its labels behind it.'),
    h('h2', null, 'Kind'),
    h(StepSliderPhone, { 'aria-label': 'Kind', steps: KIND_STEPS, value: kind, onChange: setKind }),
    h('h2', null, 'Status'),
    h(StepSliderPhone, { 'aria-label': 'Status', steps: STATUS_STEPS, value: status, onChange: setStatus, slotWidth: 64 }),
  )
}

/** A controlled status slider that keeps its own state, like the demo page does. */
function Kept({ start = 'in_conversation', calls = [] }) {
  const [value, setValue] = useState(start)
  return h(StepSliderPhone, {
    'aria-label': 'Status', steps: STATUS_STEPS, slotWidth: 64, value,
    onChange: (v) => { calls.push(v); setValue(v) },
  })
}

const rootOf = (el) => el.closest('[data-slot="step-slider-phone"]')
const beltOf = (root) => root.querySelector('[data-slot="step-slider-phone-belt"]')
const handleOf = (root) => root.querySelector('[data-slot="step-slider-phone-handle"]')

test('the demo page is a 390px phone screen holding the two real sliders', () => {
  Object.defineProperty(document.documentElement, 'clientWidth', { value: 390, configurable: true })
  const { container } = render(h(Demo))
  assert.equal(container.firstElementChild.style.width, '390px')
  const sliders = screen.getAllByRole('slider')
  assert.deepEqual(sliders.map((s) => [s.getAttribute('aria-label'), s.getAttribute('aria-valuenow'), s.getAttribute('aria-valuetext')]),
    [['Kind', '1', 'Partner'], ['Status', '2', 'In conversation']])
  const belts = [...container.querySelectorAll('[data-slot="step-slider-phone-belt"]')]
  assert.deepEqual(belts.map((b) => b.querySelectorAll('[data-slot="step-slider-phone-stop"]').length), [3, 8])
  assert.deepEqual(belts.map((b) => b.querySelectorAll('[data-slot="step-slider-phone-tick"]').length), [3, 8])
  assert.deepEqual(belts.map((b) => b.style.width), ['216px', '512px'])
  assert.deepEqual([...belts[1].querySelectorAll('[data-slot="step-slider-phone-stop"]')].map((s) => s.dataset.value),
    ['lead', 'contacted', 'in_conversation', 'proposal_sent', 'won', 'lost', 'parked', 'dropped'])
})

test('the handle stays fixed in the middle while the belt, its ticks and its labels slide behind it', () => {
  const calls = []
  const { container, rerender } = render(h(StepSliderPhone, { 'aria-label': 'Status', steps: STATUS_STEPS, slotWidth: 64, value: 'in_conversation', onChange: (v) => calls.push(v) }))
  const root = container.firstElementChild
  const belt = beltOf(root)
  const handle = handleOf(root)
  // Parked on the third of eight stops, the belt is pulled left so that stop sits under the middle.
  assert.equal(belt.style.left, 'calc(50% - 160px)')
  assert.equal(handle.style.left, '')
  assert.ok(handle.className.includes('left-1/2'))
  const handleClass = handle.className
  const stops = [...belt.querySelectorAll('[data-slot="step-slider-phone-stop"]')]
  assert.ok(stops.every((s) => belt.contains(s)), 'the labels ride on the belt')
  // The value changes from outside: the belt slides, the handle does not.
  rerender(h(StepSliderPhone, { 'aria-label': 'Status', steps: STATUS_STEPS, slotWidth: 64, value: 'won', onChange: (v) => calls.push(v) }))
  assert.equal(belt.style.left, 'calc(50% - 288px)')
  assert.equal(handle.style.left, '')
  assert.equal(handle.className, handleClass)
  assert.equal(handle.getAttribute('aria-valuenow'), '4')
})

test('a drag slides the belt under the fixed handle and snaps to the nearest stop on release, reporting it once', () => {
  const calls = []
  const { container } = render(h(Kept, { calls }))
  const root = rootOf(screen.getByRole('slider', { name: 'Status' }))
  const belt = beltOf(root)
  const handle = handleOf(root)
  const handleClass = handle.className
  fireEvent.pointerDown(root, { clientX: 300, pointerId: 1 })
  assert.equal(belt.style.left, 'calc(50% - 160px)')
  // Drag two slots along (slotWidth 64): the belt follows the pointer, the handle does not move.
  fireEvent.pointerMove(root, { clientX: 300 - 128, pointerId: 1 })
  assert.equal(belt.style.left, 'calc(50% - 288px)')
  assert.equal(handle.getAttribute('aria-valuenow'), '4')
  assert.equal(handle.style.left, '')
  assert.equal(handle.className, handleClass)
  // Nothing is reported while the pointer is down.
  assert.deepEqual(calls, [])
  fireEvent.pointerUp(root, { clientX: 300 - 128, pointerId: 1 })
  assert.deepEqual(calls, ['won'])
  // The belt parks on the new stop; the handle is still exactly where it was.
  assert.equal(belt.style.left, 'calc(50% - 288px)')
  assert.equal(handle.style.left, '')
  assert.equal(handle.className, handleClass)
  // A drag that stops short of the next stop snaps back and reports nothing.
  fireEvent.pointerDown(root, { clientX: 100, pointerId: 1 })
  fireEvent.pointerMove(root, { clientX: 80, pointerId: 1 })
  fireEvent.pointerUp(root, { clientX: 80, pointerId: 1 })
  assert.deepEqual(calls, ['won'])
  assert.equal(belt.style.left, 'calc(50% - 288px)')
  // Dragging the other way comes back.
  fireEvent.pointerDown(root, { clientX: 10, pointerId: 1 })
  fireEvent.pointerMove(root, { clientX: 10 + 64, pointerId: 1 })
  fireEvent.pointerUp(root, { clientX: 10 + 64, pointerId: 1 })
  assert.deepEqual(calls, ['won', 'proposal_sent'])
  assert.equal(belt.style.left, 'calc(50% - 224px)')
})

test('the handle is the slider: Tab reaches it, the arrows and Home and End move and report, and it names its stop', async () => {
  const user = userEvent.setup({ document })
  const calls = []
  const { container } = render(h(Kept, { calls }))
  const handle = screen.getByRole('slider', { name: 'Status' })
  assert.deepEqual([handle.getAttribute('aria-valuemin'), handle.getAttribute('aria-valuemax')], ['0', '7'])
  await user.tab()
  assert.equal(document.activeElement, handle)
  await user.keyboard('{ArrowRight}')
  assert.deepEqual([calls, handle.getAttribute('aria-valuenow'), handle.getAttribute('aria-valuetext')], [['proposal_sent'], '3', 'Proposal sent'])
  await user.keyboard('{ArrowLeft}{End}{Home}')
  assert.deepEqual(calls, ['proposal_sent', 'in_conversation', 'dropped', 'lead'])
  assert.equal(handle.getAttribute('aria-valuenow'), '0')
  assert.equal(beltOf(container.firstElementChild).style.left, 'calc(50% - 32px)')
  // The ends hold.
  await user.keyboard('{ArrowLeft}')
  assert.deepEqual(calls, ['proposal_sent', 'in_conversation', 'dropped', 'lead'])
})

test('tapping a label on the belt picks that stop, and a drag is not a tap', async () => {
  const user = userEvent.setup({ document })
  const calls = []
  render(h(Kept, { calls }))
  await user.click(screen.getByText('Won'))
  assert.deepEqual(calls, ['won'])
  const root = rootOf(screen.getByRole('slider', { name: 'Status' }))
  // After a drag, the label under the pointer does not also fire.
  fireEvent.pointerDown(root, { clientX: 300, pointerId: 1 })
  fireEvent.pointerMove(root, { clientX: 300 - 200, pointerId: 1 })
  fireEvent.pointerUp(root, { clientX: 300 - 200, pointerId: 1 })
  assert.deepEqual(calls, ['won', 'dropped'])
  fireEvent.click(screen.getByText('Parked'))
  assert.deepEqual(calls, ['won', 'dropped'])
  // A fresh tap does.
  await user.click(screen.getByText('Parked'))
  assert.deepEqual(calls, ['won', 'dropped', 'parked'])
})

test('disabled: no drag, no keys, no tab stop, and the box says so', async () => {
  const user = userEvent.setup({ document })
  const calls = []
  const { container } = render(h(StepSliderPhone, { 'aria-label': 'Status', steps: STATUS_STEPS, value: 'won', onChange: (v) => calls.push(v), disabled: true }))
  const root = container.firstElementChild
  const handle = handleOf(root)
  assert.equal(root.className.includes('pointer-events-none'), true)
  assert.deepEqual([handle.getAttribute('aria-disabled'), handle.tabIndex], ['true', -1])
  fireEvent.pointerDown(root, { clientX: 300, pointerId: 1 })
  fireEvent.pointerMove(root, { clientX: 100, pointerId: 1 })
  fireEvent.pointerUp(root, { clientX: 100, pointerId: 1 })
  handle.focus()
  await user.keyboard('{ArrowRight}{End}')
  assert.deepEqual(calls, [])
  assert.equal(beltOf(root).style.left, 'calc(50% - 324px)')
})

test('it takes a ref, a class and attributes, and is found by its slot', () => {
  const ref = createRef()
  const { container } = render(h(StepSliderPhone, { ref, 'aria-label': 'Kind', steps: KIND_STEPS, value: 'lead', onChange: () => {}, id: 'k', className: 'mb-9', 'data-x': 'y' }))
  const el = container.querySelector('[data-slot="step-slider-phone"]')
  assert.ok(ref.current === el)
  assert.deepEqual([el.id, el.dataset.x, el.classList.contains('mb-9')], ['k', 'y', true])
  // A stop's own data attributes land on its label, and data-value stays the stop's own.
  const { container: c2 } = render(h(StepSliderPhone, { 'aria-label': 'Kind', steps: [{ value: 'lead', label: 'Lead', 'data-key': 'l', 'data-value': 'nope' }], value: 'lead', onChange: () => {} }))
  const stop = c2.querySelector('[data-slot="step-slider-phone-stop"]')
  assert.deepEqual([stop.dataset.key, stop.dataset.value], ['l', 'lead'])
})
