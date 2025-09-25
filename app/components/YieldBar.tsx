'use client';

import { formatPercentage } from '@/lib/utils';

interface YieldBarProps {
  currentAPY: number;
  maxAPY: number;
  label?: string;
  variant?: 'default';
}

export function YieldBar({ 
  currentAPY, 
  maxAPY, 
  label,
  variant = 'default' 
}: YieldBarProps) {
  const percentage = Math.min((currentAPY / maxAPY) * 100, 100);
  
  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">{label}</span>
          <span className="text-text-primary font-medium">
            {formatPercentage(currentAPY)}
          </span>
        </div>
      )}
      
      <div className="yield-bar">
        <div 
          className="yield-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-text-secondary">
        <span>0%</span>
        <span>{formatPercentage(maxAPY)}</span>
      </div>
    </div>
  );
}
