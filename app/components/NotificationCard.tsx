'use client';

import { AlertTriangle, CheckCircle, Info, X, Clock } from 'lucide-react';
import { type Alert } from '@/lib/types';
import { cn } from '@/lib/utils';

interface NotificationCardProps {
  alert: Alert;
  variant?: 'default' | 'dismissible';
  onDismiss?: (alertId: string) => void;
}

const alertIcons = {
  yield_drop: AlertTriangle,
  rebalance_complete: CheckCircle,
  whale_movement: Info,
  portfolio_change: Info,
};

const alertColors = {
  low: 'border-l-blue-400 bg-blue-400 bg-opacity-10',
  medium: 'border-l-yellow-400 bg-yellow-400 bg-opacity-10',
  high: 'border-l-red-400 bg-red-400 bg-opacity-10',
};

export function NotificationCard({ 
  alert, 
  variant = 'default',
  onDismiss 
}: NotificationCardProps) {
  const Icon = alertIcons[alert.type];
  const colorClass = alertColors[alert.severity];
  
  return (
    <div className={cn('notification-card', colorClass)}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="text-sm font-semibold text-text-primary capitalize">
              {alert.type.replace('_', ' ')}
            </h4>
            <span className={cn(
              'px-2 py-1 text-xs rounded-full',
              alert.severity === 'high' && 'bg-red-400 bg-opacity-20 text-red-400',
              alert.severity === 'medium' && 'bg-yellow-400 bg-opacity-20 text-yellow-400',
              alert.severity === 'low' && 'bg-blue-400 bg-opacity-20 text-blue-400'
            )}>
              {alert.severity}
            </span>
          </div>
          
          <p className="text-sm text-text-secondary mb-2">
            {alert.message}
          </p>
          
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <Clock className="w-3 h-3" />
            <span>{alert.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
        
        {variant === 'dismissible' && onDismiss && (
          <button
            onClick={() => onDismiss(alert.alertId)}
            className="flex-shrink-0 p-1 text-text-secondary hover:text-text-primary"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
