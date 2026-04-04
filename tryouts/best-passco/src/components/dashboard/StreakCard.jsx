import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';

export default function StreakCard({ streakCount, streakDays, message }) {
  const streakDayList = Array.isArray(streakDays) ? streakDays : [];
  const activeDays = streakDayList.filter((day) => day.active).length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[34px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-7"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
            Daily Streak
          </p>
          <div className="flex items-end gap-2">
            <span className="text-6xl font-semibold leading-none tracking-[-0.06em] text-[var(--lumi-dash-text)]">
              {streakCount}
            </span>
            <span className="pb-2 text-sm font-medium text-[var(--lumi-dash-text-muted)]">days</span>
          </div>
          <span className="mt-3 inline-flex rounded-full bg-[var(--lumi-dash-warm-soft)] px-3 py-1 text-xs font-semibold text-[var(--lumi-dash-warm)]">
            {activeDays}/{streakDayList.length} practice days this week
          </span>
        </div>

        <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--lumi-dash-warm-soft)] text-[var(--lumi-dash-warm)]">
          <Flame className="h-4 w-4" />
        </span>
      </div>

      <p className="mb-5 max-w-[28ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">{message}</p>

      <div className="grid grid-cols-5 gap-2.5 rounded-[26px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-4">
        {streakDayList.map((day) => (
          <div key={day.label} className="flex flex-col items-center gap-2">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm transition-colors duration-300 ${
                day.active
                  ? 'border-transparent bg-[linear-gradient(135deg,var(--lumi-dash-accent),var(--lumi-dash-warm))] text-white shadow-[var(--lumi-dash-shadow)]'
                  : 'border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] text-[var(--lumi-dash-text-soft)]'
              }`}
            >
              <Zap className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-[var(--lumi-dash-text-soft)]">{day.label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
