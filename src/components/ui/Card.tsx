import { clsx } from 'clsx';
import type { ReactNode } from 'react';

interface Props { children: ReactNode; className?: string; onClick?: () => void; }

export function Card({ children, className, onClick }: Props) {
  return (
    <div
      className={clsx(
        'bg-gray-900 border border-gray-800 rounded-xl p-4',
        onClick && 'cursor-pointer hover:border-gray-700 transition-colors',
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
