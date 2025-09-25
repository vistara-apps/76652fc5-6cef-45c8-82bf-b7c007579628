/**
 * Payment Error Types and Handlers for x402 Integration
 */

export enum PaymentErrorType {
  WALLET_NOT_CONNECTED = 'WALLET_NOT_CONNECTED',
  INSUFFICIENT_BALANCE = 'INSUFFICIENT_BALANCE',
  INVALID_AMOUNT = 'INVALID_AMOUNT',
  NETWORK_ERROR = 'NETWORK_ERROR',
  TRANSACTION_FAILED = 'TRANSACTION_FAILED',
  USER_REJECTED = 'USER_REJECTED',
  TIMEOUT = 'TIMEOUT',
  X402_ERROR = 'X402_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export interface PaymentError {
  type: PaymentErrorType;
  message: string;
  code?: string;
  details?: any;
}

export class PaymentErrorHandler {
  static getErrorType(error: any): PaymentErrorType {
    if (!error) return PaymentErrorType.UNKNOWN_ERROR;

    const message = error.message?.toLowerCase() || '';
    const code = error.code?.toString() || '';

    // Check for common wallet errors
    if (message.includes('user rejected') || message.includes('user denied')) {
      return PaymentErrorType.USER_REJECTED;
    }

    if (message.includes('insufficient') || message.includes('balance')) {
      return PaymentErrorType.INSUFFICIENT_BALANCE;
    }

    if (message.includes('not connected') || message.includes('no wallet')) {
      return PaymentErrorType.WALLET_NOT_CONNECTED;
    }

    if (message.includes('invalid amount') || message.includes('amount must be')) {
      return PaymentErrorType.INVALID_AMOUNT;
    }

    if (message.includes('timeout') || code === 'TIMEOUT') {
      return PaymentErrorType.TIMEOUT;
    }

    if (message.includes('network') || message.includes('connection')) {
      return PaymentErrorType.NETWORK_ERROR;
    }

    if (message.includes('402') || message.includes('payment required')) {
      return PaymentErrorType.X402_ERROR;
    }

    if (message.includes('transaction') && message.includes('failed')) {
      return PaymentErrorType.TRANSACTION_FAILED;
    }

    return PaymentErrorType.UNKNOWN_ERROR;
  }

  static formatError(error: any): PaymentError {
    const type = this.getErrorType(error);
    
    const errorMessages: Record<PaymentErrorType, string> = {
      [PaymentErrorType.WALLET_NOT_CONNECTED]: 'Please connect your wallet to make payments',
      [PaymentErrorType.INSUFFICIENT_BALANCE]: 'Insufficient USDC balance for this payment',
      [PaymentErrorType.INVALID_AMOUNT]: 'Please enter a valid payment amount',
      [PaymentErrorType.NETWORK_ERROR]: 'Network error. Please check your connection and try again',
      [PaymentErrorType.TRANSACTION_FAILED]: 'Transaction failed. Please try again',
      [PaymentErrorType.USER_REJECTED]: 'Payment was cancelled by user',
      [PaymentErrorType.TIMEOUT]: 'Payment timed out. Please try again',
      [PaymentErrorType.X402_ERROR]: 'x402 payment protocol error',
      [PaymentErrorType.UNKNOWN_ERROR]: 'An unexpected error occurred',
    };

    return {
      type,
      message: errorMessages[type],
      code: error.code,
      details: error,
    };
  }

  static getUserFriendlyMessage(error: any): string {
    const formattedError = this.formatError(error);
    
    // Add specific guidance based on error type
    switch (formattedError.type) {
      case PaymentErrorType.WALLET_NOT_CONNECTED:
        return 'Connect your wallet to make payments. Click the wallet button to get started.';
      
      case PaymentErrorType.INSUFFICIENT_BALANCE:
        return 'You don\'t have enough USDC for this payment. Please add funds to your wallet.';
      
      case PaymentErrorType.INVALID_AMOUNT:
        return 'Please enter a valid amount between $0.01 and $10,000.';
      
      case PaymentErrorType.USER_REJECTED:
        return 'Payment was cancelled. Try again when you\'re ready to complete the transaction.';
      
      case PaymentErrorType.NETWORK_ERROR:
        return 'Connection issue detected. Please check your internet connection and try again.';
      
      case PaymentErrorType.TIMEOUT:
        return 'Payment took too long to process. Please try again with a higher gas fee.';
      
      case PaymentErrorType.TRANSACTION_FAILED:
        return 'Transaction failed on the blockchain. Please check your wallet and try again.';
      
      default:
        return formattedError.message;
    }
  }

  static getRetryable(error: any): boolean {
    const type = this.getErrorType(error);
    
    // These errors can typically be retried
    const retryableErrors = [
      PaymentErrorType.NETWORK_ERROR,
      PaymentErrorType.TIMEOUT,
      PaymentErrorType.TRANSACTION_FAILED,
      PaymentErrorType.X402_ERROR,
      PaymentErrorType.UNKNOWN_ERROR,
    ];
    
    return retryableErrors.includes(type);
  }

  static getSuggestedAction(error: any): string {
    const type = this.getErrorType(error);
    
    const actions: Record<PaymentErrorType, string> = {
      [PaymentErrorType.WALLET_NOT_CONNECTED]: 'Connect Wallet',
      [PaymentErrorType.INSUFFICIENT_BALANCE]: 'Add Funds',
      [PaymentErrorType.INVALID_AMOUNT]: 'Fix Amount',
      [PaymentErrorType.NETWORK_ERROR]: 'Retry',
      [PaymentErrorType.TRANSACTION_FAILED]: 'Retry',
      [PaymentErrorType.USER_REJECTED]: 'Try Again',
      [PaymentErrorType.TIMEOUT]: 'Retry with Higher Gas',
      [PaymentErrorType.X402_ERROR]: 'Retry',
      [PaymentErrorType.UNKNOWN_ERROR]: 'Retry',
    };
    
    return actions[type];
  }
}