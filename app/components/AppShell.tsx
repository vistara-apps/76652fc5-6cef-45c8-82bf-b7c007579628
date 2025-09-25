'use client';

import { useState } from 'react';
import { 
  Home, 
  Wallet, 
  TrendingUp, 
  Bell, 
  Settings2, 
  Menu, 
  X,
  BarChart3,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home, current: true },
  { name: 'Wallets', href: '/wallets', icon: Wallet, current: false },
  { name: 'Rebalancing', href: '/rebalancing', icon: Zap, current: false },
  { name: 'Performance', href: '/performance', icon: BarChart3, current: false },
  { name: 'Alerts', href: '/alerts', icon: Bell, current: false },
  { name: 'Settings', href: '/settings', icon: Settings2, current: false },
];

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const shellClasses = cn(
    'min-h-screen flex',
    variant === 'glass' && 'backdrop-blur-xl'
  );

  return (
    <div className={shellClasses}>
      {/* Mobile sidebar */}
      <div className={cn(
        'fixed inset-0 z-50 lg:hidden',
        sidebarOpen ? 'block' : 'hidden'
      )}>
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-gray-700">
          <SidebarContent onClose={() => setSidebarOpen(false)} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-surface border-r border-gray-700">
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-700 bg-surface px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-text-secondary lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h1 className="text-xl font-semibold text-text-primary">
                DeFi Treasury Agent
              </h1>
            </div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <button className="relative p-2 text-text-secondary hover:text-text-primary">
                <Bell className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-black" />
          </div>
          <span className="text-lg font-bold text-gradient">Treasury Agent</span>
        </div>
        {onClose && (
          <button
            className="ml-auto p-2 text-text-secondary hover:text-text-primary lg:hidden"
            onClick={onClose}
          >
            <X className="h-6 w-6" />
          </button>
        )}
      </div>
      
      <nav className="sidebar-nav flex-1">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className={cn(
              'nav-item',
              item.current && 'active'
            )}
            onClick={onClose}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </a>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-700">
        <div className="text-sm text-text-secondary">
          <div className="font-medium text-text-primary mb-1">Free Tier</div>
          <div>3/3 wallets connected</div>
          <button className="mt-2 text-accent hover:text-yellow-400 font-medium">
            Upgrade to Premium
          </button>
        </div>
      </div>
    </>
  );
}
