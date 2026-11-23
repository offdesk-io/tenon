import type { Meta, StoryObj } from '@storybook/react-vite';
import { Column, ListView, Pill } from '../src';
import type { ViewStatus } from '../src';

const meta = {
  title: 'Views/ListView',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A divided list for an app screen: rows with a rule between them, under group headings with a count. It draws no panel, so it sits in a Column, a Drawer or on the page.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* Made up: a lending library's shelf of tools, nothing anyone owns. */
interface Loan { id: string; tool: string; state: 'out' | 'due' | 'back'; month: string; note: string; days: number }

const LOANS: Loan[] = [
  { id: 'l1', tool: 'Hedge trimmer', state: 'out', month: '2026-11', note: 'Out for 3 days', days: 3 },
  { id: 'l2', tool: 'Wallpaper steamer', state: 'due', month: '2026-11', note: 'Due back Friday', days: 6 },
  { id: 'l3', tool: 'Tile cutter', state: 'back', month: '2026-10', note: 'Returned clean', days: 2 },
  { id: 'l4', tool: 'Pressure washer', state: 'out', month: '2026-11', note: 'Out for 1 day', days: 1 },
  { id: 'l5', tool: 'Ladder, 3 m', state: 'back', month: '2026-09', note: 'Returned with a scuff', days: 4 },
  { id: 'l6', tool: 'Carpet cleaner', state: 'due', month: '2026-11', note: 'Due back today', days: 7 },
];

const STATUS: Record<Loan['state'], ViewStatus> = {
  out: { label: 'Out', tone: 'accent' },
  due: { label: 'Due', tone: 'warning' },
  back: 'Back',
};

const row = {
  items: LOANS,
  getKey: (l: Loan) => l.id,
  getTitle: (l: Loan) => l.tool,
  getMeta: (l: Loan) => l.note,
  getStatus: (l: Loan) => STATUS[l.state],
};

export const ByStatus: Story = {
  name: 'Grouped by status, in a set order',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <ListView
        {...row}
        groupBy={(l) => l.state}
        groups={[
          { key: 'due', label: 'Due back', description: 'Chase these first.' },
          { key: 'out', label: 'Out' },
          { key: 'back', label: 'Back on the shelf' },
          { key: 'lost', label: 'Lost' },
        ]}
        showEmptyGroups
        emptyGroup="Nothing lost."
        sort={(a, b) => b.days - a.days}
        onOpen={() => {}}
      />
    </div>
  ),
};

const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

/* Months as groups: the app names them in the order it wants, newest first,
   and draws its own row. Inside a Column, which is the frame. */
export const ByMonth: Story = {
  name: 'Grouped by month, own row, in a Column',
  render: () => {
    const months = [...new Set(LOANS.map((l) => l.month))].sort().reverse();
    return (
      <div style={{ maxWidth: 420 }}>
        <Column title="Loans" titleAs="h3" layout="prose" count={LOANS.length}>
          <ListView
            {...row}
            groupTitleAs="h4"
            groupBy={(l) => l.month}
            groups={months.map((m) => ({ key: m, label: MONTH.format(new Date(`${m}-01T12:00`)) }))}
            renderRow={(l) => (
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <span>{l.tool}</span>
                <Pill>{l.days} {l.days === 1 ? 'day' : 'days'}</Pill>
              </div>
            )}
          />
        </Column>
      </div>
    );
  },
};

export const Ungrouped: Story = {
  name: 'One list, no headings',
  render: () => <div style={{ maxWidth: 560 }}><ListView {...row} sort={(a, b) => a.tool.localeCompare(b.tool)} /></div>,
};

export const Empty: Story = {
  render: () => <ListView items={[] as Loan[]} getKey={(l) => l.id} empty="No loans yet." />,
};
