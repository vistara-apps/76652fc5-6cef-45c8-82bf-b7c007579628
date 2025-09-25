'use client';

import { useState } from 'react';
import { PaymentModal } from './PaymentModal';
import { CreditCard, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentButtonProps {
  amount?: string;
  recipient?: string;
  description?: string;
  onSuccess?: (txHash: string) => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  disabled?: boolean;
}

export function PaymentButton({
  amount,
  recipient,
  description = 'DeFi Treasury Payment',
  onSuccess,
  className,
  variant = 'primary',
  size = 'md',
  children,
  disabled = false,
}: PaymentButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-accent text-black hover:bg-accent-hover',
    secondary: 'bg-gray-700 text-text-primary hover:bg-gray-600',
    outline: 'border border-accent text-accent hover:bg-accent hover:text-black',
  };

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-6 py-4 text-lg',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleSuccess = (txHash: string) => {
    setIsModalOpen(false);
    onSuccess?.(txHash);
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        disabled={disabled}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
      >
        <CreditCard className={cn(iconSizes[size], 'mr-2')} />
        {children || 'Make Payment'}
      </button>

      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        amount={amount}
        recipient={recipient}
        description={description}
        onSuccess={handleSuccess}
      />
    </>
  );
}