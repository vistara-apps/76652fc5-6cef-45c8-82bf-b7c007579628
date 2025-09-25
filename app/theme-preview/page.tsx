'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';

const themes = [
  { id: 'default', name: 'DeFi Finance', description: 'Professional finance theme with gold accents' },
  { id: 'celo', name: 'Celo', description: 'Black background with yellow accents' },
  { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase', name: 'Coinbase', description: 'Navy background with Coinbase blue' },
];

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Theme Preview</h1>
          <p className="text-text-secondary">
            Preview and switch between different visual themes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((themeOption) => (
            <div
              key={themeOption.id}
              className={`metric-card cursor-pointer transition-all duration-200 ${
                theme === themeOption.id ? 'ring-2 ring-accent' : 'hover:bg-opacity-80'
              }`}
              onClick={() => setTheme(themeOption.id as any)}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {themeOption.name}
                  </h3>
                  {theme === themeOption.id && (
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                  )}
                </div>
                
                <p className="text-sm text-text-secondary">
                  {themeOption.description}
                </p>
                
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-bg rounded border border-gray-600"></div>
                  <div className="w-8 h-8 bg-surface rounded border border-gray-600"></div>
                  <div className="w-8 h-8 bg-accent rounded"></div>
                  <div className="w-8 h-8 bg-primary rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="metric-card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Current Theme: {themes.find(t => t.id === theme)?.name}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="w-full h-12 bg-bg rounded border border-gray-600"></div>
              <p className="text-sm text-text-secondary">Background</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-surface rounded border border-gray-600"></div>
              <p className="text-sm text-text-secondary">Surface</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-accent rounded"></div>
              <p className="text-sm text-text-secondary">Accent</p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-primary rounded"></div>
              <p className="text-sm text-text-secondary">Primary</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
