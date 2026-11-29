import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Dropdown, FilterBar, FilterSearch } from '../src';

const meta = {
  title: 'Components/FilterBar/FilterSearch',
  component: FilterSearch,
  tags: ['autodocs'],
  args: { 'aria-label': 'Search tasks', value: '', onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component: 'The search box for FilterBar\'s right end: a small Input with a magnifier. Below 640px it folds to the magnifier; tapping it opens the field with Cancel beside it, and Cancel or Escape empties and folds it again. While it holds a search the folded button wears the accent edge and says what it is searching for. No hooks: the fold is an attribute the buttons set.',
      },
    },
  },
} satisfies Meta<typeof FilterSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

function Live({ start = '' }: { start?: string }) {
  const [q, setQ] = useState(start);
  return <FilterSearch aria-label="Search tasks" placeholder="Search tasks…" value={q} onChange={setQ} />;
}

export const Field: Story = { render: () => <Live /> };
export const Searching: Story = { render: () => <Live start="shed" /> };

/* At phone width: the magnifier, which opens the field. */
export const Narrow: Story = {
  render: () => <div style={{ width: 360 }}><Live start="shed" /></div>,
  globals: { viewport: { value: 'mobile1' } },
  parameters: { docs: { description: { story: 'The fold follows the window, not the box: open this story on its own and narrow the window below 640px.' } } },
};

/* The right slot as both apps fill it: search, a dropdown filter, a create button. */
function RightSlot() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  return (
    <FilterBar
      aria-label="Filter organisations"
      top={0}
      search={<FilterSearch aria-label="Filter organisations" placeholder="Filter organisations…" value={q} onChange={setQ} />}
      right={(
        <>
          <Dropdown aria-label="Status" value={status} onChange={setStatus}
            options={[{ value: '', label: 'Any status' }, { value: 'active', label: 'Active' }]} />
          <Button size="sm" variant="secondary">+ Add organisation</Button>
        </>
      )}
      activeCount={(q ? 1 : 0) + (status ? 1 : 0)}
      onClearAll={() => { setQ(''); setStatus(''); }}
    />
  );
}
export const InTheRightSlot: Story = { parameters: { layout: 'fullscreen' }, render: () => <RightSlot /> };
