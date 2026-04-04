import React from 'react';
import { motion } from 'framer-motion';
import { PencilLine, Sparkles } from 'lucide-react';
import PillTag from './PillTag';

export default function FocusCard({ userName, goals, courses, onEdit }) {
  const hasGoals = Array.isArray(goals) && goals.length > 0;
  const hasCourses = Array.isArray(courses) && courses.length > 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[34px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
            Your Focus
          </p>
          <h2 className="max-w-[14ch] text-[28px] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--lumi-dash-text)]">
            {userName}, your study plan is clearly defined.
          </h2>
          <p className="mt-3 max-w-[34ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
            Your dashboard stays centered on the goals and courses you selected during onboarding.
          </p>
        </div>

        <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)]">
          <Sparkles className="h-4 w-4" />
        </span>
      </div>

      <div className="space-y-4">
        <div className="rounded-[26px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
            Goals
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hasGoals ? (
              goals.map((goal) => (
                <PillTag
                  key={goal}
                  tone="accent"
                  className="normal-case tracking-normal text-[13px] font-medium"
                >
                  {goal}
                </PillTag>
              ))
            ) : (
              <p className="text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
                Choose a goal to personalize your study plan.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-[26px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
            Courses
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hasCourses ? (
              courses.map((course) => (
                <PillTag key={course} className="normal-case tracking-normal text-[13px] font-medium">
                  {course}
                </PillTag>
              ))
            ) : (
              <p className="text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
                Add courses to see a more tailored practice library.
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="lumi-dash-focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] px-4 py-3.5 text-sm font-semibold text-[var(--lumi-dash-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lumi-dash-border-strong)] hover:bg-[var(--lumi-dash-surface-muted)]"
      >
        <PencilLine className="h-4 w-4" />
        Edit onboarding
      </button>
    </motion.section>
  );
}
