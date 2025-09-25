# DeFi Treasury Agent

Your automated DeFi copilot for optimal stablecoin yields and proactive portfolio management on Base.

## Features

- **Unified Wallet Dashboard**: Aggregates all DeFi assets across multiple wallets into a single view
- **Automated Stablecoin Rebalancing**: Automatically shifts stablecoins between lending protocols for highest yield
- **Customizable Alert System**: Real-time notifications for market events and portfolio changes
- **Portfolio Performance Insights**: Analyzes treasury performance against benchmarks

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via OnchainKit
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout
- **Theme**: Professional finance theme with gold accents

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
```

## Architecture

### Data Models

- **User**: Core user entity with wallet links and subscription tier
- **Wallet**: Individual wallet with assets and metadata
- **Asset**: Token holdings with yield information
- **RebalancingRule**: Automated rebalancing configuration
- **Alert**: Notification system for portfolio events

### Components

- **AppShell**: Main application layout with navigation
- **WalletCard**: Wallet overview with key metrics
- **AssetRow**: Individual asset display with yield info
- **NotificationCard**: Alert and notification display
- **RebalanceButton**: Automated rebalancing trigger
- **PortfolioChart**: Performance visualization

## Subscription Tiers

- **Free**: Basic tracking, manual rebalancing, 3 wallets
- **Premium ($5/mo)**: Automated rebalancing, advanced alerts, 10 wallets
- **Pro ($15/mo)**: Custom benchmarking, unlimited wallets, priority support

## Supported Protocols

- Aave v3
- Compound
- Moonwell
- Seamless Protocol

## License

MIT License - see LICENSE file for details.
