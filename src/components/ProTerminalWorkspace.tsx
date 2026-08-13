import React, { useState, useEffect } from 'react';
import {
  BarChart2, LineChart, Activity, Sliders, Volume2, Sparkles,
  Maximize2, Minimize2, X, RefreshCw, Check, ArrowUpRight, ArrowDownRight,
  Edit2, Layers, Cpu, Play, Pause, RotateCcw, Camera, Bookmark, Search,
  Plus, Trash2, ArrowRight, ShieldAlert, Award, Zap, ChevronDown, Filter,
  Terminal, Code2, List, Grid, LayoutGrid, Eye, EyeOff, Target, DollarSign
} from 'lucide-react';
import { MarketItem } from '../types';
import { MARKET_SUMMARY_DATA } from '../data/mockData';

interface ProTerminalWorkspaceProps {
  initialSymbol?: MarketItem | null;
  onClose: () => void;
  onOpenSearch: () => void;
}

interface PositionItem {
  id: string;
  symbol: string;
  type: 'LONG' | 'SHORT';
  entryPrice: number;
  currentPrice: number;
  amount: number;
  pnl: number;
  pnlPercent: number;
}

export const ProTerminalWorkspace: React.FC<ProTerminalWorkspaceProps> = ({
  initialSymbol,
  onClose,
  onOpenSearch,
}) => {
  // Current Symbol state
  const [currentSymbol, setCurrentSymbol] = useState<MarketItem>(
    initialSymbol || MARKET_SUMMARY_DATA[0]
  );

  // Layout states
  const [layoutMode, setLayoutMode] = useState<'1' | '2v' | '2h' | '4'>('1');
  const [activeRightTab, setActiveRightTab] = useState<'watchlist' | 'dom' | 'trade' | 'positions' | 'news'>('watchlist');
  const [activeBottomTab, setActiveBottomTab] = useState<'pine' | 'tester' | 'screener' | 'logs'>('pine');
  const [showBottomPanel, setShowBottomPanel] = useState<boolean>(true);
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);

  // Chart configuration
  const [timeframe, setTimeframe] = useState<string>('15m');
  const [chartType, setChartType] = useState<'candlestick' | 'heikin' | 'line' | 'area'>('candlestick');
  const [selectedDrawingTool, setSelectedDrawingTool] = useState<string>('crosshair');

  // Indicators toggle
  const [indicators, setIndicators] = useState({
    sma: true,
    ema: true,
    supertrend: true,
    volumeProfile: true,
    rsi: true,
    fvg: false,
    bollinger: false,
  });

  // Live price & ticking ticker
  const [livePrice, setLivePrice] = useState<number>(currentSymbol.numericPrice);
  const [priceHistory, setPriceHistory] = useState<number[]>([]);

  // Replay mode state
  const [isReplayMode, setIsReplayMode] = useState<boolean>(false);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);

  // Trading state
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [orderCategory, setOrderCategory] = useState<'market' | 'limit'>('market');
  const [orderQuantity, setOrderQuantity] = useState<string>('1.0');
  const [orderLeverage, setOrderLeverage] = useState<number>(10);
  const [stopLoss, setStopLoss] = useState<string>('');
  const [takeProfit, setTakeProfit] = useState<string>('');
  const [tradeNotification, setTradeNotification] = useState<string | null>(null);

  // Open Positions ledger
  const [positions, setPositions] = useState<PositionItem[]>([
    {
      id: 'pos-1',
      symbol: 'SPX',
      type: 'LONG',
      entryPrice: 5410.20,
      currentPrice: 5432.10,
      amount: 2.5,
      pnl: 54.75,
      pnlPercent: 4.05,
    },
    {
      id: 'pos-2',
      symbol: 'BTCUSD',
      type: 'SHORT',
      entryPrice: 65400.00,
      currentPrice: 64941.50,
      amount: 0.5,
      pnl: 229.25,
      pnlPercent: 3.51,
    },
  ]);

  // Pine Script Code
  const [pineCode, setPineCode] = useState<string>(
`//@version=5
strategy("TradingView Pro Alpha Quantitative Engine", overlay=true)

// Indicators
fastMA = ta.sma(close, 20)
slowMA = ta.sma(close, 50)
rsi = ta.rsi(close, 14)

// Entry Conditions
longCondition = ta.crossover(fastMA, slowMA) and rsi > 50
if (longCondition)
    strategy.entry("Pro Long", strategy.long)

shortCondition = ta.crossunder(fastMA, slowMA) and rsi < 50
if (shortCondition)
    strategy.entry("Pro Short", strategy.short)

plot(fastMA, color=color.blue, title="SMA 20")
plot(slowMA, color=color.orange, title="SMA 50")
`
  );

  useEffect(() => {
    if (initialSymbol) {
      setCurrentSymbol(initialSymbol);
      setLivePrice(initialSymbol.numericPrice);
    }
  }, [initialSymbol]);

  // Live Price Stream Ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePrice((prev) => {
        const delta = (Math.random() - 0.485) * (prev * 0.0012);
        const nextPrice = parseFloat((prev + delta).toFixed(2));
        setPriceHistory((h) => [...h.slice(-40), nextPrice]);
        return nextPrice;
      });

      // Update positions PnL
      setPositions((prevPositions) =>
        prevPositions.map((pos) => {
          if (pos.symbol === currentSymbol.symbol) {
            const priceDiff = pos.type === 'LONG'
              ? livePrice - pos.entryPrice
              : pos.entryPrice - livePrice;
            const newPnl = priceDiff * pos.amount;
            const newPnlPct = (priceDiff / pos.entryPrice) * 100;
            return {
              ...pos,
              currentPrice: livePrice,
              pnl: parseFloat(newPnl.toFixed(2)),
              pnlPercent: parseFloat(newPnlPct.toFixed(2)),
            };
          }
          return pos;
        })
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [currentSymbol, livePrice]);

  // Order Execution Handler
  const handleExecuteOrder = () => {
    const qty = parseFloat(orderQuantity) || 1.0;
    const newPos: PositionItem = {
      id: `pos-${Date.now()}`,
      symbol: currentSymbol.symbol,
      type: orderType === 'buy' ? 'LONG' : 'SHORT',
      entryPrice: livePrice,
      currentPrice: livePrice,
      amount: qty,
      pnl: 0,
      pnlPercent: 0,
    };

    setPositions([newPos, ...positions]);
    setTradeNotification(
      `ORDER EXECUTED: ${orderType.toUpperCase()} ${qty} ${currentSymbol.symbol} @ $${livePrice}`
    );
    setTimeout(() => setTradeNotification(null), 3500);
  };

  const handleClosePosition = (id: string) => {
    setPositions(positions.filter((p) => p.id !== id));
    setTradeNotification(`POSITION CLOSED: Realized PnL recorded.`);
    setTimeout(() => setTradeNotification(null), 3500);
  };

  // Generate Candle Dataset for Canvas Chart
  const generateCandles = () => {
    const count = 45;
    const candles = [];
    let price = currentSymbol.numericPrice * 0.94;

    for (let i = 0; i < count; i++) {
      const open = price;
      const change = (Math.random() - 0.48) * (price * 0.016);
      const close = open + change;
      const high = Math.max(open, close) + Math.random() * (price * 0.009);
      const low = Math.min(open, close) - Math.random() * (price * 0.009);
      const isUp = close >= open;

      candles.push({
        open, high, low, close, isUp,
        volume: Math.floor(Math.random() * 80000 + 15000),
      });
      price = close;
    }
    return candles;
  };

  const candleData = generateCandles();

  return (
    <div className={`fixed inset-0 z-50 bg-[#131722] text-[#dfe2f2] flex flex-col font-sans select-none ${isFullScreen ? 'p-0' : ''}`}>
      {/* 1. TOP PRO WORKSTATION CONTROL BAR */}
      <div className="bg-[#1c202e] border-b border-[#2A2E39] h-12 px-3 flex items-center justify-between gap-2 shrink-0 z-20">
        {/* Left Ticker & Symbol Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#2962ff]/10 border border-[#2962ff]/30 px-2.5 py-1 rounded text-xs font-mono font-bold text-white cursor-pointer hover:bg-[#2962ff]/20 transition-colors"
            onClick={onOpenSearch}
          >
            <span className="text-[#2962ff]">PRO</span>
            <span>{currentSymbol.symbol}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#B2B5BE]" />
          </div>

          <div className="hidden sm:flex items-center gap-2 font-mono text-xs">
            <span className="text-white font-bold text-sm">${livePrice.toLocaleString()}</span>
            <span className={`px-1.5 py-0.5 rounded font-semibold text-[11px] ${
              currentSymbol.isPositive ? 'text-[#089981] bg-[#089981]/10' : 'text-[#F23645] bg-[#F23645]/10'
            }`}>
              {currentSymbol.changePercent}
            </span>
          </div>

          {/* Timeframe Selector */}
          <div className="h-5 w-[1px] bg-[#2A2E39] mx-1 hidden md:block" />

          <div className="hidden md:flex items-center gap-0.5 bg-[#131722] p-0.5 rounded border border-[#2A2E39]">
            {['1s', '1m', '5m', '15m', '1h', '4h', '1D', '1W'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                  timeframe === tf
                    ? 'bg-[#2962ff] text-white font-bold shadow'
                    : 'text-[#B2B5BE] hover:text-white hover:bg-[#1E222D]'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Chart Type Selector */}
          <div className="hidden lg:flex items-center gap-0.5 bg-[#131722] p-0.5 rounded border border-[#2A2E39] ml-1">
            <button
              onClick={() => setChartType('candlestick')}
              className={`p-1 rounded ${chartType === 'candlestick' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="Candlestick Chart"
            >
              <BarChart2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setChartType('heikin')}
              className={`p-1 rounded text-[10px] font-mono font-bold px-1.5 ${chartType === 'heikin' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="Heikin Ashi"
            >
              HA
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`p-1 rounded ${chartType === 'line' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="Line Chart"
            >
              <LineChart className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center / Right Pro Controls */}
        <div className="flex items-center gap-2">
          {/* Indicators dropdown toggle */}
          <div className="relative group">
            <button className="bg-[#131722] hover:bg-[#262a35] border border-[#2A2E39] text-xs font-mono text-white px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors">
              <Layers className="w-3.5 h-3.5 text-[#2962ff]" />
              <span className="hidden sm:inline">Indicators</span>
              <ChevronDown className="w-3 h-3 text-[#B2B5BE]" />
            </button>

            {/* Indicators dropdown popup */}
            <div className="absolute top-full right-0 mt-1 w-52 bg-[#1c202e] border border-[#2A2E39] rounded-lg shadow-2xl p-2 hidden group-hover:block z-50 space-y-1.5 text-xs font-mono">
              <div className="text-[10px] text-[#B2B5BE] font-bold uppercase tracking-wider px-2 py-1 border-b border-[#2A2E39]">
                Technical Overlays
              </div>
              {Object.keys(indicators).map((key) => {
                const k = key as keyof typeof indicators;
                return (
                  <label key={k} className="flex items-center justify-between px-2 py-1 rounded hover:bg-[#262a35] cursor-pointer">
                    <span className="capitalize text-white">{String(k).replace(/([A-Z])/g, ' $1')}</span>
                    <input
                      type="checkbox"
                      checked={indicators[k]}
                      onChange={(e) => setIndicators({ ...indicators, [k]: e.target.checked })}
                      className="accent-[#2962ff] rounded"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Layout Multi-Chart Switcher */}
          <div className="hidden sm:flex items-center gap-0.5 bg-[#131722] p-0.5 rounded border border-[#2A2E39]">
            <button
              onClick={() => setLayoutMode('1')}
              className={`p-1 rounded ${layoutMode === '1' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="Single Chart"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLayoutMode('2v')}
              className={`p-1 rounded ${layoutMode === '2v' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="2-Split Vertical"
            >
              <List className="w-3.5 h-3.5 rotate-90" />
            </button>
            <button
              onClick={() => setLayoutMode('4')}
              className={`p-1 rounded ${layoutMode === '4' ? 'bg-[#2962ff] text-white' : 'text-[#B2B5BE]'}`}
              title="4-Split Grid"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Replay Mode Toggle */}
          <button
            onClick={() => setIsReplayMode(!isReplayMode)}
            className={`px-2 py-1 rounded text-xs font-mono border flex items-center gap-1 transition-all ${
              isReplayMode
                ? 'bg-[#089981]/20 border-[#089981] text-[#089981] font-bold'
                : 'bg-[#131722] border-[#2A2E39] text-[#B2B5BE] hover:text-white'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Bar Replay</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullScreen(!isFullScreen)}
            className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35]"
            title="Toggle Fullscreen Workspace"
          >
            {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Exit Workspace */}
          <button
            onClick={onClose}
            className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#F23645]/20 hover:text-[#F23645] transition-colors ml-1"
            title="Exit Pro Terminal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Replay Bar (If Active) */}
      {isReplayMode && (
        <div className="bg-[#089981]/10 border-b border-[#089981]/30 py-1.5 px-4 flex items-center justify-between text-xs font-mono text-[#089981] shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-bold">BAR REPLAY MODE ACTIVE</span>
            <button
              onClick={() => setIsReplaying(!isReplaying)}
              className="bg-[#089981] text-white px-2.5 py-0.5 rounded font-bold flex items-center gap-1 hover:bg-[#067a67]"
            >
              {isReplaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isReplaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>
          <span>Speed: 1.0x • Jump to Bar...</span>
        </div>
      )}

      {/* Notification Toast */}
      {tradeNotification && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#089981] text-white px-4 py-2 rounded-lg shadow-2xl font-mono text-xs flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{tradeNotification}</span>
        </div>
      )}

      {/* 2. MAIN WORKSPACE CONTAINER (Toolbar + Chart Canvas + Right Sidebar) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* LEFT MULTI-DRAWING TOOLBAR */}
        <div className="bg-[#1c202e] border-r border-[#2A2E39] w-11 flex flex-col items-center py-3 gap-3 shrink-0 z-10">
          {[
            { id: 'crosshair', icon: Activity, label: 'Crosshair (Alt+C)' },
            { id: 'trendline', icon: Edit2, label: 'Trendline (Alt+T)' },
            { id: 'fib', icon: Layers, label: 'Fibonacci Retracement (Alt+F)' },
            { id: 'longPosition', icon: Target, label: 'Long Position Tool' },
            { id: 'shortPosition', icon: ShieldAlert, label: 'Short Position Tool' },
            { id: 'volume', icon: Volume2, label: 'Volume Profile Brush' },
            { id: 'notes', icon: Terminal, label: 'Text / Label' },
          ].map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedDrawingTool(tool.id)}
              className={`p-2 rounded transition-colors relative group ${
                selectedDrawingTool === tool.id
                  ? 'bg-[#2962ff] text-white shadow-md'
                  : 'text-[#B2B5BE] hover:text-white hover:bg-[#262a35]'
              }`}
              title={tool.label}
            >
              <tool.icon className="w-4 h-4" />
            </button>
          ))}

          <div className="mt-auto flex flex-col gap-2 border-t border-[#2A2E39] pt-2 w-full items-center">
            <button
              onClick={() => setSelectedDrawingTool('crosshair')}
              className="p-2 text-[#B2B5BE] hover:text-[#F23645] hover:bg-[#262a35] rounded"
              title="Clear All Drawings"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CENTER INTERACTIVE CHART CANVAS */}
        <div className="flex-1 bg-[#131722] flex flex-col relative overflow-hidden">
          {/* Top OHLC Status Line */}
          <div className="bg-[#171b26]/80 backdrop-blur px-4 py-1.5 border-b border-[#2A2E39]/50 flex items-center justify-between text-xs font-mono text-[#B2B5BE] z-10">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-white font-bold">{currentSymbol.symbol} • {timeframe}</span>
              <span>O: <strong className="text-white">{(livePrice * 0.998).toFixed(2)}</strong></span>
              <span>H: <strong className="text-white">{(livePrice * 1.004).toFixed(2)}</strong></span>
              <span>L: <strong className="text-white">{(livePrice * 0.995).toFixed(2)}</strong></span>
              <span>C: <strong className="text-white">{livePrice.toFixed(2)}</strong></span>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              {indicators.supertrend && <span className="text-[#089981] font-bold">● SUPERTREND (10, 3)</span>}
              {indicators.sma && <span className="text-[#2962ff]">● SMA 20: {(livePrice * 0.997).toFixed(2)}</span>}
            </div>
          </div>

          {/* Canvas SVG Chart Container */}
          <div className={`flex-1 p-2 relative flex items-center justify-center ${
            layoutMode === '4' ? 'grid grid-cols-2 grid-rows-2 gap-2 p-2' : ''
          }`}>
            {/* Multi Chart Renderer */}
            {layoutMode === '4' ? (
              [currentSymbol.symbol, 'NDX', 'BTCUSD', 'GOLD'].map((sym, i) => (
                <div key={i} className="bg-[#171b26] border border-[#2A2E39] rounded p-2 relative flex flex-col justify-between overflow-hidden">
                  <div className="text-xs font-mono font-bold text-white flex justify-between">
                    <span>{sym}</span>
                    <span className="text-[#089981]">$19,120.50</span>
                  </div>
                  <svg className="w-full h-full my-1" viewBox="0 0 300 120" preserveAspectRatio="none">
                    <path
                      d="M 10 90 Q 70 30 150 60 T 290 20"
                      fill="none"
                      stroke={i % 2 === 0 ? '#089981' : '#2962ff'}
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              ))
            ) : (
              /* Single Chart Canvas */
              <div className="w-full h-full relative flex flex-col justify-between">
                <svg className="w-full h-full" viewBox="0 0 800 360" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  {[60, 120, 180, 240, 300].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="800"
                      y2={y}
                      stroke="#2A2E39"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      opacity="0.6"
                    />
                  ))}

                  {/* Supertrend Band Shading */}
                  {indicators.supertrend && (
                    <path
                      d="M 20 280 Q 200 220 400 160 T 780 100 L 780 120 Q 400 180 20 300 Z"
                      fill="#089981"
                      opacity="0.08"
                    />
                  )}

                  {/* Volume Profile Histogram (Right Side) */}
                  {indicators.volumeProfile && (
                    <g opacity="0.25">
                      {[40, 70, 110, 150, 190, 230, 270, 310].map((y, idx) => (
                        <rect
                          key={idx}
                          x={700 - (idx * 12 % 90)}
                          y={y}
                          width={idx * 12 % 90}
                          height="18"
                          fill={idx % 2 === 0 ? '#089981' : '#F23645'}
                        />
                      ))}
                    </g>
                  )}

                  {/* SMA 20 Moving Average Line */}
                  {indicators.sma && (
                    <path
                      d="M 20 280 Q 250 200 500 150 T 780 90"
                      fill="none"
                      stroke="#2962ff"
                      strokeWidth="2"
                    />
                  )}

                  {/* EMA 50 Moving Average Line */}
                  {indicators.ema && (
                    <path
                      d="M 20 310 Q 250 240 500 180 T 780 120"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.5"
                      strokeDasharray="6 3"
                    />
                  )}

                  {/* Candlesticks */}
                  {candleData.map((c, i) => {
                    const x = (i / candleData.length) * 740 + 20;
                    const min = currentSymbol.numericPrice * 0.92;
                    const max = currentSymbol.numericPrice * 1.08;
                    const scaleY = (val: number) => 340 - ((val - min) / (max - min)) * 300;

                    const openY = scaleY(c.open);
                    const closeY = scaleY(c.close);
                    const highY = scaleY(c.high);
                    const lowY = scaleY(c.low);
                    const color = c.isUp ? '#089981' : '#F23645';

                    return (
                      <g key={i}>
                        <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth="1.5" />
                        <rect
                          x={x - 4.5}
                          y={Math.min(openY, closeY)}
                          width="9"
                          height={Math.max(3, Math.abs(openY - closeY))}
                          fill={color}
                          rx="1"
                        />
                      </g>
                    );
                  })}

                  {/* Long Position Risk/Reward Target Overlay if selected */}
                  {selectedDrawingTool === 'longPosition' && (
                    <g>
                      {/* Target Profit Zone (Green) */}
                      <rect x="350" y="80" width="220" height="90" fill="#089981" fillOpacity="0.2" stroke="#089981" strokeWidth="1" />
                      {/* Stop Loss Zone (Red) */}
                      <rect x="350" y="170" width="220" height="60" fill="#F23645" fillOpacity="0.2" stroke="#F23645" strokeWidth="1" />
                      {/* Entry Line */}
                      <line x1="350" y1="170" x2="570" y2="170" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 2" />
                      <text x="360" y="100" fill="#089981" fontSize="10" fontFamily="monospace" fontWeight="bold">Target: +4.20% ($5,680.00)</text>
                      <text x="360" y="210" fill="#F23645" fontSize="10" fontFamily="monospace" fontWeight="bold">Stop Loss: -1.25% ($5,380.00)</text>
                      <text x="360" y="165" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">Risk:Reward Ratio = 1 : 3.36</text>
                    </g>
                  )}
                </svg>

                {/* Live Floating Crosshair Price Badge */}
                <div className="absolute right-0 top-1/3 bg-[#2962ff] text-white px-2 py-0.5 font-mono text-[11px] font-bold rounded-l shadow-lg">
                  ${livePrice.toFixed(2)}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Indicators Panel (RSI) */}
          {indicators.rsi && (
            <div className="h-20 border-t border-[#2A2E39] bg-[#171b26]/50 p-2 flex flex-col justify-between shrink-0">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-[#089981] font-bold">RSI (14, Close): 62.4</span>
                <span className="text-[#B2B5BE]">Overbought: 70 • Oversold: 30</span>
              </div>
              <svg className="w-full h-12" viewBox="0 0 800 40" preserveAspectRatio="none">
                <line x1="0" y1="8" x2="800" y2="8" stroke="#F23645" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                <line x1="0" y1="32" x2="800" y2="32" stroke="#089981" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                <path d="M 0 24 Q 200 10 400 28 T 800 18" fill="none" stroke="#089981" strokeWidth="1.5" />
              </svg>
            </div>
          )}
        </div>

        {/* RIGHT DOCKABLE PRO SIDEBAR */}
        <div className="w-72 sm:w-80 bg-[#1c202e] border-l border-[#2A2E39] flex flex-col shrink-0">
          {/* Sidebar Tabs */}
          <div className="flex border-b border-[#2A2E39] bg-[#171b26] text-xs font-mono font-bold">
            <button
              onClick={() => setActiveRightTab('watchlist')}
              className={`flex-1 py-2.5 text-center ${activeRightTab === 'watchlist' ? 'text-[#2962ff] border-b-2 border-[#2962ff] bg-[#1c202e]' : 'text-[#B2B5BE]'}`}
            >
              Watchlist
            </button>
            <button
              onClick={() => setActiveRightTab('dom')}
              className={`flex-1 py-2.5 text-center ${activeRightTab === 'dom' ? 'text-[#2962ff] border-b-2 border-[#2962ff] bg-[#1c202e]' : 'text-[#B2B5BE]'}`}
            >
              DOM
            </button>
            <button
              onClick={() => setActiveRightTab('trade')}
              className={`flex-1 py-2.5 text-center ${activeRightTab === 'trade' ? 'text-[#2962ff] border-b-2 border-[#2962ff] bg-[#1c202e]' : 'text-[#B2B5BE]'}`}
            >
              Order
            </button>
            <button
              onClick={() => setActiveRightTab('positions')}
              className={`flex-1 py-2.5 text-center relative ${activeRightTab === 'positions' ? 'text-[#2962ff] border-b-2 border-[#2962ff] bg-[#1c202e]' : 'text-[#B2B5BE]'}`}
            >
              Pos ({positions.length})
            </button>
          </div>

          {/* TAB 1: PRO WATCHLIST */}
          {activeRightTab === 'watchlist' && (
            <div className="flex-1 flex flex-col overflow-hidden p-2 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-[#B2B5BE] px-1">
                <span className="font-bold text-white">MAIN WATCHLIST</span>
                <button onClick={onOpenSearch} className="hover:text-white p-1">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Table header */}
              <div className="grid grid-cols-3 text-[10px] font-mono text-[#B2B5BE] px-2 py-1 border-b border-[#2A2E39]">
                <span>SYMBOL</span>
                <span className="text-right">LAST</span>
                <span className="text-right">CHG %</span>
              </div>

              {/* List items */}
              <div className="flex-1 overflow-y-auto divide-y divide-[#2A2E39]/30 font-mono text-xs">
                {MARKET_SUMMARY_DATA.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setCurrentSymbol(item);
                      setLivePrice(item.numericPrice);
                    }}
                    className={`grid grid-cols-3 p-2 rounded cursor-pointer transition-colors hover:bg-[#262a35] items-center ${
                      currentSymbol.id === item.id ? 'bg-[#2962ff]/10 border-l-2 border-[#2962ff]' : ''
                    }`}
                  >
                    <div>
                      <div className="font-bold text-white flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#089981]" />
                        {item.symbol}
                      </div>
                      <span className="text-[9px] text-[#B2B5BE] truncate block">{item.name}</span>
                    </div>

                    <div className="text-right font-semibold text-white">
                      {item.price}
                    </div>

                    <div className={`text-right font-bold ${
                      item.isPositive ? 'text-[#089981]' : 'text-[#F23645]'
                    }`}>
                      {item.changePercent}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: LEVEL 2 DEPTH OF MARKET (DOM) */}
          {activeRightTab === 'dom' && (
            <div className="flex-1 flex flex-col p-3 overflow-y-auto space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span>ORDER BOOK (LEVEL 2)</span>
                <span className="text-[#089981] text-[10px]">SPREAD: $0.10</span>
              </div>

              {/* Asks (Red) */}
              <div className="space-y-1">
                {[
                  { price: livePrice + 0.8, size: 14.2, depth: '85%' },
                  { price: livePrice + 0.5, size: 8.6, depth: '60%' },
                  { price: livePrice + 0.2, size: 3.1, depth: '30%' },
                ].map((ask, idx) => (
                  <div key={idx} className="relative flex justify-between px-2 py-1 text-[#F23645] bg-[#F23645]/5 rounded overflow-hidden">
                    <div className="absolute right-0 top-0 bottom-0 bg-[#F23645]/20 z-0" style={{ width: ask.depth }} />
                    <span className="z-10 font-bold">${ask.price.toFixed(2)}</span>
                    <span className="z-10 text-[#dfe2f2]">{ask.size} BTC</span>
                  </div>
                ))}
              </div>

              {/* Live Mid Price */}
              <div className="py-2 border-y border-[#2A2E39] text-center font-extrabold text-white text-sm bg-[#131722]">
                ${livePrice.toFixed(2)}
              </div>

              {/* Bids (Green) */}
              <div className="space-y-1">
                {[
                  { price: livePrice - 0.2, size: 5.4, depth: '40%' },
                  { price: livePrice - 0.5, size: 11.2, depth: '70%' },
                  { price: livePrice - 0.8, size: 19.8, depth: '95%' },
                ].map((bid, idx) => (
                  <div key={idx} className="relative flex justify-between px-2 py-1 text-[#089981] bg-[#089981]/5 rounded overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 bg-[#089981]/20 z-0" style={{ width: bid.depth }} />
                    <span className="z-10 font-bold">${bid.price.toFixed(2)}</span>
                    <span className="z-10 text-[#dfe2f2]">{bid.size} BTC</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ORDER ENTRY */}
          {activeRightTab === 'trade' && (
            <div className="flex-1 flex flex-col p-4 overflow-y-auto space-y-4 font-mono text-xs">
              <div className="grid grid-cols-2 gap-2 bg-[#131722] p-1 rounded-lg border border-[#2A2E39]">
                <button
                  onClick={() => setOrderType('buy')}
                  className={`py-2 font-bold uppercase rounded transition-colors ${
                    orderType === 'buy' ? 'bg-[#089981] text-white shadow' : 'text-[#B2B5BE]'
                  }`}
                >
                  Buy / Long
                </button>
                <button
                  onClick={() => setOrderType('sell')}
                  className={`py-2 font-bold uppercase rounded transition-colors ${
                    orderType === 'sell' ? 'bg-[#F23645] text-white shadow' : 'text-[#B2B5BE]'
                  }`}
                >
                  Sell / Short
                </button>
              </div>

              <div>
                <label className="text-[#B2B5BE] block mb-1">Quantity ({currentSymbol.symbol})</label>
                <input
                  type="number"
                  value={orderQuantity}
                  onChange={(e) => setOrderQuantity(e.target.value)}
                  className="w-full bg-[#131722] border border-[#2A2E39] rounded px-3 py-2 text-white font-bold focus:outline-none focus:border-[#2962ff]"
                />
              </div>

              <div>
                <label className="text-[#B2B5BE] block mb-1">Leverage ({orderLeverage}x)</label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={orderLeverage}
                  onChange={(e) => setOrderLeverage(Number(e.target.value))}
                  className="w-full accent-[#2962ff]"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-[#2A2E39]">
                <div className="flex justify-between text-[#B2B5BE]">
                  <span>Est. Margin Required:</span>
                  <span className="text-white font-bold">${((livePrice * parseFloat(orderQuantity || '1')) / orderLeverage).toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleExecuteOrder}
                className={`w-full py-3 rounded-lg font-bold text-white uppercase text-sm transition-all shadow-lg active:scale-95 mt-auto ${
                  orderType === 'buy' ? 'bg-[#089981] hover:bg-[#067a67]' : 'bg-[#F23645] hover:bg-[#d62735]'
                }`}
              >
                Place {orderType.toUpperCase()} Order
              </button>
            </div>
          )}

          {/* TAB 4: POSITIONS LEDGER */}
          {activeRightTab === 'positions' && (
            <div className="flex-1 flex flex-col p-3 overflow-y-auto space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center font-bold text-white">
                <span>OPEN POSITIONS</span>
                <span className="text-[#089981]">{positions.length} Active</span>
              </div>

              {positions.length === 0 ? (
                <div className="py-12 text-center text-[#B2B5BE]">No open positions.</div>
              ) : (
                positions.map((pos) => (
                  <div key={pos.id} className="bg-[#131722] p-3 rounded-lg border border-[#2A2E39] space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 font-bold text-white">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          pos.type === 'LONG' ? 'bg-[#089981]/20 text-[#089981]' : 'bg-[#F23645]/20 text-[#F23645]'
                        }`}>
                          {pos.type}
                        </span>
                        <span>{pos.symbol}</span>
                      </div>
                      <button
                        onClick={() => handleClosePosition(pos.id)}
                        className="text-[10px] text-[#F23645] hover:underline"
                      >
                        Close
                      </button>
                    </div>

                    <div className="grid grid-cols-2 text-[11px] text-[#B2B5BE]">
                      <span>Entry: ${pos.entryPrice}</span>
                      <span className="text-right">Qty: {pos.amount}</span>
                    </div>

                    <div className="flex justify-between items-center pt-1 border-t border-[#2A2E39]/60 font-bold">
                      <span className="text-[#B2B5BE]">Unrealized PnL:</span>
                      <span className={pos.pnl >= 0 ? 'text-[#089981]' : 'text-[#F23645]'}>
                        {pos.pnl >= 0 ? '+' : ''}${pos.pnl} ({pos.pnlPercent}%)
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3. BOTTOM DOCKABLE PRO CONSOLE (Pine Script, Tester, Screener) */}
      <div className="bg-[#171b26] border-t border-[#2A2E39] shrink-0 z-20">
        <div className="flex items-center justify-between px-3 h-8 border-b border-[#2A2E39]/60 text-xs font-mono font-bold">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveBottomTab('pine')}
              className={`flex items-center gap-1.5 ${activeBottomTab === 'pine' ? 'text-[#2962ff]' : 'text-[#B2B5BE]'}`}
            >
              <Code2 className="w-3.5 h-3.5" /> Pine Editor
            </button>
            <button
              onClick={() => setActiveBottomTab('tester')}
              className={`flex items-center gap-1.5 ${activeBottomTab === 'tester' ? 'text-[#2962ff]' : 'text-[#B2B5BE]'}`}
            >
              <Cpu className="w-3.5 h-3.5" /> Strategy Tester
            </button>
          </div>

          <button
            onClick={() => setShowBottomPanel(!showBottomPanel)}
            className="text-[#B2B5BE] hover:text-white text-[11px]"
          >
            {showBottomPanel ? 'Minimize Console ▲' : 'Expand Console ▼'}
          </button>
        </div>

        {showBottomPanel && (
          <div className="h-36 p-3 overflow-y-auto font-mono text-xs bg-[#131722]">
            {activeBottomTab === 'pine' ? (
              <div className="flex flex-col h-full justify-between">
                <textarea
                  value={pineCode}
                  onChange={(e) => setPineCode(e.target.value)}
                  className="w-full flex-1 bg-[#1c202e] border border-[#2A2E39] rounded p-2 text-[#089981] focus:outline-none font-mono text-xs resize-none"
                />
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] text-[#B2B5BE]">Pine Script® v5 • Compiler Ready</span>
                  <button
                    onClick={() => {
                      setTradeNotification('Pine Script compiled & added to chart overlay!');
                      setTimeout(() => setTradeNotification(null), 3000);
                    }}
                    className="bg-[#2962ff] text-white px-3 py-1 rounded text-xs font-bold hover:bg-[#1f52e5]"
                  >
                    Add to Chart
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-[#1c202e] p-3 rounded border border-[#2A2E39]">
                  <span className="text-[#B2B5BE] text-[10px] block">NET PROFIT</span>
                  <span className="text-[#089981] font-bold text-base">+$14,820.50</span>
                </div>
                <div className="bg-[#1c202e] p-3 rounded border border-[#2A2E39]">
                  <span className="text-[#B2B5BE] text-[10px] block">PROFIT FACTOR</span>
                  <span className="text-[#2962ff] font-bold text-base">2.14</span>
                </div>
                <div className="bg-[#1c202e] p-3 rounded border border-[#2A2E39]">
                  <span className="text-[#B2B5BE] text-[10px] block">WIN RATE</span>
                  <span className="text-white font-bold text-base">68.5%</span>
                </div>
                <div className="bg-[#1c202e] p-3 rounded border border-[#2A2E39]">
                  <span className="text-[#B2B5BE] text-[10px] block">MAX DRAWDOWN</span>
                  <span className="text-[#F23645] font-bold text-base">-4.2%</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
