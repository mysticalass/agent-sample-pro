import React from 'react';
import { Code2, Activity, Gamepad2, Brain, ChevronRight, Play } from 'lucide-react';
import { IndicatorItem } from '../types';
import { INDICATORS_DATA } from '../data/mockData';

interface IndicatorsSectionProps {
  onSelectIndicator: (indicator: IndicatorItem) => void;
}

export const IndicatorsSection: React.FC<IndicatorsSectionProps> = ({
  onSelectIndicator,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#b6c4ff]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#089981]" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-5 h-5 text-[#dce1ff]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-white" />;
      default:
        return <Activity className="w-5 h-5 text-[#2962ff]" />;
    }
  };

  return (
    <section className="border-t border-[#2A2E39] pt-12 mb-16">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Indicators and strategies
          </h2>
          <p className="text-xs text-[#B2B5BE] mt-1">
            Community-built Pine Script tools, machine learning classifiers, and embedded utilities
          </p>
        </div>

        <button 
          onClick={() => onSelectIndicator(INDICATORS_DATA[0])}
          className="text-xs font-semibold text-[#2962ff] hover:underline hidden sm:flex items-center gap-1"
        >
          <span>Explore Pine Script Community</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {INDICATORS_DATA.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectIndicator(item)}
            className="bg-[#171b26] p-4 rounded-lg border border-[#1E222D] hover:border-[#2A2E39] hover:bg-[#1E222D] transition-all cursor-pointer group flex flex-col justify-between shadow-md relative overflow-hidden"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-[#1E222D] p-2.5 rounded-md border border-[#2A2E39] group-hover:border-[#2962ff] transition-colors shrink-0">
                {getIcon(item.iconName)}
              </div>

              <div>
                <h3 className="font-bold text-white text-base group-hover:text-[#2962ff] transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#B2B5BE] block mt-0.5">
                  {item.type} • {item.author}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#B2B5BE] line-clamp-2 leading-relaxed mb-4">
              {item.description}
            </p>

            <div className="pt-2 border-t border-[#2A2E39]/40 flex items-center justify-between text-xs font-mono text-[#2962ff] group-hover:translate-x-1 transition-transform">
              <span className="flex items-center gap-1 font-sans text-xs font-semibold">
                <Play className="w-3 h-3 fill-current" /> Launch Interactive Simulator
              </span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
