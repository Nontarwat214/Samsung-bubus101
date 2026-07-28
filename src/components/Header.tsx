import React, { useState } from 'react';
import { Sparkles, Menu, X, ChevronRight, ShoppingBag, MapPin, Smartphone } from 'lucide-react';

interface HeaderProps {
  onOpenPreOrder: () => void;
  onOpenStoreLocator: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPreOrder,
  onOpenStoreLocator,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#090A0F]/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left focus:outline-none"
          id="header-brand-logo"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 p-[1px] shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0B0C10] rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-wider text-white uppercase font-sans">
                SAMSUNG
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 font-medium">
                Galaxy AI
              </span>
            </div>
            <p className="text-[11px] text-gray-400 tracking-wide font-mono">
              Galaxy S24 Ultra
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          <button
            onClick={() => handleNavClick('hero')}
            className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            id="nav-home-btn"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('features')}
            className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            id="nav-features-btn"
          >
            Galaxy AI Features
          </button>
          <button
            onClick={() => handleNavClick('specs')}
            className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            id="nav-specs-btn"
          >
            Specs & Price
          </button>
          <button
            onClick={() => handleNavClick('use-cases')}
            className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            id="nav-usecases-btn"
          >
            For Creators
          </button>
          <button
            onClick={onOpenStoreLocator}
            className="px-3 py-2 text-sm font-medium text-purple-300 hover:text-purple-200 hover:bg-purple-500/10 rounded-lg transition-colors flex items-center gap-1.5"
            id="nav-stores-btn"
          >
            <MapPin className="w-3.5 h-3.5" />
            Stores
          </button>
        </nav>

        {/* Desktop CTA Action Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="text-right hidden lg:block">
            <span className="text-[10px] uppercase text-gray-400 font-mono tracking-wider block">
              Starting Price
            </span>
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-300">
              46,900 THB
            </span>
          </div>

          <button
            onClick={onOpenPreOrder}
            className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-semibold text-sm text-white shadow-lg shadow-purple-900/30 transition-all hover:shadow-purple-500/40 active:scale-95"
            id="header-preorder-cta"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] group-hover:bg-right transition-all duration-500"></span>
            <span className="relative flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Pre-Order Now
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={onOpenPreOrder}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-semibold text-white"
            id="mobile-quick-preorder-btn"
          >
            Pre-Order
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-gray-300 hover:text-white bg-white/5 border border-white/10 focus:outline-none"
            aria-label="Toggle menu"
            id="header-mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0C10] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20 flex items-center justify-between">
            <div>
              <p className="text-xs font-mono text-purple-300">Pre-Order Starting at</p>
              <p className="text-lg font-bold text-white">46,900 THB</p>
            </div>
            <span className="text-[11px] px-2 py-1 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30">
              Double Storage Perks
            </span>
          </div>

          <div className="flex flex-col space-y-1">
            <button
              onClick={() => handleNavClick('hero')}
              className="px-4 py-3 text-left font-medium text-gray-200 hover:bg-white/5 rounded-xl flex items-center justify-between"
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={() => handleNavClick('features')}
              className="px-4 py-3 text-left font-medium text-gray-200 hover:bg-white/5 rounded-xl flex items-center justify-between"
            >
              <span>Galaxy AI Features</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={() => handleNavClick('specs')}
              className="px-4 py-3 text-left font-medium text-gray-200 hover:bg-white/5 rounded-xl flex items-center justify-between"
            >
              <span>Specs & Price Showcase</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={() => handleNavClick('use-cases')}
              className="px-4 py-3 text-left font-medium text-gray-200 hover:bg-white/5 rounded-xl flex items-center justify-between"
            >
              <span>Target Use Cases (Creators & Pros)</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStoreLocator();
              }}
              className="px-4 py-3 text-left font-medium text-purple-300 hover:bg-purple-500/10 rounded-xl flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Find a Samsung Store Near You
              </span>
              <ChevronRight className="w-4 h-4 text-purple-400" />
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPreOrder();
              }}
              className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-center shadow-lg shadow-purple-600/30"
              id="mobile-drawer-preorder-cta"
            >
              Pre-Order S24 Ultra Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
