import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef, useState } from 'react'
import './dom.mjs'
const { act, cleanup, render, screen, waitFor } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { flushSync } = await import('react-dom')
const { createRoot } = await import('react-dom/client')
const {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger, Modal, ModalBody,
  ModalContent, ModalFooter, ModalHeader, SegmentedControl, lastTabbable,
} = await import('../dist/index.js')
afterEach(() => { cleanup(); document.body.replaceChildren() })

const button = (name) => screen.getByRole('button', { name })
/** Whether this element has the focus. Compared here, since a failed assert.equal would print the whole page. */
const focused = (el) => document.activeElement === el

function Box({ autoFocus = false, children, footer = h('button', null, 'Save'), boxRef, ...content }) {
  const [open, setOpen] = useState(false)
  return h('div', null,
    h('button', { onClick: () => setOpen(true) }, 'Open'),
    h(Modal, { open, onOpenChange: setOpen },
      h(ModalContent, { ref: boxRef, ...content },
        h(ModalHeader, { title: 'Edit', subtitle: 'A quieter line' }),
        h(ModalBody, null, h('input', { 'aria-label': 'Name', autoFocus }), children),
        h(ModalFooter, null, footer))))
}

/** Base UI moves the focus a frame after it opens. */
const settled = () => act(() => new Promise((r) => setTimeout(r, 30)))

async function opened(props) {
  const user = userEvent.setup({ document })
  render(h(Box, props))
  await user.click(button('Open'))
  await settled()
  return user
}

test('a dialog named by its title and described by its subtitle, with the box focused', async () => {
  await opened()
  const dialog = screen.getByRole('dialog', { name: 'Edit' })
  assert.equal(document.getElementById(dialog.getAttribute('aria-describedby')).textContent, 'A quieter line')
  assert.ok(focused(dialog))
})

test('a field that took focus as it mounted keeps it', async () => {
  await opened({ autoFocus: true })
  assert.ok(focused(screen.getByRole('textbox', { name: 'Name' })))
})

test('Escape, the close button and the scrim close it, and focus goes back to the opener', async () => {
  const user = await opened()
  const opener = screen.getByText('Open')
  await user.keyboard('{Escape}')
  assert.equal(screen.queryByRole('dialog'), null)
  assert.ok(focused(opener))
  await user.click(opener)
  await user.click(button('Close'))
  assert.equal(screen.queryByRole('dialog'), null)
  assert.ok(focused(opener))
  await user.click(opener)
  await user.click(document.querySelector('[data-slot="dialog-overlay"]'))
  assert.equal(screen.queryByRole('dialog'), null)
})

test('Tab stays inside, and a segmented control is one stop', async () => {
  const user = await opened({
    children: h(SegmentedControl, { 'aria-label': 'View', value: 'a', onChange: () => {}, options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] }),
  })
  const order = []
  for (let i = 0; i < 5; i++) {
    await user.tab()
    await settled()
    order.push(document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent)
  }
  assert.deepEqual(order, ['Close', 'Name', 'A', 'Save', 'Close'])
})

test('Shift+Tab from the box goes to its last control', async () => {
  const user = await opened()
  assert.ok(lastTabbable(screen.getByRole('dialog')) === button('Save'))
  await user.tab({ shift: true })
  assert.ok(focused(button('Save')))
})

test('⌘↵ from a text field calls onSubmitKey; from a button it does not', async () => {
  let sent = 0
  const user = await opened({ autoFocus: true, onSubmitKey: () => { sent++ } })
  await user.keyboard('{Meta>}{Enter}{/Meta}')
  assert.equal(sent, 1)
  act(() => button('Save').focus())
  await user.keyboard('{Control>}{Enter}{/Control}')
  assert.equal(sent, 1)
})

test('Escape in an open menu closes the menu and leaves the dialog open', async () => {
  const user = await opened({
    children: h(DropdownMenu, null, h(DropdownMenuTrigger, { render: h(Button) }, 'Pick'),
      h(DropdownMenuContent, null, h(DropdownMenuRadioGroup, { value: 'a' }, h(DropdownMenuRadioItem, { value: 'a' }, 'Alpha'), h(DropdownMenuRadioItem, { value: 'b' }, 'Beta')))),
  })
  await user.click(button('Pick'))
  await settled()
  assert.ok(screen.getByRole('menuitemradio', { name: 'Beta' }))
  await user.keyboard('{Escape}')
  assert.equal(screen.queryByRole('menu'), null)
  assert.ok(screen.getByRole('dialog'))
})

test('a dialog opened from a picker that has closed gives focus back to what opened the picker', async () => {
  const user = userEvent.setup({ document })
  function Chain() {
    const [step, setStep] = useState('none')
    const box = (name, title, body) => h(Modal, { open: step === name, onOpenChange: (o) => { if (!o) setStep('none') } }, h(ModalContent, null, h(ModalHeader, { title }), body))
    return h('div', null,
      h('button', { onClick: () => setStep('picker') }, 'Add'),
      box('picker', 'Picker', h(ModalBody, null, h('button', { onClick: () => setStep('form') }, 'Acme'))),
      box('form', 'Form'))
  }
  render(h(Chain))
  await user.click(button('Add'))
  await user.click(button('Acme'))
  assert.ok(screen.getByRole('dialog', { name: 'Form' }))
  await user.keyboard('{Escape}')
  assert.equal(screen.queryByRole('dialog'), null)
  assert.ok(focused(button('Add')))
})

test('the focus can start on the footer\'s first button that can be pressed', async () => {
  const footer = [h('button', { key: 1, disabled: true }, 'Not yet'), h('button', { key: 2 }, 'Keep'), h('button', { key: 3 }, 'Discard')]
  await opened({ initialFocus: 'footer', footer })
  assert.ok(focused(button('Keep')))
})

test('a field that took focus keeps it from the footer, and a footer with no buttons leaves it to the box', async () => {
  await opened({ initialFocus: 'footer', autoFocus: true })
  assert.ok(focused(screen.getByRole('textbox')))
  cleanup()
  await opened({ initialFocus: 'footer', footer: 'Nothing to press' })
  assert.ok(focused(screen.getByRole('dialog')))
})

test('the focus can start wherever the app says', async () => {
  await opened({ initialFocus: () => button('Save') })
  assert.ok(focused(button('Save')))
})

test('the box takes a size, a class, a ref and a key handler of its own', async () => {
  const ref = createRef()
  const heard = []
  const user = await opened({ boxRef: ref, size: 'lg', className: 'planmodal', onKeyDown: (e) => heard.push(e.key) })
  const box = screen.getByRole('dialog')
  assert.ok(ref.current === box)
  assert.deepEqual([box.classList.contains('planmodal'), box.classList.contains('sm:max-w-[min(760px,calc(100%-2rem))]'), box.classList.contains('sm:max-w-md')], [true, true, false])
  await user.tab({ shift: true })
  assert.ok(heard.includes('Tab') && focused(button('Save')))
})

/** As an app of plain scripts opens one: a root per modal, the body as HTML, and its nodes there when the call returns. */
function show({ required, onClose = () => {} } = {}) {
  const host = document.body.appendChild(document.createElement('div'))
  const root = createRoot(host)
  const picked = []
  // Outside act, as an app has it.
  globalThis.IS_REACT_ACT_ENVIRONMENT = false
  flushSync(() => root.render(
    h(Modal, { open: true, onOpenChange: (open) => { if (!open && !required) onClose() } },
      h(ModalContent, { size: 'xl', className: 'boardmodal', initialFocus: 'footer' },
        h(ModalHeader, { title: 'Two versions', subtitle: h('span', { dangerouslySetInnerHTML: { __html: 'Saved by <b>Ana</b>' } }), closeButton: !required }),
        h(ModalBody, null, h('div', { className: 'mid', dangerouslySetInnerHTML: { __html: '<input id="bkNew"><button id="bkAdd">Add</button>' } })),
        h(ModalFooter, null, ['Mine', 'Theirs'].map((name, i) => h(Button, { key: i, 'data-i': i, onClick: () => picked.push(i) }, name)))))))
  return { picked, root, box: document.querySelector('.boardmodal') }
}

test('mounted by a plain script, the body is there at once, and keeps what the script puts on it', async (t) => {
  t.after(() => { globalThis.IS_REACT_ACT_ENVIRONMENT = true })
  const opener = document.body.appendChild(document.createElement('button'))
  opener.focus()
  const user = userEvent.setup({ document })
  const { box, picked, root } = show()
  assert.ok(box?.querySelector('#bkAdd'), 'the body is not there when the call returns')
  assert.equal(box.querySelector('[data-slot="dialog-description"] b').textContent, 'Ana')
  let added = 0
  box.querySelector('#bkAdd').onclick = () => { added++ }
  await waitFor(() => assert.ok(focused(box.querySelector('[data-i="0"]'))))
  await user.click(box.querySelector('#bkAdd'))
  await user.click(box.querySelector('[data-i="1"]'))
  assert.deepEqual([added, picked], [1, [1]])
  flushSync(() => root.unmount())
  assert.equal(document.querySelector('.boardmodal'), null)
  await waitFor(() => assert.ok(focused(opener)))
})

test('a field the script focuses straight after keeps the focus', async (t) => {
  t.after(() => { globalThis.IS_REACT_ACT_ENVIRONMENT = true })
  const { box, root } = show()
  box.querySelector('#bkNew').focus()
  await new Promise((r) => setTimeout(r, 60))
  assert.ok(focused(box.querySelector('#bkNew')))
  flushSync(() => root.unmount())
})

test('one that has to be answered has no close button, and Escape and the scrim leave it open', async (t) => {
  t.after(() => { globalThis.IS_REACT_ACT_ENVIRONMENT = true })
  const user = userEvent.setup({ document })
  const { box, picked, root } = show({ required: true, onClose: () => assert.fail('closed') })
  assert.equal(screen.queryByRole('button', { name: 'Close' }), null)
  await waitFor(() => assert.ok(focused(box.querySelector('[data-i="0"]'))))
  await user.keyboard('{Escape}')
  await user.click(document.querySelector('[data-slot="dialog-overlay"]'))
  assert.ok(box.isConnected && screen.getByRole('dialog', { name: 'Two versions' }))
  await user.click(button('Mine'))
  assert.deepEqual(picked, [0])
  flushSync(() => root.unmount())
})
