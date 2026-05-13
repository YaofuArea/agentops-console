import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type Variant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'draft' | 'staging' | 'production';

const variants: Record<Variant, string> = {
  default: 'bg-gray-800 text-gray-300',
  success: 'bg-green-900/50 text-green-400 border border-green-800',
  warning: 'bg-yellow-900/50 text-yellow-400 border border-yellow-800',
  error: 'bg-red-900/50 text-red-400 border border-red-800',
  info: 'bg-blue-900/50 text-blue-400 border border-blue-800',
  draft: 'bg-gray-800 text-gray-400 border border-gray-700',
  staging: 'bg-orange-900/50 text-orange-400 border border-orange-800',
  production: 'bg-green-900/50 text-green-400 border border-green-800',
};

interface Props { children: ReactNode; variant?: Variant; className?: string; }

export function Badge({ children, variant = 'default', className }: Props) {
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  );
}
