import React, { useState } from 'react';
import { X, Play, RefreshCw, Cpu, Award, Zap, ChevronRight, Activity } from 'lucide-react';
import { IndicatorItem } from '../types';

interface IndicatorPlaygroundModalProps {
  indicator: IndicatorItem | null;
  onClose: () => void;
}

// Simple Chess state representation for the Chess indicator!
const INITIAL_CHESS_BOARD = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
];

const PIECE_SYMBOLS: Record<string, string> = {
  r: '♜', n: '♞', b: '♝', q: '♛', k: '♚', p: '♟',
  R: '♖', N: '♘', B: '♗', Q: '♕', K: '♔', P: '♙',
};

export const IndicatorPlaygroundModal: React.FC<IndicatorPlaygroundModalProps> = ({
  indicator,
  onClose,
}) => {
  // Chess state
  const [board, setBoard] = useState<string[][]>(INITIAL_CHESS_BOARD);
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);

  // ML Engine state
  const [rsiInput, setRsiInput] = useState<number>(62);
  const [emaInput, setEmaInput] = useState<number>(1.2);
  const [volatility, setVolatility] = useState<number>(0.85);

  // Regression state
  const [polyDegree, setPolyDegree] = useState<number>(3);
  const [alphaRidge, setAlphaRidge] = useState<number>(0.05);

  if (!indicator) return null;

  // Chess move handler
  const handleSquareClick = (r: number, c: number) => {
    if (selectedSquare) {
      const [sr, sc] = selectedSquare;
      if (sr === r && sc === c) {
        setSelectedSquare(null);
        return;
      }
      const piece = board[sr][sc];
      const target = board[r][c];

      const newBoard = board.map((row) => [...row]);
      newBoard[r][c] = piece;
      newBoard[sr][sc] = '';
      setBoard(newBoard);
      setSelectedSquare(null);
      setMoveHistory([...moveHistory, `${piece} (${sr},${sc}) → (${r},${c})`]);
    } else if (board[r][c]) {
      setSelectedSquare([r, c]);
    }
  };

  // ML Neural Engine calculation
  const calcMLState = () => {
    const score = rsiInput * 0.4 + emaInput * 20 + volatility * 15;
    if (score > 60) return { state: 'LONG', prob: '88.4%', color: 'text-[#089981] bg-[#089981]/10 border-[#089981]/30' };
    if (score < 40) return { state: 'CASH', prob: '76.2%', color: 'text-[#F23645] bg-[#F23645]/10 border-[#F23645]/30' };
    return { state: 'WATCH', prob: '64.0%', color: 'text-[#2962ff] bg-[#2962ff]/10 border-[#2962ff]/30' };
  };

  const mlPrediction = calcMLState();

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#131722] border border-[#2A2E39] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#1E222D] border-b border-[#2A2E39] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#2962ff] bg-[#2962ff]/10 border border-[#2962ff]/30 px-2.5 py-1 rounded font-bold uppercase">
              {indicator.type}
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">{indicator.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content based on Indicator ID */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-sm text-[#B2B5BE] leading-relaxed">{indicator.description}</p>

          {/* CHESS INDICATOR SIMULATOR */}
          {indicator.id === 'chess-indicator' && (
            <div className="bg-[#1E222D] p-5 rounded-xl border border-[#2A2E39] flex flex-col items-center gap-4">
              <div className="text-xs font-mono text-[#2962ff] flex items-center gap-2 font-bold">
                <Activity className="w-4 h-4" />
                <span>Embedded Pine Script Chess Engine (White to Move)</span>
              </div>

              {/* 8x8 Chess Board */}
              <div className="grid grid-cols-8 gap-0 border-2 border-[#2A2E39] rounded overflow-hidden shadow-2xl">
                {board.map((row, r) =>
                  row.map((piece, c) => {
                    const isDark = (r + c) % 2 === 1;
                    const isSelected = selectedSquare && selectedSquare[0] === r && selectedSquare[1] === c;

                    return (
                      <button
                        key={`${r}-${c}`}
                        onClick={() => handleSquareClick(r, c)}
                        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-xl sm:text-2xl transition-colors font-mono ${
                          isSelected
                            ? 'bg-[#2962ff] text-white'
                            : isDark
                            ? 'bg-[#171b26] text-[#dfe2f2]'
                            : 'bg-[#262a35] text-[#dfe2f2]'
                        }`}
                      >
                        {piece ? PIECE_SYMBOLS[piece] || piece : ''}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="w-full flex justify-between items-center text-xs font-mono text-[#B2B5BE] pt-2 border-t border-[#2A2E39]">
                <span>Moves: {moveHistory.length}</span>
                <button
                  onClick={() => {
                    setBoard(INITIAL_CHESS_BOARD);
                    setSelectedSquare(null);
                    setMoveHistory([]);
                  }}
                  className="text-[#2962ff] hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset Board
                </button>
              </div>
            </div>
          )}

          {/* ML NEURAL NETWORK ENGINE SIMULATOR */}
          {indicator.id === 'ml-neural-engine' && (
            <div className="bg-[#1E222D] p-5 rounded-xl border border-[#2A2E39] space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Cpu className="w-5 h-5 text-[#2962ff]" />
                  <span>Deep Learning Market State Model</span>
                </div>
                <div
                  className={`px-3 py-1 rounded border font-mono font-bold text-xs ${mlPrediction.color}`}
                >
                  STATE: {mlPrediction.state} ({mlPrediction.prob} confidence)
                </div>
              </div>

              {/* Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-[#B2B5BE]">
                <div>
                  <label className="block mb-1">RSI Oscillator ({rsiInput})</label>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={rsiInput}
                    onChange={(e) => setRsiInput(Number(e.target.value))}
                    className="w-full accent-[#2962ff]"
                  />
                </div>
                <div>
                  <label className="block mb-1">EMA Slope Ratio ({emaInput})</label>
                  <input
                    type="range"
                    min="0.1"
                    max="3.0"
                    step="0.1"
                    value={emaInput}
                    onChange={(e) => setEmaInput(Number(e.target.value))}
                    className="w-full accent-[#089981]"
                  />
                </div>
                <div>
                  <label className="block mb-1">Volatility Index ({volatility})</label>
                  <input
                    type="range"
                    min="0.1"
                    max="2.0"
                    step="0.05"
                    value={volatility}
                    onChange={(e) => setVolatility(Number(e.target.value))}
                    className="w-full accent-[#F23645]"
                  />
                </div>
              </div>

              {/* State Output Visualizer */}
              <div className="p-4 bg-[#131722] rounded-lg border border-[#2A2E39] flex justify-around font-mono text-xs">
                <div className="text-center">
                  <span className="text-[#089981] font-bold block text-base">LONG</span>
                  <span className="text-[#B2B5BE]">Prob: 88.4%</span>
                </div>
                <div className="text-center">
                  <span className="text-[#2962ff] font-bold block text-base">WATCH</span>
                  <span className="text-[#B2B5BE]">Prob: 9.2%</span>
                </div>
                <div className="text-center">
                  <span className="text-[#F23645] font-bold block text-base">CASH</span>
                  <span className="text-[#B2B5BE]">Prob: 2.4%</span>
                </div>
              </div>
            </div>
          )}

          {/* REGRESSION TOOLKIT SIMULATOR */}
          {indicator.id === 'regression-toolkit' && (
            <div className="bg-[#1E222D] p-5 rounded-xl border border-[#2A2E39] space-y-4">
              <h3 className="text-sm font-bold text-white">Polynomial & Ridge Regression Parameters</h3>
              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-[#B2B5BE]">
                <div>
                  <label className="block mb-1">Polynomial Degree: {polyDegree}</label>
                  <input
                    type="range"
                    min="1"
                    max="6"
                    value={polyDegree}
                    onChange={(e) => setPolyDegree(Number(e.target.value))}
                    className="w-full accent-[#2962ff]"
                  />
                </div>
                <div>
                  <label className="block mb-1">Ridge L2 Penalty (Alpha): {alphaRidge}</label>
                  <input
                    type="range"
                    min="0.01"
                    max="1.0"
                    step="0.01"
                    value={alphaRidge}
                    onChange={(e) => setAlphaRidge(Number(e.target.value))}
                    className="w-full accent-[#089981]"
                  />
                </div>
              </div>

              {/* SVG Fitted Curve Simulation */}
              <div className="h-44 bg-[#131722] rounded-lg border border-[#2A2E39] p-2 relative flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                  {/* Scatter price dots */}
                  {[20, 50, 80, 110, 150, 190, 230, 280, 330, 380, 430, 470].map((x, i) => (
                    <circle
                      key={i}
                      cx={x}
                      cy={70 + Math.sin(i * 0.8) * 35 + (i % 2 === 0 ? 10 : -10)}
                      r="3"
                      fill="#B2B5BE"
                    />
                  ))}
                  {/* Fitted polynomial curve */}
                  <path
                    d={`M 20 70 Q 150 ${40 * (polyDegree / 3)} 250 80 T 480 ${110 - alphaRidge * 40}`}
                    fill="none"
                    stroke="#2962ff"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          )}

          {/* TIME-OF-DAY / SESSION STATS */}
          {indicator.id === 'session-stats' && (
            <div className="bg-[#1E222D] p-5 rounded-xl border border-[#2A2E39] space-y-4">
              <h3 className="text-sm font-bold text-white">Global Session Volatility Heatmap</h3>
              <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                <div className="bg-[#131722] p-3 rounded border border-[#089981]/30 text-center">
                  <span className="text-[#089981] font-bold block text-sm">Tokyo Session</span>
                  <span className="text-[#B2B5BE] text-[11px]">Avg Range: 45 pips</span>
                </div>
                <div className="bg-[#131722] p-3 rounded border border-[#2962ff]/30 text-center">
                  <span className="text-[#2962ff] font-bold block text-sm">London Session</span>
                  <span className="text-[#B2B5BE] text-[11px]">Avg Range: 110 pips</span>
                </div>
                <div className="bg-[#131722] p-3 rounded border border-[#F23645]/30 text-center">
                  <span className="text-[#F23645] font-bold block text-sm">New York Session</span>
                  <span className="text-[#B2B5BE] text-[11px]">Avg Range: 142 pips</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
