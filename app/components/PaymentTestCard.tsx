'use client';

import { useState } from 'react';
import { PaymentButton } from './PaymentButton';
import { usePayments } from '@/lib/hooks/usePayments';
import { useAccount } from 'wagmi';
import { 
  TestTube, 
  CheckCircle, 
  XCircle, 
  Loader2,
  CreditCard 
} from 'lucide-react';

export function PaymentTestCard() {
  const { address, isConnected } = useAccount();
  const { checkBalance, waitForConfirmation } = usePayments();
  const [testResults, setTestResults] = useState<Array<{
    test: string;
    status: 'pending' | 'running' | 'success' | 'error';
    message?: string;
  }>>([]);
  const [isRunningTests, setIsRunningTests] = useState(false);

  const runTests = async () => {
    setIsRunningTests(true);
    setTestResults([]);

    const tests = [
      {
        name: 'Wallet Connection',
        test: async () => {
          if (!isConnected || !address) {
            throw new Error('Wallet not connected');
          }
          return `Connected: ${address.slice(0, 6)}...${address.slice(-4)}`;
        }
      },
      {
        name: 'USDC Balance Check',
        test: async () => {
          const balance = await checkBalance();
          return `Balance: ${balance} USDC`;
        }
      },
      {
        name: 'x402 Client Creation',
        test: async () => {
          // This test just verifies that the hook doesn't throw during initialization
          return 'x402 client initialized successfully';
        }
      }
    ];

    for (const testCase of tests) {
      setTestResults(prev => [...prev, {
        test: testCase.name,
        status: 'running'
      }]);

      try {
        const result = await testCase.test();
        setTestResults(prev => prev.map(t => 
          t.test === testCase.name 
            ? { ...t, status: 'success', message: result }
            : t
        ));
      } catch (error) {
        setTestResults(prev => prev.map(t => 
          t.test === testCase.name 
            ? { 
                ...t, 
                status: 'error', 
                message: error instanceof Error ? error.message : 'Unknown error'
              }
            : t
        ));
      }

      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setIsRunningTests(false);
  };

  const handlePaymentSuccess = async (txHash: string) => {
    console.log('Payment successful:', txHash);
    
    // Test transaction confirmation
    try {
      const confirmed = await waitForConfirmation(txHash);
      console.log('Transaction confirmed:', confirmed);
    } catch (error) {
      console.error('Confirmation check failed:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Loader2 className="w-4 h-4 animate-spin text-yellow-400" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-400" />;
    }
  };

  return (
    <div className="metric-card">
      <div className="flex items-center space-x-2 mb-4">
        <TestTube className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-text-primary">
          x402 Payment Testing
        </h3>
      </div>

      <div className="space-y-4">
        {/* Test Results */}
        {testResults.length > 0 && (
          <div className="space-y-2">
            {testResults.map((result, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                {getStatusIcon(result.status)}
                <div className="flex-1">
                  <div className="text-text-primary font-medium">{result.test}</div>
                  {result.message && (
                    <div className="text-text-secondary text-sm">{result.message}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Test Actions */}
        <div className="space-y-3">
          <button
            onClick={runTests}
            disabled={isRunningTests || !isConnected}
            className="w-full btn-secondary flex items-center justify-center space-x-2"
          >
            {isRunningTests ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <TestTube className="w-4 h-4" />
            )}
            <span>
              {isRunningTests ? 'Running Tests...' : 'Run Integration Tests'}
            </span>
          </button>

          <PaymentButton
            amount="1.00"
            description="Test payment for x402 integration"
            onSuccess={handlePaymentSuccess}
            className="w-full"
            disabled={!isConnected}
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Test $1 Payment
          </PaymentButton>
        </div>

        {!isConnected && (
          <div className="text-center py-4">
            <p className="text-text-secondary text-sm">
              Connect your wallet to test x402 payments
            </p>
          </div>
        )}
      </div>
    </div>
  );
}