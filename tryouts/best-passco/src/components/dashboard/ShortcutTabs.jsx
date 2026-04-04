import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function ShortcutTabs({ items, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            aria-label={item.label}
            aria-pressed={item.isActive}
            title={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.12 + index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'lumi-dash-focus-ring group flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border bg-[var(--lumi-dash-surface-soft)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--lumi-dash-border-strong)]',
              item.isActive
                ? 'border-[var(--lumi-dash-accent)] bg-[var(--lumi-dash-surface-muted)] ring-1 ring-[var(--lumi-dash-accent)]'
                : 'border-[var(--lumi-dash-border)]'
            )}
          >
            <span
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-[18px] bg-gradient-to-br text-white shadow-[var(--lumi-dash-shadow)]',
                item.tileClass
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
