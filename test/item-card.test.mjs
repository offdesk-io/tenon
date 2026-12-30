import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { createElement as h } from 'react'
import './dom.mjs'
const { cleanup, render, screen } = await import('@testing-library/react')
const { ItemCard } = await import('../dist/index.js')
afterEach(cleanup)

test('every slot draws, in order, under its own data-slot', () => {
  const { container } = render(
    h(ItemCard, {
      eyebrow: 'Kind',
      title: 'Acme',
      summary: 'A summary',
      tags: h('span', null, 'Tag'),
      meta: '2 days ago',
      footer: 'Footer line',
    }),
  )
  const card = container.querySelector('[data-slot="item-card"]')
  assert.equal(card.tagName, 'ARTICLE')
  assert.deepEqual(
    [...card.querySelectorAll('[data-slot]')].map((el) => el.dataset.slot),
    ['item-card-eyebrow', 'item-card-title', 'item-card-summary', 'item-card-tags', 'item-card-meta', 'item-card-footer'],
  )
  assert.equal(screen.getByText('Acme').dataset.slot, 'item-card-title')
})

test('omitted slots draw nothing', () => {
  const { container } = render(h(ItemCard, { title: 'Only a title' }, h('span', null, 'extra')))
  const card = container.querySelector('[data-slot="item-card"]')
  assert.deepEqual([...card.querySelectorAll('[data-slot]')].map((el) => el.dataset.slot), ['item-card-title'])
  assert.equal(card.lastElementChild.tagName, 'SPAN') // children draw after the slots
})

test('titleAs sets the title element; the default is a div', () => {
  const { container, rerender } = render(h(ItemCard, { title: 'Acme' }))
  assert.equal(container.querySelector('[data-slot="item-card-title"]').tagName, 'DIV')
  rerender(h(ItemCard, { title: 'Acme', titleAs: 'h3' }))
  assert.equal(container.querySelector('[data-slot="item-card-title"]').tagName, 'H3')
})

test('accent travels as --card-accent on the card; without it the style is untouched', () => {
  const { container, rerender } = render(h(ItemCard, { title: 'Acme', accent: 'var(--success-text)' }))
  assert.equal(container.querySelector('[data-slot="item-card"]').style.getPropertyValue('--card-accent'), 'var(--success-text)')
  rerender(h(ItemCard, { title: 'Acme' }))
  assert.equal(container.querySelector('[data-slot="item-card"]').style.getPropertyValue('--card-accent'), '')
})

test('interactive makes the whole card a click target; className merges with the card classes', () => {
  const { container } = render(h(ItemCard, { title: 'Acme', interactive: true, className: 'mt-9' }))
  const card = container.querySelector('[data-slot="item-card"]')
  assert.ok(card.className.includes('cursor-pointer'))
  assert.ok(card.className.includes('mt-9'))
  assert.ok(card.className.includes('gap-1.5'), 'the card own classes stay')
})
