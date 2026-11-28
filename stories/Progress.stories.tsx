import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Progress } from '../src';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 3, max: 5 },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: "How far through something a card is: the task board's steps line, a count and a thin bar. The bar is the progressbar, named by the words before it.",
      },
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithWords: Story = { args: { label: '3/5 steps' } };

export const Accent: Story = { args: { value: 62, max: 100, label: '62%', tone: 'accent' } };

export const BarAlone: Story = { args: { label: null, 'aria-label': 'Steps done' } };

export const OnACard: Story = {
  render: () => (
    <Card
      accent="var(--tenon-chart-5)"
      title="Clear out the shed"
      meta="Shed"
      body={<Progress value={3} max={5} label="3/5 steps" />}
    />
  ),
};
