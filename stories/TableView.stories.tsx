import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select, Sparkline, TableView, Tag } from '../src';
import type { TableColumn, ViewStatus } from '../src';

const meta = {
  title: 'Views/TableView',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A table with sortable columns. Click a header, or Tab to it and press Enter, to sort; a figure column sorts largest first. Summary rows in the foot, one per group and one over all.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* Made up: a small blog's posts, none of them real. */
type State = 'idea' | 'drafting' | 'scheduled' | 'posted';
interface Reading { h: number; views: number }
interface Post {
  id: string; date: string; time: string; title: string; topic: string; state: State;
  views: number | null; replies: number | null; words: number | null; readings: Reading[];
}

const POSTS: Post[] = [
  { id: 'p1', date: '2026-10-06', time: '08:30', title: 'Why the shed got a second door', topic: 'Garden', state: 'posted', views: 1840, replies: 21, words: 410,
    readings: [{ h: 24, views: 900 }, { h: 48, views: 1400 }, { h: 72, views: 1650 }, { h: 168, views: 1840 }] },
  { id: 'p2', date: '2026-10-13', time: '09:00', title: 'Three ways to store seeds', topic: 'Garden', state: 'posted', views: 2610, replies: 34, words: 520,
    readings: [{ h: 24, views: 1500 }, { h: 48, views: 2100 }, { h: 168, views: 2610 }] },
  { id: 'p3', date: '2026-10-20', time: '08:30', title: 'A cheaper workbench top', topic: 'Workshop', state: 'posted', views: 980, replies: 6, words: 300,
    readings: [{ h: 24, views: 610 }, { h: 72, views: 980 }] },
  { id: 'p4', date: '2026-11-03', time: '10:00', title: 'Sharpening without a jig', topic: 'Workshop', state: 'posted', views: 3120, replies: 48, words: 640,
    readings: [{ h: 24, views: 2000 }, { h: 48, views: 2800 }, { h: 72, views: 3010 }, { h: 168, views: 3120 }] },
  { id: 'p5', date: '2026-11-24', time: '08:30', title: 'Labels that survive the rain', topic: 'Garden', state: 'scheduled', views: null, replies: null, words: 380, readings: [] },
  { id: 'p6', date: '', time: '', title: 'Notes on a quieter router', topic: 'Workshop', state: 'drafting', views: null, replies: null, words: null, readings: [] },
  { id: 'p7', date: '', time: '', title: 'Rainwater for the greenhouse', topic: 'Garden', state: 'idea', views: null, replies: null, words: null, readings: [] },
];

const STATES: State[] = ['idea', 'drafting', 'scheduled', 'posted'];
const TONE: Record<State, ViewStatus> = {
  idea: 'Idea', drafting: 'Drafting', scheduled: { label: 'Scheduled', tone: 'success' }, posted: { label: 'Posted', tone: 'accent' },
};
const MARKS = [24, 48, 72, 168];
const X_MAX = 168;
const Y_MAX = Math.max(...POSTS.flatMap((p) => p.readings.map((r) => r.views)));

/* The columns the posts dashboard had, as config. The status cell is a
   control the app owns; the chart cell shares one scale across every row. */
function columns(setState: (id: string, s: State) => void): TableColumn<Post>[] {
  return [
    { key: 'date', label: 'Date', value: (p) => (p.date ? `${p.date} ${p.time}` : null), nowrap: true,
      render: (p) => (p.date ? <>{p.date} <span className="tenon-caption">{p.time}</span></> : '–') },
    { key: 'title', label: 'Title', value: (p) => p.title, summary: 'count',
      render: (p) => <a href={`#${p.id}`}>{p.title}</a> },
    { key: 'topic', label: 'Topic', value: (p) => p.topic, render: (p) => <Tag chart={p.topic === 'Garden' ? 2 : 5}>{p.topic}</Tag> },
    { key: 'state', label: 'Status', value: (p) => STATES.indexOf(p.state),
      render: (p) => (
        <Select aria-label={`Status of ${p.title}`} value={p.state} onChange={(e) => setState(p.id, e.target.value as State)}>
          {STATES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </Select>
      ) },
    { key: 'views', label: 'Views', value: (p) => p.views, numeric: true, summary: 'average' },
    { key: 'replies', label: 'Replies', value: (p) => p.replies, numeric: true, summary: 'average' },
    { key: 'words', label: 'Words', value: (p) => p.words, numeric: true, summary: 'sum' },
    { key: 'trend', label: 'Views over a week',
      render: (p) => (p.readings.length ? (
        <Sparkline
          label={`Views over a week: ${p.readings.map((r) => `${r.views} at ${r.h}h`).join(', ')}`}
          points={[{ x: 0, y: 0 }, ...p.readings.map((r) => ({ x: r.h, y: r.views, label: `${r.h}h: ${r.views} views` }))]}
          xMax={X_MAX} yMax={Y_MAX} xScale="sqrt" marks={MARKS}
        />
      ) : '–') },
  ];
}

function Posts() {
  const [posts, setPosts] = useState(POSTS);
  const setState = (id: string, state: State) => setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, state } : p)));
  return (
    <TableView
      caption="Averages leave out posts with no figures yet."
      items={posts}
      getKey={(p) => p.id}
      columns={columns(setState)}
      defaultSort={{ key: 'date', dir: 'ascending' }}
      summary
      summaryGroups={{ by: (p) => p.topic }}
      maxHeight="420px"
    />
  );
}

export const PostsTable: Story = { name: 'Posts, sortable, with averages', render: () => <Posts /> };

/* A status column drawn by the table itself, from ViewStatus. */
export const StatusPills: Story = {
  name: 'Status as a pill',
  render: () => (
    <TableView
      aria-label="Posts by status"
      items={POSTS}
      getKey={(p) => p.id}
      columns={[
        { key: 'title', label: 'Title', value: (p) => p.title },
        { key: 'state', label: 'Status', status: (p) => TONE[p.state] },
        { key: 'views', label: 'Views', value: (p) => p.views, numeric: true },
      ]}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <TableView
      aria-label="Posts"
      items={[] as Post[]}
      getKey={(p) => p.id}
      columns={[{ key: 'title', label: 'Title', value: (p) => p.title }, { key: 'views', label: 'Views', value: (p) => p.views, numeric: true }]}
      empty="No posts yet."
    />
  ),
};
