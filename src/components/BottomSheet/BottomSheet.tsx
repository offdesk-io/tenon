import type { ReactNode, TouchEvent } from 'react';
import { cx } from '../../utils';
import { Modal } from '../Modal/Modal';
import './BottomSheet.css';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Pinned under the body: Done, Clear all. Each button takes an equal share of the width. */
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

/* The swipe is read from the touch events alone, with the start kept on the
   element, so the sheet adds no hooks to Modal's. */
const start = (e: TouchEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  const body = el.parentElement;
  el.dataset.swipeFrom = body && body.scrollTop > 0 ? '' : String(e.touches[0].clientY);
  el.dataset.swipeBy = '0';
};
const move = (e: TouchEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  if (el.dataset.swipeFrom) el.dataset.swipeBy = String(e.touches[0].clientY - Number(el.dataset.swipeFrom));
};

/* A Modal docked to the bottom edge, the task board's phone sheet: the focus
   trap, Escape, the scrim and aria-modal come with Modal, and this adds the
   grip and the swipe down that closes it, unless the body has been scrolled,
   when the swipe is the body's. Full width, rounded at the top only, padded
   for the home bar. */
export function BottomSheet({ open, onClose, title, subtitle, footer, className, children }: BottomSheetProps) {
  const end = (e: TouchEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const swiped = el.dataset.swipeFrom && Number(el.dataset.swipeBy) > 60;
    el.dataset.swipeFrom = '';
    if (swiped) onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title={title} subtitle={subtitle} footer={footer} size="sm"
      className={cx('tenon-bottom-sheet', className)}>
      <div className="tenon-bottom-sheet__inner" onTouchStart={start} onTouchMove={move} onTouchEnd={end}>
        {children}
      </div>
    </Modal>
  );
}
