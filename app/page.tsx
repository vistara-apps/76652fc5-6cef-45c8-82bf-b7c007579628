'use client';

import { useState, useEffect } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { AppShell } from './components/AppShell';
import { WalletCard } from './components/WalletCard';
import { AssetRow } from './components/AssetRow';
import { NotificationCard } from './components/NotificationCard';
import { RebalanceButton } from './components/RebalanceButton';
import { PortfolioChart } from './components/PortfolioChart';
import { YieldBar } from './components/YieldBar';
import { PaymentTestCard } from './components/PaymentTestCard';
import { 
  TrendingUp, 
  Wallet as WalletIcon, 
  Zap, 
  Bell,
  Plus,
  ArrowUpRight,
  DollarSign
} from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { MOCK_PORTFOLIO_DATA, MOCK_ASSETS, MOCK_ALERTS, SUPPORTED_PROTOCOLS } from '@/lib/constants';

export default function Dashboard() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [isRebalancing, setIsRebalancing] = useState(false);

  const handleRebalance = async () => {
    setIsRebalancing(true);
    // Simulate rebalancing process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsRebalancing(false);
    
    // Add success notification
    const newAlert = {
      alertId: Date.now().toString(),
      userId: 'user1',
      type: 'rebalance_complete' as const,
      condition: 'Automated rebalancing completed',
      timestamp: new Date(),
      status: 'read' as const,
      severity: 'low' as const,
      message: 'Successfully optimized your stablecoin allocation for maximum yield.',
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.alertId !== alertId));
  };

  const mockWallet = {
    walletAddress: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d4d4',
    label: 'Main Treasury',
    assets: MOCK_ASSETS,
    totalValue: MOCK_PORTFOLIO_DATA.totalValue,
  };

  const bestProtocol = SUPPORTED_PROTOCOLS.reduce((best, current) => 
    current.apy > best.apy ? current : best
  );

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Treasury Dashboard
            </h1>
            <p className="text-text-secondary">
              Your automated DeFi copilot for optimal yields
            </p>
          </div>
          
          <div className="mt-4 lg:mt-0">
            <Wallet>
              <ConnectWallet>
                <div className="flex items-center space-x-3 bg-surface px-4 py-2 rounded-lg border border-gray-600">
                  <Avatar className="w-8 h-8" />
                  <Name className="text-text-primary" />
                </div>
              </ConnectWallet>
            </Wallet>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Portfolio</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatCurrency(MOCK_PORTFOLIO_DATA.totalValue)}
                </p>
              </div>
              <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm text-green-400">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+{formatPercentage(5.8)} this month</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Monthly Yield</p>
                <p className="text-2xl font-bold text-accent">
                  {formatCurrency(MOCK_PORTFOLIO_DATA.totalYield)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-400 bg-opacity-20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm text-text-secondary">
              <span>Avg APY: {formatPercentage(MOCK_PORTFOLIO_DATA.averageAPY)}</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Active Wallets</p>
                <p className="text-2xl font-bold text-text-primary">3</p>
              </div>
              <div className="w-12 h-12 bg-blue-400 bg-opacity-20 rounded-lg flex items-center justify-center">
                <WalletIcon className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm text-text-secondary">
              <span>Across 4 protocols</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Auto Rebalancing</p>
                <p className="text-2xl font-bold text-green-400">Active</p>
              </div>
              <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="flex items-center mt-2 text-sm text-text-secondary">
              <span>Last: 2 hours ago</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Portfolio Chart */}
            <PortfolioChart />

            {/* Wallet Overview */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-text-primary">Wallet Overview</h2>
                <button className="btn-secondary flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Wallet</span>
                </button>
              </div>
              <WalletCard wallet={mockWallet} />
            </div>

            {/* Asset Breakdown */}
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-6">Asset Breakdown</h2>
              <div className="space-y-4">
                {MOCK_ASSETS.map((asset, index) => (
                  <AssetRow key={index} asset={asset} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="metric-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <RebalanceButton 
                  onRebalance={handleRebalance}
                  disabled={isRebalancing}
                  requiresPayment={true}
                  paymentAmount="5.00"
                />
                <button className="btn-secondary w-full">
                  View Performance
                </button>
                <button className="btn-secondary w-full">
                  Manage Alerts
                </button>
              </div>
            </div>

            {/* Best Yield Opportunity */}
            <div className="metric-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Best Yield Opportunity
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">{bestProtocol.name}</span>
                  <span className="text-accent font-semibold">
                    {formatPercentage(bestProtocol.apy)}
                  </span>
                </div>
                <YieldBar 
                  currentAPY={bestProtocol.apy}
                  maxAPY={6}
                  label="Current APY"
                />
                <p className="text-sm text-text-secondary">
                  Consider moving USDC from Aave to {bestProtocol.name} for 
                  +{formatPercentage(bestProtocol.apy - 4.2)} higher yield.
                </p>
              </div>
            </div>

            {/* Payment Testing */}
            <PaymentTestCard />

            {/* Recent Alerts */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Recent Alerts</h3>
                <Bell className="w-5 h-5 text-text-secondary" />
              </div>
              <div className="space-y-4">
                {alerts.slice(0, 3).map((alert) => (
                  <NotificationCard
                    key={alert.alertId}
                    alert={alert}
                    variant="dismissible"
                    onDismiss={handleDismissAlert}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
