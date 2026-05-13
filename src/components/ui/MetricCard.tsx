import type { ReactNode } from 'react';
import { Card } from './Card';
import { clsx } from 'clsx';

interface Props {
  label: string;
  value: string | number;
  delta?: number;
  icon?: ReactNode;
  color?: 'default' | 'green' | 'red' | 'blue' | 'yellow';
}

const colorMap = {
  default: 'text-gray-100',
  green: 'text-green-400',
  red: 'text-red-400',
  blue: 'text-blue-400',
  yellow: 'text-yellow-400',
};

export function MetricCard({ label, value, delta, icon, color = 'default' }: Props) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</p>
          <p className={clsx('text-2xl font-semibold', colorMap[color])}>{value}</p>
          {delta !== undefined && (
            <p className={clsx('text-xs mt-1', delta >= 0 ? 'text-green-400' : 'text-red-400')}>
              {delta >= 0 ? '+' : ''}{delta.toFixed(1)}% vs prev
            </p>
          )}
        </div>
        {icon && <div className="text-gray-600">{icon}</div>}
      </div>
    </Card>
  );
}
