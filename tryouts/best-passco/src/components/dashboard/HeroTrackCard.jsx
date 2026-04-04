import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Play, Sparkles } from 'lucide-react';
import PillTag from './PillTag';

export default function HeroTrackCard({ track, onPrimaryAction }) {
  const metadataLabels = ['Approach', 'Support', 'Outcome'];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[40px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow-strong)] transition-colors duration-300 md:p-7 lg:p-8"
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(circle at top left, var(--lumi-dash-accent-soft), transparent 28%), radial-gradient(circle at bottom right, var(--lumi-dash-warm-soft), transparent 26%)',
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch">
        <div className="relative z-10 flex flex-col justify-between">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <PillTag tone="accent">{track.badge}</PillTag>
              <span className="rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                {track.level}
              </span>
            </div>

            <h1 className="max-w-[9ch] text-[44px] font-semibold leading-[0.92] tracking-[-0.06em] text-[var(--lumi-dash-text)] md:text-[58px]">
              {track.title}
            </h1>
            <p className="mt-5 max-w-[48ch] text-sm leading-8 text-[var(--lumi-dash-text-muted)] md:text-[15px]">
              {track.description}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {track.metadata.map((item, index) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-4 shadow-[var(--lumi-dash-shadow)]"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                    {metadataLabels[index] || 'Signal'}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 tracking-[-0.02em] text-[var(--lumi-dash-text)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-[28px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-4 shadow-[var(--lumi-dash-shadow)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                  Recommended next step
                </p>
                <p className="mt-2 max-w-[28ch] text-sm leading-6 text-[var(--lumi-dash-text-muted)]">
                  A quieter layout that keeps your next action easy to spot.
                </p>
              </div>

              <button
                type="button"
                onClick={onPrimaryAction}
                className="lumi-dash-focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--lumi-dash-accent)] px-6 py-4 text-sm font-semibold text-white shadow-[var(--lumi-dash-shadow)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-fit"
              >
                {track.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-[var(--lumi-dash-accent-soft)] blur-3xl" />
          <div className="absolute bottom-10 right-10 h-24 w-24 rounded-full bg-[var(--lumi-dash-warm-soft)] blur-3xl" />

          <div
            className="relative z-10 h-full rounded-[34px] border border-[var(--lumi-dash-border)] p-5 shadow-[var(--lumi-dash-shadow)] md:p-6"
            style={{
              background:
                'linear-gradient(180deg, var(--lumi-dash-surface-soft) 0%, var(--lumi-dash-surface) 100%)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
                  Study Flow
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--lumi-dash-text)]">
                  Today&apos;s guided sequence
                </h3>
              </div>

              <span className="rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)]/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)] shadow-[var(--lumi-dash-shadow)]">
                Guided path
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[1.04fr_0.96fr]">
              <article className="rounded-[28px] bg-[#F6C764] p-5 shadow-[var(--lumi-dash-shadow-strong)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-black/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#584119]">
                    Warm-up
                  </span>
                  <span className="text-[11px] font-semibold text-[#6f5120]">15 min</span>
                </div>

                <p className="mt-4 text-base font-semibold tracking-[-0.02em] text-[#3d2c12]">
                  Exam warm-up session
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="h-3 w-14 rounded-full bg-black/15" />
                  <span className="h-3 w-7 rounded-full bg-black/15" />
                  <span className="h-3 w-16 rounded-full bg-black/15" />
                </div>
                <div className="mt-5 h-2 rounded-full bg-black/10">
                  <div className="h-full w-[68%] rounded-full bg-white/75" />
                </div>
              </article>

              <article className="rounded-[28px] bg-[#9d73f5] p-5 text-white shadow-[var(--lumi-dash-shadow-strong)]">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                  Topic review
                </span>
                <p className="mt-4 text-base font-semibold tracking-[-0.02em]">
                  Functions and graphs
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>4 focused tasks</span>
                </div>
                <div className="mt-5 h-2 rounded-full bg-white/15">
                  <div className="h-full w-[54%] rounded-full bg-white/80" />
                </div>
              </article>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1.14fr_0.86fr]">
              <article className="rounded-[28px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)]/85 p-5 shadow-[var(--lumi-dash-shadow)]">
                <div className="flex items-center gap-4">
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-[18px] bg-black/12">
                    <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                      Starter lesson
                    </p>
                    <p className="mt-1 truncate text-base font-semibold tracking-[-0.02em] text-[var(--lumi-dash-text)]">
                      Two-minute concept refresher
                    </p>
                  </div>
                </div>

                <div className="mt-5 h-2 rounded-full bg-[var(--lumi-dash-accent-soft)]">
                  <div className="h-full w-[58%] rounded-full bg-[var(--lumi-dash-accent)]" />
                </div>
              </article>

              <article className="rounded-[28px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)]/90 p-5 shadow-[var(--lumi-dash-shadow)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--lumi-dash-text-soft)]">
                  Next up
                </p>
                <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-[var(--lumi-dash-text)]">
                  Past questions
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--lumi-dash-accent)]">
                  <Sparkles className="h-4 w-4" />
                  <span>12 questions</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--lumi-dash-text-muted)]">
                  Move into applied practice after the warm-up block.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
