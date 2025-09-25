'use client';

import { useState } from 'react';
import { Zap, Loader2, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PaymentButton } from './PaymentButton';
import { useAccount } from 'wagmi';

interface RebalanceButtonProps {
  onRebalance?: () => Promise<void>;
  disabled?: boolean;
  variant?: 'default' | 'disabled';
  className?: string;
  requiresPayment?: boolean;
  paymentAmount?: string;
}

export function RebalanceButton({ 
  onRebalance,
  disabled = false,
  variant = 'default',
  className,
  requiresPayment = false,
  paymentAmount = '5.00'
}: RebalanceButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { isConnected } = useAccount();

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

  const handlePaymentSuccess = async (txHash: string) => {
    console.log('Payment successful:', txHash);
    // After successful payment, proceed with rebalancing
    if (onRebalance) {
      await handleClick();
    }
  };

  const isDisabled = disabled || variant === 'disabled' || isLoading;

  // Show payment button if payment is required and wallet is connected
  if (requiresPayment && isConnected) {
    return (
      <PaymentButton
        amount={paymentAmount}
        description="Premium rebalancing service fee"
        onSuccess={handlePaymentSuccess}
        className={cn('w-full', className)}
        disabled={isDisabled}
      >
        <CreditCard className="w-4 h-4 mr-2" />
        Pay ${paymentAmount} & Rebalance
      </PaymentButton>
    );
  }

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
