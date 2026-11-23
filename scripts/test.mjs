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
