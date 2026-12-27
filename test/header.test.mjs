import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useLayoutEffect, useRef, useState } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { AccountMenu, AppHeader, Button, HeaderSearch } = await import('../dist/index.js')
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
  // One row at every width, which is the height base.css gives.
  assert.equal(/flex-wrap/.test(bar.className), false)
  assert.ok(bar.querySelector('[data-slot="app-header-search"]').contains(screen.getByRole('textbox', { name: 'Find' })))
})

test('without tabs there is no nav, and without a search no place for one', () => {
  render(h(AppHeader, { brand: 'brand' }))
  assert.equal(screen.queryByRole('navigation'), null)
  assert.equal(document.querySelector('[data-slot="app-header-search"]'), null)
})

const SEEN = { heard: [] }
function Finder({ start = '', handle }) {
  const [text, setText] = useState(start)
  SEEN.set = setText
  return h('div', null,
    h(HeaderSearch, { ref: handle, 'aria-label': 'Search', value: text, onChange: (t) => { SEEN.heard.push(t); setText(t) } }),
    h('button', null, 'elsewhere'))
}
const finder = (props) => {
  SEEN.heard = []
  render(h(Finder, props))
  const root = document.querySelector('[data-slot="header-search"]')
  return { user: userEvent.setup({ document }), field: screen.getByRole('searchbox'), button: root.querySelector('button'), isOpen: () => root.hasAttribute('data-open') }
}
const width = (t, phone) => {
  window.matchMedia = () => ({ matches: phone })
  t.after(() => { delete window.matchMedia })
}

test('on a phone the icon opens the field with the cursor in it, and the X clears it and goes back to the icon', async (t) => {
  width(t, true)
  const { user, field, button, isOpen } = finder()
  assert.deepEqual([isOpen(), button.getAttribute('aria-label'), button.getAttribute('aria-expanded'), button.getAttribute('aria-controls')], [false, 'Search', 'false', field.id])
  // The focus has to come during the tap itself, or a phone keeps its keyboard down.
  let during
  const listen = () => { during = document.activeElement === field && isOpen() }
  document.addEventListener('click', listen)
  await user.click(button)
  document.removeEventListener('click', listen)
  assert.equal(during, true)
  assert.deepEqual([isOpen(), button.getAttribute('aria-label'), button.getAttribute('aria-expanded')], [true, 'Close search', 'true'])
  await user.keyboard('acme')
  await user.click(button)
  assert.deepEqual([isOpen(), field.value, SEEN.heard.at(-1)], [false, '', ''])
  assert.equal(document.activeElement, button)
  // The X also closes it with nothing typed.
  await user.click(button)
  await user.click(button)
  assert.deepEqual([isOpen(), document.activeElement === button], [false, true])
})

test('Escape closes and clears the search on a phone, and only leaves it on a desktop', async (t) => {
  for (const phone of [true, false]) {
    width(t, phone)
    const { user, field, button, isOpen } = finder()
    await user.click(field)
    await user.keyboard('acme{Escape}')
    assert.deepEqual([field.value, isOpen()], phone ? ['', false] : ['acme', true])
    assert.equal(document.activeElement, phone ? button : document.body)
    cleanup()
  }
})

test('the search stays open while it has text, and closes when it is left empty or emptied from outside', async (t) => {
  width(t, true)
  const { user, field, button, isOpen } = finder({ start: 'bolt' })
  assert.equal(isOpen(), true)
  // Emptied by hand it is still in use.
  await user.clear(field)
  assert.equal(isOpen(), true)
  await user.tab()
  assert.deepEqual([document.activeElement === button, isOpen()], [true, true])
  await user.tab()
  assert.equal(isOpen(), false)
  await user.click(button)
  await user.keyboard('acme')
  await user.click(screen.getByText('elsewhere'))
  assert.equal(isOpen(), true)
  act(() => SEEN.set(''))
  assert.equal(isOpen(), false)
})

test('an app\'s own shortcut opens the search through its ref', () => {
  const handle = createRef()
  const { field, isOpen } = finder({ handle })
  act(() => handle.current.focus())
  assert.deepEqual([isOpen(), document.activeElement === field], [true, true])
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
