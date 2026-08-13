import React, { useState } from 'react';
import { TrendingDown, TrendingUp, ThumbsUp, MessageSquare, ArrowRight, Bookmark } from 'lucide-react';
import { IdeaItem } from '../types';
import { COMMUNITY_IDEAS } from '../data/mockData';

interface CommunityIdeasProps {
  onSelectIdea: (idea: IdeaItem) => void;
}

export const CommunityIdeas: React.FC<CommunityIdeasProps> = ({ onSelectIdea }) => {
  const [activeTab, setActiveTab] = useState<'Editors' | 'Popular' | 'Crypto' | 'Stocks' | 'Forex'>('Editors');
  const [savedIdeas, setSavedIdeas] = useState<string[]>([]);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIdeas((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredIdeas = COMMUNITY_IDEAS.filter((idea) => {
    if (activeTab === 'Editors') return idea.category === 'Editors' || idea.id === 'idea-1';
    if (activeTab === 'Popular') return idea.likes > 200 || idea.category === 'Popular';
    return idea.category === activeTab;
  });

  const featuredIdea = COMMUNITY_IDEAS[0]; // BTC idea
  const stackIdea1 = COMMUNITY_IDEAS[1]; // SOFI
  const stackIdea2 = COMMUNITY_IDEAS[2]; // SNDK
  const bottomGridIdeas = COMMUNITY_IDEAS.slice(3, 7); // Gold, Clarity, Silver, NZDJPY

  return (
    <section className="mb-16">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Community ideas</h2>
          <p className="text-xs text-[#B2B5BE] mt-1">Market analysis and trading setups shared by top traders</p>
        </div>

        <div className="flex items-center gap-4 border-b border-[#2A2E39] pb-1 w-full sm:w-auto overflow-x-auto">
          {(['Editors', 'Popular', 'Crypto', 'Stocks', 'Forex'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-semibold transition-all whitespace-nowrap pb-2 -mb-1 ${
                activeTab === tab
                  ? 'text-[#2962ff] border-b-2 border-[#2962ff]'
                  : 'text-[#B2B5BE] hover:text-white'
              }`}
            >
              {tab === 'Editors' ? "Editors' picks" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid structure: Hero idea + Stack on right */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Large Feature Idea (Span 2 cols on md+) */}
        <div
          onClick={() => onSelectIdea(featuredIdea)}
          className="md:col-span-2 bg-[#1E222D] border border-[#2A2E39] rounded-lg overflow-hidden group hover:border-[#8d90a2] transition-all cursor-pointer flex flex-col h-full shadow-lg"
        >
          <div className="relative h-64 sm:h-72 overflow-hidden border-b border-[#2A2E39]">
            <img
              src={featuredIdea.image}
              alt={featuredIdea.title}
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-[#0f131e]/85 backdrop-blur px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1 border border-[#2A2E39] text-white shadow">
              <TrendingDown className="w-3.5 h-3.5 text-[#F23645]" />
              <span>{featuredIdea.type}</span>
            </div>

            <button
              onClick={(e) => toggleSave(e, featuredIdea.id)}
              aria-label="Save idea"
              className="absolute top-3 right-3 p-2 bg-[#0f131e]/80 backdrop-blur rounded-full text-[#B2B5BE] hover:text-white hover:bg-[#1E222D] transition-colors"
            >
              <Bookmark className={`w-4 h-4 ${savedIdeas.includes(featuredIdea.id) ? 'fill-[#2962ff] text-[#2962ff]' : ''}`} />
            </button>
          </div>

          <div className="p-5 flex flex-col flex-grow">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#B2B5BE] bg-[#1b1f2b] px-2 py-0.5 rounded border border-[#2A2E39]">
                {featuredIdea.symbol}
              </span>
              <span className="font-mono text-xs text-[#B2B5BE]">• {featuredIdea.timeframe}</span>
              <span className="font-mono text-xs text-[#B2B5BE] ml-auto">{featuredIdea.timeAgo}</span>
            </div>

            <h3 className="text-xl text-white font-bold mb-2 group-hover:text-[#2962ff] transition-colors line-clamp-2">
              {featuredIdea.title}
            </h3>

            <p className="text-sm text-[#B2B5BE] line-clamp-3 mb-4 leading-relaxed">
              {featuredIdea.summary}
            </p>

            <div className="mt-auto pt-3 border-t border-[#2A2E39]/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#2962ff] flex items-center justify-center font-bold text-xs text-white shadow">
                  {featuredIdea.author[0]}
                </div>
                <span className="text-sm font-semibold text-[#dfe2f2]">
                  {featuredIdea.author}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-[#B2B5BE]">
                <span className="flex items-center gap-1 hover:text-white">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {featuredIdea.likes}
                </span>
                <span className="flex items-center gap-1 hover:text-white">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {featuredIdea.comments}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Vertical Stack Column */}
        <div className="flex flex-col gap-6">
          {/* Stack Card 1: SOFI */}
          <div
            onClick={() => onSelectIdea(stackIdea1)}
            className="bg-[#1E222D] border border-[#2A2E39] rounded-lg overflow-hidden group hover:border-[#8d90a2] transition-all cursor-pointer flex-1 flex flex-col shadow-lg"
          >
            <div className="relative h-32 overflow-hidden border-b border-[#2A2E39]">
              <img
                src={stackIdea1.image}
                alt={stackIdea1.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2.5 left-2.5 bg-[#0f131e]/85 backdrop-blur px-2 py-0.5 rounded text-[11px] font-mono flex items-center gap-1 border border-[#2A2E39] text-white">
                <TrendingUp className="w-3.5 h-3.5 text-[#089981]" />
                <span>{stackIdea1.type}</span>
              </div>
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <span className="font-mono text-xs text-[#B2B5BE] bg-[#1b1f2b] px-1.5 py-0.5 rounded w-max mb-2 border border-[#2A2E39]">
                {stackIdea1.symbol}
              </span>
              <h3 className="text-sm font-bold text-white mb-2 group-hover:text-[#2962ff] transition-colors line-clamp-2">
                {stackIdea1.title}
              </h3>
              <div className="mt-auto pt-2 text-xs text-[#B2B5BE] flex justify-between items-center">
                <span>by {stackIdea1.author}</span>
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <ThumbsUp className="w-3 h-3" /> {stackIdea1.likes}
                </span>
              </div>
            </div>
          </div>

          {/* Stack Card 2: SNDK */}
          <div
            onClick={() => onSelectIdea(stackIdea2)}
            className="bg-[#1E222D] border border-[#2A2E39] rounded-lg overflow-hidden group hover:border-[#8d90a2] transition-all cursor-pointer flex-1 flex flex-col shadow-lg"
          >
            <div className="relative h-32 overflow-hidden border-b border-[#2A2E39]">
              <img
                src={stackIdea2.image}
                alt={stackIdea2.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <span className="font-mono text-xs text-[#B2B5BE] bg-[#1b1f2b] px-1.5 py-0.5 rounded w-max mb-2 border border-[#2A2E39]">
                {stackIdea2.symbol}
              </span>
              <h3 className="text-sm font-bold text-white mb-2 group-hover:text-[#2962ff] transition-colors line-clamp-2">
                {stackIdea2.title}
              </h3>
              <div className="mt-auto pt-2 text-xs text-[#B2B5BE] flex justify-between items-center">
                <span>by {stackIdea2.author}</span>
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <ThumbsUp className="w-3 h-3" /> {stackIdea2.likes}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4 Ideas Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {bottomGridIdeas.map((idea) => (
          <div
            key={idea.id}
            onClick={() => onSelectIdea(idea)}
            className="bg-[#1E222D] border border-[#2A2E39] rounded-lg overflow-hidden group hover:border-[#8d90a2] transition-all cursor-pointer shadow-md flex flex-col"
          >
            <div className="h-28 overflow-hidden border-b border-[#2A2E39] relative">
              <img
                src={idea.image}
                alt={idea.title}
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-1.5 left-2 font-mono text-[10px] text-[#dfe2f2] bg-[#0f131e]/90 px-1.5 py-0.5 rounded border border-[#2A2E39]">
                {idea.symbol}
              </span>
            </div>

            <div className="p-3 flex flex-col flex-grow justify-between">
              <h4 className="text-sm text-white font-semibold line-clamp-2 mb-2 group-hover:text-[#2962ff] transition-colors">
                {idea.title}
              </h4>
              <div className="flex items-center justify-between text-xs text-[#B2B5BE] pt-1">
                <span className="truncate max-w-[120px]">{idea.author}</span>
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <ThumbsUp className="w-3 h-3" /> {idea.likes}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
