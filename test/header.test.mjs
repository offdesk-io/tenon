import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useLayoutEffect, useRef } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { AccountMenu, AppHeader, Button } = await import('../dist/index.js')
afterEach(cleanup)

const TABS = [{ to: '#board', label: 'Board', current: true }, { to: '#list', label: 'List' }]
const names = (role) => screen.getAllByRole(role).map((el) => el.textContent)

test('the bar holds the brand, the tabs, the search and the actions', () => {
  const ref = createRef()
  render(h(AppHeader, {
    ref, id: 'bar', className: 'px-1', brand: h('b', null, 'brand'), tabs: TABS, search: h('input', { 'aria-label': 'Find' }), actions: h('button', null, 'Go'),
  }))
  const bar = screen.getByRole('banner')
  assert.equal(bar, ref.current)
  assert.deepEqual([bar.id, bar.dataset.slot, bar.classList.contains('px-1'), bar.classList.contains('px-4')], ['bar', 'app-header', true, false])
  assert.ok(screen.getByText('brand') && screen.getByRole('button', { name: 'Go' }))
  assert.deepEqual(screen.getAllByRole('link').map((a) => [a.getAttribute('href'), a.getAttribute('aria-current')]), [['#board', 'page'], ['#list', null]])
  // The search is what makes a phone's bar wrap. base.css reads its name to know the bar has a second row.
  assert.ok(bar.classList.contains('flex-wrap'))
  assert.ok(bar.querySelector('[data-slot="app-header-search"]').contains(screen.getByRole('textbox', { name: 'Find' })))
})

test('without tabs there is no nav, and without a search no second row', () => {
  render(h(AppHeader, { brand: 'brand' }))
  assert.equal(screen.queryByRole('navigation'), null)
  assert.equal(document.querySelector('[data-slot="app-header-search"]'), null)
  assert.equal(screen.getByRole('banner').classList.contains('flex-wrap'), false)
})

test('nodes moved into a slot from outside React stay through a redraw', () => {
  const foreign = (id) => {
    const el = document.body.appendChild(document.createElement('div'))
    el.id = id
    el.innerHTML = `<button id="${id}-button">${id}</button>`
    return el
  }
  const parts = { brand: foreign('hdrBrand'), actions: foreign('hdrActions') }
  let pressed = 0
  parts.actions.firstChild.addEventListener('click', () => { pressed++ })
  function Slot({ part }) {
    const ref = useRef(null)
    useLayoutEffect(() => { ref.current.appendChild(parts[part]) }, [])
    return h('div', { ref, id: `${part}Slot`, style: { display: 'contents' } })
  }
  // The elements are made anew on every draw, as an app's own render does.
  const bar = (props) => h(AppHeader, { brand: h(Slot, { part: 'brand' }), actions: [h(Slot, { key: 's', part: 'actions' }), h('i', { key: 'i' }, 'menu')], ...props })
  const { rerender } = render(bar({ tabs: TABS }))
  const slots = { brand: document.getElementById('brandSlot'), actions: document.getElementById('actionsSlot') }

  for (const props of [
    { tabs: [{ to: '#board', label: 'Board' }, { to: '#list', label: 'List', current: true }, { to: '#calendar', label: 'Calendar' }] },
    { tabs: undefined },
    { tabs: TABS, search: h('input'), className: 'px-1' },
    { tabs: [TABS[1]] },
  ]) {
    rerender(bar(props))
    for (const [part, id] of [['brand', 'hdrBrand'], ['actions', 'hdrActions']]) {
      assert.ok(document.getElementById(`${part}Slot`) === slots[part], `${part}: the slot is a new element`)
      assert.ok(document.getElementById(id) === parts[part] && parts[part].parentElement === slots[part], `${part}: its node is gone`)
      assert.equal(slots[part].innerHTML, `<div id="${id}"><button id="${id}-button">${id}</button></div>`)
    }
  }
  assert.deepEqual(names('link'), ['List'])
  document.getElementById('hdrActions-button').click()
  assert.equal(pressed, 1)
})

test('renderLink puts an app\'s own data attributes and classes on a tab', () => {
  const renderLink = ({ tab, className, current, children }) => h('a', {
    href: tab.to, className: `${className} hook`, 'data-view': tab.to.slice(1), 'aria-current': current ? 'page' : undefined,
  }, children)
  render(h(AppHeader, { tabs: TABS, renderLink }))
  const [board, list] = screen.getAllByRole('link')
  assert.deepEqual([board, list].map((a) => a.dataset.view), ['board', 'list'])
  assert.deepEqual([board, list].map((a) => a.getAttribute('aria-current')), ['page', null])
  assert.ok(list.classList.contains('hook') && list.classList.contains('hover:text-foreground'))
})

const THEMES = [[{ value: 'system', name: 'System' }], [{ value: 'light', name: 'Light' }, { value: 'dark', name: 'Dark' }]]
const open = async (props) => {
  const user = userEvent.setup({ document })
  render(h(AccountMenu, { theme: 'light', themes: THEMES, onTheme: () => {}, ...props }))
  await user.click(screen.getByRole('button'))
  await screen.findByRole('menu')
  return user
}

test('the account menu lists the app\'s themes in their groups and hands back the one picked', async () => {
  const picked = []
  const user = await open({ name: 'Ana', signOut: '/bye', onTheme: (t) => picked.push(t) })
  assert.equal(document.querySelector('[data-slot="dropdown-menu-trigger"]').getAttribute('aria-label'), 'Account, Ana')
  assert.ok(screen.getByText('Ana'))
  assert.deepEqual(names('menuitemradio'), ['System', 'Light', 'Dark'])
  assert.equal(screen.getByRole('menuitemradio', { checked: true }).textContent, 'Light')
  // After the name, between the groups and before Sign out.
  assert.equal(document.querySelectorAll('[data-slot="dropdown-menu-separator"]').length, 3)
  await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }))
  assert.deepEqual(picked, ['dark'])
})

test('Sign out posts to the address the app gives', async () => {
  const sent = []
  const submit = (e) => { e.preventDefault(); sent.push([e.target.method, e.target.getAttribute('action')]) }
  document.addEventListener('submit', submit)
  const user = await open({ name: 'Ana', signOut: '/bye' })
  await user.click(screen.getByRole('menuitem', { name: 'Sign out' }))
  document.removeEventListener('submit', submit)
  assert.deepEqual(sent, [['post', '/bye']])
})

test('with no name and no sign-out address the menu is the appearance only', async () => {
  await open()
  assert.ok(document.querySelector('[data-slot="dropdown-menu-trigger"][aria-label="Appearance"]'))
  assert.equal(screen.queryByRole('menuitem'), null)
  assert.equal(document.querySelector('form'), null)
})

test('a button says its variant and passes on its ref', () => {
  const ref = createRef()
  const { rerender } = render(h(Button, { ref }, 'Go'))
  assert.deepEqual([ref.current.tagName, ref.current.dataset.slot, ref.current.dataset.variant], ['BUTTON', 'button', 'default'])
  rerender(h(Button, { ref, variant: 'ghost', className: 'px-1' }, 'Go'))
  assert.deepEqual([ref.current.dataset.variant, ref.current.classList.contains('px-1'), ref.current.classList.contains('px-3')], ['ghost', true, false])
})
