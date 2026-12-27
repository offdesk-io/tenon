import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h, createRef } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { default: userEvent } = await import('@testing-library/user-event')
const { Alert, AlertActions, AlertDescription, AlertTitle, Button, FormField, FormFieldGroup, FormFieldLabel, FormFieldNote, Spinner } = await import('../dist/index.js')
afterEach(cleanup)

const note = (control) => document.getElementById(control.getAttribute('aria-describedby'))?.textContent

test('a field is named by its label and described by its hint, or by its error when it has one', () => {
  const { rerender } = render(h(FormField, { label: 'Email', hint: 'For work' }))
  const control = screen.getByLabelText('Email')
  assert.deepEqual([control.tagName, note(control), control.getAttribute('aria-invalid')], ['INPUT', 'For work', null])
  rerender(h(FormField, { label: 'Email', hint: 'For work', error: 'Not an address' }))
  assert.deepEqual([note(control), control.getAttribute('aria-invalid')], ['Not an address', 'true'])
  rerender(h(FormField, { label: 'Email', required: true }))
  assert.deepEqual([note(control), control.required], [undefined, true])
})

test('the ref and the other props go on the control, whichever it is', async () => {
  const user = userEvent.setup({ document })
  const heard = []
  for (const [tag, props, children] of [['INPUT', { type: 'time' }], ['TEXTAREA', { multiline: true, rows: 3 }], ['SELECT', { select: true }, [h('option', { key: 1 }, 'a'), h('option', { key: 2 }, 'b')]]]) {
    const ref = createRef()
    const { unmount } = render(h(FormField, { label: 'It', ref, className: 'mine', 'data-key': 'k', onChange: () => heard.push(tag), ...props }, children))
    const control = screen.getByLabelText('It')
    assert.ok(ref.current === control)
    assert.deepEqual([control.tagName, control.dataset.slot, control.dataset.key], [tag, 'form-field-control', 'k'])
    assert.ok(control.closest('[data-slot="form-field"]').classList.contains('mine'))
    if (tag === 'SELECT') await user.selectOptions(control, 'b')
    if (tag === 'TEXTAREA') await user.type(control, 'x')
    unmount()
  }
  assert.deepEqual(heard, ['TEXTAREA', 'SELECT'])
})

test('an id the app gives is the one the label and the note use', () => {
  render(h(FormField, { id: 'd-time', label: 'Due time', hint: 'Any time' }))
  const control = screen.getByLabelText('Due time')
  assert.deepEqual([control.id, control.getAttribute('aria-describedby'), note(control)], ['d-time', 'd-time-note', 'Any time'])
})

test('a control of the app\'s own takes the same label and note', () => {
  render(h(FormFieldGroup, null, h(FormFieldLabel, { as: 'label', htmlFor: 'pick' }, 'Due'), h('button', { id: 'pick' }, 'Fri'), h(FormFieldNote, { error: true }, 'Too late')))
  assert.equal(screen.getByLabelText('Due').id, 'pick')
  assert.ok(screen.getByText('Too late').classList.contains('text-destructive'))
})

test('a warning and an error are announced, and the quieter tones are a status', () => {
  const ref = createRef()
  for (const [variant, role] of [[undefined, 'status'], ['info', 'status'], ['success', 'status'], ['warning', 'alert'], ['destructive', 'alert']]) {
    const { unmount } = render(h(Alert, { ref, variant, className: 'refwarn' }, h(AlertTitle, null, 'Title'), h(AlertDescription, null, 'Text'), h(AlertActions, null, h(Button, null, 'Retry'))))
    assert.ok(ref.current === screen.getByRole(role))
    assert.ok(ref.current.classList.contains('refwarn'))
    unmount()
  }
})

test('a spinner says what it waits for, at one of three sizes', () => {
  const { rerender } = render(h(Spinner))
  const spinner = () => screen.getByRole('status')
  assert.deepEqual([spinner().getAttribute('aria-label'), spinner().classList.contains('size-4')], ['Loading', true])
  rerender(h(Spinner, { size: 'sm', label: 'Reading Bench', className: 'mine' }))
  assert.deepEqual([spinner().getAttribute('aria-label'), spinner().classList.contains('size-3'), spinner().classList.contains('mine')], ['Reading Bench', true, true])
})
