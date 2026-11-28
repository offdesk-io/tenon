import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge, Card, Progress, Tag } from '../src';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: { title: 'Write the Tenon migration note' },
  parameters: {
    docs: { description: { component: "A task board's card, renamed. Every row is optional except the title." } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: {
    accent: 'var(--tenon-chart-3)',
    eyebrow: 'design system',
    eyebrowEnd: <Tag tone="info">needs you</Tag>,
    titleAs: 'h3',
    lead: '12',
    action: <Badge count={2} label="notes" />,
    tags: <><Tag tone="warning">due Friday</Tag><Tag tone="neutral">2 steps</Tag></>,
    meta: 'Design System · added 14 Sep',
    summary: 'Every row here is optional. Leave the accent off and no mark is drawn, which is not the same as drawing a grey one.',
    footer: '2 notes',
    draggable: true,
  },
};

export const AccentAndEyebrow: Story = {
  args: {
    accent: 'var(--tenon-chart-9)',
    eyebrow: 'blocked',
    title: 'Waiting on the API key',
    summary: 'An accent and an eyebrow, and nothing else.',
  },
};

export const NoAccent: Story = {
  args: {
    title: 'No accent at all',
    summary: 'Nothing to mark, so nothing is marked.',
    meta: 'Queue',
  },
};

export const RaisedAndInteractive: Story = {
  args: {
    elevation: 'raised',
    interactive: true,
    tabIndex: 0,
    title: 'Raised and interactive',
    summary: 'Hover it, then tab to it.',
    body: <Progress value={5} max={8} label="5/8 steps" />,
  },
};

function Ticking() {
  const [done, setDone] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <Card
        accent="var(--tenon-chart-4)"
        title="Book the van"
        meta="Garden · this week"
        done={done}
        onDoneChange={setDone}
      />
      <Card
        accent="var(--tenon-chart-2)"
        title="Already done, dimmed until hovered"
        meta="Shed"
        done
        onDoneChange={() => {}}
      />
    </div>
  );
}

export const TickAndDone: Story = { name: 'Tick box and done', render: () => <Ticking /> };

/* A reference list, as the task board's Overview draws one: a tick, a quiet
   Dismiss that shows on hover, and a dismissed card left in place with
   Restore. Made-up chores. */
function Dismissing() {
  const [gone, setGone] = useState<Record<string, boolean>>({ c: true });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const cards = [
    { id: 'a', title: 'Oil the gate hinges', meta: 'Yard · quick win' },
    { id: 'b', title: 'Sort the seed tins', meta: 'Shed · quick win', label: 'Not this week' },
    { id: 'c', title: 'Sweep the porch', meta: 'Yard · quick win' },
  ];
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 340 }}>
      {cards.map((c) => (
        <Card
          key={c.id}
          accent="var(--tenon-chart-6)"
          title={c.title}
          meta={c.meta}
          done={done[c.id]}
          onDoneChange={(v) => setDone((d) => ({ ...d, [c.id]: v }))}
          onDismiss={() => setGone((g) => ({ ...g, [c.id]: true }))}
          dismissLabel={c.label}
          dismissed={gone[c.id]}
          onRestore={() => setGone((g) => ({ ...g, [c.id]: false }))}
        />
      ))}
    </div>
  );
}

export const DismissAndRestore: Story = { name: 'Dismiss and restore', render: () => <Dismissing /> };
