import type { ReactNode } from 'react';

type Tone = 'success' | 'warning' | 'danger';

const TONES: Record<Tone, string> = {
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-red-100 text-red-800',
};

type BadgeProps = { tone: Tone; children: ReactNode };

export function Badge({ tone, children }: BadgeProps) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs ${TONES[tone]}`}>
      {children}
    </span>
  );
}
