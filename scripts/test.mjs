/* Render tests against the built files, so they check what a consumer
   installs rather than the source: `npm run build` first, which `npm test`
   does. Server rendering is enough for markup and needs no browser. Each
   component that wants a test gets its own `describe` here until there are
   enough of them to want a runner. */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppHeader } from '../dist/tenon-react.js';

const css = readFileSync(new URL('../dist/tenon-react.css', import.meta.url), 'utf8');
const render = (props) => renderToStaticMarkup(h(AppHeader, props));

describe('AppHeader signOut', () => {
  it('draws no form without it', () => {
    const html = render({ actions: h('button', null, 'New') });
    assert.doesNotMatch(html, /<form/);
    assert.doesNotMatch(html, /Sign out/);
  });

  it('posts to /auth/logout from a small ghost submit button', () => {
    const html = render({ signOut: true });
    assert.match(html, /<form class="tenon-app-header__sign-out" method="post" action="\/auth\/logout">/);
    assert.match(html, /<button type="submit" class="tenon-button tenon-button--ghost tenon-button--sm">Sign out<\/button>/);
  });

  it('takes another action', () => {
    assert.match(render({ signOut: { action: '/logout' } }), /action="\/logout"/);
  });

  it('falls back to /auth/logout when the object has no action', () => {
    assert.match(render({ signOut: {} }), /action="\/auth\/logout"/);
  });

  it('draws nothing for false', () => {
    assert.doesNotMatch(render({ signOut: false, actions: 'x' }), /<form/);
  });

  it('sits last in the actions, after whatever the app passes', () => {
    const html = render({ actions: h('button', { id: 'new' }, 'New'), signOut: true });
    const actions = html.match(/<div class="tenon-app-header__actions">(.*)<\/div><\/header>$/)?.[1];
    assert.ok(actions, 'the actions box is the header\'s last child');
    assert.ok(actions.indexOf('id="new"') < actions.indexOf('<form'), 'New before Sign out');
    assert.match(actions, /<\/form>$/);
  });
});

describe('the app page', () => {
  it('paints the recessed surface from tenon-react.css', () => {
    assert.match(css, /:root \.tenon-app-page\s*\{\s*background:\s*var\(--tenon-background-sunken\)/);
  });

  it('sets the bar\'s box sizing, height and text style itself', () => {
    const rule = css.match(/\.tenon-app-header\s*\{([^}]*)\}/)?.[1] ?? '';
    for (const prop of ['box-sizing', 'height', 'font-family', 'font-size', 'line-height', 'position', 'background', 'border-bottom']) {
      assert.match(rule, new RegExp(`(^|;|\\s)${prop}\\s*:`), `.tenon-app-header sets ${prop}`);
    }
  });
});

/* No browser here, so the height is checked as arithmetic: the custom
   property's sum over the token values in tenon.css, and a desktop rule that
   leaves no padding or wrap for content to grow the bar with. */
describe('the bar height', () => {
  const tokens = readFileSync(new URL('../dist/tenon.css', import.meta.url), 'utf8');
  const px = (name) => Number(tokens.match(new RegExp(`--${name}:\\s*([\\d.]+)px`))?.[1]);
  const desktop = css.match(/\.tenon-app-header\s*\{([^}]*)\}/)?.[1] ?? '';
  const decl = (rule, prop) => rule.match(new RegExp(`(?:^|;|\\s)${prop}\\s*:\\s*([^;]+)`))?.[1].trim();

  it('is 53px, summed from the tokens it names', () => {
    const sum = css.match(/--tenon-app-header-height:\s*calc\(([^;}]+)\)\s*[;}]/)?.[1];
    assert.ok(sum, '--tenon-app-header-height is a calc()');
    const value = sum.replace(/var\(--([\w-]+)\)/g, (_, n) => String(px(n)));
    assert.match(value, /^[\d.\s+*]+$/, `every token resolved: ${value}`);
    assert.equal(Function(`return ${value}`)(), 53);
  });

  it('is fixed at desktop width, one row, with no vertical padding', () => {
    assert.equal(decl(desktop, 'height'), 'var(--tenon-app-header-height)');
    assert.equal(decl(desktop, 'min-height'), undefined);
    assert.equal(decl(desktop, 'max-height'), undefined);
    assert.equal(decl(desktop, 'flex-wrap'), 'nowrap');
    assert.equal(decl(desktop, 'align-items'), 'center');
    assert.match(decl(desktop, 'padding'), /^0\s/);
  });

  it('holds a 33.6px search box, Binder\'s, without overflow', () => {
    const inside = 53 - px('tenon-dimension-012');
    assert.ok(33.6 <= inside, `${inside}px inside the rule`);
  });

  it('grows to two rows only below 768px, never under the desktop height', () => {
    const phone = css.match(/@media\s*\((?:max-width:\s*767px|width\s*<=\s*767px)\)\s*\{\s*\.tenon-app-header\s*\{([^}]*)\}/)?.[1] ?? '';
    assert.equal(decl(phone, 'height'), 'auto');
    assert.equal(decl(phone, 'min-height'), 'var(--tenon-app-header-height)');
    assert.equal(decl(phone, 'flex-wrap'), 'wrap');
  });
});

/* BoardView. The drag and the keys need a browser and are checked in
   Storybook; what a server render can hold is the markup each column and
   card is drawn with, and the sum an app runs in its onMove. */
describe('BoardView', async () => {
  const { BoardView, moveBoardItem } = await import('../dist/tenon-react.js');
  const columns = [
    { key: 'todo', label: 'To do', description: 'Next up.' },
    { key: 'doing', label: 'Doing', count: null },
    { key: 'done', label: 'Done', empty: 'Nothing finished' },
  ];
  const items = [
    { id: 'a', col: 'todo', title: 'First' },
    { id: 'b', col: 'doing', title: 'Second' },
    { id: 'c', col: 'todo', title: 'Third' },
    { id: 'x', col: 'gone', title: 'Not drawn' },
  ];
  const base = {
    columns, items, getKey: (i) => i.id, getColumn: (i) => i.col, getTitle: (i) => i.title,
    getMeta: (i) => `meta ${i.id}`, getStatus: (i) => (i.id === 'a' ? { label: 'Late', tone: 'warning' } : null),
    onMove: () => true,
  };
  const render = (props = {}) => renderToStaticMarkup(h(BoardView, { ...base, ...props }));

  it('draws a Column per config entry, in order, each named by its key', () => {
    const html = render();
    const keys = [...html.matchAll(/data-board-column="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(keys, ['todo', 'doing', 'done']);
    assert.match(html, /^<div class="tenon-board">/);
    assert.match(html, /<h2 class="tenon-column__title">To do<\/h2>/);
    assert.match(html, /<p class="tenon-column__desc">Next up.<\/p>/);
  });

  it('counts the cards unless the column says otherwise', () => {
    const html = render();
    const counts = [...html.matchAll(/<span class="tenon-column__count">(\d+)<\/span>/g)].map((m) => m[1]);
    assert.deepEqual(counts, ['2', '0'], 'To do 2, Doing hidden by count: null, Done 0');
  });

  it('keeps the order of items inside a column and leaves out an unknown column', () => {
    const html = render();
    const order = [...html.matchAll(/data-tenon-board-item="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(order, ['a', 'c', 'b']);
    assert.doesNotMatch(html, /Not drawn/);
  });

  it('draws the empty state the column names', () => {
    assert.match(render(), /<div class="tenon-column-empty">Nothing finished<\/div>/);
  });

  it('draws a default Card with title, meta and the status pill', () => {
    const html = render();
    assert.match(html, /<div class="tenon-card__title">First<\/div>/);
    assert.match(html, /<div class="tenon-card__meta">meta a<\/div>/);
    assert.match(html, /<span class="tenon-pill tenon-pill--warning">Late<\/span>/);
  });

  it('makes every card a focusable, draggable list item described by the key hint', () => {
    const html = render();
    const card = html.match(/<div[^>]*data-tenon-board-item="a"[^>]*>/)[0];
    assert.match(card, /draggable="true"/);
    assert.match(card, /tabindex="0"/);
    assert.match(card, /role="listitem"/);
    const hint = card.match(/aria-describedby="([^"]+)"/)[1];
    assert.match(html, new RegExp(`<span id="${hint}" class="tenon-board__hint" hidden="">Space picks the card up`));
    assert.match(html, /<div class="tenon-board__live" role="status" aria-live="polite"><\/div>/);
  });

  it('draws nothing draggable or focusable when locked', () => {
    const html = render({ locked: true });
    assert.doesNotMatch(html, /draggable="true"/);
    assert.doesNotMatch(html, /tabindex=/);
    assert.doesNotMatch(html, /tenon-board__hint/);
  });

  it('hands the card to renderCard with its column', () => {
    const html = render({ renderCard: (i, ctx) => h('b', { className: 'own' }, `${i.title}@${ctx.column}`) });
    assert.match(html, /<b class="own">Second@doing<\/b>/);
    assert.doesNotMatch(html, /tenon-card/);
  });

  describe('moveBoardItem', () => {
    const list = [{ id: 'a', c: 'x' }, { id: 'b', c: 'x' }, { id: 'c', c: 'y' }, { id: 'd', c: 'z' }];
    const move = (key, to, before) => moveBoardItem(list, { key, to, before }, (i) => i.id, (i) => i.c, (i, c) => ({ ...i, c }))
      .map((i) => `${i.id}${i.c}`).join(' ');

    it('puts the item before the named card, in its new column', () => {
      assert.equal(move('d', 'x', 'b'), 'ax dx bx cy');
    });
    it('puts it after the last card already in the column when before is null', () => {
      assert.equal(move('a', 'y', null), 'bx cy ay dz');
    });
    it('appends it when the column is empty', () => {
      assert.equal(move('a', 'w', null), 'bx cy dz aw');
    });
    it('reorders inside one column', () => {
      assert.equal(move('a', 'x', null), 'bx ax cy dz');
    });
    it('returns the list untouched for a key it does not hold', () => {
      assert.equal(moveBoardItem(list, { key: 'q', to: 'x', before: null }, (i) => i.id, (i) => i.c, (i) => i), list);
    });
  });

  it('ships its layout in tenon-react.css', () => {
    assert.match(css, /\.tenon-board\s*\{[^}]*display:\s*flex/);
    assert.match(css, /--tenon-board-column-width/);
  });
});
