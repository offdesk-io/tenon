import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef } from 'react'
import { window } from './dom.mjs'

const { cleanup, fireEvent, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { SeriesToggles, Stat, TrendChart } = await import('../dist/index.js')
afterEach(cleanup)

const points = [{ key: 'a', label: '23 Nov' }, { key: 'b', label: '30 Nov' }]
const calls = { name: 'Calls', color: 'var(--tag-1)', values: [2, 3] }
const emails = { name: 'Emails', color: '#419b62', values: [0, 3] }
const chart = (props) => h(TrendChart, { label: 'Messages, per week', points, series: [calls, emails], ...props })
const point = (name) => screen.getByRole('img', { name })
const tip = () => screen.queryByRole('tooltip')?.textContent

test('a tile shows its label, figure and caption, and passes on what a div takes', () => {
  const ref = createRef()
  render(h(Stat, { ref, eyebrow: 'Won', value: 4, caption: 'All time', tone: 'success', className: 'px-1', style: { order: 2 }, id: 'won', 'data-x': 'y' }))
  const tile = ref.current
  assert.equal(tile.tagName, 'DIV')
  assert.equal(tile.textContent, 'Won4All time')
  assert.deepEqual([tile.dataset.slot, tile.id, tile.dataset.x, tile.style.order], ['stat', 'won', 'y', '2'])
  assert.ok(tile.classList.contains('px-1') && !tile.classList.contains('px-4'))
  assert.ok(screen.getByText('4').classList.contains('text-success-text'))
})

test('a tile with onClick is a button the keyboard works', async () => {
  const user = userEvent.setup({ document })
  let pressed = 0
  render(h(Stat, { eyebrow: 'Late', value: 2, onClick: () => { pressed++ } }))
  await user.tab()
  assert.equal(document.activeElement, screen.getByRole('button', { name: /Late/ }))
  await user.keyboard('{Enter} ')
  assert.equal(pressed, 2)
})

test('a line chart draws each visible series in its own color, the first on top', () => {
  const ref = createRef()
  const { container, rerender } = render(chart({ ref, id: 'c', className: 'mt-2', totals: [2, 6] }))
  const lines = () => [...container.querySelectorAll('[data-slot="trend-line"]')].map((l) => l.style.stroke)
  assert.deepEqual(lines(), ['#419b62', 'var(--tag-1)'])
  assert.deepEqual([ref.current.id, ref.current.classList.contains('mt-2')], ['c', true])
  assert.ok(screen.getByRole('group', { name: 'Messages, per week' }))
  assert.ok(screen.getByText('(6)'))
  assert.equal(screen.queryByRole('img', { name: 'Emails: 0, 23 Nov' }), null)
  rerender(chart({ series: [{ ...calls, hidden: true }, emails], showZeros: true }))
  assert.deepEqual(lines(), ['#419b62'])
  assert.ok(point('Emails: 0, 23 Nov'))
})

test('labels thin out counted back from the newest', () => {
  const many = Array.from({ length: 14 }, (_, i) => ({ key: `${i}`, label: `day ${i}` }))
  const props = { points: many, series: [{ ...calls, values: many.map(() => 1) }] }
  const labels = (c) => [...c.querySelectorAll('[data-slot="trend-chart"] > div span')].map((s) => s.textContent)
  const { container, rerender } = render(chart(props))
  assert.deepEqual(labels(container), ['day 1', 'day 4', 'day 7', 'day 10', 'day 13'])
  rerender(chart({ ...props, maxLabels: 14 }))
  assert.equal(labels(container).length, 14)
})

test('the tip lists every series at the spot, on hover', () => {
  render(chart())
  fireEvent.mouseOver(point('Calls: 2, 23 Nov'))
  assert.equal(tip(), '23 NovCalls2')
  fireEvent.mouseOver(point('Emails: 3, 30 Nov'))
  assert.equal(tip(), '30 NovCalls3Emails3')
  assert.equal(point('Emails: 3, 30 Nov').getAttribute('aria-describedby'), screen.getByRole('tooltip').id)
  fireEvent.mouseLeave(screen.getByRole('group'))
  assert.equal(tip(), undefined)
})

test('the tip opens on keyboard focus, and closes on Escape and on blur', async () => {
  const user = userEvent.setup({ document })
  render(chart({ series: [calls] }))
  await user.tab()
  assert.equal(tip(), '23 NovCalls2')
  await user.keyboard('{Escape}')
  assert.equal(tip(), undefined)
  await user.tab()
  assert.equal(tip(), '30 NovCalls3')
  await user.tab()
  assert.equal(tip(), undefined)
})

test('Escape closes a tip the pointer opened, wherever the focus is', async () => {
  const user = userEvent.setup({ document })
  render(h('div', null, h('input', { 'aria-label': 'Elsewhere', onKeyDown: (e) => e.nativeEvent.stopPropagation() }), chart()))
  screen.getByRole('textbox').focus()
  fireEvent.mouseOver(point('Calls: 2, 23 Nov'))
  await user.keyboard('x')
  assert.equal(tip(), '23 NovCalls2')
  await user.keyboard('{Escape}')
  assert.equal(tip(), undefined)
  // The next value pointed at opens its own.
  fireEvent.mouseOver(point('Emails: 3, 30 Nov'))
  assert.equal(tip(), '30 NovCalls3Emails3')
})

test('a tip follows new numbers, and goes for good with its line', () => {
  const { rerender } = render(chart({ series: [calls] }))
  fireEvent.mouseOver(point('Calls: 2, 23 Nov'))
  rerender(chart({ series: [{ ...calls, values: [5, 3] }] }))
  assert.equal(tip(), '23 NovCalls5')
  rerender(chart({ series: [{ ...calls, hidden: true }] }))
  assert.equal(tip(), undefined)
  rerender(chart({ series: [calls] }))
  assert.equal(tip(), undefined)
})

test('the app can write the tip and add to the point\'s own circle', () => {
  const seen = []
  render(chart({
    renderTip: (hits) => { seen.push(hits); return hits.map((x) => `${x.series.name}=${x.value}@${x.point.key} `) },
    hitProps: (x) => ({ className: 'mine', 'data-count': x.value, 'aria-label': `${x.series.name} ${x.point.key}` }),
  }))
  const circle = point('Calls b')
  assert.equal(circle.tagName, 'circle')
  assert.deepEqual([circle.classList.contains('mine'), circle.getAttribute('data-count'), circle.getAttribute('tabindex')], [true, '3', '0'])
  fireEvent.mouseOver(circle)
  assert.equal(tip(), 'Calls=3@b Emails=3@b ')
  assert.deepEqual(seen.at(-1), [{ series: calls, value: 3, point: points[1] }, { series: emails, value: 3, point: points[1] }])
})

test('bars stack, and each part has its own tip', () => {
  const { container } = render(chart({ type: 'bars', hitProps: () => ({ className: 'mine' }) }))
  const bars = [...container.querySelectorAll('rect.mine')]
  assert.equal(bars.length, 3)
  assert.equal(container.querySelector('[data-slot="trend-line"]'), null)
  const [, lower, upper] = bars
  assert.equal(+upper.getAttribute('y') + +upper.getAttribute('height'), +lower.getAttribute('y'))
  fireEvent.mouseOver(upper)
  assert.equal(tip(), '30 NovEmails3')
})

test('the tip sits above its point, below when there is no room, and inside the page', () => {
  Object.defineProperty(document.documentElement, 'clientWidth', { value: 400, configurable: true })
  const size = { offsetWidth: 100, offsetHeight: 40 }
  for (const [name, value] of Object.entries(size)) Object.defineProperty(window.HTMLElement.prototype, name, { value, configurable: true })
  render(chart({ series: [calls] }))
  const place = (left, top) => {
    const el = point('Calls: 2, 23 Nov')
    el.getBoundingClientRect = () => ({ left, top, width: 20, height: 20, right: left + 20, bottom: top + 20 })
    fireEvent.mouseOver(el)
    fireEvent.scroll(window)
    const { left: x, top: y } = screen.getByRole('tooltip').style
    return [x, y]
  }
  assert.deepEqual(place(200, 100), ['160px', '54px'])
  assert.deepEqual(place(200, 20), ['160px', '46px'])
  assert.deepEqual(place(0, 100), ['8px', '54px'])
  assert.deepEqual(place(390, 100), ['292px', '54px'])
  for (const name of Object.keys(size)) delete window.HTMLElement.prototype[name]
})

test('a chart with no points draws nothing and does not break', () => {
  render(chart({ points: [], series: [{ ...calls, values: [] }] }))
  assert.equal(screen.queryByRole('img'), null)
})

test('a chip is pressed while its series shows, and asks for the change', async () => {
  const user = userEvent.setup({ document })
  const asked = []
  const ref = createRef()
  render(h(SeriesToggles, {
    ref, className: 'mt-3', series: [calls, { ...emails, hidden: true }], onToggle: (name) => asked.push(name), showTotals: true,
    chipProps: (s) => ({ title: `Show ${s.name}`, 'data-key': s.name, className: 'mine' }),
  }))
  const on = screen.getByRole('button', { name: 'Calls 5' })
  const off = screen.getByRole('button', { name: 'Emails 3' })
  assert.deepEqual([on, off].map((b) => b.getAttribute('aria-pressed')), ['true', 'false'])
  assert.deepEqual([on.title, on.dataset.key, on.classList.contains('mine')], ['Show Calls', 'Calls', true])
  assert.equal(on.querySelector('line').style.stroke, 'var(--tag-1)')
  assert.ok(ref.current.classList.contains('mt-3'))
  await user.click(off)
  on.focus()
  await user.keyboard(' ')
  assert.deepEqual(asked, ['Emails', 'Calls'])
})
