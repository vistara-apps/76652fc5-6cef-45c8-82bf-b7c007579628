'use client';

import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import { formatCurrency, formatPercentage, getYieldColor } from '@/lib/utils';
import { type Asset } from '@/lib/types';

interface AssetRowProps {
  asset: Asset;
  variant?: 'default';
}

export function AssetRow({ asset, variant = 'default' }: AssetRowProps) {
  const yieldColorClass = getYieldColor(asset.yieldAPY || 0);
  
  return (
    <div className="asset-row">
      <div className="flex items-center space-x-4 flex-1">
        <div className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
          <span className="text-sm font-bold text-accent">
            {asset.assetSymbol.slice(0, 2)}
          </span>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-text-primary">{asset.assetSymbol}</h4>
            {asset.protocol && (
              <span className="px-2 py-1 text-xs bg-surface rounded-full text-text-secondary">
                {asset.protocol}
              </span>
            )}
          </div>
          <div className="text-sm text-text-secondary">
            {asset.balance.toLocaleString()} {asset.assetSymbol}
          </div>
        </div>
      </div>

      <div className="text-right">
        <div className="font-semibold text-text-primary">
          {formatCurrency(asset.currentValue)}
        </div>
        {asset.yieldAPY && (
          <div className={`text-sm flex items-center justify-end space-x-1 ${yieldColorClass}`}>
            {asset.yieldAPY > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{formatPercentage(asset.yieldAPY)} APY</span>
          </div>
        )}
      </div>

      {asset.protocol && (
        <button className="ml-4 p-2 text-text-secondary hover:text-text-primary">
          <ExternalLink className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
