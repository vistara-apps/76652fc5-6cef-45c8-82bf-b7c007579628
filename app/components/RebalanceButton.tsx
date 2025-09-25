'use client';

import { useState } from 'react';
import { Zap, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RebalanceButtonProps {
  onRebalance?: () => Promise<void>;
  disabled?: boolean;
  variant?: 'default' | 'disabled';
  className?: string;
}

export function RebalanceButton({ 
  onRebalance,
  disabled = false,
  variant = 'default',
  className 
}: RebalanceButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (disabled || isLoading || !onRebalance) return;
    
    setIsLoading(true);
    try {
      await onRebalance();
    } catch (error) {
      console.error('Rebalance failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled = disabled || variant === 'disabled' || isLoading;

  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className={cn(
        'btn-primary flex items-center space-x-2',
        isDisabled && 'opacity-50 cursor-not-allowed bg-gray-600 hover:bg-gray-600',
        className
      )}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Zap className="w-4 h-4" />
      )}
      <span>
        {isLoading ? 'Rebalancing...' : 'Rebalance Now'}
      </span>
    </button>
  );
}
