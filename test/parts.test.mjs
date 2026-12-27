import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useState } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const {
  Badge, Checkbox, Dialog, DialogContent, DialogTitle, DialogTrigger, Panel, PanelContent, PanelCount, PanelHeader, PanelTitle,
  Sheet, SheetContent, SheetTitle, SheetTrigger, Tabs, TabsList, TabsTrigger, Textarea, ToggleChip, ToneBadge, badgeVariant,
} = await import('../dist/index.js')
afterEach(cleanup)

test('each part takes a ref, a class and any attribute, and is found by its slot', () => {
  for (const [Part, slot, props] of [
    [Badge, 'badge'], [ToneBadge, 'badge', { variant: 'success' }], [ToggleChip, 'toggle-chip', { pressed: true }], [Checkbox, 'checkbox'],
    [Textarea, 'textarea'], [Panel, 'panel'],
  ]) {
    const ref = createRef()
    const { container, unmount } = render(h(Part, { ref, title: 'Mine', className: 'mb-9', ...props }))
    const el = container.querySelector('.mb-9')
    assert.ok(ref.current === el, slot)
    assert.deepEqual([el.dataset.slot, el.title], [slot, 'Mine'])
    unmount()
  }
})

test('a tone badge says its tone, a tag color wins over it, and a dot is only for the eye', () => {
  render(h(ToneBadge, { variant: badgeVariant('error', 3), dot: true }, 'Late'))
  const badge = screen.getByText('Late')
  assert.equal(badge.dataset.variant, 'chart-3')
  assert.ok(badge.classList.contains('text-[var(--tag-3)]'))
  assert.equal(badge.firstElementChild.getAttribute('aria-hidden'), 'true')
  assert.deepEqual([badgeVariant('error'), badgeVariant()], ['error', 'neutral'])
})

test('a badge can be drawn as a link', () => {
  const ref = createRef()
  render(h(Badge, { ref, render: h('a', { href: '#x' }) }, 'Acme'))
  assert.ok(screen.getByRole('link', { name: 'Acme' }) === ref.current)
})

test('a toggle chip is a button that says whether it is pressed, and does not submit a form', async () => {
  const user = userEvent.setup({ document })
  let pressed = 0
  render(h('form', { onSubmit: () => assert.fail('submitted') }, h(ToggleChip, { pressed: false, onClick: () => { pressed++ } }, 'Mine')))
  const chip = screen.getByRole('button', { name: 'Mine', pressed: false })
  await user.click(chip)
  assert.equal(pressed, 1)
})

test('a checkbox keeps to the state it is given and reports a click', async () => {
  const user = userEvent.setup({ document })
  const heard = []
  render(h(Checkbox, { 'aria-label': 'Done', checked: false, onCheckedChange: (on) => heard.push(on) }))
  await user.click(screen.getByRole('checkbox', { name: 'Done' }))
  assert.deepEqual(heard, [true])
  assert.equal(screen.getByRole('checkbox').getAttribute('aria-checked'), 'false')
})

test('a panel is a section with a heading at the level it is given', () => {
  render(h(Panel, null, h(PanelHeader, null, h(PanelTitle, { as: 'h3' }, 'People', h(PanelCount, null, 4))), h(PanelContent, null, 'Ana')))
  assert.equal(screen.getByRole('heading', { level: 3 }).textContent, 'People4')
})

for (const [name, Root, Trigger, Content, Title] of [
  ['dialog', Dialog, DialogTrigger, DialogContent, DialogTitle], ['sheet', Sheet, SheetTrigger, SheetContent, SheetTitle],
]) {
  test(`a ${name} opens named by its title, and closes on Escape and on its close button`, async () => {
    const user = userEvent.setup({ document })
    const ref = createRef()
    render(h(Root, null, h(Trigger, null, 'Open'), h(Content, { ref }, h(Title, null, 'Edit'))))
    for (const close of [() => user.keyboard('{Escape}'), () => user.click(screen.getByRole('button', { name: 'Close' }))]) {
      await user.click(screen.getByRole('button', { name: 'Open' }))
      const box = screen.getByRole('dialog', { name: 'Edit' })
      assert.ok(ref.current === box)
      assert.equal(box.dataset.slot, `${name}-content`)
      await close()
      assert.equal(screen.queryByRole('dialog'), null)
    }
  })
}

test('line tabs pick one, and stay where they are when the app says no', async () => {
  const user = userEvent.setup({ document })
  let allowed = false
  const asked = []
  function Sections() {
    const [tab, setTab] = useState('settings')
    return h(Tabs, { value: tab, onValueChange: (to) => { asked.push(to); if (allowed) setTab(to) } },
      h(TabsList, { variant: 'line', 'aria-label': 'Sections' },
        ['settings', 'memory', 'agents'].map((key) => h(TabsTrigger, { key, value: key, title: `The ${key}`, 'data-value': key }, key))))
  }
  render(h(Sections))
  const chosen = () => screen.getAllByRole('tab', { selected: true }).map((el) => el.dataset.value)
  assert.equal(screen.getByRole('tablist', { name: 'Sections' }).dataset.variant, 'line')
  assert.equal(screen.getByRole('tab', { name: 'memory' }).title, 'The memory')
  await user.click(screen.getByRole('tab', { name: 'memory' }))
  assert.deepEqual([asked, chosen()], [['memory'], ['settings']])
  allowed = true
  // As a plain script on the page presses it.
  act(() => document.querySelector('[data-value="agents"]').click())
  assert.deepEqual([asked, chosen()], [['memory', 'agents'], ['agents']])
  // The arrows move between tabs, and Enter chooses.
  await user.keyboard('{ArrowLeft}')
  assert.equal(document.activeElement.dataset.value, 'settings')
  assert.deepEqual(chosen(), ['agents'])
  await user.keyboard('{Enter}')
  assert.deepEqual(chosen(), ['settings'])
})
