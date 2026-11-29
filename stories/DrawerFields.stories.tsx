import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button, DrawerField, DrawerFieldRow, DrawerFields, DrawerSection, Dropdown, StepSlider, TagChip, Textarea,
} from '../src';

const meta = {
  title: 'Components/DrawerFields',
  component: DrawerFields,
  tags: ['autodocs'],
  // The panel's contents, shared with the Drawer story, not a story itself.
  excludeStories: ['TaskFields'],
  parameters: {
    docs: {
      description: {
        component: "A drawer's body in two columns, the task board's: the thing's own fields on the left, what hangs off it on the right. Side by side once the box is 700px wide, stacked under that, measured on the box itself so a drawer dragged wider gets its second column. DrawerField labels any control in Field's label; DrawerFieldRow puts two side by side. None of them uses a hook.",
      },
    },
  },
} satisfies Meta<typeof DrawerFields>;

export default meta;
type Story = StoryObj<typeof meta>;

const IMPACT = [{ value: '', label: '—' }, { value: 'low', label: 'Low' }, { value: 'med', label: 'Med' }, { value: 'high', label: 'High' }];
const EFFORT = [{ value: '', label: '—' }, { value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }];
const BUCKETS = [{ value: 'home', label: 'Home' }, { value: 'garden', label: 'Garden' }, { value: 'errands', label: 'Errands' }];

const row = (text: string) => <p className="tenon-body-sm" style={{ margin: 0 }}>{text}</p>;

/* A made-up chore, laid out as the task board lays a task. */
export function TaskFields() {
  const [bucket, setBucket] = useState('home');
  const [impact, setImpact] = useState('med');
  const [effort, setEffort] = useState('s');
  return (
    <DrawerFields
      side={(
        <>
          <DrawerSection title="Outputs">
            <DrawerSection sub title="Message suggestions" count={2}>
              {row('Ask Mia whether Saturday still works.')}
              {row('Tell the neighbour about the drilling.')}
            </DrawerSection>
            <DrawerSection sub title="Files" empty="None yet." />
          </DrawerSection>
          <DrawerSection title="History" empty="None yet." />
        </>
      )}
    >
      <DrawerSection title="Title" collapsible={false}>
        <input className="tenon-field__control" defaultValue="Put up the garage shelf" aria-label="Title" />
      </DrawerSection>
      <DrawerSection title="Details" layout="form">
        <DrawerField label="Bucket">
          <Dropdown aria-label="Bucket" options={BUCKETS} value={bucket} onChange={setBucket} />
        </DrawerField>
        <DrawerSection sub title="Description">
          <Textarea aria-label="Description" defaultValue="Two brackets, the long level, and the 8mm bit." rows={3} />
        </DrawerSection>
        <DrawerFieldRow>
          <DrawerField label="Impact"><StepSlider aria-label="Impact" steps={IMPACT} value={impact} onChange={setImpact} /></DrawerField>
          <DrawerField label="Effort"><StepSlider aria-label="Effort" steps={EFFORT} value={effort} onChange={setEffort} /></DrawerField>
        </DrawerFieldRow>
        <DrawerField label="Tags" hint="Click a tag to edit it.">
          <div style={{ display: 'flex', gap: 'var(--tenon-dimension-075)', flexWrap: 'wrap' }}>
            <TagChip label="where" value="garage" onCommit={() => {}} />
            <TagChip label="needs" value="drill" onCommit={() => {}} />
          </div>
        </DrawerField>
      </DrawerSection>
      <DrawerSection title="Subtasks" count={2} action={<Button size="sm" variant="secondary">Add sub-task</Button>}>
        {row('Buy the brackets')}
        {row('Fix it to the wall')}
      </DrawerSection>
    </DrawerFields>
  );
}

export const Wide: Story = {
  render: () => <div style={{ width: 820 }}><TaskFields /></div>,
};

export const Narrow: Story = {
  render: () => <div style={{ width: 400 }}><TaskFields /></div>,
};
