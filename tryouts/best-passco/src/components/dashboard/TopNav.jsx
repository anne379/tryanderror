import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Flame, User, Zap } from 'lucide-react';
import StatPill from './StatPill';
import ThemeToggle from './ThemeToggle';

export default function TopNav({
  navItems,
  activeItem,
  onItemChange,
  onPremiumClick,
  streakCount,
  progressPercent,
  theme,
  onThemeToggle,
  onProfileClick,
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[32px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-shell)] px-5 py-4 shadow-[var(--lumi-dash-shadow)] backdrop-blur-2xl transition-colors duration-300"
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <div className="flex shrink-0 items-center gap-3">
            <img src="/logo.png" alt="Lumi" className="h-10 w-10 rounded-2xl object-contain" />
            <span className="text-[34px] font-semibold tracking-[-0.07em] text-[var(--lumi-dash-text)]">
              Lumi
            </span>
          </div>

          <nav
            className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-1"
            aria-label="Dashboard navigation"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeItem;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onItemChange(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`lumi-dash-focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                    isActive
                      ? 'bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)] shadow-[var(--lumi-dash-shadow)]'
                      : 'text-[var(--lumi-dash-text-muted)] hover:bg-[var(--lumi-dash-surface)] hover:text-[var(--lumi-dash-text)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onPremiumClick}
            className="lumi-dash-focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--lumi-dash-warm)] bg-[var(--lumi-dash-surface)] px-4 py-2 text-sm font-semibold text-[var(--lumi-dash-text)] shadow-[var(--lumi-dash-shadow)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <Crown className="h-4 w-4 text-[var(--lumi-dash-warm)]" />
            <span>Go Premium</span>
          </button>

          <StatPill icon={Flame} value={streakCount} tone="warm" />
          <StatPill icon={Zap} value={`${progressPercent}%`} tone="accent" />
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />

          <button
            type="button"
            onClick={onProfileClick}
            aria-label="Open profile menu"
            className="lumi-dash-focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] text-[var(--lumi-dash-text)] shadow-[var(--lumi-dash-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lumi-dash-border-strong)]"
          >
            <User className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
