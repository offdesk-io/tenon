// Switch: an on and off setting on Base UI's switch, named by a label or an aria-label, worked by pointer and keyboard.
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useState } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { Switch } = await import('../dist/index.js')
afterEach(cleanup)

test('a switch takes a ref, a class and any attribute, and says it is off', () => {
  const ref = createRef()
  render(h(Switch, { ref, title: 'Mine', className: 'mb-9', 'aria-label': 'Send automatically' }))
  const sw = screen.getByRole('switch', { name: 'Send automatically' })
  assert.ok(ref.current === sw)
  assert.deepEqual([sw.dataset.slot, sw.title, sw.classList.contains('mb-9')], ['switch', 'Mine', true])
  assert.equal(sw.getAttribute('aria-checked'), 'false')
  assert.equal(sw.querySelector('[data-slot="switch-thumb"]').hasAttribute('data-unchecked'), true)
})

test('on its own it turns on and off with a click, Space and Enter, and reports each', async () => {
  const user = userEvent.setup({ document })
  const heard = []
  render(h(Switch, { 'aria-label': 'Reminders', onCheckedChange: (on) => heard.push(on) }))
  const sw = screen.getByRole('switch', { name: 'Reminders' })
  await user.click(sw)
  assert.equal(sw.getAttribute('aria-checked'), 'true')
  assert.ok(sw.hasAttribute('data-checked') && sw.querySelector('[data-slot="switch-thumb"]').hasAttribute('data-checked'))
  sw.focus()
  await user.keyboard(' ')
  assert.equal(sw.getAttribute('aria-checked'), 'false')
  await user.keyboard('{Enter}')
  assert.equal(sw.getAttribute('aria-checked'), 'true')
  assert.deepEqual(heard, [true, false, true])
})

test('held by the app it shows what it is given, and starts where defaultChecked says', async () => {
  const user = userEvent.setup({ document })
  const heard = []
  render(h('div', null,
    h(Switch, { 'aria-label': 'Held', checked: false, onCheckedChange: (on) => heard.push(on) }),
    h(Switch, { 'aria-label': 'Started', defaultChecked: true })))
  await user.click(screen.getByRole('switch', { name: 'Held' }))
  assert.deepEqual(heard, [true])
  assert.equal(screen.getByRole('switch', { name: 'Held' }).getAttribute('aria-checked'), 'false')
  assert.equal(screen.getByRole('switch', { name: 'Started' }).getAttribute('aria-checked'), 'true')

  function Kept() {
    const [on, setOn] = useState(false)
    return h(Switch, { 'aria-label': 'Kept', checked: on, onCheckedChange: setOn })
  }
  render(h(Kept))
  await user.click(screen.getByRole('switch', { name: 'Kept' }))
  assert.equal(screen.getByRole('switch', { name: 'Kept' }).getAttribute('aria-checked'), 'true')
})

test('a label names the switch and a click on it toggles the switch', async () => {
  const user = userEvent.setup({ document })
  render(h(Switch, { label: 'Dark mode' }))
  const sw = screen.getByRole('switch', { name: 'Dark mode' })
  await user.click(screen.getByText('Dark mode'))
  assert.equal(sw.getAttribute('aria-checked'), 'true')
})

test('an id ties the switch to a label elsewhere on the page', async () => {
  const user = userEvent.setup({ document })
  render(h('div', null, h('label', { htmlFor: 'auto' }, 'Send automatically'), h(Switch, { id: 'auto' })))
  const sw = screen.getByRole('switch', { name: 'Send automatically' })
  await user.click(screen.getByText('Send automatically'))
  assert.equal(sw.getAttribute('aria-checked'), 'true')
})

test('a disabled switch is marked, cannot be reached by Tab, and ignores clicks and keys', async () => {
  const user = userEvent.setup({ document })
  const heard = []
  render(h('div', null, h(Switch, { 'aria-label': 'Locked', disabled: true, onCheckedChange: (on) => heard.push(on) }), h(Switch, { 'aria-label': 'Open' })))
  const sw = screen.getByRole('switch', { name: 'Locked' })
  assert.equal(sw.getAttribute('aria-disabled'), 'true')
  assert.ok(sw.hasAttribute('data-disabled'))
  await user.click(sw)
  await user.tab()
  assert.equal(document.activeElement, screen.getByRole('switch', { name: 'Open' }))
  sw.focus()
  await user.keyboard(' {Enter}')
  assert.deepEqual(heard, [])
  assert.equal(sw.getAttribute('aria-checked'), 'false')
})

test('with a name, the switch sends its value with a form', () => {
  const { container } = render(h('form', null, h(Switch, { 'aria-label': 'Auto', name: 'auto', defaultChecked: true })))
  assert.equal(new window.FormData(container.querySelector('form')).get('auto'), 'on')
})
