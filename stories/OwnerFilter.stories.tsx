import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { OwnerFilter } from '../src';
import type { OwnerFilterProps } from '../src';

const meta = {
  title: 'Components/FilterBar/OwnerFilter',
  component: OwnerFilter,
  tags: ['autodocs'],
  args: { owners: [], value: '', onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component: 'Whose things the page shows, the same control in both apps. Everyone, then Me when `me` is one of the owners, then the others in the order given, then Unassigned when asked for. Segmented buttons up to `segmentedMax` choices (4), a dropdown above. A value no choice matches, from an old link, is still listed. The app works out who owns what and the counts.',
      },
    },
  },
} satisfies Meta<typeof OwnerFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

function Live(props: Omit<OwnerFilterProps, 'value' | 'onChange'> & { start?: string }) {
  const [value, setValue] = useState(props.start ?? '');
  return <OwnerFilter {...props} value={value} onChange={setValue} />;
}

const TEAM = [
  { key: 'tiago@example.com', label: 'Tiago P.', initial: 'TP', count: 12 },
  { key: 'jerome@example.com', label: 'Jerome D.', initial: 'JD', count: 7 },
  { key: 'ana@example.com', label: 'Ana S.', initial: 'AS', count: 3 },
  { key: 'vasco@example.com', label: 'Vasco P.', initial: 'VP', count: 2 },
];

/* The task board's case: everyone, or just mine, with a face on Me. */
export const BenchMine: Story = {
  render: () => <Live owners={[TEAM[0]]} me={TEAM[0].key} total={31} />,
};

/* Binder's Handled by: four people and nobody is past four, so a dropdown, with Binder's words. */
export const BinderHandledBy: Story = {
  render: () => (
    <Live owners={TEAM} me={TEAM[0].key} unassigned={4} aria-label="Handled by"
      everyoneLabel="Anyone" unassignedLabel="Nobody" />
  ),
};

/* Two people and nobody: still segmented. */
export const SmallTeam: Story = {
  render: () => <Live owners={TEAM.slice(0, 2)} me={TEAM[0].key} unassigned total={23} />,
};

/* Forced into a dropdown even though it would fit. */
export const AlwaysDropdown: Story = {
  render: () => <Live owners={TEAM.slice(0, 2)} form="dropdown" />,
};

/* An old link names someone no longer on the list: they are still shown, picked. */
export const StaleValue: Story = {
  render: () => <Live owners={TEAM.slice(0, 1)} start="left@example.com" />,
};
