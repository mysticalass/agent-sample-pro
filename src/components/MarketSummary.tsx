import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import { MarketItem } from '../types';
import { MARKET_SUMMARY_DATA } from '../data/mockData';

interface MarketSummaryProps {
  onSelectSymbol: (symbol: MarketItem) => void;
  onSeeAll: () => void;
}

export const MarketSummary: React.FC<MarketSummaryProps> = ({
  onSelectSymbol,
  onSeeAll,
}) => {
  const [items, setItems] = useState<MarketItem[]>(MARKET_SUMMARY_DATA);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lastUpdated, setLastUpdated] = useState<Record<string, 'up' | 'down' | null>>({});

  // Simulate real-time price fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prevItems) => {
        const randomIndex = Math.floor(Math.random() * prevItems.length);
        const itemToUpdate = prevItems[randomIndex];
        const isUp = Math.random() > 0.45;
        const percentDelta = (Math.random() * 0.15).toFixed(2);
        
        let newPrice = itemToUpdate.numericPrice;
        if (isUp) {
          newPrice += newPrice * 0.0008;
        } else {
          newPrice -= newPrice * 0.0008;
        }

        const formattedPrice = itemToUpdate.numericPrice > 1000 
          ? newPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          : newPrice.toFixed(4);

        setLastUpdated((prev) => ({
          ...prev,
          [itemToUpdate.id]: isUp ? 'up' : 'down',
        }));

        setTimeout(() => {
          setLastUpdated((prev) => ({ ...prev, [itemToUpdate.id]: null }));
        }, 800);

        return prevItems.map((item, idx) => 
          idx === randomIndex
            ? { ...item, numericPrice: newPrice, price: formattedPrice }
            : item
        );
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const categories = ['All', 'Indices', 'Crypto', 'Commodities', 'Stocks', 'Forex'];

  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter((item) => item.category === selectedCategory);

  return (
    <section className="mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-white tracking-tight">Market summary</h2>
          <span className="flex items-center gap-1 text-[11px] text-[#089981] bg-[#089981]/10 border border-[#089981]/20 px-2 py-0.5 rounded-full font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#089981] animate-ping" />
            LIVE
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-[#2962ff] text-white border-[#2962ff]'
                  : 'bg-[#1E222D] text-[#B2B5BE] border-[#2A2E39] hover:text-white hover:border-[#8d90a2]'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={onSeeAll}
            className="text-sm font-medium text-[#2962ff] hover:underline flex items-center gap-0.5 ml-2 whitespace-nowrap"
          >
            See all
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid of market cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredItems.slice(0, 8).map((item) => {
          const updateState = lastUpdated[item.id];

          return (
            <div
              key={item.id}
              onClick={() => onSelectSymbol(item)}
              className={`bg-[#1E222D] border border-[#2A2E39] p-4 rounded-lg hover:border-[#8d90a2] transition-all group cursor-pointer relative overflow-hidden shadow-md hover:shadow-xl ${
                updateState === 'up' ? 'ring-1 ring-[#089981]/60 bg-[#089981]/5' : ''
              } ${updateState === 'down' ? 'ring-1 ring-[#F23645]/60 bg-[#F23645]/5' : ''}`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-[#2962ff] transition-colors flex items-center gap-1.5">
                    {item.name}
                  </h3>
                  <span className="text-xs text-[#B2B5BE] font-mono">{item.symbol}</span>
                </div>

                <span
                  className={`font-mono text-xs font-semibold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                    item.isPositive
                      ? 'text-[#089981] bg-[#089981]/10 border border-[#089981]/20'
                      : 'text-[#F23645] bg-[#F23645]/10 border border-[#F23645]/20'
                  }`}
                >
                  {item.isPositive ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  {item.changePercent}
                </span>
              </div>

              {/* Price display with live flash */}
              <div className="flex items-baseline justify-between mt-1">
                <div className="font-mono text-xl font-semibold text-white tracking-tight">
                  {item.price}
                </div>
                <span className="text-[11px] text-[#B2B5BE] font-mono">Vol {item.volume}</span>
              </div>

              {/* Interactive Sparkline SVG */}
              <div className="h-11 mt-3 w-full opacity-80 group-hover:opacity-100 transition-opacity">
                <svg className="w-full h-full fill-none" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path
                    d={generateSparklinePath(item.sparkline)}
                    stroke={item.isPositive ? '#089981' : '#F23645'}
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="mt-2 pt-2 border-t border-[#2A2E39]/60 flex justify-between text-[10px] text-[#B2B5BE] font-mono">
                <span>H: {item.high}</span>
                <span>L: {item.low}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// Helper to convert sparkline array to SVG path string
function generateSparklinePath(points: number[]): string {
  if (!points || points.length === 0) return 'M0 15 L100 15';
  const width = 100;
  const height = 30;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  return points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}
