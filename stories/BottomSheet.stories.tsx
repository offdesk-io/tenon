import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomSheet, Button, SegmentedControl } from '../src';

const meta = {
  title: 'Components/BottomSheet',
  component: BottomSheet,
  tags: ['autodocs'],
  args: { open: false, onClose: () => {}, title: 'Filters', children: null },
  parameters: {
    docs: {
      description: {
        component: 'A Modal docked to the bottom edge, the task board\'s phone sheet: full width, rounded at the top, with a grip, and a swipe down on the body closes it unless the body has been scrolled. The focus trap, Escape, the scrim and aria-modal are Modal\'s. Footer buttons share the width at 44px.',
      },
    },
  },
} satisfies Meta<typeof BottomSheet>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [open, setOpen] = useState(true);
  const [view, setView] = useState('list');
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the sheet</Button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Filters" subtitle="3 on"
        footer={<><Button variant="ghost">Clear all</Button><Button onClick={() => setOpen(false)}>Done</Button></>}>
        <SegmentedControl aria-label="View" value={view} onChange={setView}
          options={[{ value: 'list', label: 'List' }, { value: 'columns', label: 'Board' }]} />
      </BottomSheet>
    </>
  );
}

export const Sheet: Story = { render: () => <Demo /> };
export const Narrow: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } }, render: () => <Demo /> };
