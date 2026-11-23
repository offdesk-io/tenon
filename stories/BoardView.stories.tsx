import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoardView, Button, Card, Field, Modal, Tag, moveBoardItem } from '../src';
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

/* The app draws its own card, here with a link in it. The board still owns
   the drag and the keys, and the card is one Tab stop: the link leaves the tab
   order, and Enter on the card opens it. */
function OwnCard() {
  const [items, setItems] = useState(START);
  const [opened, setOpened] = useState('');
  return (
    <>
      <BoardView
        aria-label="Chores, own cards"
        columns={COLUMNS.map((c) => ({ ...c, description: undefined }))}
        items={items}
        getKey={(c) => c.id}
        getColumn={(c) => c.stage}
        getTitle={(c) => c.title}
        onOpen={(c) => setOpened(c.title)}
        onMove={(m) => { setItems((prev) => moveBoardItem(prev, m, (c) => c.id, (c) => c.stage, setStage)); }}
        renderCard={(c) => (
          <Card
            accent="var(--tenon-chart-3)"
            title={c.title}
            tags={<Tag chart={3}>{c.area}</Tag>}
            meta={<a href={`#${c.id}`}>Details</a>}
          />
        )}
      />
      <p className="tenon-body-sm">{opened ? `Opened: ${opened}` : 'Tab to a card and press Enter to open it.'}</p>
    </>
  );
}

export const CustomCard: Story = { name: 'Own card, one Tab stop each', render: () => <OwnCard /> };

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
