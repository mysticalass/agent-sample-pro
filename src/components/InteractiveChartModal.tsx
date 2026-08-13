import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Maximize2, Minimize2, TrendingUp, TrendingDown, RefreshCw, 
  Layers, BarChart2, LineChart, Activity, Sliders, Volume2, 
  Sparkles, Check, ArrowUpRight, ArrowDownRight, Edit2
} from 'lucide-react';
import { MarketItem } from '../types';

interface InteractiveChartModalProps {
  symbolItem: MarketItem | null;
  onClose: () => void;
}

export const InteractiveChartModal: React.FC<InteractiveChartModalProps> = ({
  symbolItem,
  onClose,
}) => {
  const [chartType, setChartType] = useState<'candlestick' | 'line' | 'area'>('candlestick');
  const [timeframe, setTimeframe] = useState<string>('1D');
  const [showRSI, setShowRSI] = useState<boolean>(true);
  const [showMA, setShowMA] = useState<boolean>(true);
  const [showVolume, setShowVolume] = useState<boolean>(true);
  const [selectedTool, setSelectedTool] = useState<string>('crosshair');
  const [livePrice, setLivePrice] = useState<number>(symbolItem ? symbolItem.numericPrice : 5432.1);
  const [priceChange, setPriceChange] = useState<number>(1.24);
  const [activeTab, setActiveTab] = useState<'chart' | 'order' | 'analysis'>('chart');
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [orderAmount, setOrderAmount] = useState<string>('1');
  const [tradeExecuted, setTradeExecuted] = useState<string | null>(null);

  useEffect(() => {
    if (symbolItem) {
      setLivePrice(symbolItem.numericPrice);
    }
  }, [symbolItem]);

  // Live ticking prices
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePrice((prev) => {
        const delta = (Math.random() - 0.48) * (prev * 0.001);
        return parseFloat((prev + delta).toFixed(2));
      });
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  if (!symbolItem) return null;

  const handlePlaceTrade = () => {
    setTradeExecuted(`${orderType.toUpperCase()} order for ${orderAmount} ${symbolItem.symbol} placed successfully at $${livePrice}`);
    setTimeout(() => setTradeExecuted(null), 4000);
  };

  // Generate simulated OHLC candles
  const generateCandles = () => {
    const count = 35;
    const candles = [];
    let current = symbolItem.numericPrice * 0.95;

    for (let i = 0; i < count; i++) {
      const open = current;
      const change = (Math.random() - 0.47) * (current * 0.015);
      const close = open + change;
      const high = Math.max(open, close) + Math.random() * (current * 0.008);
      const low = Math.min(open, close) - Math.random() * (current * 0.008);
      const isUp = close >= open;

      candles.push({ open, high, low, close, isUp, volume: Math.floor(Math.random() * 50000 + 10000) });
      current = close;
    }
    return candles;
  };

  const candleData = generateCandles();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#131722] border border-[#2A2E39] rounded-xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Top Header */}
        <div className="bg-[#1E222D] border-b border-[#2A2E39] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-[#2962ff] text-white p-1.5 rounded font-mono font-bold text-xs">
              {symbolItem.symbol}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">{symbolItem.name}</h2>
                <span className="text-xs text-[#B2B5BE] font-mono">{symbolItem.category}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-sm">
                <span className="text-white font-bold text-lg">${livePrice.toLocaleString()}</span>
                <span className={`text-xs font-semibold px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                  symbolItem.isPositive ? 'text-[#089981] bg-[#089981]/10' : 'text-[#F23645] bg-[#F23645]/10'
                }`}>
                  {symbolItem.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {symbolItem.changePercent}
                </span>
              </div>
            </div>
          </div>

          {/* Timeframe & Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="bg-[#171b26] p-1 rounded-lg border border-[#2A2E39] flex items-center gap-1">
              {['1m', '5m', '15m', '1h', '4h', '1D', '1W'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`text-xs font-mono px-2 py-1 rounded transition-colors ${
                    timeframe === tf
                      ? 'bg-[#2962ff] text-white font-bold'
                      : 'text-[#B2B5BE] hover:text-white hover:bg-[#1E222D]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            {/* Chart Type toggles */}
            <div className="bg-[#171b26] p-1 rounded-lg border border-[#2A2E39] flex items-center gap-1">
              <button
                onClick={() => setChartType('candlestick')}
                className={`p-1 rounded ${chartType === 'candlestick' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
                title="Candlestick Chart"
              >
                <BarChart2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`p-1 rounded ${chartType === 'line' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
                title="Line Chart"
              >
                <LineChart className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35] transition-colors ml-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[420px]">
          {/* Left Drawing Tools Sidebar */}
          <div className="hidden sm:flex flex-col items-center gap-3 bg-[#171b26] border-r border-[#2A2E39] p-2 w-[52px]">
            {[
              { id: 'crosshair', icon: Activity, label: 'Crosshair' },
              { id: 'trendline', icon: Edit2, label: 'Trendline' },
              { id: 'indicators', icon: Layers, label: 'Indicators' },
              { id: 'settings', icon: Sliders, label: 'Settings' },
            ].map((tool) => (
              <button
                key={tool.id}
                onClick={() => setSelectedTool(tool.id)}
                className={`p-2 rounded-lg transition-colors relative group ${
                  selectedTool === tool.id
                    ? 'bg-[#2962ff] text-white'
                    : 'text-[#B2B5BE] hover:text-white hover:bg-[#1E222D]'
                }`}
                title={tool.label}
              >
                <tool.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Main Chart Canvas / View */}
          <div className="flex-1 bg-[#131722] p-4 flex flex-col justify-between relative overflow-hidden">
            {/* Notification alert */}
            {tradeExecuted && (
              <div className="absolute top-4 left-4 right-4 z-20 bg-[#089981] text-white p-3 rounded-lg shadow-xl font-mono text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>{tradeExecuted}</span>
                </div>
                <button onClick={() => setTradeExecuted(null)}><X className="w-4 h-4" /></button>
              </div>
            )}

            {/* Indicator Overlays Bar */}
            <div className="flex items-center gap-3 mb-2 text-xs font-mono text-[#B2B5BE] z-10 flex-wrap">
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
                <input
                  type="checkbox"
                  checked={showMA}
                  onChange={(e) => setShowMA(e.target.checked)}
                  className="rounded border-[#2A2E39] text-[#2962ff] bg-[#1E222D]"
                />
                <span className="text-[#2962ff]">SMA 20/50</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
                <input
                  type="checkbox"
                  checked={showRSI}
                  onChange={(e) => setShowRSI(e.target.checked)}
                  className="rounded border-[#2A2E39] text-[#2962ff] bg-[#1E222D]"
                />
                <span className="text-[#089981]">RSI (14): 58.2</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
                <input
                  type="checkbox"
                  checked={showVolume}
                  onChange={(e) => setShowVolume(e.target.checked)}
                  className="rounded border-[#2A2E39] text-[#2962ff] bg-[#1E222D]"
                />
                <span>VOL: {symbolItem.volume}</span>
              </label>
            </div>

            {/* Interactive SVG Chart Rendering */}
            <div className="w-full flex-1 relative flex items-center justify-center my-2 min-h-[280px]">
              <svg className="w-full h-full" viewBox="0 0 700 300" preserveAspectRatio="none">
                {/* Background Grid Lines */}
                {[50, 100, 150, 200, 250].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="700"
                    y2={y}
                    stroke="#2A2E39"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* SMA Lines */}
                {showMA && (
                  <path
                    d="M 10 220 Q 200 180 350 140 T 700 90"
                    fill="none"
                    stroke="#2962ff"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                )}

                {/* Chart Content based on mode */}
                {chartType === 'candlestick' ? (
                  // Render Candlesticks
                  candleData.map((c, i) => {
                    const x = (i / candleData.length) * 650 + 20;
                    const min = symbolItem.numericPrice * 0.9;
                    const max = symbolItem.numericPrice * 1.1;
                    const scaleY = (val: number) => 280 - ((val - min) / (max - min)) * 240;

                    const openY = scaleY(c.open);
                    const closeY = scaleY(c.close);
                    const highY = scaleY(c.high);
                    const lowY = scaleY(c.low);
                    const color = c.isUp ? '#089981' : '#F23645';

                    return (
                      <g key={i}>
                        {/* Wick */}
                        <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth="1.5" />
                        {/* Body */}
                        <rect
                          x={x - 4}
                          y={Math.min(openY, closeY)}
                          width="8"
                          height={Math.max(3, Math.abs(openY - closeY))}
                          fill={color}
                          rx="1"
                        />
                        {/* Volume bar at bottom */}
                        {showVolume && (
                          <rect
                            x={x - 3}
                            y={280 - (c.volume / 60000) * 40}
                            width="6"
                            height={(c.volume / 60000) * 40}
                            fill={color}
                            opacity="0.3"
                          />
                        )}
                      </g>
                    );
                  })
                ) : (
                  // Line / Area Chart
                  <path
                    d={`M 20 200 ` + candleData.map((c, i) => {
                      const x = (i / candleData.length) * 650 + 20;
                      const min = symbolItem.numericPrice * 0.9;
                      const max = symbolItem.numericPrice * 1.1;
                      const y = 280 - ((c.close - min) / (max - min)) * 240;
                      return `L ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#2962ff"
                    strokeWidth="3"
                  />
                )}
              </svg>
            </div>

            {/* Bottom RSI Panel if enabled */}
            {showRSI && (
              <div className="h-16 border-t border-[#2A2E39] pt-1 mt-1 flex flex-col justify-between">
                <span className="text-[10px] text-[#089981] font-mono">Relative Strength Index (RSI 14)</span>
                <svg className="w-full h-10" viewBox="0 0 700 40" preserveAspectRatio="none">
                  <line x1="0" y1="10" x2="700" y2="10" stroke="#F23645" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
                  <line x1="0" y1="30" x2="700" y2="30" stroke="#089981" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
                  <path
                    d="M 0 22 Q 150 10 350 25 T 700 18"
                    fill="none"
                    stroke="#089981"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Right Order / Details Panel */}
          <div className="w-full md:w-80 bg-[#1E222D] border-t md:border-t-0 md:border-l border-[#2A2E39] p-4 flex flex-col">
            <div className="flex border-b border-[#2A2E39] pb-2 mb-4">
              <button
                onClick={() => setActiveTab('chart')}
                className={`flex-1 text-center py-1 text-xs font-bold ${
                  activeTab === 'chart' ? 'text-[#2962ff] border-b-2 border-[#2962ff]' : 'text-[#B2B5BE]'
                }`}
              >
                Trade
              </button>
              <button
                onClick={() => setActiveTab('analysis')}
                className={`flex-1 text-center py-1 text-xs font-bold ${
                  activeTab === 'analysis' ? 'text-[#2962ff] border-b-2 border-[#2962ff]' : 'text-[#B2B5BE]'
                }`}
              >
                Key Stats
              </button>
            </div>

            {activeTab === 'chart' ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2 bg-[#171b26] p-1 rounded-lg border border-[#2A2E39]">
                  <button
                    onClick={() => setOrderType('buy')}
                    className={`py-2 text-xs font-bold rounded uppercase transition-colors ${
                      orderType === 'buy' ? 'bg-[#089981] text-white shadow' : 'text-[#B2B5BE]'
                    }`}
                  >
                    Buy / Long
                  </button>
                  <button
                    onClick={() => setOrderType('sell')}
                    className={`py-2 text-xs font-bold rounded uppercase transition-colors ${
                      orderType === 'sell' ? 'bg-[#F23645] text-white shadow' : 'text-[#B2B5BE]'
                    }`}
                  >
                    Sell / Short
                  </button>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <label className="text-[#B2B5BE] block mb-1">Execution Price</label>
                    <input
                      type="text"
                      readOnly
                      value={`$${livePrice}`}
                      className="w-full bg-[#131722] border border-[#2A2E39] rounded px-3 py-2 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[#B2B5BE] block mb-1">Order Quantity</label>
                    <input
                      type="number"
                      value={orderAmount}
                      onChange={(e) => setOrderAmount(e.target.value)}
                      className="w-full bg-[#131722] border border-[#2A2E39] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2962ff]"
                    />
                  </div>

                  <div className="bg-[#171b26] p-3 rounded border border-[#2A2E39] space-y-1.5 text-[11px]">
                    <div className="flex justify-between text-[#B2B5BE]">
                      <span>Est. Margin:</span>
                      <span className="text-white">${(livePrice * parseFloat(orderAmount || '0') * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#B2B5BE]">
                      <span>Leverage:</span>
                      <span className="text-[#2962ff]">10x Cross</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePlaceTrade}
                  className={`w-full py-3 rounded-lg font-bold text-white text-sm uppercase transition-all shadow-lg active:scale-95 ${
                    orderType === 'buy' ? 'bg-[#089981] hover:bg-[#067a67]' : 'bg-[#F23645] hover:bg-[#d62735]'
                  }`}
                >
                  Confirm {orderType.toUpperCase()} {symbolItem.symbol}
                </button>
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs text-[#B2B5BE]">
                <div className="flex justify-between border-b border-[#2A2E39] pb-2">
                  <span>24h High</span>
                  <span className="text-white font-bold">{symbolItem.high}</span>
                </div>
                <div className="flex justify-between border-b border-[#2A2E39] pb-2">
                  <span>24h Low</span>
                  <span className="text-white font-bold">{symbolItem.low}</span>
                </div>
                <div className="flex justify-between border-b border-[#2A2E39] pb-2">
                  <span>Volume (24h)</span>
                  <span className="text-white font-bold">{symbolItem.volume}</span>
                </div>
                <div className="flex justify-between border-b border-[#2A2E39] pb-2">
                  <span>Category</span>
                  <span className="text-[#2962ff] font-bold">{symbolItem.category}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
