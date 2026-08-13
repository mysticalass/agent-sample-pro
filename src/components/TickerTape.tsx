import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Flame } from 'lucide-react';
import { MarketItem } from '../types';

interface TickerTapeProps {
  onSelectSymbol: (symbol: MarketItem) => void;
  items: MarketItem[];
}

export const TickerTape: React.FC<TickerTapeProps> = ({ onSelectSymbol, items }) => {
  const [tickerItems, setTickerItems] = useState<MarketItem[]>(items);
  const [flashingId, setFlashingId] = useState<{ id: string; dir: 'up' | 'down' } | null>(null);

  useEffect(() => {
    setTickerItems(items);
  }, [items]);

  // Simulate real-time price fluctuations across the ticker tape
  useEffect(() => {
    const interval = setInterval(() => {
      if (!tickerItems.length) return;
      const randIdx = Math.floor(Math.random() * tickerItems.length);
      const target = tickerItems[randIdx];
      const isUp = Math.random() > 0.48;
      const delta = (Math.random() * 0.0012) * target.numericPrice;
      const newPriceNum = isUp ? target.numericPrice + delta : target.numericPrice - delta;

      const formattedPrice = target.numericPrice > 1000 
        ? newPriceNum.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : newPriceNum.toFixed(4);

      setFlashingId({ id: target.id, dir: isUp ? 'up' : 'down' });
      setTimeout(() => setFlashingId(null), 600);

      setTickerItems((prev) =>
        prev.map((item, idx) =>
          idx === randIdx
            ? { ...item, numericPrice: newPriceNum, price: formattedPrice }
            : item
        )
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [tickerItems]);

  return (
    <div className="bg-[#171b26] border-b border-[#2A2E39] h-9 flex items-center overflow-hidden text-xs font-mono select-none z-40 relative">
      <div className="px-3 bg-[#1E222D] text-[#2962ff] font-bold h-full flex items-center border-r border-[#2A2E39] shrink-0 gap-1.5 shadow-sm">
        <Flame className="w-3.5 h-3.5 text-[#2962ff] animate-pulse" />
        <span className="tracking-wider text-[11px]">TICKER</span>
      </div>

      <div className="flex items-center gap-6 overflow-x-auto scrollbar-none px-4 py-1 w-full animate-marquee hover:pause whitespace-nowrap">
        {tickerItems.concat(tickerItems).map((item, index) => {
          const isFlashing = flashingId?.id === item.id;
          const flashBg = isFlashing
            ? flashingId?.dir === 'up'
              ? 'bg-[#089981]/20 text-[#089981]'
              : 'bg-[#F23645]/20 text-[#F23645]'
            : '';

          return (
            <div
              key={`${item.id}-${index}`}
              onClick={() => onSelectSymbol(item)}
              className={`flex items-center gap-2 cursor-pointer px-2 py-0.5 rounded transition-all hover:bg-[#262a35] ${flashBg}`}
            >
              <span className="font-bold text-white hover:text-[#2962ff] transition-colors">{item.symbol}</span>
              <span className="text-[#dfe2f2]">{item.price}</span>
              <span
                className={`flex items-center text-[11px] font-semibold ${
                  item.isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                }`}
              >
                {item.isPositive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 text-[#F23645]" />
                )}
                {item.changePercent}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
