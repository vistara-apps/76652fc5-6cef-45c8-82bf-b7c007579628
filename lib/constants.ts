export const SUPPORTED_STABLECOINS = [
  { symbol: 'USDC', name: 'USD Coin', decimals: 6 },
  { symbol: 'USDT', name: 'Tether USD', decimals: 6 },
  { symbol: 'DAI', name: 'Dai Stablecoin', decimals: 18 },
  { symbol: 'USDbC', name: 'USD Base Coin', decimals: 6 },
];

export const SUPPORTED_PROTOCOLS = [
  {
    name: 'Aave',
    apy: 4.2,
    tvl: 1200000000,
    riskScore: 8.5,
    supportedAssets: ['USDC', 'USDT', 'DAI'],
    isActive: true,
  },
  {
    name: 'Compound',
    apy: 3.8,
    tvl: 800000000,
    riskScore: 8.2,
    supportedAssets: ['USDC', 'USDT'],
    isActive: true,
  },
  {
    name: 'Moonwell',
    apy: 5.1,
    tvl: 150000000,
    riskScore: 7.8,
    supportedAssets: ['USDC', 'USDbC'],
    isActive: true,
  },
  {
    name: 'Seamless',
    apy: 4.7,
    tvl: 95000000,
    riskScore: 7.5,
    supportedAssets: ['USDC', 'USDT', 'DAI'],
    isActive: true,
  },
];

export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    features: ['Basic wallet tracking', 'Manual rebalancing', 'Basic alerts'],
    walletLimit: 3,
    alertLimit: 5,
  },
  premium: {
    name: 'Premium',
    price: 5,
    features: ['Automated rebalancing', 'Advanced alerts', 'Performance insights'],
    walletLimit: 10,
    alertLimit: 25,
  },
  pro: {
    name: 'Pro',
    price: 15,
    features: ['Custom benchmarking', 'Priority support', 'Advanced analytics'],
    walletLimit: -1, // unlimited
    alertLimit: -1, // unlimited
  },
};

export const MOCK_PORTFOLIO_DATA = {
  totalValue: 12747,
  totalYield: 158,
  averageAPY: 4.2,
  stablecoinRatio: 0.85,
  riskScore: 7.8,
  performanceVsBenchmark: 1.15,
};

export const MOCK_ASSETS = [
  {
    assetSymbol: 'USDC',
    balance: 8500,
    currentValue: 8500,
    yieldSource: 'Aave',
    yieldAPY: 4.2,
    protocol: 'Aave',
    isStablecoin: true,
  },
  {
    assetSymbol: 'USDT',
    balance: 3000,
    currentValue: 3000,
    yieldSource: 'Moonwell',
    yieldAPY: 5.1,
    protocol: 'Moonwell',
    isStablecoin: true,
  },
  {
    assetSymbol: 'ETH',
    balance: 0.5,
    currentValue: 1247,
    yieldAPY: 0,
    isStablecoin: false,
  },
];

export const MOCK_ALERTS = [
  {
    alertId: '1',
    userId: 'user1',
    type: 'yield_drop' as const,
    condition: 'USDC APY dropped below 4%',
    timestamp: new Date(),
    status: 'unread' as const,
    severity: 'medium' as const,
    message: 'USDC yield on Aave dropped to 3.8%. Consider rebalancing to Moonwell (5.1% APY).',
  },
  {
    alertId: '2',
    userId: 'user1',
    type: 'rebalance_complete' as const,
    condition: 'Automated rebalancing completed',
    timestamp: new Date(Date.now() - 3600000),
    status: 'read' as const,
    severity: 'low' as const,
    message: 'Successfully moved 2,000 USDC from Compound to Moonwell for better yield.',
  },
];
