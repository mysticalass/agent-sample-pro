import React from 'react';
import { Rocket, Sparkles } from 'lucide-react';
import { HERO_BG_IMAGE } from '../data/mockData';

interface HeroSectionProps {
  onOpenAuth: () => void;
  onOpenSpaceStory: () => void;
  onOpenProTerminal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAuth,
  onOpenSpaceStory,
  onOpenProTerminal,
}) => {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[580px] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background image container */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-80 mix-blend-screen"
          src={HERO_BG_IMAGE}
          alt="Space view of Earth at night with lights and aurora stream"
        />
      </div>

      {/* Gradient overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#131722] via-[#131722]/40 to-transparent z-0"></div>

      {/* Hero content */}
      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-6xl md:text-[64px] leading-tight font-extrabold text-white tracking-tight drop-shadow-lg">
          Look first / Then leap.
        </h1>

        <p className="text-lg sm:text-xl text-[#dfe2f2] max-w-2xl mx-auto drop-shadow-md font-medium">
          The best trades require research, then commitment.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenAuth}
            className="bg-white text-[#0f131e] px-7 py-3.5 rounded-full text-base font-bold hover:bg-gray-100 transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <span>Get started for free</span>
            <Sparkles className="w-5 h-5 text-[#2962ff]" />
          </button>

          {onOpenProTerminal && (
            <button
              onClick={onOpenProTerminal}
              className="bg-[#2962ff] text-white px-7 py-3.5 rounded-full text-base font-bold hover:bg-[#1f52e5] transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 border border-[#4279ff]"
            >
              <span>Launch Pro Terminal</span>
            </button>
          )}
        </div>
        <p className="text-[#B2B5BE] text-xs sm:text-sm font-normal">
          $0 forever, no credit card needed
        </p>

        {/* Space mission badge */}
        <div 
          onClick={onOpenSpaceStory}
          className="mt-12 inline-flex items-center gap-3 bg-[#1E222D]/70 backdrop-blur-md border border-[#2A2E39] rounded-full px-5 py-2.5 hover:bg-[#1E222D] cursor-pointer transition-all hover:scale-105 shadow-2xl group"
        >
          <div className="flex flex-col text-left">
            <span className="text-sm font-semibold text-white group-hover:text-[#2962ff] transition-colors">
              See our space story
            </span>
            <span className="text-[#B2B5BE] text-xs">
              With astronaut Scott "Kidd" Poteet
            </span>
          </div>

          <div className="bg-[#1b1f2b] rounded-full px-3 py-1 flex items-center gap-1.5 border border-[#2A2E39]">
            <Rocket className="w-4 h-4 text-[#2962ff] animate-pulse" />
            <span className="text-xs text-white font-medium">Space mission</span>
          </div>
        </div>
      </div>
    </section>
  );
};
