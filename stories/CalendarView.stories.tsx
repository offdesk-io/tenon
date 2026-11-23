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

export const Empty: Story = {
  name: 'Nothing dated: this month',
  render: () => <CalendarView items={[] as Event[]} getKey={(e) => e.id} getDate={(e) => e.on} today="2026-11-18" />,
};
