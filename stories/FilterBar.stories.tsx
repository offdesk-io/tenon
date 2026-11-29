import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Dropdown, FilterBar, FilterSearch, OwnerFilter, SegmentedControl, ToggleChip, ToggleGroup } from '../src';

const meta = {
  title: 'Components/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: { 'aria-label': 'Filter tasks' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The row under the top bar. Left: navigation, large category filters and the owner filter. Center: the app\'s own, empty by default. Right: search, dropdown filters, then the buttons that make or change things. Sticky under AppHeader unless `top` says otherwise. Clear all appears, with the number, only while `activeCount` is above nought. Below 640px a bar given `narrowStart`, `narrowEnd` or `sheet` collapses to one row: `narrowStart`, a Filters button with the count that opens `sheet` in a BottomSheet, search folded to a magnifier, then `narrowEnd`. The Bench and Binder stories are the same parts arranged for each app, at desktop and at phone width. It draws and reports: the filtering is the app\'s.',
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

/* ---- Two apps, one set of parts ----
   Bench and Binder arranged from the same pieces. The Narrow stories are the
   same compositions at phone width, where each collapses to its one row. */

const BUCKETS = [
  { value: 'all', label: 'All', count: 31 },
  { value: 'garden', label: 'Garden', count: 9, colour: 'var(--tenon-chart-3)' },
  { value: 'shed', label: 'Shed', count: 14, colour: 'var(--tenon-chart-5)' },
  { value: 'house', label: 'House', count: 8, colour: 'var(--tenon-chart-8)' },
];
const ME = { key: 'tiago@example.com', label: 'Tiago P.', initial: 'TP', count: 6 };

function BenchBar() {
  const [buckets, setBuckets] = useState<string[]>([]);
  const [owner, setOwner] = useState('');
  const [agents, setAgents] = useState(false);
  const [q, setQ] = useState('');
  const toggle = (v: string) => setBuckets(v === 'all' ? [] : buckets.includes(v) ? buckets.filter((b) => b !== v) : [...buckets, v]);
  const bucketStrip = (
    <ToggleGroup aria-label="Buckets" value={buckets.length ? buckets : ['all']} onToggle={toggle} options={BUCKETS} />
  );
  const mine = <OwnerFilter owners={[ME]} me={ME.key} total={31} value={owner} onChange={setOwner} />;
  const delegated = (
    <ToggleChip pressed={agents} onClick={() => setAgents(!agents)}>
      {agents ? 'Showing 4 delegated to an agent · show all' : '4 delegated to an agent'}
    </ToggleChip>
  );
  const active = (buckets.length ? 1 : 0) + (owner ? 1 : 0) + (agents ? 1 : 0) + (q ? 1 : 0);
  return (
    <FilterBar
      aria-label="Filter tasks"
      top={0}
      left={<>{bucketStrip}{mine}</>}
      search={<FilterSearch aria-label="Search tasks" placeholder="Search tasks…" value={q} onChange={setQ} />}
      right={<>{delegated}<Button size="sm" variant="ghost">Edit buckets</Button></>}
      activeCount={active}
      onClearAll={() => { setBuckets([]); setOwner(''); setAgents(false); setQ(''); }}
      narrowStart={bucketStrip}
      sheet={<>{mine}{delegated}</>}
    />
  );
}

const KINDS = [{ value: 'lead', label: 'Leads' }, { value: 'client', label: 'Clients' }, { value: 'partner', label: 'Partners' }];
const TEAM = [
  ME,
  { key: 'jerome@example.com', label: 'Jerome D.', initial: 'JD', count: 11 },
  { key: 'ana@example.com', label: 'Ana S.', initial: 'AS', count: 4 },
  { key: 'vasco@example.com', label: 'Vasco P.', initial: 'VP', count: 2 },
];

function BinderBar() {
  const [kind, setKind] = useState('lead');
  const [view, setView] = useState('list');
  const [owner, setOwner] = useState('');
  const [status, setStatus] = useState('');
  const [tag, setTag] = useState('');
  const [q, setQ] = useState('');
  const kindControl = <SegmentedControl aria-label="Kind" options={KINDS} value={kind} onChange={setKind} />;
  const viewControl = <SegmentedControl aria-label="View" options={[{ value: 'list', label: 'List' }, { value: 'columns', label: 'Board' }]} value={view} onChange={setView} />;
  const handledBy = (
    <OwnerFilter aria-label="Handled by" owners={TEAM} me={ME.key} unassigned={3} everyoneLabel="Anyone" unassignedLabel="Nobody"
      value={owner} onChange={setOwner} />
  );
  const statusControl = <Dropdown aria-label="Status" value={status} onChange={setStatus} options={STATUSES} />;
  const tagControl = (
    <Dropdown aria-label="Tag" value={tag} onChange={setTag}
      options={[{ value: '', label: 'Any tag' }, { value: 'design', label: 'design' }, { value: 'retail', label: 'retail' }]} />
  );
  const active = (owner ? 1 : 0) + (status ? 1 : 0) + (tag ? 1 : 0) + (q ? 1 : 0);
  return (
    <FilterBar
      aria-label="Filter organisations"
      top={0}
      left={<>{kindControl}{viewControl}{handledBy}</>}
      search={<FilterSearch aria-label="Filter organisations" placeholder="Filter organisations…" value={q} onChange={setQ} />}
      right={<>{statusControl}{tagControl}<Button size="sm" variant="secondary">+ Add organisation</Button></>}
      activeCount={active}
      onClearAll={() => { setOwner(''); setStatus(''); setTag(''); setQ(''); }}
      narrowStart={kindControl}
      sheet={<>{viewControl}{handledBy}{statusControl}{tagControl}</>}
      narrowEnd={<Button variant="secondary" iconOnly aria-label="Add organisation">+</Button>}
    />
  );
}

const phone = { globals: { viewport: { value: 'mobile1', isRotated: false } } };

export const BenchStyle: Story = { render: () => <BenchBar /> };
export const BenchStyleNarrow: Story = { ...phone, render: () => <BenchBar /> };
export const BinderStyle: Story = { render: () => <BinderBar /> };
export const BinderStyleNarrow: Story = { ...phone, render: () => <BinderBar /> };
