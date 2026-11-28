import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimelineView } from '../src';
import type { TimelineDateChange, TimelineLaneConfig } from '../src';

const meta = {
  title: 'Views/TimelineView',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Things across dates, one lane per group. A bar runs from a start to an end, a diamond marks an end with no start, an outlined one a start with no end. Lanes fold, today is a line, and the scale scrolls sideways under a title column that stays put. It draws and changes nothing.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* Made up: a village hall's winter, nothing anyone has planned. */
interface Job { id: string; lane: 'roof' | 'kitchen' | 'garden' | 'events'; title: string; start?: string; end?: string }

const LANES: TimelineLaneConfig[] = [
  { key: 'roof', label: 'Roof', chart: 1 },
  { key: 'kitchen', label: 'Kitchen', chart: 2 },
  { key: 'garden', label: 'Garden', chart: 4 },
  { key: 'events', label: 'Events', chart: 3 },
];

const JOBS: Job[] = [
  { id: 'j1', lane: 'roof', title: 'Scaffold up', start: '2026-11-16', end: '2026-11-18' },
  { id: 'j2', lane: 'roof', title: 'Replace the slates on the north side', start: '2026-11-19', end: '2026-12-11' },
  { id: 'j3', lane: 'roof', title: 'Gutter check', end: '2026-12-14' },
  { id: 'j4', lane: 'kitchen', title: 'Strip out the old units', start: '2026-11-23', end: '2026-11-27' },
  { id: 'j5', lane: 'kitchen', title: 'Fit the new oven', end: '2026-12-02' },
  { id: 'j6', lane: 'kitchen', title: 'Repaint', start: '2026-12-07' },
  { id: 'j7', lane: 'garden', title: 'Plant the hedge', start: '2026-11-30', end: '2026-12-04' },
  { id: 'j8', lane: 'garden', title: 'Order bulbs' },
  { id: 'j9', lane: 'events', title: 'Christmas fair', start: '2026-12-12', end: '2026-12-13' },
  { id: 'j10', lane: 'events', title: 'Quiz night', end: '2026-11-28' },
];

const common = {
  items: JOBS,
  lanes: LANES,
  getKey: (j: Job) => j.id,
  getStart: (j: Job) => j.start,
  getEnd: (j: Job) => j.end,
  getTitle: (j: Job) => j.title,
  groupBy: (j: Job) => j.lane,
  today: '2026-11-28',
};

export const Lanes: Story = {
  name: 'Four lanes, one folded',
  render: () => <TimelineView {...common} collapsed={['garden']} onOpen={() => {}} />,
};

/* The app keeps the dates: the view says what changed and this saves it,
   and the line under it is the last call it got. */
function Draggable({ locked = false }: { locked?: boolean }) {
  const [jobs, setJobs] = useState(JOBS);
  const [last, setLast] = useState('Drag a bar or either end, or focus one and use the arrow keys.');
  const change = (job: Job, c: TimelineDateChange) => {
    setJobs((all) => all.map((j) => (j.id === job.id ? { ...j, start: c.start ?? undefined, end: c.end ?? undefined } : j)));
    setLast(`onChangeDates(${job.id}, ${JSON.stringify(c)})`);
  };
  return (
    <>
      <TimelineView {...common} items={jobs} onChangeDates={change} locked={locked} />
      <p style={{ fontFamily: 'var(--tenon-text-code-family)', fontSize: 'var(--tenon-text-caption-size)' }}>{last}</p>
    </>
  );
}

export const Drag: Story = {
  name: 'Draggable, logging the change',
  render: () => <Draggable />,
};

export const Locked: Story = {
  name: 'Draggable but locked',
  render: () => <Draggable locked />,
};

export const Range: Story = {
  name: 'A fixed range, bars cut at its edges',
  render: () => <TimelineView {...common} from="2026-11-20" to="2026-12-08" dayWidth={36} />,
};

/* No groupBy: one set of rows, no lane heads. */
export const Flat: Story = {
  name: 'No lanes',
  render: () => <TimelineView {...common} groupBy={undefined} items={JOBS.filter((j) => j.lane === 'roof')} />,
};

export const Narrow: Story = {
  name: 'Narrow screen, scrolls sideways',
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <TimelineView {...common} />
    </div>
  ),
};

export const Empty: Story = {
  name: 'Nothing to draw',
  render: () => <TimelineView {...common} items={[] as Job[]} empty="No jobs booked this winter." />,
};
