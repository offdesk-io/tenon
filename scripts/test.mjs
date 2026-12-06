/* Render tests against the built files, so they check what a consumer
   installs rather than the source: `npm run build` first, which `npm test`
   does. Server rendering is enough for markup and needs no browser. Each
   component that wants a test gets its own `describe` here until there are
   enough of them to want a runner. */

import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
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

  /* The narrow rule, read out of the built CSS: every 767px block that names
     the board. The build writes max-width: 767px as width<=767px. */
  const narrow = [...css.matchAll(/@media\s*\((?:max-width:\s*|width\s*<=\s*)767px\)\s*\{((?:[^{}]*\{[^}]*\})*[^{}]*)\}/g)]
    .map((m) => m[1]).filter((b) => b.includes('tenon-board')).join('\n');

  it('scrolls sideways and snaps below 768px rather than stacking', () => {
    assert.ok(narrow, 'a 767px block for the board');
    assert.doesNotMatch(narrow, /flex-direction:\s*column/);
    assert.match(narrow, /\.tenon-board\s*\{[^}]*scroll-snap-type:\s*x mandatory/);
    assert.match(narrow, /\.tenon-board\s*>\s*\.tenon-column\s*\{[^}]*scroll-snap-align:\s*start/);
  });

  it('draws no strip of names without columnTabs', () => {
    assert.doesNotMatch(render(), /tenon-board__tabs|tenon-board-frame/);
  });

  it('draws a name per column above the board with columnTabs, the first lit', () => {
    const html = render({ columnTabs: true });
    assert.match(html, /^<div class="tenon-board-frame"><div class="tenon-board__tabs" role="group" aria-label="Columns">/);
    const tabs = [...html.matchAll(/<button type="button" class="tenon-board__tab"([^>]*)>([^<]*)<\/button>/g)];
    assert.deepEqual(tabs.map((m) => m[2]), ['To do', 'Doing', 'Done']);
    assert.deepEqual(tabs.map((m) => /aria-current="true"/.test(m[1])), [true, false, false]);
    assert.ok(html.indexOf('tenon-board__tabs') < html.indexOf('class="tenon-board"'), 'strip before the board');
  });

  it('hides the strip above 768px and shows it below', () => {
    assert.match(css, /\.tenon-board__tabs\s*\{\s*display:\s*none/);
    assert.match(narrow, /\.tenon-board__tabs\s*\{[^}]*display:\s*flex/);
  });
});

/* What BoardView took on for bench's Overview row: columns that fold, a
   column that draws its own body, and a fill layout. Every one is optional,
   so the board drawn without them is pinned byte for byte to the markup
   0.25.0 drew. The handlers are read off the element tree, which a probe
   component gets by calling BoardView inside its own render, so its hooks
   are the probe's. */
describe('BoardView options', async () => {
  const { BoardView } = await import('../dist/tenon-react.js');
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
  const sha = (html) => createHash('sha256').update(html.replace(/:R[^:"]*:/g, 'ID')).digest('hex');

  /* The element tree BoardView returns, and the Column elements in it by key. */
  const tree = (props = {}) => {
    let out;
    const Probe = () => (out = BoardView({ ...base, ...props }));
    renderToStaticMarkup(h(Probe));
    return out;
  };
  const columnsOf = (el) => {
    const found = new Map();
    const walk = (n) => {
      if (Array.isArray(n)) return n.forEach(walk);
      if (!n || typeof n !== 'object' || !n.props) return;
      if (n.props['data-board-column']) found.set(n.props['data-board-column'], n);
      walk(n.props.children);
    };
    walk(el);
    return found;
  };
  const cardOf = (col, key) => [col.props.children].flat(Infinity)
    .find((n) => n?.props?.['data-tenon-board-item'] === key);
  /* A drag event over a body whose column is `tag`, open or not. */
  const dragEv = (tag, open) => {
    const ev = {
      clientX: 0, clientY: 0, dataTransfer: null, prevented: 0,
      preventDefault() { this.prevented += 1; }, stopPropagation() {},
      currentTarget: {
        closest: () => ({ tagName: tag, open }),
        querySelectorAll: () => [],
        contains: () => false,
      },
    };
    return ev;
  };
  const pickUp = (cols, from, key) => cardOf(cols.get(from), key).props.onDragStart({
    clientX: 0, clientY: 0, dataTransfer: null, stopPropagation() {}, currentTarget: {},
  });

  it('draws the default board byte for byte as 0.25.0 did', () => {
    assert.equal(sha(render()), '443237bc013ec84bce9985289025997fad2fecc199b76ec036453675322ec8a0');
    assert.equal(sha(render({ locked: true })), 'a86e2e61435f25781eef513a5f2a24cccdf5e00c78135aa3516c87a2686b0ee7');
    assert.equal(sha(render({ columnTabs: true })), 'e775724ce84f489e7e54f02ae5244857abf4f24c741dd9d4674a00a5549f617d');
  });

  describe('folding', () => {
    const folding = columns.map((c) => (c.key === 'doing'
      ? { ...c, collapsible: true, open: false, collapseKey: 'ov:doing' }
      : c.key === 'todo' ? { ...c, collapsible: true } : c));

    it('draws a collapsible column as a <details> with its head as the <summary>', () => {
      const html = render({ columns: folding });
      assert.match(html, /<details class="tenon-column" open="" data-board-column="todo"><summary class="tenon-column__head">/);
      assert.match(html, /<details class="tenon-column" data-column-collapse="ov:doing" data-board-column="doing"><summary class="tenon-column__head">/);
      assert.match(html, /<section class="tenon-column" data-board-column="done">/, 'a plain column stays a section');
    });

    it('keeps a folded column\'s cards inside the shut <details>, where the browser draws no tab stop', () => {
      const html = render({ columns: folding });
      const doing = html.match(/<details[^>]*data-board-column="doing">(.*?)<\/details>/)?.[1] ?? '';
      assert.match(doing, /^<summary[^>]*>.*<\/summary><div role="list" class="tenon-column__body"><div[^>]*data-tenon-board-item="b"/);
    });

    it('takes no drop on a folded column and takes one on an open one', () => {
      const cols = columnsOf(tree({ columns: folding }));
      pickUp(cols, 'todo', 'a');
      const shut = dragEv('DETAILS', false);
      cols.get('doing').props.bodyProps.onDragOver(shut);
      cols.get('doing').props.bodyProps.onDrop(shut);
      assert.equal(shut.prevented, 0, 'a folded column leaves the drop to the browser, which refuses it');
      const open = dragEv('DETAILS', true);
      cols.get('doing').props.bodyProps.onDragOver(open);
      assert.equal(open.prevented, 1, 'the same column open claims it');
      const plain = dragEv('SECTION');
      cols.get('done').props.bodyProps.onDragOver(plain);
      assert.equal(plain.prevented, 1);
    });

    it('listens for the fold only on a collapsible column', () => {
      const cols = columnsOf(tree({ columns: folding }));
      assert.equal(typeof cols.get('doing').props.onToggle, 'function');
      assert.equal(cols.get('done').props.onToggle, undefined);
    });
  });

  describe('own body', () => {
    const own = (body, extra = {}) => columns.map((c) => (c.key === 'todo' ? { ...c, body, ...extra } : c));

    it('draws the body in place of the cards, with no list and no empty line', () => {
      const html = render({ columns: own(h('p', { id: 'mine' }, 'Left out: two')) });
      const todo = html.match(/<section[^>]*data-board-column="todo">(.*?)<\/section>/)?.[1] ?? '';
      assert.match(todo, /<div class="tenon-column__body"><p id="mine">Left out: two<\/p><\/div>$/);
      assert.doesNotMatch(todo, /data-tenon-board-item|role="list"|tenon-column-empty/);
      assert.match(html, /data-tenon-board-item="b"/, 'the other columns still draw their cards');
    });

    it('hands a function body the items in the column', () => {
      const html = render({ columns: own((list) => h('i', null, list.map((i) => i.title).join('+'))) });
      assert.match(html, /<div class="tenon-column__body"><i>First\+Third<\/i><\/div>/);
    });

    it('counts the column\'s items unless the config gives a count', () => {
      const count = (html) => html.match(/data-board-column="todo">.*?<span class="tenon-column__count">([^<]*)<\/span>/)?.[1];
      assert.equal(count(render({ columns: own('x') })), '2');
      assert.equal(count(render({ columns: own('x', { count: 7 }) })), '7');
      assert.doesNotMatch(render({ columns: own('x', { count: null }) }).match(/data-board-column="todo">.*?<\/section>/)[0], /tenon-column__count/);
    });

    it('is no drop target', () => {
      const cols = columnsOf(tree({ columns: own('x') }));
      assert.equal(cols.get('todo').props.bodyProps, undefined, 'no drop handlers, no list role');
      assert.equal(typeof cols.get('done').props.bodyProps.onDragOver, 'function');
    });

    it('folds like any other column', () => {
      const html = render({ columns: own('x', { collapsible: true, open: false }) });
      assert.match(html, /<details class="tenon-column" data-board-column="todo"><summary[^>]*>.*?<\/summary><div class="tenon-column__body">x<\/div><\/details>/);
    });
  });

  describe('fill layout', () => {
    const sized = columns.map((c) => (c.key === 'todo' ? { ...c, grow: 2, minWidth: 'dimension-1400' }
      : c.key === 'doing' ? { ...c, minWidth: 'calc(var(--tenon-board-column-min) * 2)' } : c));
    const tokens = readFileSync(new URL('../dist/tenon.css', import.meta.url), 'utf8');
    const px = (name) => Number(tokens.match(new RegExp(`--${name}:\\s*([\\d.]+)px`))?.[1]);
    const rule = (sel) => css.match(new RegExp(`${sel.replace(/[.>]/g, '\\$&')}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
    const phone = [...css.matchAll(/@media\s*\((?:max-width:\s*|width\s*<=\s*)767px\)\s*\{((?:[^{}]*\{[^}]*\})*[^{}]*)\}/g)]
      .map((m) => m[1]).filter((b) => b.includes('tenon-board--fill')).join('\n');

    it('leaves a fixed board, the default, without the class or a style, whatever the columns ask', () => {
      const html = render({ columns: sized });
      assert.match(html, /^<div class="tenon-board">/);
      assert.doesNotMatch(html, /style=|tenon-board--fill/);
      assert.equal(sha(render({ layout: 'fixed' })), sha(render()));
    });

    it('marks a fill board and gives a column its grow and floor, a token by name or a length as it is', () => {
      const html = render({ columns: sized, layout: 'fill' });
      assert.match(html, /^<div class="tenon-board tenon-board--fill">/);
      assert.match(html, /<section class="tenon-column" style="--tenon-board-grow:2;--tenon-board-min:var\(--tenon-dimension-1400\)" data-board-column="todo">/);
      assert.match(html, /<section class="tenon-column" style="--tenon-board-min:calc\(var\(--tenon-board-column-min\) \* 2\)" data-board-column="doing">/);
      assert.match(html, /<section class="tenon-column" data-board-column="done">/, 'a column on the defaults gets no style');
    });

    it('shares the width by grow, from no basis, down to each floor', () => {
      assert.match(rule('.tenon-board--fill>.tenon-column'), /flex:\s*var\(--tenon-board-grow,\s*1\) 1 0/);
      assert.match(rule('.tenon-board--fill>.tenon-column'), /min-width:\s*var\(--tenon-board-min,\s*var\(--tenon-board-column-min\)\)/);
    });

    it('floors a column at 380px, summed from the tokens it names', () => {
      const sum = rule('.tenon-board--fill').match(/--tenon-board-column-min:\s*calc\(([^;}]+)\)/)?.[1];
      assert.ok(sum, '--tenon-board-column-min is a calc()');
      const value = sum.replace(/var\(--([\w-]+)\)/g, (_, n) => String(px(n)));
      assert.match(value, /^[\d.\s+*]+$/, `every token resolved: ${value}`);
      assert.equal(Function(`return ${value}`)(), 380);
    });

    it('is a column to a screen below 768px, whatever its grow or floor, and still snaps', () => {
      assert.match(phone, /\.tenon-board--fill\s*>\s*\.tenon-column\s*\{[^}]*flex:\s*0 0 calc\(100% - var\(--tenon-dimension-400\)\)/);
      assert.match(phone, /\.tenon-board--fill\s*>\s*\.tenon-column\s*\{[^}]*min-width:\s*0/);
      assert.ok(css.indexOf(phone) > css.indexOf('.tenon-board--fill>.tenon-column{flex:var'), 'the phone rule comes after the fill rule, so it wins');
    });

    it('keeps the strip of names above a fill board', () => {
      assert.match(render({ layout: 'fill', columnTabs: true }), /^<div class="tenon-board-frame"><div class="tenon-board__tabs"[^>]*>.*<div class="tenon-board tenon-board--fill">/);
    });
  });

  describe('the app\'s own class and id', () => {
    const named = (extra) => columns.map((c) => (c.key === 'todo' ? { ...c, ...extra } : c));
    const todo = (html) => html.match(/<(section|details)[^>]*data-board-column="todo">/)[0];

    it('puts className on the column after Tenon\'s own classes', () => {
      assert.match(todo(render({ columns: named({ className: 'refcol prose' }) })), /^<section class="tenon-column refcol prose" data-board-column="todo">$/);
    });

    it('puts bodyClassName on the body, beside the list role', () => {
      assert.match(render({ columns: named({ bodyClassName: 'mine' }) }), /data-board-column="todo">.*?<div role="list" class="tenon-column__body mine">/);
      assert.match(render({ columns: named({ bodyClassName: 'mine', body: 'x' }) }), /data-board-column="todo">.*?<div class="tenon-column__body mine">x<\/div>/, 'an own body too');
    });

    it('puts id on the column, a folding one included', () => {
      assert.match(todo(render({ columns: named({ id: 'writtenCol' }) })), /^<section class="tenon-column" id="writtenCol" data-board-column="todo">$/);
      assert.match(todo(render({ columns: named({ id: 'writtenCol', collapsible: true }) })), /^<details class="tenon-column" open="" id="writtenCol" data-board-column="todo">$/);
    });

    it('draws nothing for them when unset', () => {
      const html = render({ columns: named({ className: undefined, bodyClassName: undefined, id: undefined }) });
      assert.equal(sha(html), '443237bc013ec84bce9985289025997fad2fecc199b76ec036453675322ec8a0');
    });
  });
});

describe('ColumnAdd', async () => {
  const { Column, ColumnAdd } = await import('../dist/tenon-react.js');

  it('is a button that draws its own plus before the words', () => {
    const html = renderToStaticMarkup(h(ColumnAdd, null, 'Add a task'));
    assert.equal(html, '<button type="button" class="tenon-column-add"><span class="tenon-column-add__plus" aria-hidden="true">+</span>Add a task</button>');
  });

  it('sits in the column footer, outside the body', () => {
    const html = renderToStaticMarkup(h(Column, { title: 'To do', footer: h(ColumnAdd, null, 'Add') }, 'card'));
    assert.match(html, /<div class="tenon-column__body">card<\/div><div class="tenon-column__footer"><button type="button" class="tenon-column-add">/);
  });

  it('is dashed and full width in tenon-react.css', () => {
    const rule = css.match(/\.tenon-column-add\s*\{([^}]*)\}/)?.[1] ?? '';
    assert.match(rule, /border:\s*1px dashed/);
    assert.match(rule, /width:\s*100%/);
  });
});

describe('ColumnSort and ColumnFilter', async () => {
  const { BoardView, ColumnSort, ColumnFilter } = await import('../dist/tenon-react.js');
  const sort = (props) => renderToStaticMarkup(h(ColumnSort, { label: 'by priority', onChange: () => {}, ...props }));
  const filter = (props) => renderToStaticMarkup(h(ColumnFilter, {
    value: null, total: 5, onChange: () => {},
    options: [{ value: 'g', label: 'Garden', count: 2 }, { value: 's', label: 'Shed', count: 3 }], ...props,
  }));

  it('draws the sort off as a faint arrow named by its label, and on as the label', () => {
    assert.equal(sort({ on: false }), '<button type="button" class="tenon-column-sort" aria-pressed="false" aria-label="by priority"><span aria-hidden="true">\u21c5</span></button>');
    assert.equal(sort({ on: true }), '<button type="button" class="tenon-column-sort tenon-column-sort--on" aria-pressed="true">by priority</button>');
  });

  it('shows All and the total with nothing narrowed, and the option and its count with one', () => {
    assert.match(filter(), /<button type="button" class="tenon-column-filter__button" aria-haspopup="menu" aria-expanded="false" aria-label="Narrow this column: All 5">All 5<\/button>/);
    assert.match(filter({ value: 's' }), />Shed 3<\/button>/);
    assert.doesNotMatch(filter(), /role="menu"/, 'the panel is shut until opened');
  });

  it('passes a column\'s sort, filters and description through to its head', () => {
    const html = renderToStaticMarkup(h(BoardView, {
      columns: [{ key: 'a', label: 'A', description: 'What A is for.', sort: h('i', { id: 's' }), filters: h('i', { id: 'f' }), action: h('i', { id: 'act' }) }],
      items: [], getKey: (i) => i.id, getColumn: (i) => i.col, onMove: () => true,
    }));
    const end = html.match(/<div class="tenon-column__head-end">(.*?)<\/div>/)?.[1] ?? '';
    assert.equal(end, '<i id="s"></i><span class="tenon-column__count">0</span><i id="act"></i><i id="f"></i>');
    assert.match(html, /<p class="tenon-column__desc">What A is for.<\/p>/);
  });

  it('resets the overline case inside the head', () => {
    for (const cls of ['tenon-column-sort', 'tenon-column-filter']) {
      const rule = css.match(new RegExp(`\\.${cls}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
      assert.match(rule, /text-transform:\s*none/, `${cls} resets text-transform`);
    }
  });
});

describe('Card extras', async () => {
  const { Card } = await import('../dist/tenon-react.js');
  const card = (props) => renderToStaticMarkup(h(Card, { title: 'Book the van', meta: 'Garden', ...props }));

  it('leaves a card\'s markup as it was when none is set', () => {
    assert.equal(card(), '<article class="tenon-card tenon-card--flat"><div class="tenon-card__head"><div class="tenon-card__title">Book the van</div></div><div class="tenon-card__meta">Garden</div></article>');
  });

  it('draws a tick box before the title, named Done and described by the title', () => {
    const html = card({ onDoneChange: () => {} });
    const box = html.match(/<input type="checkbox" class="tenon-card__tick"[^>]*\/>/)?.[0];
    assert.ok(box, 'a checkbox');
    assert.match(box, /aria-label="Done"/);
    assert.doesNotMatch(box, /checked/);
    const id = box.match(/aria-describedby="([^"]+)"/)[1];
    assert.match(html, new RegExp(`<div class="tenon-card__title" id="${id}">Book the van</div>`));
    assert.ok(html.indexOf('tenon-card__tick') < html.indexOf('tenon-card__title'), 'tick before title');
  });

  it('dims a done card and ticks its box', () => {
    const html = card({ done: true, onDoneChange: () => {} });
    assert.match(html, /^<article class="tenon-card tenon-card--flat tenon-card--done">/);
    assert.match(html.match(/<input type="checkbox" class="tenon-card__tick"[^>]*\/>/)?.[0] ?? '', /checked=""/);
    assert.match(css, /\.tenon-card--done \.tenon-card__title\s*\{[^}]*line-through/);
  });

  it('draws Dismiss at the end of the head, in its own words when given', () => {
    assert.match(card({ onDismiss: () => {}, action: 'x' }), /<span class="tenon-card__action">x<\/span><button type="button" class="tenon-card__dismiss">Dismiss<\/button><\/div>/);
    assert.match(card({ onDismiss: () => {}, dismissLabel: 'Not this week' }), />Not this week<\/button>/);
  });

  it('draws a dismissed card as its head alone, with Restore in place of Dismiss', () => {
    const html = card({ dismissed: true, onDismiss: () => {}, onRestore: () => {}, onDoneChange: () => {}, summary: 'gone', eyebrow: 'e' });
    assert.match(html, /tenon-card--dismissed/);
    assert.match(html, /<button type="button" class="tenon-card__restore">Restore<\/button>/);
    assert.doesNotMatch(html, /tenon-card__dismiss|tenon-card__tick|tenon-card__meta|tenon-card__summary|tenon-card__eyebrow/);
  });
});

describe('Progress', async () => {
  const { Progress } = await import('../dist/tenon-react.js');
  const bar = (props) => renderToStaticMarkup(h(Progress, { value: 3, max: 5, ...props }));

  it('writes 3/5 before a bar filled to 60%, named by the words', () => {
    const html = bar();
    const id = html.match(/<span id="([^"]+)" class="tenon-progress__label">3\/5<\/span>/)?.[1];
    assert.ok(id, 'the label');
    assert.match(html, new RegExp(`role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3" aria-valuetext="3 of 5" aria-labelledby="${id}"`));
    assert.match(html, /<span class="tenon-progress__fill" style="width:60%"><\/span>/);
  });

  it('takes its own words, or none with an aria-label', () => {
    assert.match(bar({ label: '3/5 steps' }), />3\/5 steps<\/span>/);
    const alone = bar({ label: null, 'aria-label': 'Steps' });
    assert.doesNotMatch(alone, /tenon-progress__label|aria-labelledby/);
    assert.match(alone, /aria-label="Steps"/);
  });

  it('keeps the fill between empty and full', () => {
    assert.match(bar({ value: 9 }), /width:100%/);
    assert.match(bar({ value: 0, max: 0 }), /width:0%/);
  });

  it('fills green by default and in the accent on request', () => {
    assert.match(bar(), /^<div class="tenon-progress">/);
    assert.match(bar({ tone: 'accent' }), /^<div class="tenon-progress tenon-progress--accent">/);
  });
});

describe('CalendarView', async () => {
  const { CalendarView, monthWeeks } = await import('../dist/tenon-react.js');
  const items = [
    { id: 'a', on: '2026-11-03T09:30', title: 'Morning', st: { label: 'Booked', tone: 'success' } },
    { id: 'b', on: '2026-11-03', title: 'All day', st: 'Idea' },
    { id: 'c', on: '2026-11-03T08:00', title: 'Early' },
    { id: 'd', on: '2027-01-20', title: 'Later' },
    { id: 'e', on: 'soon', title: 'Unparsed' },
  ];
  const base = { items, getKey: (i) => i.id, getDate: (i) => i.on, getTitle: (i) => i.title, getStatus: (i) => i.st, today: '2026-11-18' };
  const render = (props = {}) => renderToStaticMarkup(h(CalendarView, { ...base, ...props }));
  const cell = (html, day) => html.match(new RegExp(`<td data-day="${day}"[^>]*>(.*?)</td>`))?.[0] ?? '';

  it('lays a month out in weeks from Monday, padded with the days either side', () => {
    const weeks = monthWeeks(2026, 10); // November 2026 starts on a Sunday
    assert.equal(weeks[0][0], '2026-10-26');
    assert.equal(weeks[0][6], '2026-11-01');
    assert.equal(weeks.at(-1)[6], '2026-12-06');
    assert.ok(weeks.every((w) => w.length === 7));
    assert.equal(monthWeeks(2027, 1).length, 4, 'February 2027 starts on a Monday and fills four weeks');
  });

  it('draws every month from the first item to the last, gaps included', () => {
    const months = [...render().matchAll(/data-month="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(months, ['2026-11', '2026-12', '2027-01']);
  });

  it('draws only the months it is given, and this month when there is nothing', () => {
    assert.deepEqual([...render({ months: ['2026-12'] }).matchAll(/data-month="([^"]+)"/g)].map((m) => m[1]), ['2026-12']);
    assert.match(render({ items: [] }), /data-month="2026-11"/);
  });

  it('heads the columns Monday to Sunday, abbreviated', () => {
    const heads = [...render().matchAll(/<th scope="col" abbr="(\w+)">(\w+)<\/th>/g)].slice(0, 7).map((m) => m[2]);
    assert.deepEqual(heads, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  });

  it('marks today and mutes the days outside the month', () => {
    const html = render();
    assert.match(cell(html, '2026-11-18'), /aria-current="date" class="tenon-calendar-view__day tenon-calendar-view__day--today"/);
    assert.match(cell(html, '2026-10-26'), /tenon-calendar-view__day--outside/);
    assert.match(cell(html, '2026-10-26'), /<time class="tenon-calendar-view__date" dateTime="2026-10-26">26<\/time>/);
    assert.doesNotMatch(cell(render({ outsideDays: 'blank' }), '2026-10-26'), /<time/);
  });

  it('puts untimed items first, then by the clock, with the default time, title and pill', () => {
    const day = cell(render(), '2026-11-03');
    const order = [...day.matchAll(/tenon-calendar-view__entry-title">(\w[\w ]*)</g)].map((m) => m[1]);
    assert.deepEqual(order, ['All day', 'Early', 'Morning']);
    assert.match(day, /<time class="tenon-calendar-view__time" dateTime="2026-11-03T09:30">09:30<\/time>/);
    assert.match(day, /<span class="tenon-pill tenon-pill--success">Booked<\/span>/);
    assert.match(day, /<span class="tenon-pill tenon-pill--neutral">Idea<\/span>/);
  });

  it('never draws an item twice, on the edge of a neighbouring month', () => {
    const html = render({ months: ['2026-10', '2026-11'] });
    assert.equal([...html.matchAll(/>Morning</g)].length, 1);
    assert.doesNotMatch(render(), /Unparsed/);
  });

  it('makes the entry a button with onOpen, and hands over to renderItem', () => {
    assert.match(render({ onOpen: () => {} }), /<button type="button" class="tenon-calendar-view__entry tenon-calendar-view__entry--button">/);
    const own = render({ renderItem: (i, ctx) => h('i', null, `${i.id}:${ctx.date}:${ctx.time}`) });
    assert.match(own, /<i>a:2026-11-03:09:30<\/i>/);
    assert.match(own, /<i>b:2026-11-03:<\/i>/);
  });

  it('labels each month\'s table by its title', () => {
    const html = render({ months: ['2026-11'] });
    const id = html.match(/<h2 id="([^"]+)" class="tenon-calendar-view__title">November 2026<\/h2>/)?.[1];
    assert.ok(id);
    assert.match(html, new RegExp(`<table class="tenon-calendar-view__table" aria-labelledby="${id}">`));
  });

  it('draws every item and no button without maxPerDay', () => {
    const html = render();
    assert.equal([...cell(html, '2026-11-03').matchAll(/tenon-calendar-view__entry-title/g)].length, 3);
    assert.doesNotMatch(html, /tenon-calendar-view__more/);
    assert.doesNotMatch(html, /<ul id=/);
  });

  it('folds a day past maxPerDay behind See all, keeping the day\'s order', () => {
    const day = cell(render({ maxPerDay: 2 }), '2026-11-03');
    const order = [...day.matchAll(/tenon-calendar-view__entry-title">(\w[\w ]*)</g)].map((m) => m[1]);
    assert.deepEqual(order, ['All day', 'Early']);
    const id = day.match(/<ul id="([^"]+)" class="tenon-calendar-view__items">/)?.[1];
    assert.ok(id, 'the list carries an id for the button to point at');
    assert.match(day, new RegExp(`<button type="button" class="tenon-calendar-view__more" aria-expanded="false" aria-controls="${id}">See all \\(3\\)</button>`));
  });

  it('leaves a day at or under the limit alone, and reads a limit under 1 as none', () => {
    assert.doesNotMatch(render({ maxPerDay: 3 }), /tenon-calendar-view__more/);
    assert.doesNotMatch(render({ maxPerDay: 0 }), /tenon-calendar-view__more/);
    assert.equal([...cell(render({ maxPerDay: 1, months: ['2027-01'] }), '2027-01-20').matchAll(/<li>/g)].length, 1);
    assert.doesNotMatch(cell(render({ maxPerDay: 1, months: ['2027-01'] }), '2027-01-20'), /__more/);
  });

  it('takes its own words for the button', () => {
    assert.match(cell(render({ maxPerDay: 1, seeAllLabel: (n) => `Ver todos (${n})` }), '2026-11-03'), />Ver todos \(3\)<\/button>/);
  });

  /* Drag to another day. As with BoardView, the drag and the keys need a
     browser and are checked in Storybook; here the markup, and the handlers
     read off the element tree, which a probe component gets by calling
     CalendarView inside its own render, so its hooks are the probe's. */
  describe('onMoveItem', () => {
    const sha = (html) => createHash('sha256').update(html.replace(/:R[^:"]*:/g, 'ID')).digest('hex');
    const tree = (props = {}) => {
      let out;
      const Probe = () => (out = CalendarView({ ...base, ...props }));
      renderToStaticMarkup(h(Probe));
      return out;
    };
    /* Every element in the tree whose props pass `test`, by `attr`. */
    const collect = (el, attr) => {
      const found = new Map();
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (!n || typeof n !== 'object' || !n.props) return;
        if (n.props[attr] !== undefined) found.set(n.props[attr], n.props);
        walk(n.props.children);
      };
      walk(el);
      return found;
    };
    const dragEv = () => ({
      clientX: 0, clientY: 0, dataTransfer: { dropEffect: '' }, prevented: 0, relatedTarget: null,
      preventDefault() { this.prevented += 1; }, stopPropagation() {},
      currentTarget: { getBoundingClientRect: () => ({ left: 0, top: 0 }), contains: () => false },
    });
    const setup = (onMoveItem, props = {}) => {
      const t = tree({ onMoveItem, ...props });
      return { days: collect(t, 'data-day'), entries: collect(t, 'data-calendar-item') };
    };
    const pickUp = (entries, key) => entries.get(key).onDragStart({ ...dragEv(), dataTransfer: null });

    it('draws the calendar byte for byte as 0.28.0 did without it', () => {
      assert.equal(sha(render()), '494700c1f371042d3caba4543f2bd20678bef830f3d90e3a0ff421dbde423c2e');
      assert.equal(sha(render({ onOpen: () => {} })), '96a063fa99815ab93014fbe97873268206ee05b7a69a1e1af33fd56f55abc37d');
      assert.equal(sha(render({ maxPerDay: 2 })), '6ba2b44ebd901a186455032e38a631853f5cdae6bb70c629a7fc8829e2616a4c');
    });

    it('wraps each item in a draggable, focusable item described by the hint, with a live region', () => {
      const html = render({ onMoveItem: () => {} });
      const hint = html.match(/<span id="([^"]+)" class="tenon-calendar-view__hint" hidden="">Space picks the item up\./)?.[1];
      assert.ok(hint);
      assert.match(cell(html, '2026-11-03'), new RegExp(`<li class="tenon-calendar-view__item tenon-calendar-view__item--draggable" data-calendar-item="b" tabindex="0" aria-describedby="${hint}" draggable="true"><div class="tenon-calendar-view__entry">`));
      assert.match(html, /<div class="tenon-calendar-view__live" role="status" aria-live="polite"><\/div><\/div>$/);
      assert.doesNotMatch(html, /tenon-calendar-view__day--drop/, 'nothing lit before a drag');
    });

    it('keeps maxPerDay folding as it did', () => {
      const day = cell(render({ onMoveItem: () => {}, maxPerDay: 2 }), '2026-11-03');
      assert.equal([...day.matchAll(/data-calendar-item=/g)].length, 2);
      assert.match(day, /See all \(3\)<\/button>/);
    });

    it('hands the item and its new day to onMoveItem on a drop on another day, past days included', () => {
      const calls = [];
      const { days, entries } = setup((item, day) => { calls.push([item.id, day]); });
      pickUp(entries, 'a');
      const over = dragEv();
      days.get('2026-11-02').onDragOver(over);
      assert.equal(over.prevented, 1, 'the day claims it');
      assert.equal(over.dataTransfer.dropEffect, 'move');
      const drop = dragEv();
      days.get('2026-11-02').onDrop(drop);
      assert.equal(drop.prevented, 1);
      assert.deepEqual(calls, [['a', '2026-11-02']]);
    });

    it('does nothing with a drop on the item\'s own day, and says no while over it', () => {
      const calls = [];
      const { days, entries } = setup((item, day) => { calls.push([item.id, day]); });
      pickUp(entries, 'a');
      const over = dragEv();
      days.get('2026-11-03').onDragOver(over);
      assert.equal(over.prevented, 1, 'claimed, so nothing above acts on it');
      assert.equal(over.dataTransfer.dropEffect, 'none');
      days.get('2026-11-03').onDrop(dragEv());
      assert.deepEqual(calls, []);
    });

    it('takes no drop on the days outside the months shown, nor a drag it did not start', () => {
      const { days } = setup(() => {});
      assert.equal(days.get('2026-10-26').onDragOver, undefined);
      assert.equal(days.get('2026-10-26').onDrop, undefined);
      const stray = dragEv();
      days.get('2026-11-10').onDragOver(stray);
      days.get('2026-11-10').onDrop(stray);
      assert.equal(stray.prevented, 0, 'a file or another list\'s drag is left alone');
    });

    it('swallows a throw from onMoveItem as a no', () => {
      const { days, entries } = setup(() => { throw new Error('nope'); });
      pickUp(entries, 'd');
      assert.doesNotThrow(() => days.get('2027-01-21').onDrop(dragEv()));
    });

    it('opens on Enter and picks up on Space, leaving keys inside the entry to their control', () => {
      const opened = [];
      const { entries } = setup(() => {}, { onOpen: (i) => opened.push(i.id) });
      const el = {};
      const key = (k, target = el) => {
        const ev = { key: k, target, currentTarget: el, prevented: 0, preventDefault() { this.prevented += 1; }, stopPropagation() {} };
        entries.get('a').onKeyDown(ev);
        return ev;
      };
      assert.equal(key('Enter').prevented, 1);
      assert.deepEqual(opened, ['a']);
      assert.equal(key(' ').prevented, 1, 'Space picks it up rather than scrolling');
      assert.equal(key(' ', {}).prevented, 0, 'a Space on a checkbox inside is the checkbox\'s');
    });

    it('tells renderItem whether the item is dragging, pending or held', () => {
      const html = render({ onMoveItem: () => {}, renderItem: (i, c) => h('i', null, `${i.id}:${c.dragging}:${c.pending}:${c.held}`) });
      assert.match(html, /<i>a:false:false:false<\/i>/);
    });
  });
});

/* The arithmetic behind CalendarView's drag, which needs no React. */
describe('CalendarView drag arithmetic', async () => {
  const { addDays, stepDay, calendarHoldStands } = await import('../src/components/CalendarView/calendarDrag.ts');
  const { monthWeeks } = await import('../dist/tenon-react.js');
  const november = monthWeeks(2026, 10).flat().filter((d) => d.startsWith('2026-11'));
  const january = monthWeeks(2027, 0).flat().filter((d) => d.startsWith('2027-01'));

  it('adds whole days across months, years and a change of clocks', () => {
    assert.equal(addDays('2026-11-30', 1), '2026-12-01');
    assert.equal(addDays('2026-12-31', 1), '2027-01-01');
    assert.equal(addDays('2026-03-29', 1), '2026-03-30');
    assert.equal(addDays('2026-10-25', -7), '2026-10-18');
  });

  it('carries a held item a day with left and right, across a gap between months', () => {
    const days = [...november, ...january];
    assert.equal(stepDay(days, '2026-11-03', 'ArrowRight'), '2026-11-04');
    assert.equal(stepDay(days, '2026-11-03', 'ArrowLeft'), '2026-11-02');
    assert.equal(stepDay(days, '2026-11-30', 'ArrowRight'), '2027-01-01');
    assert.equal(stepDay(days, '2026-11-01', 'ArrowLeft'), null);
  });

  it('carries it a week with up and down, and stops at the edge of what is shown', () => {
    assert.equal(stepDay(november, '2026-11-03', 'ArrowDown'), '2026-11-10');
    assert.equal(stepDay(november, '2026-11-10', 'ArrowUp'), '2026-11-03');
    assert.equal(stepDay(november, '2026-11-03', 'ArrowUp'), null);
    assert.equal(stepDay(november, '2026-11-28', 'ArrowDown'), null);
    assert.equal(stepDay(november, '2026-11-03', 'Home'), null);
  });

  it('keeps a hold while it waits, and a settled one until the item leaves the day it came from', () => {
    assert.equal(calendarHoldStands({ to: '2026-11-10', was: '2026-11-03', settled: false }, '2026-11-03'), true);
    assert.equal(calendarHoldStands({ to: '2026-11-10', was: '2026-11-03', settled: true }, '2026-11-03'), true);
    assert.equal(calendarHoldStands({ to: '2026-11-10', was: '2026-11-03', settled: true }, '2026-11-10'), false);
    assert.equal(calendarHoldStands({ to: '2026-11-10', was: '2026-11-03', settled: true }, undefined), false, 'gone from the items');
  });
});

describe('ListView', async () => {
  const { ListView, groupItems } = await import('../dist/tenon-react.js');
  const items = [
    { id: 'a', g: 'later', t: 'Alpha', n: 2 },
    { id: 'b', g: 'now', t: 'Bravo', n: 9 },
    { id: 'c', g: 'odd', t: 'Charlie', n: 1 },
    { id: 'd', g: 'now', t: 'Delta', n: 5 },
    { id: 'e', g: 'extra', t: 'Echo', n: 3 },
  ];
  const groups = [{ key: 'now', label: 'Now', description: 'Today.' }, { key: 'later', label: 'Later' }, { key: 'never', label: 'Never' }];
  const base = { items, getKey: (i) => i.id, getTitle: (i) => i.t, getMeta: (i) => `n${i.n}`, getStatus: (i) => (i.n > 4 ? { label: 'Big', tone: 'error' } : null) };
  const render = (props = {}) => renderToStaticMarkup(h(ListView, { ...base, ...props }));
  const heads = (html) => [...html.matchAll(/<h2 id="[^"]+" class="tenon-list-view__heading">([^<]*)<span class="tenon-list-view__count">(\d+)<\/span><\/h2>/g)].map((m) => `${m[1]}:${m[2]}`);

  it('groups in the order given, then the rest as first met, labelled by key', () => {
    assert.deepEqual(heads(render({ groupBy: (i) => i.g, groups })), ['Now:2', 'Later:1', 'odd:1', 'extra:1']);
  });

  it('orders the unnamed groups with sortGroups', () => {
    assert.deepEqual(heads(render({ groupBy: (i) => i.g, groups, sortGroups: (a, b) => a.localeCompare(b) })), ['Now:2', 'Later:1', 'extra:1', 'odd:1']);
  });

  it('draws a named empty group only when asked, with its own empty line', () => {
    assert.ok(!heads(render({ groupBy: (i) => i.g, groups })).includes('Never:0'));
    const html = render({ groupBy: (i) => i.g, groups, showEmptyGroups: true, emptyGroup: 'None.' });
    assert.ok(heads(html).includes('Never:0'));
    assert.match(html, /data-group="never"><div class="tenon-list-view__head">.*?<\/div><p class="tenon-list-view__empty">None.<\/p><\/section>/);
  });

  it('sorts rows inside each group, leaving the input alone', () => {
    const before = items.map((i) => i.id).join('');
    const html = render({ groupBy: (i) => i.g, groups, sort: (a, b) => a.n - b.n });
    const now = html.match(/data-group="now">(.*?)<\/section>/)[1];
    assert.deepEqual([...now.matchAll(/tenon-list-view__title">(\w+)</g)].map((m) => m[1]), ['Delta', 'Bravo']);
    assert.equal(items.map((i) => i.id).join(''), before);
  });

  it('labels each group section by its heading and puts the description under it', () => {
    const html = render({ groupBy: (i) => i.g, groups });
    const id = html.match(/<section class="tenon-list-view__group" aria-labelledby="([^"]+)" data-group="now">/)[1];
    assert.match(html, new RegExp(`<h2 id="${id}" class="tenon-list-view__heading">Now`));
    assert.match(html, /<p class="tenon-list-view__desc">Today.<\/p>/);
  });

  it('draws one list with no headings when there is no groupBy', () => {
    const html = render();
    assert.doesNotMatch(html, /<section|<h2/);
    assert.equal([...html.matchAll(/<li class="tenon-list-view__row">/g)].length, 5);
  });

  it('draws the default row: title, meta, and the status pill at the end', () => {
    const html = render();
    assert.match(html, /<span class="tenon-list-view__title">Bravo<\/span><span class="tenon-list-view__meta">n9<\/span><\/div><span class="tenon-list-view__end"><span class="tenon-pill tenon-pill--error">Big<\/span><\/span>/);
    assert.match(render({ onOpen: () => {} }), /<button type="button" class="tenon-list-view__title tenon-list-view__title--button">Alpha<\/button>/);
  });

  it('hands the row to renderRow with its group and index', () => {
    const html = render({ groupBy: (i) => i.g, groups, renderRow: (i, ctx) => h('i', null, `${i.id}:${ctx.group}:${ctx.index}`) });
    assert.match(html, /<i>d:now:1<\/i>/);
  });

  it('says so when there is nothing at all', () => {
    assert.match(render({ items: [], empty: 'No rows.' }), /^<div class="tenon-list-view"><p class="tenon-list-view__empty">No rows.<\/p><\/div>$/);
  });

  it('groupItems is the same arithmetic, exported', () => {
    const g = groupItems(items, (i) => i.g, groups);
    assert.deepEqual(g.map((x) => [x.key, x.rows.length]), [['now', 2], ['later', 1], ['odd', 1], ['extra', 1]]);
  });
});

/* BoardView's holds and its map of card elements. These are the parts of its
   state that decide what is drawn after a drop, and they run with no React
   and no DOM, so they are read from source: Node strips the types. */
describe('BoardView holds', async () => {
  const { holdStands, columnKeys, trackNode } = await import('../src/components/BoardView/boardState.ts');
  const key = (i) => i.id;
  const col = (i) => i.c;
  const start = () => [{ id: 'a', c: 'x' }, { id: 'b', c: 'x' }, { id: 'c', c: 'y' }];
  const across = { to: 'y', index: 0, settled: true, via: 'drag', was: 'x', order: ['a', 'b'] };
  const within = { to: 'x', index: 1, settled: true, via: 'drag', was: 'x', order: ['a', 'b'] };

  it('reads a column\'s keys in the items\' order', () => {
    assert.deepEqual(columnKeys(start(), 'x', key, col), ['a', 'b']);
  });

  it('keeps a settled hold across a new array with the same contents', () => {
    // A caller that builds `items` afresh every render, same ids, same columns.
    for (let n = 0; n < 3; n += 1) {
      assert.equal(holdStands('a', across, start(), key, col), true);
      assert.equal(holdStands('a', within, start(), key, col), true);
    }
  });

  it('keeps a synchronous yes in its new column until the items move it, then lets go', () => {
    // onMove said true; the app's state update lands a render later.
    const before = start();
    assert.equal(holdStands('a', across, before, key, col), true, 'still in x: the board keeps drawing it in y');
    const after = before.map((i) => (i.id === 'a' ? { ...i, c: 'y' } : i));
    assert.equal(holdStands('a', across, after, key, col), false, 'now in y: the items say it, the hold goes');
  });

  it('lets a reorder go once the column\'s order changes', () => {
    const after = [{ id: 'b', c: 'x' }, { id: 'a', c: 'x' }, { id: 'c', c: 'y' }];
    assert.equal(holdStands('a', within, after, key, col), false);
  });

  it('lets go when the card leaves the items, and never drops an unsettled hold', () => {
    assert.equal(holdStands('a', across, start().slice(1), key, col), false);
    const waiting = { ...across, settled: false };
    assert.equal(holdStands('a', waiting, start().map((i) => ({ ...i, c: 'z' })), key, col), true);
  });

  it('forgets a card element when the card unmounts', () => {
    const map = new Map();
    const el = { tag: 'div' };
    trackNode(map, 'a')(el);
    trackNode(map, 'b')({ tag: 'div' });
    assert.equal(map.get('a'), el);
    trackNode(map, 'a')(null); // React calls a ref with null on unmount
    assert.equal(map.has('a'), false);
    assert.deepEqual([...map.keys()], ['b']);
  });
});

describe('TableView', async () => {
  const { TableView, sortItems, summarize, Sparkline } = await import('../dist/tenon-react.js');
  const items = [
    { id: 'a', name: 'beta', n: 10, g: 'x', st: 'Idea' },
    { id: 'b', name: 'Alpha', n: null, g: 'y', st: { label: 'Done', tone: 'success' } },
    { id: 'c', name: 'gamma', n: 30, g: 'x', st: null },
    { id: 'd', name: 'alpha 2', n: 20, g: 'y', st: 'Idea' },
  ];
  const cols = [
    { key: 'name', label: 'Name', value: (i) => i.name, summary: 'count' },
    { key: 'n', label: 'Score', value: (i) => i.n, numeric: true, summary: 'average' },
    { key: 'st', label: 'Status', status: (i) => i.st },
    { key: 'act', label: 'Act', render: (i) => h('select', { 'aria-label': `act ${i.id}` }, h('option', null, 'x')) },
  ];
  const base = { items, getKey: (i) => i.id, columns: cols };
  const render = (props = {}) => renderToStaticMarkup(h(TableView, { ...base, ...props }));
  const order = (html) => [...html.matchAll(/<tr data-key="(\w+)">/g)].map((m) => m[1]).join('');

  it('keeps the items\' order with no sort', () => {
    assert.equal(order(render()), 'abcd');
  });

  it('sorts text A to Z without case, numbers in their order, blanks last either way', () => {
    assert.equal(order(render({ defaultSort: { key: 'name', dir: 'ascending' } })), 'bdac');
    assert.equal(order(render({ defaultSort: { key: 'n', dir: 'descending' } })), 'cdab');
    assert.equal(order(render({ defaultSort: { key: 'n', dir: 'ascending' } })), 'adcb');
  });

  it('sorts a status column by its pill label, with no pill last', () => {
    assert.equal(sortItems(items, cols, { key: 'st', dir: 'ascending' }).map((i) => i.id).join(''), 'badc');
  });

  it('holds a sort the app gives over its own', () => {
    assert.equal(order(render({ sort: { key: 'n', dir: 'ascending' }, defaultSort: { key: 'name', dir: 'ascending' } })), 'adcb');
  });

  it('makes each sortable header a button and marks only the sorted one with aria-sort', () => {
    const html = render({ defaultSort: { key: 'n', dir: 'descending' } });
    assert.match(html, /<th scope="col" class="tenon-table-view__head"><button type="button" class="tenon-table-view__sort">Name<span class="tenon-table-view__arrow" aria-hidden="true"><\/span><\/button><\/th>/);
    assert.match(html, /<th scope="col" aria-sort="descending" class="tenon-table-view__head tenon-table-view__cell--numeric"><button type="button" class="tenon-table-view__sort tenon-table-view__sort--on">Score<span class="tenon-table-view__arrow" aria-hidden="true">▼<\/span><\/button><\/th>/);
    assert.equal([...html.matchAll(/aria-sort=/g)].length, 1);
    assert.match(html, /<th scope="col" class="tenon-table-view__head">Act<\/th>/, 'a column with nothing to sort on is plain text');
  });

  it('writes numbers right-aligned, a blank as an en dash, a status as a pill, and keeps app controls', () => {
    const html = render();
    assert.match(html, /<td class="tenon-table-view__cell tenon-table-view__cell--numeric">10<\/td>/);
    assert.match(html, /<tr data-key="b">.*?<td class="tenon-table-view__cell tenon-table-view__cell--numeric">–<\/td>/);
    assert.match(html, /<span class="tenon-pill tenon-pill--success">Done<\/span>/);
    assert.match(html, /<select aria-label="act c"><option>x<\/option><\/select>/);
  });

  it('draws a summary row per group, then one over all, with averages that leave blanks out', () => {
    const html = render({ summary: true, summaryGroups: { by: (i) => i.g, label: (k) => `Group ${k}` } });
    // The first column holds each row's label, so its own summary (a count) is not drawn.
    const foot = [...html.matchAll(/<tr class="tenon-table-view__summary[^"]*"><th scope="row" class="tenon-table-view__cell">([^<]+)<\/th><td class="tenon-table-view__cell tenon-table-view__cell--numeric">([^<]+)<\/td>/g)]
      .map((m) => `${m[1]}|${m[2]}`);
    assert.deepEqual(foot, ['Group x|20', 'Group y|20', 'All|20']);
    assert.match(html, /<tr class="tenon-table-view__summary tenon-table-view__summary--all">/);
    const counted = render({ columns: [{ key: 'g', label: 'G', value: (i) => i.g }, { ...cols[0], format: (n) => `${n}!` }], summary: 'Total' });
    assert.match(counted, /<th scope="row" class="tenon-table-view__cell">Total<\/th><td class="tenon-table-view__cell">4<\/td>/, 'a count is a plain number, not run through format');
  });

  it('works out sums, counts and the app\'s own summary', () => {
    assert.equal(summarize({ ...cols[1], summary: 'sum' }, items), 60);
    assert.equal(summarize({ ...cols[1], summary: 'count' }, items), 4);
    assert.equal(summarize({ ...cols[1], summary: (xs) => `${xs.length} rows` }, items), '4 rows');
    assert.equal(summarize({ ...cols[1], summary: 'average' }, [items[1]]), null, 'no figures, no average');
  });

  it('draws the empty state across every column and no foot', () => {
    const html = render({ items: [], empty: 'No rows.', summary: true });
    assert.match(html, /<tbody><tr><td colSpan="4" class="tenon-table-view__empty">No rows.<\/td><\/tr><\/tbody>/);
    assert.doesNotMatch(html, /<tfoot>/);
  });

  it('caps its height on request, so the sticky header has a box to hold to', () => {
    assert.match(render({ maxHeight: '300px' }), /^<div class="tenon-table-view tenon-table-view--capped" style="max-height:300px">/);
    assert.match(css, /\.tenon-table-view__head\s*\{[^}]*position:\s*sticky[^}]*top:\s*0/);
  });

  describe('Sparkline', () => {
    const spark = (props) => renderToStaticMarkup(h(Sparkline, { label: 'Views', ...props }));

    it('draws a line, a dot per point with its label, and labels the picture', () => {
      const html = spark({ points: [{ x: 0, y: 0 }, { x: 10, y: 5, label: '10h: 5' }], width: 100, height: 20 });
      assert.match(html, /^<svg class="tenon-sparkline" viewBox="0 0 100 20" width="100" height="20" role="img" aria-label="Views">/);
      assert.match(html, /<polyline class="tenon-sparkline__line" points="3,16 97,4" fill="none"><\/polyline>/);
      assert.match(html, /<circle class="tenon-sparkline__dot" cx="97" cy="4" r="2.2"><title>10h: 5<\/title><\/circle>/);
    });

    it('draws to shared axes and a square-root x scale, with a mark at each reading time', () => {
      const html = spark({ points: [{ x: 0, y: 0 }, { x: 25, y: 50 }], xMax: 100, yMax: 100, xScale: 'sqrt', marks: [25], width: 106, height: 108 });
      assert.match(html, /points="3,104 53,54"/, 'x at sqrt(25)/sqrt(100) of the way, y at half');
      assert.match(html, /<line class="tenon-sparkline__mark" x1="53" x2="53" y1="4" y2="104"><\/line>/);
    });
  });
});

describe('TimelineView', async () => {
  const { TimelineView, timelineScale, timelineMark, moveDates, isoWeek, daysBetween } = await import('../dist/tenon-react.js');
  const items = [
    { id: 'a', lane: 'roof', t: 'Scaffold', s: '2026-11-23', e: '2026-11-27' },
    { id: 'b', lane: 'roof', t: 'Gutters', e: '2026-11-28T15:00' },
    { id: 'c', lane: 'kitchen', t: 'Repaint', s: '2026-12-01' },
    { id: 'd', lane: 'kitchen', t: 'Someday' },
    { id: 'e', lane: 'odd', t: 'Long', s: '2026-11-10', e: '2026-12-31' },
  ];
  const lanes = [{ key: 'kitchen', label: 'Kitchen', chart: 2 }, { key: 'roof', label: 'Roof' }, { key: 'empty', label: 'Empty' }];
  const base = {
    items, lanes, getKey: (i) => i.id, getStart: (i) => i.s, getEnd: (i) => i.e, getTitle: (i) => i.t,
    groupBy: (i) => i.lane, today: '2026-11-28', from: '2026-11-20', to: '2026-12-08', dayWidth: 10,
  };
  const render = (props = {}) => renderToStaticMarkup(h(TimelineView, { ...base, ...props }));
  const row = (html, id) => html.match(new RegExp(`<li class="tenon-timeline__row" data-item="${id}">(.*?)</li>`))?.[1] ?? '';

  describe('the date arithmetic', () => {
    it('counts whole days, across a clock change too', () => {
      assert.equal(daysBetween('2026-11-20', '2026-12-08'), 18);
      assert.equal(daysBetween('2026-03-28', '2026-03-30'), 2);
      assert.equal(daysBetween('2026-10-24', '2026-10-26'), 2);
      assert.equal(daysBetween('2026-12-08', '2026-11-20'), -18);
    });

    it('numbers weeks the ISO way', () => {
      assert.equal(isoWeek('2026-11-28'), 48);
      assert.equal(isoWeek('2026-12-28'), 53, '2026 starts on a Thursday, so it has 53 weeks');
      assert.equal(isoWeek('2027-01-01'), 53, 'a Friday still in the last week of 2026');
      assert.equal(isoWeek('2027-01-04'), 1);
      assert.equal(isoWeek('2026-01-01'), 1);
    });

    it('pads the items\' dates and today, and holds to the fewest days', () => {
      const s = timelineScale({ dates: ['2026-11-10', '2026-11-20'], today: '2026-11-18' });
      assert.equal(s.start, '2026-11-07');
      assert.equal(s.days, 56);
      assert.equal(s.end, '2027-01-01');
      assert.equal(s.today, 11.5, 'the middle of today\'s column');
      const long = timelineScale({ dates: ['2026-09-01', '2026-12-31'], today: '2026-11-18' });
      assert.deepEqual([long.start, long.end, long.days], ['2026-08-29', '2027-01-04', 129]);
      const early = timelineScale({ dates: ['2026-12-20'], today: '2026-11-18', minDays: 7 });
      assert.deepEqual([early.start, early.end], ['2026-11-15', '2026-12-24'], 'today is always in the default range');
    });

    it('marks month starts, Mondays and weekends inside the range', () => {
      const s = timelineScale({ dates: ['2026-11-10', '2026-11-20'], today: '2026-11-18' });
      assert.deepEqual(s.months, [{ offset: 24, label: 'Dec 2026' }, { offset: 55, label: 'Jan 2027' }]);
      assert.deepEqual(s.weeks[0], { offset: 2, n: 46 });
      assert.ok(s.weeks.every((w, i) => i === 0 || w.offset - s.weeks[i - 1].offset === 7));
      assert.deepEqual(s.weekends[0], { offset: 0, days: 2 }, '7 Nov 2026 is a Saturday');
      assert.equal(s.weekends.at(-1).offset, 49);
    });

    it('takes a fixed range, and has no today when today is outside it', () => {
      const s = timelineScale({ today: '2026-11-28', from: '2026-11-20', to: '2026-12-08' });
      assert.deepEqual([s.days, s.today], [19, 8.5]);
      assert.equal(timelineScale({ today: '2026-12-20', from: '2026-11-20', to: '2026-12-08' }).today, null);
      assert.deepEqual(timelineScale({ today: '2026-11-28', from: '2026-11-20', to: '2026-11-20' }).days, 1);
    });

    it('places a bar, the two diamonds and nothing', () => {
      const s = { start: '2026-11-20', days: 19 };
      assert.deepEqual(timelineMark('2026-11-22', '2026-11-25', s), { kind: 'bar', offset: 2, span: 4, clippedStart: false, clippedEnd: false });
      assert.deepEqual(timelineMark('2026-11-25', '2026-11-22', s), { kind: 'bar', offset: 2, span: 4, clippedStart: false, clippedEnd: false }, 'the wrong way round');
      assert.deepEqual(timelineMark('2026-11-19', '2026-12-10', s), { kind: 'bar', offset: 0, span: 19, clippedStart: true, clippedEnd: true });
      assert.deepEqual(timelineMark('', '2026-11-28', s), { kind: 'end', offset: 8, span: 1, clippedStart: false, clippedEnd: false });
      assert.deepEqual(timelineMark('2026-11-28', '', s), { kind: 'start', offset: 8, span: 1, clippedStart: false, clippedEnd: false });
      assert.equal(timelineMark('', '', s), null);
      assert.equal(timelineMark('', '2026-12-09', s), null);
      assert.equal(timelineMark('2026-10-01', '2026-10-05', s), null);
    });
  });

  it('renders without a hook, so a second copy of React in a linked app cannot break it', () => {
    const tree = TimelineView({ ...base });
    assert.match(renderToStaticMarkup(tree), /tenon-timeline__lane/);
  });

  it('draws a lane per group in the order given, the rest after, with counts and colours', () => {
    const html = render();
    const drawn = [...html.matchAll(/<details class="tenon-timeline__lane" data-lane="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(drawn, ['kitchen', 'roof', 'odd'], 'an empty named lane is left off');
    assert.match(html, /<span class="tenon-timeline__dot tenon-timeline__chart-2" aria-hidden="true"><\/span><h2 class="tenon-timeline__lane-title">Kitchen<span class="tenon-timeline__count">2<\/span><\/h2>/);
    assert.match(html, /tenon-timeline__dot tenon-timeline__chart-2"[\s\S]*tenon-timeline__dot tenon-timeline__chart-2"[\s\S]*tenon-timeline__dot tenon-timeline__chart-3"/, 'unset colours follow the lane\'s place');
    assert.deepEqual([...render({ showEmptyLanes: true }).matchAll(/data-lane="([^"]+)"/g)].map((m) => m[1]), ['kitchen', 'roof', 'empty', 'odd']);
  });

  it('places bars and diamonds by date, in pixels', () => {
    const html = render();
    assert.match(row(html, 'a'), /<span class="tenon-timeline__mark tenon-timeline__mark--bar tenon-timeline__chart-2" style="left:30px;width:50px" data-start="2026-11-23" data-end="2026-11-27" title="Scaffold: 23 Nov 2026 to 27 Nov 2026"><\/span>/);
    assert.match(row(html, 'b'), /tenon-timeline__mark--end[^"]*" style="left:80px;width:10px" data-end="2026-11-28"/, 'a date and time is read as its day');
    assert.match(row(html, 'c'), /tenon-timeline__mark--start[^"]*" style="left:110px;width:10px"/);
    assert.match(row(html, 'e'), /tenon-timeline__mark--bar tenon-timeline__mark--clipped-start tenon-timeline__mark--clipped-end[^"]*" style="left:0px;width:190px"/);
    assert.doesNotMatch(row(html, 'd'), /tenon-timeline__mark/, 'no dates, an empty track');
    assert.match(row(html, 'd'), /<span class="tenon-timeline__dates">No dates<\/span>/);
    assert.match(row(html, 'b'), /<span class="tenon-timeline__dates">Ends 28 Nov 2026<\/span>/);
    assert.match(html, /<div class="tenon-timeline__track" style="width:190px">/);
  });

  it('draws today\'s line and label, and none when today is out of range', () => {
    const html = render();
    assert.match(html, /<span class="tenon-timeline__today" style="left:85px" data-day="2026-11-28"><\/span>/);
    assert.match(html, /<span class="tenon-timeline__today-label" style="left:85px">Today<\/span>/);
    assert.doesNotMatch(render({ today: '2027-02-01' }), /tenon-timeline__today/);
  });

  it('draws the scale: weeks, week lines and weekends', () => {
    const html = render();
    assert.deepEqual([...html.matchAll(/tenon-timeline__week" style="left:(\d+)px">W(\d+)/g)].map((m) => `${m[1]}:${m[2]}`), ['30:48', '100:49', '170:50']);
    assert.equal([...html.matchAll(/tenon-timeline__weekline"/g)].length, 3);
    assert.match(html, /<span class="tenon-timeline__weekend" style="left:10px;width:20px"><\/span>/, '21 and 22 Nov');
    assert.match(html, /<span class="tenon-timeline__month" style="left:110px">Dec 2026<\/span>/);
  });

  it('folds the lanes it is told to, and leaves the rest open', () => {
    const html = render({ collapsed: ['roof'] });
    assert.match(html, /<details class="tenon-timeline__lane" data-lane="roof">/);
    assert.match(html, /<details class="tenon-timeline__lane" data-lane="kitchen" open="">/);
    assert.match(html, /<details class="tenon-timeline__lane" data-lane="roof"><summary class="tenon-timeline__row tenon-timeline__row--lane">/, 'the head is the summary, so the browser folds it');
  });

  it('makes the label a button with onOpen, and hands over to renderLabel', () => {
    assert.match(row(render({ onOpen: () => {} }), 'a'), /<button type="button" class="tenon-timeline__title tenon-timeline__title--button">Scaffold<\/button>/);
    assert.match(row(render(), 'a'), /<span class="tenon-timeline__title">Scaffold<\/span>/);
    assert.match(row(render({ renderLabel: (i, c) => h('i', null, `${i.id}:${c.lane}:${c.start}:${c.end}`) }), 'b'), /<i>b:roof::2026-11-28<\/i>/);
  });

  it('colours one item over its lane, and draws no lanes without groupBy', () => {
    assert.match(row(render({ getChart: (i) => (i.id === 'a' ? 7 : null) }), 'a'), /tenon-timeline__chart-7/);
    const flat = render({ groupBy: undefined });
    assert.doesNotMatch(flat, /<details/);
    assert.match(flat, /^<div class="tenon-timeline tenon-timeline--flat">/);
    assert.equal([...flat.matchAll(/data-item=/g)].length, 5);
  });

  it('scrolls in a named, focusable region, and says it is empty when it is', () => {
    assert.match(render(), /<div class="tenon-timeline__scroll" role="region" aria-label="Timeline" tabindex="0">/);
    assert.equal(render({ items: [], empty: 'No jobs.' }), '<div class="tenon-timeline"><p class="tenon-timeline__empty">No jobs.</p></div>');
  });

  it('writes nothing: no drag, no date change, no input', () => {
    const html = render({ onOpen: () => {} });
    assert.doesNotMatch(html, /draggable|<input|contenteditable/);
  });

  describe('dragging', () => {
    /* The markup 1228fe3 drew for these props, before the drag existed.
       Without onChangeDates, or locked, it has to stay exactly this. A
       change to the read-only drawing changes it on purpose; update it then. */
    const READ_ONLY = 'f55945de604f61024ee9da479329d8d760919688b85380ccac64aa41d2583e65';
    const sha = (html) => createHash('sha256').update(html).digest('hex');

    it('leaves the read-only markup byte for byte as it was, without a callback or when locked', () => {
      assert.equal(sha(render({ collapsed: ['roof'] })), READ_ONLY);
      assert.equal(sha(render({ collapsed: ['roof'], onChangeDates: () => {}, locked: true })), READ_ONLY);
    });

    it('moves both dates by whole days, adding none', () => {
      assert.deepEqual(moveDates({ start: '2026-11-23', end: '2026-11-27' }, 'move', 7), { start: '2026-11-30', end: '2026-12-04' });
      assert.deepEqual(moveDates({ start: '', end: '2026-12-30' }, 'move', 3), { start: '', end: '2027-01-02' });
      assert.deepEqual(moveDates({ start: '2026-11-27', end: '2026-11-23' }, 'move', 0), { start: '2026-11-23', end: '2026-11-27' }, 'the wrong way round, put right');
    });

    it('moves one end, and stops it on the other rather than past it', () => {
      const bar = { start: '2026-11-23', end: '2026-11-27' };
      assert.deepEqual(moveDates(bar, 'start', -2), { start: '2026-11-21', end: '2026-11-27' });
      assert.deepEqual(moveDates(bar, 'start', 9), { start: '2026-11-27', end: '2026-11-27' });
      assert.deepEqual(moveDates(bar, 'end', 3), { start: '2026-11-23', end: '2026-11-30' });
      assert.deepEqual(moveDates(bar, 'end', -9), { start: '2026-11-23', end: '2026-11-23' });
    });

    it('draws out the date a diamond lacks from its day', () => {
      assert.deepEqual(moveDates({ start: '', end: '2026-11-28' }, 'start', -3), { start: '2026-11-25', end: '2026-11-28' });
      assert.deepEqual(moveDates({ start: '', end: '2026-11-28' }, 'start', 2), { start: '2026-11-28', end: '2026-11-28' });
      assert.deepEqual(moveDates({ start: '2026-12-01', end: '' }, 'end', 4), { start: '2026-12-01', end: '2026-12-05' });
      assert.deepEqual(moveDates({ start: '', end: '' }, 'end', 4), { start: '', end: '' });
    });

    it('makes each mark a focusable control with a handle on every end it can reach', () => {
      const html = render({ onChangeDates: () => {} });
      assert.match(row(html, 'a'), /tenon-timeline__mark--editable" style="left:30px;width:50px" data-start="2026-11-23" data-end="2026-11-27" title="Scaffold: 23 Nov 2026 to 27 Nov 2026" tabindex="0" role="button" aria-label="Scaffold: 23 Nov 2026 to 27 Nov 2026"><span class="tenon-timeline__handle tenon-timeline__handle--start" data-drag="start"><\/span><span class="tenon-timeline__handle tenon-timeline__handle--end" data-drag="end"><\/span><\/span>/);
      assert.match(row(html, 'b'), /data-drag="start"[\s\S]*data-drag="end"/, 'a diamond has both');
      assert.doesNotMatch(row(html, 'e'), /tenon-timeline__handle/, 'a bar cut at both edges has neither');
      assert.doesNotMatch(row(html, 'd'), /tabindex/, 'nothing to drag on an undated row');
      assert.match(html, /^<div class="tenon-timeline"><p class="tenon-timeline__hint">[^<]*arrow keys[^<]*<\/p><div class="tenon-timeline__live" aria-live="polite"><\/div>/);
    });

    /* No DOM in node, so a small stand-in for the few parts the drag
       touches, and the handlers read straight off the element tree, which
       a component with no hooks can hand over by being called. */
    const fake = () => {
      const el = {
        className: '', hidden: false, style: {}, attrs: {}, textContent: '', children: [], parentElement: null, dataset: {},
        classList: { set: new Set(), add(c) { this.set.add(c); }, remove(c) { this.set.delete(c); }, contains(c) { return this.set.has(c); } },
        setAttribute(k, v) { this.attrs[k] = v; },
        appendChild(c) { this.children.push(c); c.parentElement = this; return c; },
        remove() { if (this.parentElement) this.parentElement.children = this.parentElement.children.filter((x) => x !== this); this.parentElement = null; },
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }),
        setPointerCapture() {},
        closest: () => null,
        querySelector: () => null,
      };
      return el;
    };
    const find = (node, test) => {
      if (!node || typeof node !== 'object') return null;
      if (Array.isArray(node)) { for (const n of node) { const f = find(n, test); if (f) return f; } return null; }
      if (!node.props) return null;
      return test(node.props) ? node.props : find(node.props.children, test);
    };
    const setup = (id, props = {}) => {
      const calls = [];
      const tree = TimelineView({ ...base, onChangeDates: (item, change) => calls.push([item.id, change]), ...props });
      const li = find(tree, (p) => p['data-item'] === id);
      const handlers = find(li.children, (p) => typeof p.className === 'string' && p.className.includes('tenon-timeline__mark--editable'));
      const root = fake(); const live = fake(); const track = fake(); const mark = fake();
      root.querySelector = (sel) => (sel === '.tenon-timeline__live' ? live : null);
      mark.closest = (sel) => (sel === '.tenon-timeline' ? root : null);
      track.appendChild(mark);
      const watchers = [];
      globalThis.window = new EventTarget();
      globalThis.document = { createElement: fake };
      globalThis.MutationObserver = class { constructor(cb) { watchers.push(cb); } observe() {} disconnect() {} };
      const on = (target, drag) => ({ closest: (sel) => (sel === '[data-drag]' && drag ? { dataset: { drag } } : null) });
      const down = ({ x = 100, y = 50, drag, type = 'mouse' } = {}) => handlers.onPointerDown({
        button: 0, isPrimary: true, currentTarget: mark, target: on(mark, drag), pointerId: 1, clientX: x, clientY: y, pointerType: type,
      });
      const fire = (type, extra) => window.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { pointerId: 1, clientY: 50, ...extra }));
      const key = (k, mods = {}) => handlers.onKeyDown({ key: k, shiftKey: false, altKey: false, currentTarget: mark, preventDefault() {}, stopPropagation() {}, ...mods });
      return { calls, handlers, mark, track, live, root, watchers, down, fire, key };
    };
    const cleanup = () => { delete globalThis.window; delete globalThis.document; delete globalThis.MutationObserver; };

    it('snaps a pointer drag to whole days and reports it once, on release', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('a');
        t.down();
        t.fire('pointermove', { clientX: 112 });
        t.fire('pointermove', { clientX: 123 });
        assert.equal(t.calls.length, 0, 'nothing while the pointer is down');
        const ghost = t.track.children[1];
        assert.match(ghost.className, /tenon-timeline__mark--ghost/);
        assert.deepEqual([ghost.style.left, ghost.style.width], ['50px', '50px'], '2.3 days rounds to 2');
        assert.ok(t.mark.classList.contains('tenon-timeline__mark--lifted'));
        assert.equal(t.root.children[0].textContent, '25 Nov to 29 Nov');
        t.fire('pointerup', { clientX: 123 });
        assert.deepEqual(t.calls, [['a', { start: '2026-11-25', end: '2026-11-29', previous: { start: '2026-11-23', end: '2026-11-27' }, via: 'pointer' }]]);
        assert.equal(t.root.children.length, 0, 'the label goes on release');
        assert.equal(t.track.children.length, 2, 'the ghost waits for the redraw');
        t.watchers[0]();
        assert.equal(t.track.children.length, 1);
        assert.ok(!t.mark.classList.contains('tenon-timeline__mark--lifted'));
        t.fire('pointerup', { clientX: 200 });
        assert.equal(t.calls.length, 1, 'its listeners are gone');
      } finally { cleanup(); mock.timers.reset(); }
    });

    it('resizes from a handle without passing the other end, and draws out a diamond', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('a');
        t.down({ drag: 'end' });
        t.fire('pointermove', { clientX: 20 });
        t.fire('pointerup', { clientX: 20 });
        assert.deepEqual(t.calls[0][1].start, '2026-11-23');
        assert.deepEqual(t.calls[0][1].end, '2026-11-23', 'stopped on the start');
        const d = setup('b');
        d.down({ drag: 'start' });
        d.fire('pointermove', { clientX: 70 });
        d.fire('pointerup', { clientX: 70 });
        assert.deepEqual(d.calls[0][1], { start: '2026-11-25', end: '2026-11-28', previous: { start: null, end: '2026-11-28' }, via: 'pointer' });
        const m = setup('b');
        m.down();
        m.fire('pointermove', { clientX: 120 });
        m.fire('pointerup', { clientX: 120 });
        assert.deepEqual([m.calls[0][1].start, m.calls[0][1].end], [null, '2026-11-30'], 'moving a diamond adds no date');
      } finally { cleanup(); mock.timers.reset(); }
    });

    it('moves a bar cut at the range\'s edges by its real dates', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('e');
        t.down();
        t.fire('pointermove', { clientX: 110 });
        t.fire('pointerup', { clientX: 110 });
        assert.deepEqual([t.calls[0][1].start, t.calls[0][1].end], ['2026-11-11', '2027-01-01']);
      } finally { cleanup(); mock.timers.reset(); }
    });

    it('reports nothing for a press that barely moved, an Escape or a cancelled pointer', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('a');
        t.down(); t.fire('pointermove', { clientX: 102 }); t.fire('pointerup', { clientX: 102 });
        assert.equal(t.track.children.length, 1, 'no ghost for a press');
        t.down(); t.fire('pointermove', { clientX: 150 }); window.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' })); t.fire('pointerup', { clientX: 150 });
        t.down(); t.fire('pointermove', { clientX: 150 }); t.fire('pointercancel', {});
        assert.equal(t.calls.length, 0);
        assert.equal(t.track.children.length, 1, 'the ghost is gone');
        assert.ok(!t.mark.classList.contains('tenon-timeline__mark--lifted'));
      } finally { cleanup(); mock.timers.reset(); }
    });

    it('lets a finger scroll unless it holds still first', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('a');
        /* dispatchEvent answers false when a listener cancelled the event. */
        const scrolls = () => window.dispatchEvent(new Event('touchmove', { cancelable: true }));
        t.down({ type: 'touch' });
        t.fire('pointermove', { clientX: 130 });
        mock.timers.tick(500);
        assert.equal(scrolls(), true, 'nothing stops the scroll');
        t.fire('pointerup', { clientX: 130 });
        assert.equal(t.calls.length, 0, 'a swipe is a scroll');
        t.down({ type: 'touch' });
        mock.timers.tick(399);
        assert.equal(t.track.children.length, 1, 'not armed yet');
        mock.timers.tick(1);
        assert.equal(t.track.children.length, 2, 'armed: the ghost shows');
        assert.equal(scrolls(), false, 'once armed, the scroll is stopped');
        t.fire('pointermove', { clientX: 120 });
        t.fire('pointerup', { clientX: 120 });
        assert.deepEqual([t.calls[0][1].start, t.calls[0][1].end], ['2026-11-25', '2026-11-29']);
        assert.equal(scrolls(), true, 'and lets go of the scroll after');
      } finally { cleanup(); mock.timers.reset(); }
    });

    it('moves and resizes from the keyboard, and reports only on Enter', () => {
      mock.timers.enable({ apis: ['setTimeout'] });
      try {
        const t = setup('a');
        t.key('ArrowRight'); t.key('ArrowRight');
        t.key('ArrowRight', { shiftKey: true });
        t.key('ArrowLeft', { altKey: true });
        assert.equal(t.calls.length, 0);
        assert.equal(t.live.textContent, 'Scaffold: 24 Nov 2026 to 30 Nov 2026. Enter to keep, Escape to undo.');
        t.key('Enter');
        assert.deepEqual(t.calls, [['a', { start: '2026-11-24', end: '2026-11-30', previous: { start: '2026-11-23', end: '2026-11-27' }, via: 'keyboard' }]]);
        t.key('ArrowLeft'); t.key('Escape');
        assert.match(t.live.textContent, /put back, 23 Nov 2026 to 27 Nov 2026/);
        t.key('ArrowLeft'); t.handlers.onBlur({ currentTarget: t.mark });
        t.key('Enter');
        assert.equal(t.calls.length, 1, 'Escape and leaving the mark both put it back');
      } finally { cleanup(); mock.timers.reset(); }
    });
  });
});

/* The rules inside every "below 640px" block of the minified CSS, as
   [selectors, body] pairs, so a test can ask whether a selector gets a
   declaration on a phone without caring how the minifier merged them. */
const narrowRules = (() => {
  const out = [];
  let at = 0;
  for (;;) {
    at = css.indexOf('@media (width<=639px){', at);
    if (at < 0) break;
    let i = css.indexOf('{', at) + 1, depth = 1;
    const start = i;
    while (depth && i < css.length) { if (css[i] === '{') depth++; else if (css[i] === '}') depth--; i++; }
    for (const m of css.slice(start, i - 1).matchAll(/([^{}]+)\{([^{}]*)\}/g)) out.push([m[1].split(','), m[2]]);
    at = i;
  }
  return out;
})();
const narrowRule = (selector, decl) => narrowRules.some(([sels, body]) => sels.includes(selector) && body.split(';').includes(decl));

describe('FilterBar', async () => {
  const { FilterBar } = await import('../dist/tenon-react.js');
  const bar = (props) => renderToStaticMarkup(h(FilterBar, { 'aria-label': 'Filter tasks', ...props }));
  const rule = (sel) => css.match(new RegExp(`${sel.replace(/[.]/g, '\\.')}\\s*\\{([^}]*)\\}`))?.[1] ?? '';

  it('is a named search landmark with the three slots in order', () => {
    const html = bar({ left: h('i', { id: 'l' }), center: h('i', { id: 'c' }), right: h('i', { id: 'r' }) });
    assert.equal(html,
      '<div role="search" aria-label="Filter tasks" class="tenon-filter-bar">'
      + '<div class="tenon-filter-bar__left"><i id="l"></i></div>'
      + '<div class="tenon-filter-bar__center"><i id="c"></i></div>'
      + '<div class="tenon-filter-bar__right"><i id="r"></i></div></div>');
  });

  it('draws no center or right box when nothing goes in them', () => {
    const html = bar({ left: 'x' });
    assert.doesNotMatch(html, /__center|__right/);
  });

  it('sets the sticky offset from top, a number as pixels and a string as written', () => {
    assert.match(bar({ top: 57 }), /style="top:57px"/);
    assert.match(bar({ top: 'var(--header-h, 57px)' }), /style="top:var\(--header-h, 57px\)"/);
    assert.match(bar({ top: 0 }), /style="top:0px"/);
    assert.doesNotMatch(bar({}), /style=/, 'unset leaves the default in the CSS');
  });

  it('sticks under AppHeader by default and can be turned off', () => {
    const r = rule('.tenon-filter-bar');
    assert.match(r, /position:\s*sticky/);
    assert.match(r, /top:\s*var\(--tenon-app-header-height,\s*0px\)/);
    assert.match(r, /background:\s*var\(--tenon-background-/, 'opaque, so the page passes under it');
    assert.match(bar({ sticky: false }), /class="tenon-filter-bar tenon-filter-bar--static"/);
    assert.match(rule('.tenon-filter-bar--static'), /position:\s*static/);
  });

  it('shows Clear all with the count only while a filter is on and the app can clear', () => {
    assert.doesNotMatch(bar({ activeCount: 0, onClearAll: () => {} }), /Clear all/);
    assert.doesNotMatch(bar({ activeCount: 2 }), /Clear all/, 'nothing to call, so no control');
    const html = bar({ activeCount: 2, onClearAll: () => {}, right: h('i', { id: 'r' }) });
    assert.match(html, /<div class="tenon-filter-bar__right"><button type="button" class="tenon-button tenon-button--ghost tenon-button--md tenon-filter-bar__clear" aria-label="Clear all, 2 filters on">Clear all<span class="tenon-badge tenon-badge--neutral" aria-hidden="true">2<\/span><\/button><i id="r"><\/i><\/div>/);
    assert.match(bar({ activeCount: 1, onClearAll: () => {} }), /aria-label="Clear all, 1 filter on"/);
  });

  it('reads tokens only', () => {
    const own = css.match(/[^{}]*tenon-filter-bar[^{}]*\{[^}]*\}/g) ?? [];
    assert.ok(own.length > 3, 'found the bar\'s rules');
    for (const r of own) assert.doesNotMatch(r, /#[0-9a-f]{3,8}\b|rgba?\(/i, r);
  });
});

describe('OwnerFilter', async () => {
  const { OwnerFilter } = await import('../dist/tenon-react.js');
  const owners = [
    { key: 'me@x', label: 'Tiago P.', initial: 'TP', count: 3 },
    { key: 'j@x', label: 'Jerome D.', count: 2 },
  ];
  const render = (props) => renderToStaticMarkup(h(OwnerFilter, { owners, value: '', onChange: () => {}, ...props }));
  const labels = (html) => [...html.matchAll(/data-value="([^"]*)"/g)].map((m) => m[1]);

  it('is segmented for a few choices, named Owner by default', () => {
    const html = render({});
    assert.match(html, /^<div role="radiogroup" class="tenon-segmented tenon-owner-filter" aria-label="Owner">/);
    assert.deepEqual(labels(html), ['', 'me@x', 'j@x']);
  });

  it('puts Me second, with their face, and does not list them again by name', () => {
    const html = render({ me: 'me@x' });
    assert.deepEqual(labels(html), ['', 'me@x', 'j@x']);
    assert.match(html, /data-value="me@x"[^>]*><span class="tenon-owner-filter__choice"><span class="tenon-owner-filter__face tenon-owner-filter__face--initial" aria-hidden="true">TP<\/span><span>Me<\/span><span class="tenon-owner-filter__count">3<\/span><\/span>/);
    assert.doesNotMatch(html, /Tiago P\./);
  });

  it('lists no Me when the signed-in person owns nothing here', () => {
    assert.doesNotMatch(render({ me: 'other@x' }), />Me</);
  });

  it('ends with Unassigned when asked, a number being its count', () => {
    const html = render({ unassigned: 4, total: 9 });
    assert.deepEqual(labels(html), ['', 'me@x', 'j@x', 'none']);
    assert.match(html, /<span>Everyone<\/span><span class="tenon-owner-filter__count">9<\/span>/);
    assert.match(html, /<span>Unassigned<\/span><span class="tenon-owner-filter__count">4<\/span>/);
    assert.match(render({ unassigned: true, unassignedValue: '-', unassignedLabel: 'Nobody' }), /data-value="-"[^>]*><span class="tenon-owner-filter__choice"><span>Nobody<\/span><\/span>/);
  });

  it('folds into a dropdown past segmentedMax, with counts in the words', () => {
    const many = [...owners, { key: 'a@x', label: 'Ana S.' }, { key: 'v@x', label: 'Vasco P.' }];
    const html = render({ owners: many, value: 'j@x' });
    assert.match(html, /^<div class="tenon-dropdown tenon-owner-filter tenon-owner-filter--dropdown">/);
    assert.match(html, /aria-label="Owner"[^>]*><span>Jerome D\. 2<\/span><\/button>/);
    assert.match(render({ form: 'dropdown' }), /tenon-dropdown/);
    assert.match(render({ owners: many, form: 'segmented' }), /role="radiogroup"/);
    assert.match(render({ owners: many.slice(0, 3), segmentedMax: 3 }), /tenon-dropdown/, 'four choices against a max of three');
  });

  it('still lists a value no choice matches, picked, so the narrowing shows', () => {
    const html = render({ value: 'gone@x' });
    assert.deepEqual(labels(html), ['', 'me@x', 'j@x', 'gone@x']);
    assert.match(html, /aria-checked="true" data-value="gone@x"/);
    assert.match(render({ value: 'none' }), /data-value="none"[^>]*><span class="tenon-owner-filter__choice"><span>Unassigned<\/span>/);
  });

  it('draws an avatar in place of the initial', () => {
    const html = render({ owners: [{ key: 'a', label: 'A', avatar: h('img', { src: 'a.png', alt: '' }), initial: 'A' }] });
    assert.match(html, /<span class="tenon-owner-filter__face" aria-hidden="true"><img src="a.png" alt=""\/><\/span><span>A<\/span>/);
  });
});

describe('FilterSearch', async () => {
  const { FilterSearch, FilterBar } = await import('../dist/tenon-react.js');
  const render = (props) => renderToStaticMarkup(h(FilterSearch, { 'aria-label': 'Search tasks', value: '', onChange: () => {}, ...props }));

  it('is a small search Input with a magnifier, and the phone\'s two buttons', () => {
    const html = render({ placeholder: 'Search tasks…' });
    assert.match(html, /^<div class="tenon-filter-search"><span class="tenon-filter-search__field"><svg class="tenon-filter-search__icon"[^>]*aria-hidden="true"/);
    assert.match(html, /<input type="search" class="tenon-input tenon-input--sm tenon-filter-search__input" aria-label="Search tasks" placeholder="Search tasks…" value=""\/>/);
    assert.match(html, /<button type="button" class="tenon-button tenon-button--secondary tenon-button--md tenon-button--icon-only tenon-filter-search__open" aria-label="Search tasks">/);
    assert.match(html, /<button type="button" class="tenon-button tenon-button--ghost tenon-button--md tenon-filter-search__cancel">Cancel<\/button><\/div>$/);
  });

  it('says what it is searching for while folded', () => {
    const html = render({ value: 'shed' });
    assert.match(html, /class="tenon-filter-search tenon-filter-search--active"/);
    assert.match(html, /aria-label="Search tasks, searching for shed"/);
  });

  it('folds to the magnifier below 640px, and unfolds on data-open', () => {
    assert.ok(narrowRule('.tenon-filter-search:not([data-open]) .tenon-filter-search__field', 'display:none'));
    assert.ok(narrowRule('.tenon-filter-search:not([data-open]) .tenon-filter-search__open', 'display:inline-flex'));
    assert.ok(narrowRule('.tenon-filter-search[data-open] .tenon-filter-search__cancel', 'display:inline-flex'));
    assert.ok(narrowRule('.tenon-filter-search .tenon-filter-search__open', 'height:calc(var(--tenon-dimension-500) + var(--tenon-dimension-050))'), '44px on a phone');
    assert.match(css, /\.tenon-filter-search \.tenon-filter-search__open,\.tenon-filter-search \.tenon-filter-search__cancel\{display:none\}/, 'both hidden at desktop width');
  });

  /* No hooks, so the function can be called and its handlers driven against a fake root. */
  it('opens from the magnifier, and Cancel or Escape empties and folds it', () => {
    const calls = [];
    const tree = FilterSearch({ 'aria-label': 'Search', value: 'x', onChange: (v) => calls.push(v) });
    const kids = tree.props.children;
    const input = kids[0].props.children[1].props;
    const open = kids[1].props;
    const cancel = kids[2].props;
    const attrs = new Set();
    let focused = null;
    const field = { focus() { focused = 'input'; } };
    const opener = { focus() { focused = 'open'; } };
    const root = {
      setAttribute: (k) => attrs.add(k), removeAttribute: (k) => attrs.delete(k), hasAttribute: (k) => attrs.has(k),
      querySelector: (sel) => (sel === 'input' ? field : sel === '.tenon-filter-search__open' ? opener : null),
    };
    const at = { closest: (sel) => (sel === '.tenon-filter-search' ? root : null) };
    open.onClick({ currentTarget: at });
    assert.ok(attrs.has('data-open'));
    assert.equal(focused, 'input');
    cancel.onClick({ currentTarget: at });
    assert.deepEqual(calls, ['']);
    assert.ok(!attrs.has('data-open'));
    assert.equal(focused, 'open');
    let prevented = false;
    input.onKeyDown({ key: 'Escape', currentTarget: at, preventDefault() { prevented = true; } });
    assert.equal(prevented, false, 'Escape on a folded or desktop field is the browser\'s');
    open.onClick({ currentTarget: at });
    input.onKeyDown({ key: 'Escape', currentTarget: at, preventDefault() { prevented = true; } });
    assert.ok(prevented);
    assert.deepEqual(calls, ['', '']);
    assert.ok(!attrs.has('data-open'));
  });

  it('sits first in the bar\'s right slot, after Clear all', () => {
    const html = renderToStaticMarkup(h(FilterBar, {
      'aria-label': 'Filter', search: h('i', { id: 's' }), right: h('i', { id: 'r' }), activeCount: 1, onClearAll: () => {},
    }));
    assert.match(html, /<div class="tenon-filter-bar__right"><button[^>]*tenon-filter-bar__clear[^>]*>.*?<\/button><div class="tenon-filter-bar__search"><i id="s"><\/i><\/div><i id="r"><\/i><\/div>/);
    assert.match(renderToStaticMarkup(h(FilterBar, { 'aria-label': 'F', search: h('i') })), /tenon-filter-bar__right/, 'search alone opens the right slot');
  });
});

describe('FilterBar on a phone', async () => {
  const { FilterBar, BottomSheet } = await import('../dist/tenon-react.js');
  const bar = (props) => renderToStaticMarkup(h(FilterBar, { 'aria-label': 'Filter tasks', ...props }));

  it('draws no phone pieces and no collapse class without something to collapse to', () => {
    const html = bar({ left: 'l', right: 'r' });
    assert.doesNotMatch(html, /--collapses|narrow-|sheet-button/);
  });

  it('adds the phone pieces after the slots, in the page at every width', () => {
    const html = bar({
      left: h('i', { id: 'l' }), search: h('i', { id: 's' }), right: h('i', { id: 'r' }),
      narrowStart: h('i', { id: 'ns' }), sheet: h('i', { id: 'sh' }), narrowEnd: h('i', { id: 'ne' }), activeCount: 2, onClearAll: () => {},
    });
    assert.match(html, /^<div role="search" aria-label="Filter tasks" class="tenon-filter-bar tenon-filter-bar--collapses">/);
    const tail = html.slice(html.indexOf('tenon-filter-bar__narrow-start') - 12);
    assert.equal(tail,
      '<div class="tenon-filter-bar__narrow-start"><i id="ns"></i></div>'
      + '<button type="button" class="tenon-button tenon-button--secondary tenon-button--md tenon-filter-bar__sheet-button" aria-haspopup="dialog" aria-label="Filters, 2 filters on">Filters<span class="tenon-badge tenon-badge--accent" aria-hidden="true">2</span></button>'
      + '<div class="tenon-filter-bar__narrow-end"><i id="ne"></i></div></div>');
    assert.doesNotMatch(html, /id="sh"/, 'the sheet is shut until the button opens it');
  });

  it('names the Filters button plainly with nothing on, and takes other words', () => {
    const html = bar({ sheet: 'x', sheetLabel: 'Options' });
    assert.match(html, /aria-label="Options">Options<\/button>/);
  });

  it('collapses below 640px: slots put away, the phone row in its order', () => {
    const c = '.tenon-filter-bar--collapses';
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__left`, 'display:none'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__center`, 'display:none'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__right>:not(.tenon-filter-bar__search)`, 'display:none'), 'all of the right end but search');
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__narrow-start`, 'display:flex'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__narrow-start`, 'order:1'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__sheet-button`, 'display:inline-flex'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__sheet-button`, 'order:2'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__right`, 'order:3'));
    assert.ok(narrowRule(`${c}>.tenon-filter-bar__narrow-end`, 'order:4'));
    assert.ok(narrowRule(`${c}`, 'flex-wrap:nowrap'));
    assert.ok(narrowRule(`${c}:has(.tenon-filter-search[data-open])>:not(.tenon-filter-bar__right)`, 'display:none'), 'an open search takes the row');
  });

  it('hides the phone pieces at desktop width', () => {
    assert.match(css, /\.tenon-filter-bar__narrow-start,\.tenon-filter-bar__narrow-end,\.tenon-filter-bar>\.tenon-filter-bar__sheet-button\{display:none\}/);
  });

  it('docks BottomSheet to the bottom edge, full width, rounded at the top', () => {
    assert.match(css, /\.tenon-modal:has\(>\.tenon-bottom-sheet\)\{[^}]*align-items:flex-end/);
    const box = css.match(/\.tenon-modal__box\.tenon-bottom-sheet\{([^}]*)\}/)?.[1] ?? '';
    assert.match(box, /--tenon-modal-width:100%/);
    assert.match(box, /border-radius:var\(--tenon-radius-xl\) var\(--tenon-radius-xl\) 0 0/);
    assert.match(box, /animation-name:tenon-bottom-sheet-in/);
    assert.equal(renderToStaticMarkup(h(BottomSheet, { open: false, onClose: () => {}, title: 'T' }, 'x')), '', 'shut, it draws nothing');
  });

  /* The swipe handlers read and write the element alone, so they can be driven with a fake. */
  it('closes on a swipe down of more than 60px, unless the body was scrolled', () => {
    const tree = BottomSheet({ open: true, onClose: () => closed++, title: 'T', children: 'x' });
    const inner = tree.props.children.props;
    let closed = 0;
    const swipe = (scrollTop, from, to) => {
      const el = { dataset: {}, parentElement: { scrollTop } };
      inner.onTouchStart({ currentTarget: el, touches: [{ clientY: from }] });
      inner.onTouchMove({ currentTarget: el, touches: [{ clientY: to }] });
      inner.onTouchEnd({ currentTarget: el });
    };
    swipe(0, 100, 150);
    assert.equal(closed, 0, '50px is not a swipe');
    swipe(40, 100, 300);
    assert.equal(closed, 0, 'a scrolled body keeps the swipe');
    swipe(0, 100, 200);
    assert.equal(closed, 1);
  });
});

/* What Drawer took on from the task board's drawer: a caption beside the
   title, a width, and a handle that drags it and remembers it. All of it
   is optional, so a drawer given none of it is pinned byte for byte to the
   markup 0.26.0 drew. Drawer portals into document.body, which Node has
   none of, so a stand-in body is set for the render and the portal's
   children are rendered on their own. */
describe('Drawer', async () => {
  const { Drawer } = await import('../dist/tenon-react.js');
  const base = { open: true, title: 'Acme Ltd', onClose: () => {}, actions: h('button', null, 'Edit'), children: h('p', null, 'Body') };
  const sha = (html) => createHash('sha256').update(html.replace(/:R[^:"]*:/g, 'ID')).digest('hex');
  const withDocument = (fn) => {
    const had = Object.getOwnPropertyDescriptor(globalThis, 'document');
    globalThis.document = { body: { nodeType: 1 } };
    try { return fn(); } finally {
      if (had) Object.defineProperty(globalThis, 'document', had); else delete globalThis.document;
    }
  };
  const withStorage = (items, fn) => {
    const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    const store = new Map(Object.entries(items));
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)) },
    });
    try { return fn(store); } finally {
      if (had) Object.defineProperty(globalThis, 'localStorage', had); else delete globalThis.localStorage;
    }
  };
  const render = (props = {}) => withDocument(() => {
    let out;
    const Probe = () => { out = Drawer({ ...base, ...props }); return null; };
    renderToStaticMarkup(h(Probe));
    return renderToStaticMarkup(out.children);
  });
  /* The grip's element and its props, from the tree the portal holds. */
  const grip = (props = {}) => withDocument(() => {
    let out;
    const Probe = () => { out = Drawer({ ...base, resizable: true, ...props }); return null; };
    renderToStaticMarkup(h(Probe));
    const panel = out.children.props.children[1];
    return panel.props.children.at(-1).props;
  });
  /* A stand-in for the handle and the panel it sits in. */
  const fakeGrip = (value, right = 1000) => {
    const attrs = new Map([['aria-valuenow', String(value)]]);
    const listeners = new Map();
    const classes = new Set();
    const panelStyle = new Map();
    return {
      attrs, listeners, classes, panelStyle, isConnected: true,
      getAttribute: (k) => attrs.get(k) ?? null,
      setAttribute: (k, v) => attrs.set(k, String(v)),
      setPointerCapture() {},
      classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c) },
      addEventListener: (t, f) => listeners.set(t, f),
      removeEventListener: (t) => listeners.delete(t),
      parentElement: {
        style: { setProperty: (k, v) => panelStyle.set(k, v) },
        getBoundingClientRect: () => ({ right }),
      },
    };
  };
  const key = (k, shiftKey = false) => {
    const ev = { key: k, shiftKey, prevented: false, preventDefault() { ev.prevented = true; } };
    return ev;
  };

  it('draws what 0.26.0 drew when given none of the new props', () => {
    assert.equal(sha(render()), '45604a21abeef05235d09c7b21d387f87b50459b61bf3f7e3abbf0c27df7f02c');
  });

  it('draws a caption after the title, and Close in other words', () => {
    const html = render({ caption: 'Changes save automatically', closeLabel: 'Done' });
    assert.match(html, /<div class="tenon-drawer__head tenon-drawer__head--captioned"><h2 id="[^"]+" class="tenon-drawer__title">Acme Ltd<\/h2><span class="tenon-drawer__caption">Changes save automatically<\/span><div class="tenon-drawer__tools">/);
    assert.match(html, /tenon-button--sm">Done<\/button>/);
  });

  it('sets a width on the panel without a handle unless resizable', () => {
    const html = render({ width: 520 });
    assert.match(html, /<div class="tenon-drawer" style="--tenon-drawer-width:520px" data-drawer="true"/);
    assert.doesNotMatch(html, /tenon-drawer__grip/);
  });

  it('draws the handle last in the panel as a named, valued separator', () => {
    const html = render({ resizable: true });
    assert.match(html, /<div class="tenon-drawer tenon-drawer--resizable" style="--tenon-drawer-width:440px;--tenon-drawer-min-width:340px"/);
    assert.match(html, /<\/div><div class="tenon-drawer__grip" role="separator" aria-orientation="vertical" aria-label="Resize the panel" aria-valuenow="440" aria-valuemin="340" aria-valuemax="1200" tabindex="0" title="[^"]+"><\/div><\/div>$/);
  });

  it('starts from the kept width, under the given one, held between the limits', () => {
    withStorage({ 'bench-drawer': '610' }, () => {
      assert.match(render({ resizable: true, storageKey: 'bench-drawer' }), /--tenon-drawer-width:610px/);
      assert.match(render({ resizable: true, storageKey: 'bench-drawer', width: 500 }), /--tenon-drawer-width:500px/);
      assert.match(render({ resizable: true, storageKey: 'other' }), /--tenon-drawer-width:440px/, 'nothing kept: the default');
    });
    withStorage({ k: '5000' }, () => {
      assert.match(render({ resizable: true, storageKey: 'k' }), /aria-valuenow="1200"/);
    });
    assert.match(render({ resizable: true, defaultWidth: 400, minWidth: 360, maxWidth: 900 }),
      /--tenon-drawer-width:400px;--tenon-drawer-min-width:360px.*aria-valuenow="400" aria-valuemin="360" aria-valuemax="900"/);
    assert.match(render({ resizable: true, width: 100 }), /aria-valuenow="340"/);
  });

  it('moves from the keyboard, keeps the width and says so', () => {
    withStorage({}, (store) => {
      const told = [];
      const p = grip({ storageKey: 'w', onWidthChange: (w) => told.push(w) });
      const g = fakeGrip(440);
      const press = (k, shift) => { const ev = key(k, shift); p.onKeyDown({ ...ev, currentTarget: g }); return ev; };
      press('ArrowLeft');
      assert.equal(g.attrs.get('aria-valuenow'), '456', 'Left widens by 16');
      press('ArrowLeft', true);
      assert.equal(g.attrs.get('aria-valuenow'), '520', 'Shift moves 64');
      press('ArrowRight');
      assert.equal(g.attrs.get('aria-valuenow'), '504');
      press('Home');
      assert.equal(g.attrs.get('aria-valuenow'), '340');
      press('End');
      assert.equal(g.attrs.get('aria-valuenow'), '1200');
      press('Enter');
      assert.equal(g.attrs.get('aria-valuenow'), '440', 'Enter resets');
      assert.deepEqual(told, [456, 520, 504, 340, 1200, 440]);
      assert.equal(store.get('w'), '440');
      assert.equal(g.panelStyle.get('--tenon-drawer-width'), '440px');
    });
  });

  it('leaves other keys alone', () => {
    const p = grip();
    const g = fakeGrip(440);
    let prevented = false;
    p.onKeyDown({ key: 'Tab', shiftKey: false, preventDefault() { prevented = true; }, currentTarget: g });
    p.onKeyDown({ key: 'Escape', shiftKey: false, preventDefault() { prevented = true; }, currentTarget: g });
    assert.equal(prevented, false, 'Tab still moves focus and Escape still closes');
    assert.equal(g.attrs.get('aria-valuenow'), '440');
  });

  /* A stand-in document whose body and listeners the drag uses. */
  const withDragDocument = (fn) => {
    const had = Object.getOwnPropertyDescriptor(globalThis, 'document');
    const bodyClasses = new Set();
    const listeners = new Map();
    globalThis.document = {
      body: { classList: { add: (c) => bodyClasses.add(c), remove: (c) => bodyClasses.delete(c) } },
      addEventListener: (t, f) => listeners.set(t, f),
      removeEventListener: (t, f) => { if (listeners.get(t) === f) listeners.delete(t); },
    };
    try { return fn(bodyClasses, listeners); } finally {
      if (had) Object.defineProperty(globalThis, 'document', had); else delete globalThis.document;
    }
  };

  it('drags the edge, and keeps and reports the width once, on release', () => {
    withStorage({}, (store) => withDragDocument((bodyClasses, doc) => {
      const told = [];
      const p = grip({ storageKey: 'w', onWidthChange: (w) => told.push(w) });
      const g = fakeGrip(440, 1000);
      p.onPointerDown({ button: 0, pointerId: 1, preventDefault() {}, currentTarget: g });
      assert.ok(bodyClasses.has('tenon-drawer-resizing'));
      assert.ok(g.classes.has('tenon-drawer__grip--active'));
      doc.get('pointermove')({ clientX: 400 });
      assert.equal(g.panelStyle.get('--tenon-drawer-width'), '600px', 'from the right edge to the pointer');
      doc.get('pointermove')({ clientX: 950 });
      assert.equal(g.panelStyle.get('--tenon-drawer-width'), '340px', 'not under the minimum');
      doc.get('pointermove')({ clientX: 300 });
      assert.deepEqual(told, [], 'nothing said mid-drag');
      assert.equal(store.has('w'), false);
      doc.get('pointerup')();
      assert.deepEqual(told, [700]);
      assert.equal(store.get('w'), '700');
      assert.equal(doc.size, 0, 'listeners gone');
      assert.ok(!bodyClasses.has('tenon-drawer-resizing'));
      assert.ok(!g.classes.has('tenon-drawer__grip--active'));

      p.onPointerDown({ button: 0, pointerId: 2, preventDefault() {}, currentTarget: g });
      doc.get('pointerup')();
      assert.deepEqual(told, [700], 'a press that never moved says nothing');

      p.onPointerDown({ button: 2, pointerId: 3, preventDefault() {}, currentTarget: g });
      assert.equal(doc.size, 0, 'only the main button drags');

      p.onDoubleClick({ currentTarget: g });
      assert.deepEqual(told, [700, 440], 'double-click resets');
    }));
  });

  /* Escape mid-drag unmounts the drawer under the pointer. Its close also
     ends the drag at once (checked in a browser, since effects do not run
     here); these are the handle's own checks, which catch it either way. */
  it('ends a drag whose drawer has gone, keeping nothing and leaving no cursor behind', () => {
    withStorage({}, (store) => withDragDocument((bodyClasses, doc) => {
      const told = [];
      const p = grip({ storageKey: 'w', onWidthChange: (w) => told.push(w) });
      const g = fakeGrip(440, 1000);
      p.onPointerDown({ button: 0, pointerId: 1, preventDefault() {}, currentTarget: g });
      doc.get('pointermove')({ clientX: 400 });
      g.isConnected = false;
      doc.get('pointermove')({ clientX: 300 });
      assert.ok(!bodyClasses.has('tenon-drawer-resizing'), 'the next move ends it');
      assert.equal(doc.size, 0);
      assert.deepEqual(told, []);
      assert.equal(store.has('w'), false);

      g.isConnected = true;
      p.onPointerDown({ button: 0, pointerId: 2, preventDefault() {}, currentTarget: g });
      doc.get('pointermove')({ clientX: 400 });
      g.isConnected = false;
      doc.get('pointerup')();
      assert.ok(!bodyClasses.has('tenon-drawer-resizing'), 'so does a release');
      assert.equal(doc.size, 0);
      assert.deepEqual(told, [], 'and keeps nothing');
    }));
  });

  it('fits a resizable panel to the window, and hides the handle and caption where there is no room', () => {
    assert.match(css, /\.tenon-drawer--resizable\{width:min\(var\(--tenon-drawer-width\), max\(var\(--tenon-drawer-min-width\), 100vw - var\(--tenon-dimension-1400\)\)\)\}/);
    assert.match(css, /@media \(width<=767px\)\{\.tenon-drawer,\.tenon-drawer--resizable\{border-left:0;width:100%\}\.tenon-drawer__grip\{display:none\}/);
    assert.match(css, /@container tenon-drawer-head \(width<=520px\)\{\.tenon-drawer__caption\{display:none\}\}/);
    assert.match(css, /\.tenon-drawer\{[^}]*width:var\(--tenon-drawer-width,440px\)/, '440px with nothing set');
  });
});

/* The task board's drawer sections and its two columns. None of them uses a
   hook, which is what lets an app with its own copy of React render them, so
   each is called here as a plain function, outside any render. */
describe('DrawerSection', async () => {
  const { DrawerSection } = await import('../dist/tenon-react.js');
  const section = (props) => renderToStaticMarkup(h(DrawerSection, { title: 'Outputs', ...props }));

  it('renders without a hook', () => {
    assert.ok(DrawerSection({ title: 'T', children: 'x' }));
    assert.ok(DrawerSection({ title: 'T', collapsible: false }));
  });

  it('folds as a <details> with the title, count and action in its summary', () => {
    const html = section({ count: 3, action: h('button', { type: 'button' }, 'Add'), collapseKey: 'sugg:outputs', children: h('p', null, 'x') });
    assert.equal(html,
      '<details class="tenon-drawer-section" data-drawer-collapse="sugg:outputs" open="">'
      + '<summary class="tenon-drawer-section__head"><span class="tenon-drawer-section__caret" aria-hidden="true"></span>'
      + '<h3 class="tenon-drawer-section__title">Outputs</h3><span class="tenon-drawer-section__count">3</span>'
      + '<span class="tenon-drawer-section__action"><button type="button">Add</button></span></summary>'
      + '<div class="tenon-drawer-section__body"><p>x</p></div></details>');
  });

  it('starts shut for open={false}, and takes another title element', () => {
    const html = section({ open: false, titleAs: 'h4', children: 'x' });
    assert.match(html, /^<details class="tenon-drawer-section">/);
    assert.match(html, /<h4 class="tenon-drawer-section__title">/);
  });

  it('is a heading that does not fold with collapsible={false}', () => {
    const html = section({ title: 'Title', collapsible: false, children: h('input', { type: 'text' }) });
    assert.equal(html,
      '<section class="tenon-drawer-section tenon-drawer-section--static"><div class="tenon-drawer-section__head">'
      + '<span class="tenon-drawer-section__caret" aria-hidden="true"></span><h3 class="tenon-drawer-section__title">Title</h3></div>'
      + '<div class="tenon-drawer-section__body"><input type="text"/></div></section>');
  });

  it('draws the empty text with no children, and an empty subsection does not fold', () => {
    assert.match(section({ empty: 'None yet.' }), /^<details[^>]*>.*<p class="tenon-drawer-section__empty">None yet\.<\/p><\/div><\/details>$/);
    assert.match(section({ sub: true, empty: 'None yet.' }), /^<section class="tenon-drawer-section tenon-drawer-section--sub tenon-drawer-section--static">/);
    assert.match(section({ sub: true, empty: 'None yet.', children: 'a' }), /^<details class="tenon-drawer-section tenon-drawer-section--sub"/);
    assert.match(section({ empty: 'None yet.', children: [null, false] }), /None yet/, 'nothing drawable is no children');
    assert.doesNotMatch(section({}), /__body/, 'no children and no empty text: no body');
  });

  it('marks a form section, whose fields sit further apart', () => {
    assert.match(section({ layout: 'form', children: 'x' }), /class="tenon-drawer-section tenon-drawer-section--form"/);
    assert.match(css, /\.tenon-drawer-section--form>\.tenon-drawer-section__body\{gap:var\(--tenon-dimension-150\)\}/);
  });

  it('says when it is opened or shut, and not when it is first drawn open', () => {
    const told = [];
    const el = DrawerSection({ title: 'T', onToggle: (o) => told.push(o), children: 'x' });
    const details = { open: true };
    el.props.onToggle({ currentTarget: details });
    assert.deepEqual(told, [], 'the toggle a browser fires on drawing it open');
    details.open = false;
    el.props.onToggle({ currentTarget: details });
    details.open = true;
    el.props.onToggle({ currentTarget: details });
    el.props.onToggle({ currentTarget: details });
    assert.deepEqual(told, [false, true], 'each change once');
    const shut = DrawerSection({ title: 'T', open: false, onToggle: (o) => told.push(o), children: 'x' });
    const other = { open: true };
    shut.props.onToggle({ currentTarget: other });
    assert.deepEqual(told, [false, true, true], 'one drawn shut and then opened');
    assert.equal(DrawerSection({ title: 'T', children: 'x' }).props.onToggle, undefined);
  });

  it('sets its title as the task board\'s field label, in tokens', () => {
    const rule = css.match(/\.tenon-drawer-section__title\{([^}]*)\}/)?.[1] ?? '';
    for (const decl of [
      'font-family:var(--tenon-text-label-family)', 'font-size:var(--tenon-typography-size-sm)',
      'font-weight:var(--tenon-typography-weight-bold)', 'letter-spacing:var(--tenon-typography-letter-spacing-caps)',
      'text-transform:uppercase',
    ]) assert.ok(rule.split(';').includes(decl), decl);
    assert.match(css, /\.tenon-drawer-section__head\{[^}]*gap:var\(--tenon-dimension-050\)/, 'the caret 4px from the title');
  });

  it('keeps a click on its action from folding it, but not a link\'s or one outside it', () => {
    const el = DrawerSection({ title: 'T', action: 'a', children: 'x' });
    const onClick = el.props.children[0].props.onClick;
    const at = (inAction, own) => ({ closest: (sel) => (sel === '.tenon-drawer-section__action' ? inAction : own) });
    const click = (target) => { let p = false; onClick({ target, preventDefault() { p = true; } }); return p; };
    assert.equal(click(at(true, null)), true, 'a button in the action');
    assert.equal(click(at(true, {})), false, 'a link in the action');
    assert.equal(click(at(null, null)), false, 'the title');
    assert.equal(DrawerSection({ title: 'T', children: 'x' }).props.children[0].props.onClick, undefined, 'no action, no guard');
  });

  it('draws a rule between two top-level sections and none above a subsection', () => {
    assert.match(css, /\.tenon-drawer-section:not\(\.tenon-drawer-section--sub\)\+\.tenon-drawer-section:not\(\.tenon-drawer-section--sub\)\{border-top:var\(--tenon-dimension-012\) solid var\(--tenon-stroke-default\);padding-top:var\(--tenon-dimension-150\)\}/);
    assert.match(css, /\.tenon-drawer-section--sub>\.tenon-drawer-section__head\{color:var\(--tenon-text-faint\)\}/);
    assert.match(css, /\.tenon-drawer-section\[open\]>\.tenon-drawer-section__head \.tenon-drawer-section__caret:before\{transform:rotate\(90deg\)\}/);
  });
});

describe('DrawerFields', async () => {
  const { DrawerFields, DrawerField, DrawerFieldRow } = await import('../dist/tenon-react.js');

  it('renders without a hook', () => {
    assert.ok(DrawerFields({ children: 'a', side: 'b' }));
    assert.ok(DrawerField({ label: 'L', children: 'x' }));
    assert.ok(DrawerFieldRow({ children: 'x' }));
  });

  it('draws one column without side, and two with it', () => {
    assert.equal(renderToStaticMarkup(h(DrawerFields, null, 'a')),
      '<div class="tenon-drawer-fields"><div class="tenon-drawer-fields__cols">'
      + '<div class="tenon-drawer-fields__col tenon-drawer-fields__col--main">a</div></div></div>');
    assert.match(renderToStaticMarkup(h(DrawerFields, { side: 'b', id: 'f' }, 'a')),
      /^<div class="tenon-drawer-fields" id="f">.*__col--main">a<\/div><div class="tenon-drawer-fields__col tenon-drawer-fields__col--side">b<\/div><\/div><\/div>$/);
  });

  it('goes side by side at 700px of its own width', () => {
    assert.match(css, /\.tenon-drawer-fields\{min-width:0;container:tenon-drawer-fields\/inline-size\}/);
    assert.match(css, /@container tenon-drawer-fields \(width>=700px\)\{\.tenon-drawer-fields__cols\{flex-direction:row;align-items:flex-start\}\.tenon-drawer-fields__col--main\{flex:1\.15 1 0\}\.tenon-drawer-fields__col--side\{flex:1 1 0\}\}/);
  });

  it('labels any control in Field\'s label and note', () => {
    assert.equal(renderToStaticMarkup(h(DrawerField, { label: 'Bucket' }, h('i'))),
      '<div class="tenon-field tenon-drawer-field"><span class="tenon-field__label">Bucket</span><i></i></div>');
    assert.equal(renderToStaticMarkup(h(DrawerField, { label: 'Due', htmlFor: 'f-due', hint: 'From the task.' }, h('i'))),
      '<div class="tenon-field tenon-drawer-field"><label class="tenon-field__label" for="f-due">Due</label><i></i>'
      + '<span class="tenon-field__note" id="f-due-note">From the task.</span></div>');
    assert.match(renderToStaticMarkup(h(DrawerField, { label: 'Tags', action: h('button', null, '+') }, 'x')),
      /<div class="tenon-drawer-field__head"><span class="tenon-field__label">Tags<\/span><span class="tenon-drawer-field__action"><button>\+<\/button><\/span><\/div>x/);
  });

  it('puts two fields side by side, half each', () => {
    assert.equal(renderToStaticMarkup(h(DrawerFieldRow, null, 'a', 'b')), '<div class="tenon-drawer-field-row">ab</div>');
    assert.match(css, /\.tenon-drawer-field-row\{gap:var\(--tenon-dimension-125\);grid-template-columns:repeat\(2,minmax\(0,1fr\)\);display:grid\}/);
  });
});
