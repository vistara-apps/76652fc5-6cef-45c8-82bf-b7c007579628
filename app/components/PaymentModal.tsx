'use client';

import { useState, useEffect } from 'react';
import { usePayments } from '@/lib/hooks/usePayments';
import { useAccount } from 'wagmi';
import { formatCurrency } from '@/lib/utils';
import { PaymentErrorHandler } from '@/lib/errors/PaymentErrors';
import { 
  X, 
  DollarSign, 
  Loader2, 
  CheckCircle, 
  AlertCircle,
  Wallet,
  ArrowRight
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount?: string;
  recipient?: string;
  description?: string;
  onSuccess?: (txHash: string) => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  amount: initialAmount = '',
  recipient = '',
  description = 'Payment for DeFi Treasury service',
  onSuccess,
}: PaymentModalProps) {
  const { address, isConnected } = useAccount();
  const { processPayment, checkBalance, isLoading, error, clearError } = usePayments();
  
  const [amount, setAmount] = useState(initialAmount);
  const [memo, setMemo] = useState(description);
  const [balance, setBalance] = useState<string>('0');
  const [step, setStep] = useState<'input' | 'processing' | 'success' | 'error'>('input');
  const [txHash, setTxHash] = useState<string>('');

  // Load balance when modal opens
  useEffect(() => {
    if (isOpen && isConnected) {
      loadBalance();
    }
  }, [isOpen, isConnected]);

  // Clear error when amount changes
  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [amount, clearError]);

  const loadBalance = async () => {
    try {
      const bal = await checkBalance();
      setBalance(bal);
    } catch (err) {
      console.error('Failed to load balance:', err);
    }
  };

  const handlePayment = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      return;
    }

    setStep('processing');
    
    const result = await processPayment({
      amount,
      recipient,
      memo,
    });

    if (result.success && result.txHash) {
      setTxHash(result.txHash);
      setStep('success');
      onSuccess?.(result.txHash);
    } else {
      setStep('error');
    }
  };

  const handleClose = () => {
    setStep('input');
    setTxHash('');
    clearError();
    onClose();
  };

  const balanceNumber = parseFloat(balance);
  const amountNumber = parseFloat(amount || '0');
  const hasInsufficientFunds = amountNumber > balanceNumber;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl max-w-md w-full p-6 border border-gray-600">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">
            {step === 'success' ? 'Payment Successful' : 'Make Payment'}
          </h2>
          <button
            onClick={handleClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isConnected ? (
          <div className="text-center py-8">
            <Wallet className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">Please connect your wallet to make payments</p>
          </div>
        ) : step === 'input' ? (
          <div className="space-y-6">
            {/* Balance Display */}
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">USDC Balance</span>
                <span className="text-text-primary font-semibold">
                  {formatCurrency(balanceNumber)}
                </span>
              </div>
            </div>

            {/* Amount Input */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Amount (USDC)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
                />
              </div>
              {hasInsufficientFunds && (
                <p className="text-red-400 text-sm mt-1">Insufficient USDC balance</p>
              )}
            </div>

            {/* Memo Input */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Memo (Optional)
              </label>
              <input
                type="text"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="Payment description"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
              />
            </div>

            {/* Recipient */}
            {recipient && (
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Recipient
                </label>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-text-primary font-mono text-sm break-all">
                    {recipient}
                  </p>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="bg-red-900 bg-opacity-20 border border-red-400 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="text-red-400 text-sm font-medium">
                      {PaymentErrorHandler.getUserFriendlyMessage(error)}
                    </p>
                    {PaymentErrorHandler.getRetryable(error) && (
                      <p className="text-red-300 text-xs mt-1">
                        Suggested action: {PaymentErrorHandler.getSuggestedAction(error)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-3 bg-gray-700 text-text-primary rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                disabled={!amount || hasInsufficientFunds || isLoading}
                className="flex-1 px-4 py-3 bg-accent text-black rounded-lg hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span>Pay {formatCurrency(amountNumber)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : step === 'processing' ? (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 text-accent mx-auto mb-4 animate-spin" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Processing Payment
            </h3>
            <p className="text-text-secondary">
              Please confirm the transaction in your wallet...
            </p>
          </div>
        ) : step === 'success' ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Payment Successful!
            </h3>
            <p className="text-text-secondary mb-4">
              Your payment of {formatCurrency(amountNumber)} USDC has been processed.
            </p>
            {txHash && (
              <div className="bg-gray-800 rounded-lg p-3 mb-4">
                <p className="text-text-secondary text-sm mb-1">Transaction Hash:</p>
                <p className="text-text-primary font-mono text-sm break-all">
                  {txHash}
                </p>
              </div>
            )}
            <button
              onClick={handleClose}
              className="w-full px-4 py-3 bg-accent text-black rounded-lg hover:bg-accent-hover transition-colors"
            >
              Close
            </button>
          </div>
        ) : step === 'error' ? (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Payment Failed
            </h3>
            <p className="text-text-secondary mb-4">
              {error || 'An unexpected error occurred while processing your payment.'}
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-3 bg-gray-700 text-text-primary rounded-lg hover:bg-gray-600 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setStep('input')}
                className="flex-1 px-4 py-3 bg-accent text-black rounded-lg hover:bg-accent-hover transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}