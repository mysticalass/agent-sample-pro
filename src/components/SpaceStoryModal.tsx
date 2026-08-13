import React from 'react';
import { X, Rocket, Globe, Shield, ExternalLink, Sparkles } from 'lucide-react';

interface SpaceStoryModalProps {
  onClose: () => void;
}

export const SpaceStoryModal: React.FC<SpaceStoryModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#131722] border border-[#2A2E39] rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="bg-[#1E222D] border-b border-[#2A2E39] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#2962ff]/10 border border-[#2962ff]/30 rounded-lg text-[#2962ff]">
              <Rocket className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">TradingView in Space</h2>
              <p className="text-xs text-[#B2B5BE] font-mono">Polaris Dawn Mission • Scott "Kidd" Poteet</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="relative rounded-xl overflow-hidden border border-[#2A2E39]">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLvKaRgbqoD5AYeIGiRYcC62bOv8vbEWIzp1mdIOMenCvMumgtBFw2FHrqDsLYok4CuM7YKVjn73wVY4JDSnpG3AfmHhwMRdwhf2dPVLkGj1D2acjSqEhhXXUBeiwpsLNnUgqUML9qxCL4Oyk93dPExv-JFRJrKKAVsZZurkhl4T3FcvoF3rYtgzPR-grRX9Ff1U8yjfsWtNcLLAAJy-luK_hu4JEi3EE4pPBrPp3YE4_WERD-HK4NtrQ80n"
              alt="Polaris Dawn Earth Orbit"
              className="w-full h-56 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131722] via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <span className="text-xs font-mono text-[#089981] bg-[#089981]/20 px-2 py-0.5 rounded border border-[#089981]/30 font-bold">
                  ORBITAL ALTITUDE: 1,400 KM
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1">First Commercial Spacewalk in Human History</h3>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#dfe2f2] leading-relaxed">
            <p>
              TradingView partner Scott "Kidd" Poteet served as pilot on the historic Polaris Dawn mission, traveling to the highest Earth orbit reached by humans since the Apollo moon missions.
            </p>
            <p>
              During the mission, the crew tested Starlink laser-based satellite communications in deep space, demonstrating real-time low-latency data streams to mission control on Earth.
            </p>
          </div>

          {/* Mission Stats Grid */}
          <div className="grid grid-cols-3 gap-3 bg-[#1E222D] p-4 rounded-xl border border-[#2A2E39] font-mono text-xs">
            <div className="text-center border-r border-[#2A2E39]">
              <span className="text-[#B2B5BE] block text-[10px]">APOGEE</span>
              <span className="text-white font-bold text-base">1,400.7 km</span>
            </div>
            <div className="text-center border-r border-[#2A2E39]">
              <span className="text-[#B2B5BE] block text-[10px]">ORBITAL SPEED</span>
              <span className="text-[#2962ff] font-bold text-base">27,000 km/h</span>
            </div>
            <div className="text-center">
              <span className="text-[#B2B5BE] block text-[10px]">COMM LINK</span>
              <span className="text-[#089981] font-bold text-base">STARLINK OPTICAL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
