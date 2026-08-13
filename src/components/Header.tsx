import React, { useEffect, useState } from 'react';
import { Search, Globe, User, Menu, X, ChevronRight, TrendingUp, Cpu } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  onOpenProTerminal?: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenAuth,
  onOpenProTerminal,
  activeNav,
  setActiveNav,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const navLinks = [
    { name: 'Products', id: 'products' },
    { name: 'Community', id: 'community' },
    { name: 'Markets', id: 'markets' },
    { name: 'Brokers', id: 'brokers' },
    { name: 'More', id: 'more' },
  ];

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'ES', name: 'Español' },
    { code: 'DE', name: 'Deutsch' },
    { code: 'FR', name: 'Français' },
    { code: 'JP', name: '日本語' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0f131e]/85 backdrop-blur-md flex justify-between items-center px-4 md:px-6 h-[64px] border-b border-[#2A2E39]">
      <div className="flex items-center gap-6">
        <a 
          href="/" 
          className="font-bold text-2xl text-white tracking-tight flex items-center gap-2 hover:opacity-90 transition-opacity"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <TrendingUp className="w-6 h-6 text-[#2962ff]" />
          <span>TradingView</span>
        </a>

        {/* Search trigger */}
        <div 
          onClick={onOpenSearch}
          className="relative hidden md:flex items-center bg-[#1E222D] border border-[#2A2E39] rounded-full py-1.5 pl-9 pr-4 text-sm text-[#dfe2f2] hover:border-[#8d90a2] cursor-pointer w-64 transition-colors group"
        >
          <Search className="w-4 h-4 absolute left-3 text-[#B2B5BE] group-hover:text-white transition-colors" />
          <span className="text-[#B2B5BE] text-sm">Search (Ctrl+K)</span>
          <kbd className="ml-auto text-[10px] bg-[#262a35] text-[#B2B5BE] px-1.5 py-0.5 rounded border border-[#313441]">⌘K</kbd>
        </div>

        {/* Navigation links */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveNav(link.id)}
                className={`text-sm font-medium transition-colors relative py-5 ${
                  isActive
                    ? 'text-[#2962ff] font-bold border-b-2 border-[#2962ff]'
                    : 'text-[#B2B5BE] hover:text-white'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        {/* Language selector dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="hidden md:flex items-center gap-1.5 text-[#B2B5BE] hover:text-white transition-colors px-2 py-1.5 rounded hover:bg-[#1E222D]"
          >
            <Globe className="w-4 h-4" />
            <span className="text-sm font-mono">{selectedLang}</span>
          </button>

          {isLangOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-[#1E222D] border border-[#2A2E39] rounded-lg shadow-xl py-1 z-50">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLang(lang.code);
                    setIsLangOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs flex justify-between items-center hover:bg-[#262a35] ${
                    selectedLang === lang.code ? 'text-[#2962ff] font-bold' : 'text-[#dfe2f2]'
                  }`}
                >
                  <span>{lang.name}</span>
                  <span className="font-mono text-[10px] text-[#B2B5BE]">{lang.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Button */}
        <button
          onClick={onOpenAuth}
          aria-label="User Profile"
          className="text-[#B2B5BE] hover:text-white transition-colors flex items-center justify-center w-8 h-8 rounded hover:bg-[#1E222D]"
        >
          <User className="w-5 h-5" />
        </button>

        {/* Pro Terminal Workspace CTA */}
        {onOpenProTerminal && (
          <button
            onClick={onOpenProTerminal}
            className="bg-[#1E222D] border border-[#2962ff]/40 hover:border-[#2962ff] text-white px-3 py-1.5 rounded text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-[#2962ff]/10 transition-all group shadow-sm"
          >
            <Cpu className="w-3.5 h-3.5 text-[#2962ff] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">PRO</span>
            <span>Terminal</span>
          </button>
        )}

        {/* CTA Get Started */}
        <button
          onClick={onOpenAuth}
          className="bg-[#2962ff] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#1f52e5] active:scale-95 transition-all shadow-md"
        >
          Get started
        </button>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#B2B5BE] hover:text-white p-1"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[64px] left-0 w-full bg-[#0f131e] border-b border-[#2A2E39] px-6 py-4 flex flex-col gap-4 shadow-2xl z-40">
          <div 
            onClick={() => { setMobileMenuOpen(false); onOpenSearch(); }}
            className="flex items-center gap-2 bg-[#1E222D] border border-[#2A2E39] rounded-lg py-2 px-3 text-sm text-[#B2B5BE]"
          >
            <Search className="w-4 h-4" />
            <span>Search ticker, symbol or idea...</span>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveNav(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 text-base font-medium flex justify-between items-center border-b border-[#2A2E39]/50 ${
                  activeNav === link.id ? 'text-[#2962ff] font-bold' : 'text-[#dfe2f2]'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-[#B2B5BE]" />
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
