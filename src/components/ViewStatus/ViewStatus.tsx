import type { ReactNode } from 'react';
import { Pill } from '../Pill/Pill';
import type { PillTone } from '../Pill/Pill';

/* The state word the three page views draw on their default card, cell entry
   and row. A plain string draws a neutral pill; an object picks the tone. An
   app with its own status component passes a render prop instead and never
   touches this. */
export type ViewStatus = string | { label: ReactNode; tone?: PillTone };

export function ViewStatusPill({ status }: { status: ViewStatus | null | undefined }) {
  if (status == null || status === '') return null;
  if (typeof status === 'string') return <Pill>{status}</Pill>;
  return <Pill tone={status.tone}>{status.label}</Pill>;
}

/** Text for a screen reader announcement, from whatever the app gave as a title. */
export function plainText(node: ReactNode, fallback: string): string {
  return typeof node === 'string' || typeof node === 'number' ? String(node) : fallback;
}
