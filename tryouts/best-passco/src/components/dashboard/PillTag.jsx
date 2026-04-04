import React from 'react';
import { cn } from '../../utils/cn';

const toneClasses = {
  neutral:
    'border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-muted)] text-[var(--lumi-dash-text)]',
  accent:
    'border-transparent bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)]',
  warm: 'border-transparent bg-[var(--lumi-dash-warm-soft)] text-[var(--lumi-dash-warm)]',
  outline:
    'border-[var(--lumi-dash-border)] bg-transparent text-[var(--lumi-dash-text-muted)]',
};

export default function PillTag({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-[0.18em] transition-colors duration-300',
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
