import React, { useState } from 'react';
import { COLOR_VARIANTS } from '../data/productData';
import { Sparkles, PenTool, ShieldCheck, Cpu, Zap, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onPreOrder: () => void;
  onExploreAI: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPreOrder, onExploreAI }) => {
  const [selectedColor, setSelectedColor] = useState(COLOR_VARIANTS[0]);
  const [isSPenActive, setIsSPenActive] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#0B0C10] text-white">
      {/* Dynamic Ambient Neon Radial Gradients */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full blur-[140px] pointer-events-none opacity-40 transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${selectedColor.accentGlow} 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%)`
        }}
      />
      <div className="absolute top-10 right-10 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Overlay Line Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-purple-500/30 backdrop-blur-md shadow-lg shadow-purple-500/10">
            <span className="flex h-2 w-2 rounded-full bg-pink-500 animate-ping" />
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs sm:text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-purple-200">
              The Next Era of Mobile AI is Here
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono">
              THAI OFFICIAL
            </span>
          </div>
        </div>

        {/* Main Headline & Subheadline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] font-sans">
            <span className="block text-white">Epic, Just Like That.</span>
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-violet-300 font-black">
              Powered by Galaxy AI.
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Unleash your creativity and productivity with the ultra-powerful Samsung Galaxy S24 Ultra.
          </p>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onPreOrder}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] hover:bg-right shadow-2xl shadow-purple-600/40 hover:shadow-purple-500/60 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3 group"
              id="hero-primary-preorder-cta"
            >
              <span>Pre-Order Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreAI}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base text-purple-200 bg-white/5 hover:bg-white/10 border border-purple-500/40 hover:border-purple-400/80 backdrop-blur-md transition-all flex items-center justify-center gap-3 group"
              id="hero-secondary-ai-cta"
            >
              <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
              <span>Explore AI Features</span>
            </button>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Starting at 46,900 THB
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              Free Double Storage Upgrade
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-pink-400" />
              Trade-in Boost up to 10,000 THB
            </span>
          </div>
        </div>

        {/* Product Visual Mockup Container */}
        <div className="mt-12 lg:mt-16 relative max-w-5xl mx-auto">
          
          {/* Glassmorphism Frame around mock up */}
          <div className="relative rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-2 md:p-4 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden group">
            
            {/* Top Device Status Bar Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-xs font-mono text-gray-400 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                <span className="ml-2 text-gray-300 font-sans text-xs font-medium">
                  Titanium Shield Frame • Galaxy S24 Ultra
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">
                  {selectedColor.name}
                </span>
                <button
                  onClick={() => setIsSPenActive(!isSPenActive)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all flex items-center gap-1.5 ${
                    isSPenActive
                      ? 'bg-purple-600/80 border-purple-400 text-white shadow-md shadow-purple-500/30'
                      : 'bg-white/5 border-white/20 text-gray-300 hover:text-white'
                  }`}
                  id="spen-toggle-btn"
                >
                  <PenTool className="w-3.5 h-3.5 text-pink-400" />
                  {isSPenActive ? 'S Pen Unlocked' : 'Eject S Pen'}
                </button>
              </div>
            </div>

            {/* Product Image Viewer */}
            <div className="relative rounded-2xl overflow-hidden bg-[#090A0F] aspect-[16/9] flex items-center justify-center">
              <img
                src={selectedColor.image}
                alt={`Samsung Galaxy S24 Ultra in ${selectedColor.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform group-hover:scale-[1.02] transition-transform duration-700"
              />

              {/* Dynamic Overlay Gradient based on Color */}
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 mix-blend-overlay opacity-30"
                style={{ backgroundColor: selectedColor.hex }}
              />

              {/* S Pen Floating Highlight Overlay */}
              {isSPenActive && (
                <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 bg-black/80 backdrop-blur-xl border border-purple-500/50 p-4 rounded-2xl max-w-xs shadow-2xl animate-in zoom-in-95 duration-300">
                  <div className="flex items-center gap-2 mb-1">
                    <PenTool className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-bold text-white font-mono uppercase">Built-in S Pen Stylus</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    0.7mm fine tip with 4,096 pressure levels. Eject instantly for screen-off memos or remote camera triggers.
                  </p>
                </div>
              )}

              {/* Video Play Overlay Button */}
              <button
                onClick={() => setVideoModalOpen(true)}
                className="absolute bottom-6 left-6 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-black/70 hover:bg-black/90 border border-white/20 text-white text-xs sm:text-sm font-medium backdrop-blur-md transition-all group/btn shadow-xl"
                id="hero-watch-keynote-btn"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center shadow-md group-hover/btn:scale-110 transition-transform">
                  <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                </div>
                <span>Watch Official Reveal</span>
              </button>

              {/* Galaxy AI Holographic Badge */}
              <div className="absolute top-6 right-6 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/70 border border-purple-400/40 backdrop-blur-md text-purple-200 text-xs font-semibold shadow-lg">
                <Sparkles className="w-4 h-4 text-purple-300 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Galaxy AI Integrated</span>
              </div>
            </div>

            {/* Color Selector Bar */}
            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase font-mono tracking-wider text-gray-400">
                  Select Titanium Finish:
                </span>
                <span className="text-sm font-bold text-white">
                  {selectedColor.name}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {selectedColor.badge}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {COLOR_VARIANTS.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedColor(variant)}
                    className={`group relative flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                      selectedColor.id === variant.id
                        ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-[#0B0C10] scale-110'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    title={variant.name}
                    id={`color-select-${variant.id}`}
                  >
                    <span 
                      className="w-8 h-8 rounded-full shadow-inner border border-white/20"
                      style={{ backgroundColor: variant.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Feature Strip Grid Under Hero */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-2 text-purple-400 mb-1">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-mono text-purple-300 font-semibold">Galaxy AI</span>
              </div>
              <p className="text-sm font-bold text-white">Circle to Search & Live Translate</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-blue-500/30 transition-all">
              <div className="flex items-center gap-2 text-blue-400 mb-1">
                <Zap className="w-4 h-4" />
                <span className="text-xs font-mono text-blue-300 font-semibold">200MP Camera</span>
              </div>
              <p className="text-sm font-bold text-white">100x Space Zoom & Nightography</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-pink-500/30 transition-all">
              <div className="flex items-center gap-2 text-pink-400 mb-1">
                <PenTool className="w-4 h-4" />
                <span className="text-xs font-mono text-pink-300 font-semibold">S Pen</span>
              </div>
              <p className="text-sm font-bold text-white">Built-in Precision Stylus</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-amber-500/30 transition-all">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-mono text-amber-300 font-semibold">Armor</span>
              </div>
              <p className="text-sm font-bold text-white">Titanium Shield & Ray Tracing</p>
            </div>
          </div>

        </div>

      </div>

      {/* Video Keynote Reveal Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#090A0F] rounded-3xl border border-white/20 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-lg text-white">Samsung Galaxy S24 Ultra Official Keynote Showcase</h3>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-gray-300"
              >
                Close (ESC)
              </button>
            </div>

            {/* Simulated Video Player with High Quality Visual Poster */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 flex flex-col items-center justify-center text-center p-6">
              <img
                src={selectedColor.image}
                alt="Galaxy Keynote Preview"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 max-w-lg space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center mx-auto shadow-2xl shadow-purple-500/50">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
                <h4 className="text-xl font-extrabold text-white">Galaxy AI Unpacked Showcase</h4>
                <p className="text-sm text-gray-300">
                  Discover how the S24 Ultra redefines mobile computing with Titanium durability, Snapdragon 8 Gen 3 ray tracing, and groundbreaking Galaxy AI tools.
                </p>
                <button
                  onClick={() => setVideoModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm"
                >
                  Return to Landing Page
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
