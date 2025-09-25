import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercentage(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function shortenAddress(address: string, chars = 4): string {
  if (!address) return '';
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function calculateAPY(principal: number, rate: number, time = 1): number {
  return principal * Math.pow(1 + rate / 100, time) - principal;
}

export function getRiskColor(score: number): string {
  if (score >= 8) return 'text-green-400';
  if (score >= 6) return 'text-yellow-400';
  return 'text-red-400';
}

export function getYieldColor(apy: number): string {
  if (apy >= 5) return 'text-green-400';
  if (apy >= 3) return 'text-yellow-400';
  return 'text-red-400';
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateMockData() {
  return {
    portfolioValue: Math.floor(Math.random() * 50000) + 10000,
    yieldEarned: Math.floor(Math.random() * 500) + 50,
    averageAPY: Math.random() * 3 + 2,
    assets: [
      {
        symbol: 'USDC',
        balance: Math.floor(Math.random() * 10000) + 5000,
        apy: Math.random() * 2 + 3,
        protocol: 'Aave',
      },
      {
        symbol: 'USDT',
        balance: Math.floor(Math.random() * 5000) + 2000,
        apy: Math.random() * 2 + 4,
        protocol: 'Moonwell',
      },
    ],
  };
}
