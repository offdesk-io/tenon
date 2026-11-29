import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, DrawerSection } from '../src';

const meta = {
  title: 'Components/DrawerSection',
  component: DrawerSection,
  tags: ['autodocs'],
  args: { title: 'Outputs' },
  decorators: [(Story) => <div style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 'var(--tenon-dimension-150)' }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: "A drawer's section, the task board's: a rule above it, a title that folds it away, and a count and buttons beside the title. A native <details>, so it uses no hooks.",
      },
    },
  },
} satisfies Meta<typeof DrawerSection>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = (text: string) => <p className="tenon-body-sm" style={{ margin: 0 }}>{text}</p>;

export const Folding: Story = {
  args: {
    title: 'Subtasks',
    count: 3,
    action: <Button size="sm" variant="secondary">Add sub-task</Button>,
    children: <>{row('Measure the shelf')}{row('Buy the brackets')}{row('Fix it to the wall')}</>,
  },
};

export const StartsShut: Story = {
  args: { title: 'History', open: false, children: row('Asked the research agent for supplier prices.') },
};

/* Title, a heading with no fold, then Outputs with subsections, one of them
   empty and so not folding either. The rule sits between top-level sections. */
export const ASideColumn: Story = {
  render: () => (
    <>
      <DrawerSection title="Title" collapsible={false}>
        <input className="tenon-field__control" defaultValue="Put up the garage shelf" aria-label="Title" />
      </DrawerSection>
      <DrawerSection title="Outputs">
        <DrawerSection sub title="Message suggestions" count={2}>
          {row('Ask Mia whether Saturday still works.')}
          {row('Tell the neighbour about the drilling.')}
        </DrawerSection>
        <DrawerSection sub title="Files" empty="None yet." />
      </DrawerSection>
      <DrawerSection title="History" empty="None yet." />
    </>
  ),
};
