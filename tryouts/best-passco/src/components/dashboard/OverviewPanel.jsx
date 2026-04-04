import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import ShortcutTabs from './ShortcutTabs';

const toneClasses = {
  accent:
    'border-transparent bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)]',
  warm: 'border-transparent bg-[var(--lumi-dash-warm-soft)] text-[var(--lumi-dash-warm)]',
  success:
    'border-transparent bg-[rgba(39,155,112,0.14)] text-[var(--lumi-dash-success)]',
  neutral:
    'border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-muted)] text-[var(--lumi-dash-text)]',
};

export default function OverviewPanel({ shortcuts, onShortcutSelect, summaryItems }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[36px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-7"
    >
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
            Study Overview
          </p>
          <h2 className="text-[30px] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--lumi-dash-text)]">
            Everything important in one place
          </h2>
        </div>

        <p className="max-w-[42ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
          Move between key study spaces quickly, then use the summary cards to decide what deserves
          your attention next.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="rounded-[30px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-5 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-6">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
                Quick Actions
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--lumi-dash-text)]">
                Jump back in without friction
              </h3>
            </div>

            <span className="rounded-full bg-[var(--lumi-dash-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--lumi-dash-accent)]">
              Structured flow
            </span>
          </div>

          <ShortcutTabs items={shortcuts} onSelect={onShortcutSelect} />

          <p className="mt-4 max-w-[46ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
            Use these shortcuts to move between daily practice, mock exams, progress checks, and
            onboarding updates without losing context.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {summaryItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: 0.12 + index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[28px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-5 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300"
              >
                <span
                  className={cn(
                    'inline-flex h-11 w-11 items-center justify-center rounded-[16px] border',
                    toneClasses[item.tone || 'neutral']
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                  {item.label}
                </p>
                <p className="mt-2 text-[24px] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--lumi-dash-text)]">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
                  {item.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
