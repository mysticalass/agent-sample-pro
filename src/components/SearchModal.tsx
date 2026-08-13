import React, { useState } from 'react';
import { Search, X, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ALL_SEARCH_RESULTS } from '../data/mockData';
import { SearchResult, MarketItem } from '../types';

interface SearchModalProps {
  onClose: () => void;
  onSelectSymbol: (item: MarketItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose, onSelectSymbol }) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const filteredResults = ALL_SEARCH_RESULTS.filter((item) => {
    const matchesQuery =
      item.symbol.toLowerCase().includes(query.toLowerCase()) ||
      item.name.toLowerCase().includes(query.toLowerCase());
    const matchesType = filterType === 'ALL' || item.type === filterType;
    return matchesQuery && matchesType;
  });

  const handleSelect = (item: SearchResult) => {
    // Convert SearchResult into MarketItem format
    const marketItem: MarketItem = {
      id: item.symbol.toLowerCase(),
      name: item.name,
      symbol: item.symbol,
      price: item.price,
      numericPrice: parseFloat(item.price.replace(/,/g, '')),
      changePercent: item.change,
      isPositive: item.isPositive,
      sparkline: [10, 15, 12, 18, 22, 28, 25, 30],
      category: item.type as any,
      volume: '1.2M',
      high: item.price,
      low: item.price,
    };
    onSelectSymbol(marketItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-16 px-4">
      <div className="bg-[#1E222D] border border-[#2A2E39] rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Input Bar */}
        <div className="p-4 border-b border-[#2A2E39] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#B2B5BE]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search symbol, company, index, or pair (e.g. BTC, AAPL, SPX)..."
            className="bg-transparent text-white placeholder-[#B2B5BE] text-base focus:outline-none w-full"
          />
          <button
            onClick={onClose}
            className="p-1 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Bar */}
        <div className="px-4 py-2 border-b border-[#2A2E39] flex gap-2 overflow-x-auto text-xs font-mono">
          {['ALL', 'STOCK', 'CRYPTO', 'INDEX', 'COMMODITY', 'FOREX'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-2.5 py-1 rounded transition-colors ${
                filterType === cat
                  ? 'bg-[#2962ff] text-white font-bold'
                  : 'bg-[#171b26] text-[#B2B5BE] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto divide-y divide-[#2A2E39]/40 p-2">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-[#B2B5BE] text-sm">
              No matching assets found for "{query}".
            </div>
          ) : (
            filteredResults.map((item) => (
              <div
                key={item.symbol}
                onClick={() => handleSelect(item)}
                className="p-3 hover:bg-[#262a35] rounded-lg cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#171b26] border border-[#2A2E39] flex items-center justify-center font-mono font-bold text-xs text-[#2962ff]">
                    {item.symbol.substring(0, 3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white group-hover:text-[#2962ff] transition-colors">
                        {item.symbol}
                      </span>
                      <span className="text-[10px] font-mono text-[#B2B5BE] bg-[#171b26] px-1.5 py-0.5 rounded">
                        {item.exchange}
                      </span>
                    </div>
                    <p className="text-xs text-[#B2B5BE]">{item.name}</p>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <div className="text-sm font-semibold text-white">${item.price}</div>
                  <div
                    className={`text-xs flex items-center justify-end gap-0.5 ${
                      item.isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                    }`}
                  >
                    {item.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {item.change}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
