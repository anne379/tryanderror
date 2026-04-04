import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function AskCard({ onAsk }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[30px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-3.5 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300"
    >
      <div className="flex items-center justify-between gap-3 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] px-4 py-3.5 transition-colors duration-300">
        <div className="flex min-w-0 items-center gap-3 text-[var(--lumi-dash-text-muted)]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="truncate text-sm font-medium md:text-[15px]">
            What should you revise next?
          </span>
        </div>

        <button
          type="button"
          onClick={onAsk}
          className="lumi-dash-focus-ring shrink-0 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] px-4 py-2 text-sm font-semibold text-[var(--lumi-dash-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lumi-dash-border-strong)]"
        >
          Ask Lumi
        </button>
      </div>
    </motion.div>
  );
}
