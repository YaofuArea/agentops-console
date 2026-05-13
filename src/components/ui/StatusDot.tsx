import { clsx } from 'clsx';
import type { RunStatus } from '../../types';

const colors: Record<RunStatus, string> = {
  pending: 'bg-gray-500',
  running: 'bg-blue-500 animate-pulse',
  success: 'bg-green-500',
  failed: 'bg-red-500',
  cancelled: 'bg-gray-600',
};

interface Props { status: RunStatus; className?: string; }

export function StatusDot({ status, className }: Props) {
  return <span className={clsx('inline-block w-2 h-2 rounded-full', colors[status], className)} />;
}
