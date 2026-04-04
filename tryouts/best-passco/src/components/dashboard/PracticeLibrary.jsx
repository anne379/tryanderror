import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import CourseCard from './CourseCard';
import PillTag from './PillTag';

export default function PracticeLibrary({
  eyebrow,
  title,
  subtitle,
  buttonLabel,
  onButtonClick,
  items,
  onItemClick,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[36px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-7"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
            {eyebrow}
          </p>
          <h2 className="text-[30px] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--lumi-dash-text)]">
            {title}
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">{subtitle}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PillTag tone="outline" className="normal-case tracking-normal text-[12px] font-medium">
              {items.length} resources ready
            </PillTag>
            <PillTag tone="accent" className="normal-case tracking-normal text-[12px] font-medium">
              Pick one clear next step
            </PillTag>
          </div>
        </div>

        <button
          type="button"
          onClick={onButtonClick}
          className="lumi-dash-focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] px-5 py-3 text-sm font-semibold text-[var(--lumi-dash-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lumi-dash-border-strong)] hover:bg-[var(--lumi-dash-surface-muted)]"
        >
          {buttonLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item, index) => (
          <CourseCard
            key={item.id}
            course={item}
            onClick={onItemClick}
            delay={0.14 + index * 0.04}
          />
        ))}
      </div>
    </motion.section>
  );
}
