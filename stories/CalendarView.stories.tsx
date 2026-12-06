import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarView, Tag } from '../src';
import type { ViewStatus } from '../src';

const meta = {
  title: 'Views/CalendarView',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Month grids with items on their days. Weeks start on Monday, today is marked, and the days of the months either side are muted. Months sit side by side where two fit.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* Made up: a community garden's season, nothing anyone has planned. */
interface Event { id: string; on: string; title: string; state: 'Idea' | 'Booked' | 'Done' | 'Moved' }

const TONE: Record<Event['state'], ViewStatus> = {
  Idea: 'Idea',
  Booked: { label: 'Booked', tone: 'success' },
  Done: { label: 'Done', tone: 'accent' },
  Moved: { label: 'Moved', tone: 'warning' },
};

const EVENTS: Event[] = [
  { id: 'e1', on: '2026-11-03T09:30', title: 'Clear the leaf beds', state: 'Done' },
  { id: 'e2', on: '2026-11-03', title: 'Tool shed open all day', state: 'Done' },
  { id: 'e3', on: '2026-11-11T18:00', title: 'Seed swap evening', state: 'Booked' },
  { id: 'e4', on: '2026-11-18T10:00', title: 'Plant the spring bulbs', state: 'Booked' },
  { id: 'e5', on: '2026-11-18T08:15', title: 'Water butt check', state: 'Booked' },
  { id: 'e6', on: '2026-11-27T14:00', title: 'Compost turning', state: 'Moved' },
  { id: 'e7', on: '2026-12-05T11:00', title: 'Winter wreath workshop', state: 'Idea' },
  { id: 'e8', on: '2026-12-19', title: 'Gate locked for the holidays', state: 'Booked' },
  { id: 'e9', on: '', title: 'Undated, so left off', state: 'Idea' },
];

const common = {
  items: EVENTS,
  getKey: (e: Event) => e.id,
  getDate: (e: Event) => e.on,
  getTitle: (e: Event) => e.title,
  getStatus: (e: Event) => TONE[e.state],
  today: '2026-11-18',
};

export const TwoMonths: Story = {
  name: 'Two months, side by side where they fit',
  render: () => <CalendarView {...common} onOpen={() => {}} />,
};

export const Stacked: Story = {
  name: 'Stacked, outside days blank',
  render: () => <CalendarView {...common} layout="stack" outsideDays="blank" months={['2026-11']} />,
};

/* The app draws its own entry: here a chart-coloured tag, no pill. */
export const OwnEntry: Story = {
  name: 'Own entry',
  render: () => (
    <CalendarView
      {...common}
      months={['2026-12']}
      renderItem={(e, { time }) => <Tag chart={e.state === 'Idea' ? 5 : 2}>{time ? `${time} ` : ''}{e.title}</Tag>}
    />
  ),
};

/* Market day has six things on it. Past three it folds behind "See all (6)",
   which opens the day in place; the rest of its week keeps its height. */
const MARKET: Event[] = [
  { id: 'm1', on: '2026-11-21', title: 'Stall rota posted', state: 'Booked' },
  { id: 'm2', on: '2026-11-21T07:30', title: 'Set up the trestles', state: 'Booked' },
  { id: 'm3', on: '2026-11-21T09:00', title: 'Market opens', state: 'Booked' },
  { id: 'm4', on: '2026-11-21T11:00', title: 'Jam judging', state: 'Idea' },
  { id: 'm5', on: '2026-11-21T13:00', title: 'Raffle draw', state: 'Moved' },
  { id: 'm6', on: '2026-11-21T15:30', title: 'Pack down', state: 'Booked' },
];

export const BusyDay: Story = {
  name: 'A busy day folds past three',
  render: () => <CalendarView {...common} items={[...EVENTS, ...MARKET]} months={['2026-11']} maxPerDay={3} onOpen={() => {}} />,
};

/* Drag an event to another day, or focus it, press Space and carry it with
   the arrows. The app keeps the time and changes the day. Market day still
   folds past three, and a drop onto it opens it. */
const moveTo = (e: Event, day: string): Event => ({ ...e, on: day + e.on.slice(10) });

function Movable() {
  const [events, setEvents] = useState([...EVENTS, ...MARKET]);
  return (
    <CalendarView
      {...common}
      items={events}
      maxPerDay={3}
      onOpen={() => {}}
      onMoveItem={(item, day) => setEvents((all) => all.map((e) => (e.id === item.id ? moveTo(e, day) : e)))}
    />
  );
}

export const DragToAnotherDay: Story = {
  name: 'Drag to another day',
  render: () => <Movable />,
};

/* The app asks a server first: the event waits on its new day, faded and not
   draggable, for a second, and a Sunday is refused and goes back. Each entry
   has its own checkbox, which still ticks with a click. */
function Waiting() {
  const [events, setEvents] = useState(EVENTS);
  const [done, setDone] = useState<ReadonlySet<string>>(() => new Set(['e1']));
  const onMoveItem = (item: Event, day: string) => new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      if (new Date(`${day}T12:00`).getDay() === 0) { reject(new Error('Closed on Sundays')); return; }
      setEvents((all) => all.map((e) => (e.id === item.id ? moveTo(e, day) : e)));
      resolve();
    }, 1000);
  });
  return (
    <CalendarView
      {...common}
      items={events}
      months={['2026-11']}
      layout="stack"
      onMoveItem={onMoveItem}
      renderItem={(e, { time, pending }) => (
        <label style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
          <input
            type="checkbox"
            checked={done.has(e.id)}
            onChange={() => setDone((prev) => { const next = new Set(prev); if (!next.delete(e.id)) next.add(e.id); return next; })}
          />
          <span>{time ? `${time} ` : ''}{e.title}{pending ? ' (saving)' : ''}</span>
        </label>
      )}
    />
  );
}

export const WaitingOnTheApp: Story = {
  name: 'Drag, waiting on the app',
  render: () => <Waiting />,
};

export const Empty: Story = {
  name: 'Nothing dated: this month',
  render: () => <CalendarView items={[] as Event[]} getKey={(e) => e.id} getDate={(e) => e.on} today="2026-11-18" />,
};
