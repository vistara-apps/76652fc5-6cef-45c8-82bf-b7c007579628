'use client';

import { TrendingUp } from 'lucide-react';

interface PortfolioChartProps {
  data?: number[];
  height?: number;
}

export function PortfolioChart({ data, height = 200 }: PortfolioChartProps) {
  // Mock chart data for demonstration
  const mockData = data || [
    12000, 12100, 12050, 12200, 12150, 12300, 12250, 12400, 12350, 12500, 12600, 12747
  ];

  const max = Math.max(...mockData);
  const min = Math.min(...mockData);
  const range = max - min;

  const points = mockData.map((value, index) => {
    const x = (index / (mockData.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Portfolio Performance</h3>
        <div className="flex items-center space-x-2 text-green-400">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">+5.8%</span>
        </div>
      </div>
      
      <div className="relative" style={{ height }}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0"
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,215,0,0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
          
          {/* Area under curve */}
          <path
            d={`M 0,100 L ${points} L 100,100 Z`}
            fill="url(#gradient)"
            opacity="0.3"
          />
          
          {/* Main line */}
          <polyline
            points={points}
            fill="none"
            stroke="#ffd700"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffd700" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#ffd700" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
        
        {/* Data points */}
        <div className="absolute inset-0">
          {mockData.map((value, index) => {
            const x = (index / (mockData.length - 1)) * 100;
            const y = 100 - ((value - min) / range) * 100;
            return (
              <div
                key={index}
                className="absolute w-2 h-2 bg-accent rounded-full transform -translate-x-1 -translate-y-1 opacity-0 hover:opacity-100 transition-opacity duration-200"
                style={{ left: `${x}%`, top: `${y}%` }}
                title={`$${value.toLocaleString()}`}
              />
            );
          })}
        </div>
      </div>
      
      <div className="flex justify-between text-sm text-text-secondary mt-2">
        <span>30 days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
