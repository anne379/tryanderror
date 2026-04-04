import React from 'react';
import { Moon, SunMedium } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="lumi-dash-focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] text-[var(--lumi-dash-text)] shadow-[var(--lumi-dash-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lumi-dash-border-strong)]"
    >
      {isDark ? <SunMedium className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}
