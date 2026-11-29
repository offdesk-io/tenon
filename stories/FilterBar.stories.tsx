import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Dropdown, FilterBar, SegmentedControl, ToggleGroup } from '../src';

const meta = {
  title: 'Components/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: { 'aria-label': 'Filter tasks' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The row under the top bar. Left: navigation, large category filters and the owner filter. Center: the app\'s own, empty by default. Right: search, dropdown filters, then the buttons that make or change things. Sticky under AppHeader unless `top` says otherwise. Clear all appears, with the number, only while `activeCount` is above nought. It draws and reports: the filtering is the app\'s.',
      },
    },
  },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const VIEWS = [{ value: 'board', label: 'Board' }, { value: 'list', label: 'List' }];
const STATUSES = [
  { value: '', label: 'Any status' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
];

function Shell() {
  const [view, setView] = useState('board');
  const [status, setStatus] = useState('');
  return (
    <FilterBar
      aria-label="Filter organisations"
      top={0}
      left={<SegmentedControl aria-label="View" options={VIEWS} value={view} onChange={setView} />}
      right={(
        <>
          <Dropdown aria-label="Status" options={STATUSES} value={status} onChange={setStatus} />
          <Button size="sm" variant="secondary">+ Add organisation</Button>
        </>
      )}
      activeCount={status ? 1 : 0}
      onClearAll={() => setStatus('')}
    />
  );
}

export const Slots: Story = { render: () => <Shell /> };

/* Something in the middle: here a strip of themes. */
export const WithCenter: Story = {
  args: {
    top: 0,
    left: <SegmentedControl aria-label="View" options={VIEWS} value="board" onChange={() => {}} />,
    center: (
      <ToggleGroup aria-label="Themes" value={['garden']} onToggle={() => {}}
        options={[{ value: 'garden', label: 'Garden' }, { value: 'shed', label: 'Shed' }, { value: 'house', label: 'House' }]} />
    ),
    right: <Button size="sm" variant="secondary">Edit</Button>,
  },
};

/* Clear all, shown because two filters are on. */
export const ClearAll: Story = {
  args: {
    top: 0,
    left: <SegmentedControl aria-label="View" options={VIEWS} value="board" onChange={() => {}} />,
    right: <Dropdown aria-label="Status" options={STATUSES} value="active" onChange={() => {}} />,
    activeCount: 2,
    onClearAll: () => {},
  },
};

/* Under AppHeader, sticking at its 53px as the page scrolls. */
export const UnderAppHeader: Story = {
  render: () => (
    <div className="tenon-app-page" style={{ minHeight: '200vh' }}>
      <AppHeader brand={<strong>Binder</strong>} tabs={[{ to: '#p', label: 'Pipeline', current: true }]} />
      <PinnedShell />
      <p style={{ padding: 16 }}>Scroll: the filter row stays under the top bar.</p>
    </div>
  ),
};
function PinnedShell() {
  const [view, setView] = useState('board');
  return (
    <FilterBar
      aria-label="Filter organisations"
      left={<SegmentedControl aria-label="View" options={VIEWS} value={view} onChange={setView} />}
      right={<Button size="sm" variant="secondary">+ Add organisation</Button>}
    />
  );
}
