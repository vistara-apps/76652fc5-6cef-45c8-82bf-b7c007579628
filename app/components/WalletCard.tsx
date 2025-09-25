'use client';

import { Wallet as WalletIcon, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import { formatCurrency, formatPercentage, shortenAddress } from '@/lib/utils';
import { type Wallet } from '@/lib/types';

interface WalletCardProps {
  wallet: Wallet;
  variant?: 'default';
}

export function WalletCard({ wallet, variant = 'default' }: WalletCardProps) {
  const totalYield = wallet.assets.reduce((sum, asset) => {
    return sum + (asset.yieldAPY || 0) * asset.currentValue / 100;
  }, 0);

  const averageAPY = wallet.assets.length > 0 
    ? wallet.assets.reduce((sum, asset) => sum + (asset.yieldAPY || 0), 0) / wallet.assets.length
    : 0;

  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
            <WalletIcon className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{wallet.label}</h3>
            <p className="text-sm text-text-secondary">
              {shortenAddress(wallet.walletAddress)}
            </p>
          </div>
        </div>
        <button className="p-2 text-text-secondary hover:text-text-primary">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="text-2xl font-bold text-text-primary">
            {formatCurrency(wallet.totalValue)}
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-text-secondary">Total Value</span>
            <div className="flex items-center text-green-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+{formatPercentage(2.3)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-lg font-semibold text-accent">
              {formatCurrency(totalYield)}
            </div>
            <div className="text-sm text-text-secondary">Monthly Yield</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-text-primary">
              {formatPercentage(averageAPY)}
            </div>
            <div className="text-sm text-text-secondary">Avg APY</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Asset Distribution</span>
            <span className="text-text-secondary">{wallet.assets.length} assets</span>
          </div>
          <div className="space-y-1">
            {wallet.assets.slice(0, 3).map((asset, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-text-primary">{asset.assetSymbol}</span>
                </div>
                <span className="text-text-secondary">
                  {formatCurrency(asset.currentValue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
