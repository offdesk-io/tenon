import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoardView, Button, Card, ColumnAdd, Field, Modal, Tag, moveBoardItem } from '../src';
import type { BoardColumnConfig, BoardMove } from '../src';

const meta = {
  title: 'Views/BoardView',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 560 },
      description: {
        component:
          'Columns of cards, dragged between columns and within one. The app answers each drop: yes, no, or a promise while it asks. Space picks a focused card up, the arrows carry it, Space puts it down, Escape puts it back.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* Made up: a small team's chores, nothing anyone has done. */
interface Chore { id: string; title: string; stage: string; area: string; link?: string }

const START: Chore[] = [
  { id: 'c1', title: 'Repaint the shed door', stage: 'ideas', area: 'Garden' },
  { id: 'c2', title: 'Sort the spare cables', stage: 'ideas', area: 'Shed' },
  { id: 'c3', title: 'Write the recycling rota', stage: 'doing', area: 'Garden' },
  { id: 'c4', title: 'Fix the gate latch', stage: 'doing', area: 'Yard' },
  { id: 'c5', title: 'Order new bulbs', stage: 'review', area: 'Shed', link: 'https://example.com/bulbs' },
];

const COLUMNS: BoardColumnConfig[] = [
  { key: 'ideas', label: 'Ideas', description: 'Anything worth doing one day.' },
  { key: 'doing', label: 'Doing' },
  { key: 'review', label: 'Review', description: 'Asks for a link to the work.' },
  { key: 'done', label: 'Done', description: 'Only from Review.', tone: 'success', empty: 'Nothing finished yet' },
];

const setStage = (c: Chore, stage: string) => ({ ...c, stage });

/* The asking story: a drop on Review opens a Modal for a link and the card
   waits, faded, where it was dropped. Save keeps it, Cancel puts it back. A
   drop on Done from anywhere but Review is refused while the card is still
   in the air. */
function Asking() {
  const [items, setItems] = useState(START);
  const [ask, setAsk] = useState<BoardMove<Chore> | null>(null);
  const [link, setLink] = useState('');
  const answer = useRef<(ok: boolean) => void>(() => {});

  const onMove = (move: BoardMove<Chore>) => {
    if (move.to === 'review' && move.from !== 'review') {
      setLink(move.item.link ?? '');
      setAsk(move);
      return new Promise<boolean>((resolve) => { answer.current = resolve; });
    }
    setItems((prev) => moveBoardItem(prev, move, (c) => c.id, (c) => c.stage, setStage));
    return true;
  };

  const close = (ok: boolean) => {
    if (ok && ask) {
      setItems((prev) => moveBoardItem(prev, ask, (c) => c.id, (c) => c.stage, setStage)
        .map((c) => (c.id === ask.key ? { ...c, link } : c)));
    }
    setAsk(null);
    answer.current(ok);
  };

  return (
    <>
      <BoardView
        aria-label="Chores"
        columns={COLUMNS}
        items={items}
        getKey={(c) => c.id}
        getColumn={(c) => c.stage}
        getTitle={(c) => c.title}
        getMeta={(c) => c.area}
        getStatus={(c) => (c.link ? { label: 'Linked', tone: 'accent' } : null)}
        canDrop={(_c, to, from) => to !== 'done' || from === 'review'}
        onMove={onMove}
      />
      <Modal
        open={!!ask}
        onClose={() => close(false)}
        title="Where is the work?"
        subtitle={ask?.item.title}
        size="sm"
        onSubmit={() => link.trim() && close(true)}
        footer={(
          <>
            <Button variant="secondary" onClick={() => close(false)}>Cancel</Button>
            <Button variant="primary" disabled={!link.trim()} onClick={() => close(true)}>Move to Review</Button>
          </>
        )}
      >
        <Field label="Link" type="url" autoFocus value={link} placeholder="https://" onChange={(e) => setLink(e.target.value)} />
      </Modal>
    </>
  );
}

export const AskAndDeny: Story = { name: 'Ask on one column, deny on another', render: () => <Asking /> };

/* Columns sorted by the app: a drop goes last and the sort places it, so no
   line is drawn and a drop back into its own column does nothing. */
function Sorted() {
  const [items, setItems] = useState(START);
  const sorted = [...items].sort((a, b) => a.title.localeCompare(b.title));
  return (
    <BoardView
      aria-label="Chores, sorted by title"
      columns={COLUMNS.map((c) => ({ ...c, description: undefined }))}
      items={sorted}
      reorder={false}
      getKey={(c) => c.id}
      getColumn={(c) => c.stage}
      getTitle={(c) => c.title}
      getMeta={(c) => c.area}
      onMove={(m) => { setItems((prev) => prev.map((c) => (c.id === m.key ? setStage(c, m.to) : c))); }}
    />
  );
}

export const SortedColumns: Story = { name: 'Sorted columns, no reorder', render: () => <Sorted /> };

/* The app draws its own card, here with a link and a button in it. The board
   still owns the drag and the keys. Tab goes to the card, then to Details and
   Snooze, then to the next card; Enter on the card opens it, Space picks it up.
   The Card is drawn focusable, as an app's own card often already is, and the
   board keeps that to one stop rather than two. */
function OwnCard() {
  const [items, setItems] = useState(START);
  const [said, setSaid] = useState('');
  return (
    <>
      <BoardView
        aria-label="Chores, own cards"
        columns={COLUMNS.map((c) => ({ ...c, description: undefined }))}
        items={items}
        getKey={(c) => c.id}
        getColumn={(c) => c.stage}
        getTitle={(c) => c.title}
        onOpen={(c) => setSaid(`Opened: ${c.title}`)}
        onMove={(m) => { setItems((prev) => moveBoardItem(prev, m, (c) => c.id, (c) => c.stage, setStage)); }}
        renderCard={(c) => (
          <Card
            tabIndex={0}
            accent="var(--tenon-chart-3)"
            title={c.title}
            tags={<Tag chart={3}>{c.area}</Tag>}
            meta={(
              <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <a href={`#${c.id}`} onClick={(e) => { e.preventDefault(); setSaid(`Details: ${c.title}`); }}>Details</a>
                <Button size="sm" variant="ghost" onClick={() => setSaid(`Snoozed: ${c.title}`)}>Snooze</Button>
              </span>
            )}
          />
        )}
      />
      <p className="tenon-body-sm" data-said>{said || 'Tab to a card, then to its controls. Enter on the card opens it.'}</p>
    </>
  );
}

export const CustomCard: Story = { name: 'Own card with controls', render: () => <OwnCard /> };

export const Locked: Story = {
  name: 'Locked',
  render: () => (
    <BoardView
      aria-label="Chores, read only"
      locked
      columns={COLUMNS}
      items={START}
      getKey={(c) => c.id}
      getColumn={(c) => c.stage}
      getTitle={(c) => c.title}
      getMeta={(c) => c.area}
      onMove={() => false}
    />
  ),
};

/* Six columns, more than fit, so the board scrolls sideways. Below 768px each
   column is the screen less the edge of the next, the board snaps to a column,
   and the strip above says which one is on screen; a name scrolls to its
   column. Storybook's canvas is often under 768px already; narrow the window
   if it is not. Every column but Done has an Add at its foot. */
const SIX: BoardColumnConfig[] = [
  { key: 'inbox', label: 'Inbox' },
  { key: 'ideas', label: 'Ideas' },
  { key: 'next', label: 'Next' },
  { key: 'doing', label: 'Doing' },
  { key: 'review', label: 'Review' },
  { key: 'done', label: 'Done', tone: 'success', empty: 'Nothing finished yet' },
];

const SPREAD: Chore[] = [
  { id: 's1', title: 'Sweep the porch', stage: 'inbox', area: 'Yard' },
  { id: 's2', title: 'Label the fuse box', stage: 'inbox', area: 'Shed' },
  { id: 's3', title: 'Repaint the shed door', stage: 'ideas', area: 'Garden' },
  { id: 's4', title: 'Fix the gate latch', stage: 'next', area: 'Yard' },
  { id: 's5', title: 'Write the recycling rota', stage: 'doing', area: 'Garden' },
  { id: 's6', title: 'Order new bulbs', stage: 'review', area: 'Shed' },
];

function SixColumns() {
  const [items, setItems] = useState(SPREAD);
  const next = useRef(1);
  /* The Add at each column's foot is ColumnAdd in the footer slot. Here it
     adds a numbered chore; an app would open its own form. */
  const add = (stage: string) => {
    const n = next.current++;
    setItems((prev) => [...prev, { id: `new${n}`, title: `New chore ${n}`, stage, area: 'Unsorted' }]);
  };
  return (
    <BoardView
      aria-label="Chores, six columns"
      columnTabs
      columns={SIX.map((c) => (c.key === 'done' ? c : { ...c, footer: <ColumnAdd onClick={() => add(c.key)}>Add a chore</ColumnAdd> }))}
      items={items}
      getKey={(c) => c.id}
      getColumn={(c) => c.stage}
      getTitle={(c) => c.title}
      getMeta={(c) => c.area}
      onMove={(m) => { setItems((prev) => moveBoardItem(prev, m, (c) => c.id, (c) => c.stage, setStage)); }}
    />
  );
}

export const SixColumnsScrolling: Story = { name: 'Six columns, scrolling sideways, with Add', render: () => <SixColumns /> };
