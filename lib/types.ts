export interface User {
  userId: string;
  farcasterId?: string;
  linkedWallets: string[];
  subscriptionTier: 'free' | 'premium' | 'pro';
  notificationSettings: NotificationSettings;
}

export interface NotificationSettings {
  yieldDropAlerts: boolean;
  rebalanceComplete: boolean;
  whaleMovements: boolean;
  portfolioChanges: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface Wallet {
  walletAddress: string;
  label: string;
  assets: Asset[];
  totalValue: number;
}

export interface Asset {
  assetSymbol: string;
  balance: number;
  currentValue: number;
  yieldSource?: string;
  yieldAPY?: number;
  protocol?: string;
  isStablecoin: boolean;
}

export interface RebalancingRule {
  stablecoinSymbol: string;
  targetAPYThreshold: number;
  supportedProtocols: string[];
  lastRebalanced?: Date;
  isActive: boolean;
}

export interface Alert {
  alertId: string;
  userId: string;
  type: 'yield_drop' | 'rebalance_complete' | 'whale_movement' | 'portfolio_change';
  condition: string;
  timestamp: Date;
  status: 'unread' | 'read' | 'dismissed';
  severity: 'low' | 'medium' | 'high';
  message: string;
}

export interface PortfolioMetrics {
  totalValue: number;
  totalYield: number;
  averageAPY: number;
  stablecoinRatio: number;
  riskScore: number;
  performanceVsBenchmark: number;
}

export interface Protocol {
  name: string;
  apy: number;
  tvl: number;
  riskScore: number;
  supportedAssets: string[];
  isActive: boolean;
}

export interface RebalanceTransaction {
  id: string;
  fromProtocol: string;
  toProtocol: string;
  asset: string;
  amount: number;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
  txHash?: string;
}
