import React, { useState } from 'react';
import { USE_CASES } from '../data/productData';
import { Clapperboard, GraduationCap, Flame, Sparkles, Check, PenTool, BatteryCharging, FileText, Share2, Play, Volume2 } from 'lucide-react';

interface TargetCustomerSectionProps {
  onPreOrder: () => void;
}

export const TargetCustomerSection: React.FC<TargetCustomerSectionProps> = ({ onPreOrder }) => {
  const [selectedUseCase, setSelectedUseCase] = useState(USE_CASES[0]);
  
  // Interactive Note Assist Summarizer State
  const [articleInput, setArticleInput] = useState(
    'In recent years, artificial intelligence has fundamentally altered how creative professionals produce visual media. By leveraging onboard neural processing units, mobile devices can now render 8K video in real time, auto-generate color grades, and translate foreign language interview transcripts instantly...'
  );
  const [summarizedText, setSummarizedText] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleSummarize = () => {
    setIsSummarizing(true);
    setTimeout(() => {
      setSummarizedText(
        '• AI NPUs enable real-time 8K mobile video rendering.\n• Automated color grading & instant speech transcription save creators hours.\n• Galaxy S24 Ultra unifies all creative workflows into a single titanium device.'
      );
      setIsSummarizing(false);
    }, 600);
  };

  return (
    <section id="use-cases" className="py-20 md:py-32 bg-[#0B0C10] text-white relative overflow-hidden">
      
      {/* Background Accent Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Target Audience & Workflows</span>
          </div>
          
          {/* REQUIRED HEADLINE */}
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">creators, thinkers, and doers.</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg font-light">
            Designed specifically for young creative professionals, content creators, and tech-savvy students who demand peak performance wherever inspiration strikes.
          </p>
        </div>

        {/* SECTION 3 REQUIREMENT: 3 VISUAL CARDS FOR EVERYDAY BENEFITS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Content Creators */}
          <div 
            onClick={() => setSelectedUseCase(USE_CASES[0])}
            className={`cursor-pointer rounded-3xl p-6 lg:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden ${
              selectedUseCase.id === 'creators'
                ? 'bg-gradient-to-b from-purple-900/40 via-purple-950/30 to-[#0D0E14] border-purple-500 shadow-2xl shadow-purple-500/20 scale-102'
                : 'bg-white/5 border-white/15 hover:border-purple-500/40'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6 shadow-lg shadow-purple-600/30 group-hover:scale-110 transition-transform">
                <Clapperboard className="w-6 h-6 text-white" />
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-purple-400 block mb-1">
                Visual Artists & Vloggers
              </span>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-white mb-3">For Content Creators</h3>

              {/* Requirement Benefit */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Edit photos instantly with AI Generative Edit & capture cinematic 8K video with nightography.
              </p>

              <div className="space-y-2 mb-6 text-xs text-gray-200">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>200MP detail with AI color grading</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>S Pen precision photo masking</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-purple-300">
              <span>Explore Creator Workflow</span>
              <span className="text-base">➔</span>
            </div>
          </div>

          {/* Card 2: Professionals & Students */}
          <div 
            onClick={() => setSelectedUseCase(USE_CASES[1])}
            className={`cursor-pointer rounded-3xl p-6 lg:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden ${
              selectedUseCase.id === 'professionals'
                ? 'bg-gradient-to-b from-purple-900/40 via-purple-950/30 to-[#0D0E14] border-purple-500 shadow-2xl shadow-purple-500/20 scale-102'
                : 'bg-white/5 border-white/15 hover:border-purple-500/40'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-600 to-rose-500 flex items-center justify-center mb-6 shadow-lg shadow-pink-600/30 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-pink-400 block mb-1">
                Students & Researchers
              </span>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-white mb-3">For Professionals & Students</h3>

              {/* Requirement Benefit */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Summarize long articles and translate notes seamlessly with Note Assist.
              </p>

              <div className="space-y-2 mb-6 text-xs text-gray-200">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>Transcript Assist speech-to-text</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>Live phone call voice translation</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-pink-300">
              <span>Explore Student & Pro Workflow</span>
              <span className="text-base">➔</span>
            </div>
          </div>

          {/* Card 3: Power Users */}
          <div 
            onClick={() => setSelectedUseCase(USE_CASES[2])}
            className={`cursor-pointer rounded-3xl p-6 lg:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden ${
              selectedUseCase.id === 'power-users'
                ? 'bg-gradient-to-b from-purple-900/40 via-purple-950/30 to-[#0D0E14] border-purple-500 shadow-2xl shadow-purple-500/20 scale-102'
                : 'bg-white/5 border-white/15 hover:border-purple-500/40'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-lg shadow-amber-600/30 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6 text-white" />
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 block mb-1">
                Gamers & Power Multitaskers
              </span>

              {/* Card Title */}
              <h3 className="text-2xl font-bold text-white mb-3">For Power Users</h3>

              {/* Requirement Benefit */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                All-day 5000mAh battery life and seamless multitasking with precision S Pen.
              </p>

              <div className="space-y-2 mb-6 text-xs text-gray-200">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>30 Hours Continuous Video Playback</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10">
                  <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Snapdragon 8 Gen 3 Ray Tracing</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-amber-300">
              <span>Explore Power User Workflow</span>
              <span className="text-base">➔</span>
            </div>
          </div>

        </div>

        {/* INTERACTIVE WORKFLOW DEMONSTRATOR PANEL */}
        <div className="rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-10 border border-white/15 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-purple-400 block mb-1">
                Active Live Simulation
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {selectedUseCase.headline}
              </h3>
            </div>

            <button
              onClick={onPreOrder}
              className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-600/30"
            >
              Order S24 Ultra for {selectedUseCase.role}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Image Asset View */}
            <div className="lg:col-span-6 relative aspect-video rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src={selectedUseCase.image}
                alt={selectedUseCase.headline}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-xs font-mono text-pink-300 mb-1">{selectedUseCase.targetAudience}</span>
                <p className="text-sm font-medium text-white">{selectedUseCase.description}</p>
              </div>
            </div>

            {/* Right Interactive Feature Tool */}
            <div className="lg:col-span-6 space-y-4">
              {selectedUseCase.interactiveType === 'note-assist' && (
                <div className="p-5 rounded-2xl bg-black/60 border border-purple-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-300 flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      Galaxy Note Assist Summarizer Tool
                    </span>
                    <button
                      onClick={handleSummarize}
                      disabled={isSummarizing}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs text-white font-semibold transition-all flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {isSummarizing ? 'Summarizing...' : 'Auto-Summarize'}
                    </button>
                  </div>

                  <textarea
                    value={articleInput}
                    onChange={(e) => setArticleInput(e.target.value)}
                    rows={3}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 focus:outline-none focus:border-purple-400"
                  />

                  {summarizedText && (
                    <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/40 text-xs text-purple-100 font-mono animate-in fade-in">
                      <span className="text-[10px] text-pink-300 font-bold block mb-1">Galaxy AI Note Summary:</span>
                      <pre className="whitespace-pre-wrap font-sans text-xs">{summarizedText}</pre>
                    </div>
                  )}
                </div>
              )}

              {selectedUseCase.interactiveType === 'generative-edit' && (
                <div className="p-5 rounded-2xl bg-black/60 border border-purple-500/30 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-purple-300">
                    <span className="flex items-center gap-1.5">
                      <PenTool className="w-4 h-4" />
                      S Pen Precision Photo Masking
                    </span>
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-200">200MP Active</span>
                  </div>

                  <p className="text-xs text-gray-300">
                    Circle subjects on screen to relocate them across the canvas. Galaxy AI fills background texture automatically.
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 font-mono text-purple-200">
                      Auto Sky Replacement
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 font-mono text-purple-200">
                      Shadow Eraser
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 font-mono text-purple-200">
                      Reflection Remover
                    </div>
                  </div>
                </div>
              )}

              {selectedUseCase.interactiveType === 'power-gaming' && (
                <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-300">
                    <span className="flex items-center gap-1.5">
                      <BatteryCharging className="w-4 h-4" />
                      Power Efficiency & Ray Tracing FPS
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">120 FPS Locked</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-gray-300">
                      <span>Video Playback Battery</span>
                      <span className="font-bold text-white">Up to 30 Hours</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full w-[92%]" />
                    </div>

                    <div className="flex justify-between text-gray-300 pt-2">
                      <span>Vapor Chamber Heat Dissipation</span>
                      <span className="font-bold text-white">1.9x Surface Area</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full w-[85%]" />
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300">
                <span className="text-white font-bold block mb-1">Key Workflow Highlights:</span>
                <ul className="list-disc list-inside space-y-1 text-gray-300">
                  {selectedUseCase.keyFeatures.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
