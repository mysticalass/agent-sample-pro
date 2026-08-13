import React from 'react';
import { TrendingUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f131e] border-t border-[#2A2E39] w-full py-12 px-6 mt-24">
      <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-6 gap-8">
        {/* Top Brand row */}
        <div className="col-span-2 md:col-span-6 flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 border-b border-[#2A2E39] pb-6 gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#2962ff]" />
            <span className="text-xl font-bold text-white tracking-tight">TradingView</span>
          </div>
          <span className="text-xs text-[#B2B5BE] font-mono">
            © 2024 TradingView, Inc. All rights reserved.
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
            Products
          </h4>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Products
          </a>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Features
          </a>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Pricing
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
            Community
          </h4>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Social Network
          </a>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Wall of Love
          </a>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Athletes
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
            Company
          </h4>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Manifesto
          </a>
          <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
            Help Center
          </a>
        </div>

        <div className="flex flex-col gap-3 col-span-2 md:col-span-3">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
            Policies
          </h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
              Disclaimer
            </a>
            <a href="#" className="text-xs text-[#B2B5BE] hover:text-white transition-colors">
              Cookies Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
