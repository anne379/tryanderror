import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function CourseCard({ course, onClick, delay = 0 }) {
  const Icon = course.icon;
  const title = course.name || course.title;

  return (
    <motion.button
      type="button"
      onClick={() => onClick?.(course)}
      aria-label={`Open ${title}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: [0.22, 1, 0.36, 1] }}
      className="lumi-dash-focus-ring group flex h-full flex-col rounded-[30px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-5 text-left shadow-[var(--lumi-dash-shadow)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--lumi-dash-border-strong)] hover:shadow-[var(--lumi-dash-shadow-strong)]"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <span
          className={cn(
            'inline-flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br text-white shadow-[var(--lumi-dash-shadow)]',
            course.tileClass
          )}
        >
          <Icon className="h-6 w-6" />
        </span>

        {course.value ? (
          <span className="rounded-full bg-[var(--lumi-dash-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--lumi-dash-accent)]">
            {course.value}
          </span>
        ) : null}
      </div>

      <h3 className="mb-2 text-lg font-semibold tracking-[-0.03em] text-[var(--lumi-dash-text)]">
        {title}
      </h3>
      <p className="mb-5 text-sm leading-7 text-[var(--lumi-dash-text-muted)]">{course.description}</p>

      <div className="mt-auto flex items-center justify-between text-sm font-medium">
        <span className="text-[var(--lumi-dash-text-soft)] transition-colors duration-200 group-hover:text-[var(--lumi-dash-text-muted)]">
          {course.footerLabel || 'Open practice'}
        </span>
        <ArrowRight className="h-4 w-4 text-[var(--lumi-dash-accent)] transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </motion.button>
  );
}
