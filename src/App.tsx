import React, { useState } from 'react';
import { Header } from './components/Header';
import { TickerTape } from './components/TickerTape';
import { HeroSection } from './components/HeroSection';
import { MarketSummary } from './components/MarketSummary';
import { CommunityIdeas } from './components/CommunityIdeas';
import { IndicatorsSection } from './components/IndicatorsSection';
import { DisqusForum } from './components/DisqusForum';
import { InteractiveChartModal } from './components/InteractiveChartModal';
import { ProTerminalWorkspace } from './components/ProTerminalWorkspace';
import { SearchModal } from './components/SearchModal';
import { IdeaDetailModal } from './components/IdeaDetailModal';
import { IndicatorPlaygroundModal } from './components/IndicatorPlaygroundModal';
import { SpaceStoryModal } from './components/SpaceStoryModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { MarketItem, IdeaItem, IndicatorItem } from './types';
import { MARKET_SUMMARY_DATA } from './data/mockData';

export default function App() {
  const [activeNav, setActiveNav] = useState('markets');
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [spaceStoryModalOpen, setSpaceStoryModalOpen] = useState(false);
  const [proTerminalOpen, setProTerminalOpen] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState<MarketItem | null>(null);
  const [selectedIdea, setSelectedIdea] = useState<IdeaItem | null>(null);
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorItem | null>(null);

  return (
    <div className="min-h-screen bg-[#0f131e] text-[#dfe2f2] font-sans antialiased selection:bg-[#2962ff] selection:text-white flex flex-col pt-[64px]">
      {/* Fixed Top Navbar */}
      <Header
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProTerminal={() => setProTerminalOpen(true)}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      {/* Real-time Ticker Tape Bar */}
      <TickerTape
        items={MARKET_SUMMARY_DATA}
        onSelectSymbol={(item) => setSelectedSymbol(item)}
      />

      {/* Hero Header Section */}
      <HeroSection
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSpaceStory={() => setSpaceStoryModalOpen(true)}
        onOpenProTerminal={() => setProTerminalOpen(true)}
      />

      {/* Main Content Layout Container */}
      <main className="max-w-[1440px] w-full mx-auto px-4 md:px-6 space-y-16 py-8 flex-1">
        {/* Market Summary */}
        <MarketSummary
          onSelectSymbol={(item) => setSelectedSymbol(item)}
          onSeeAll={() => setSearchModalOpen(true)}
        />

        {/* Community Ideas Grid */}
        <CommunityIdeas
          onSelectIdea={(idea) => setSelectedIdea(idea)}
        />

        {/* Indicators and Strategies Section */}
        <IndicatorsSection
          onSelectIndicator={(indicator) => setSelectedIndicator(indicator)}
        />

        {/* Disqus Discussion Forum */}
        <DisqusForum />
      </main>

      {/* Footer */}
      <Footer />

      {/* Pro Terminal Desktop Workstation */}
      {proTerminalOpen && (
        <ProTerminalWorkspace
          initialSymbol={selectedSymbol || MARKET_SUMMARY_DATA[0]}
          onClose={() => setProTerminalOpen(false)}
          onOpenSearch={() => setSearchModalOpen(true)}
        />
      )}

      {/* Interactive Chart Viewer Modal */}
      {selectedSymbol && !proTerminalOpen && (
        <InteractiveChartModal
          symbolItem={selectedSymbol}
          onClose={() => setSelectedSymbol(null)}
        />
      )}

      {/* Search Modal */}
      {searchModalOpen && (
        <SearchModal
          onClose={() => setSearchModalOpen(false)}
          onSelectSymbol={(item) => setSelectedSymbol(item)}
        />
      )}

      {/* Community Idea Detail Modal */}
      {selectedIdea && (
        <IdeaDetailModal
          idea={selectedIdea}
          onClose={() => setSelectedIdea(null)}
        />
      )}

      {/* Indicator & Pine Script Playground Modal */}
      {selectedIndicator && (
        <IndicatorPlaygroundModal
          indicator={selectedIndicator}
          onClose={() => setSelectedIndicator(null)}
        />
      )}

      {/* Space Mission Story Modal */}
      {spaceStoryModalOpen && (
        <SpaceStoryModal
          onClose={() => setSpaceStoryModalOpen(false)}
        />
      )}

      {/* Auth / Sign Up Modal */}
      {authModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
