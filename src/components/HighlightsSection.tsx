import React, { useState } from 'react';
import { FEATURE_HIGHLIGHTS, STORAGE_OPTIONS, SPECS_LIST } from '../data/productData';
import { Sparkles, Camera, PenTool, Cpu, Search, Languages, Wand2, Maximize2, Check, ArrowRight, Layers, ShieldCheck, Zap, Battery, Sliders, Smartphone, Image as ImageIcon, RotateCcw } from 'lucide-react';

interface HighlightsSectionProps {
  onPreOrder: () => void;
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ onPreOrder }) => {
  // Active feature tab for AI Playground
  const [activeAiTab, setActiveAiTab] = useState<'circle' | 'translate' | 'generative'>('circle');
  
  // Circle to Search demo state
  const [selectedCircleItem, setSelectedCircleItem] = useState<{ name: string; category: string; result: string } | null>({
    name: 'Siam Paragon Landmark Glass Dome',
    category: 'Architecture & Shopping',
    result: 'Siam Paragon Mall, Bangkok • Top Luxury Shopping Center in Thailand with 250+ Flagship Stores.'
  });

  // Live Translate demo state
  const [selectedLang, setSelectedLang] = useState<'th-en' | 'th-kr' | 'th-ja'>('th-en');
  const [userChatText, setUserChatText] = useState('สวัสดีครับ ขอจองโต๊ะสำหรับ 2 ท่าน เวลา 19:00 น.');

  // Camera Zoom demo state
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Storage selection state
  const [selectedStorage, setSelectedStorage] = useState(STORAGE_OPTIONS[0]);

  // Generative Edit simulator state
  const [generativeObjectRemoved, setGenerativeObjectRemoved] = useState(false);

  return (
    <section id="features" className="py-20 md:py-32 bg-[#090A0F] text-white relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-pink-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Highlights & Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Revolutionary Power. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">Galaxy AI Unleashed.</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-light">
            Engineered with titanium strength, 200MP detail, and intelligent AI features designed to supercharge your daily productivity and creative expression.
          </p>
        </div>

        {/* SECTION 2 REQUIREMENT: 4 MAIN FEATURE CARDS WITH CLEAN ICONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          
          {/* Card 1: Galaxy AI */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-8 border border-white/15 backdrop-blur-xl hover:border-purple-500/50 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl group-hover:bg-purple-500/30 transition-all" />
            
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6 shadow-lg shadow-purple-600/30 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-purple-400">01. Intelligence</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Built-in AI
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Galaxy AI</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Transform how you search, communicate, and edit photos with onboard AI tools built into your daily workflow.
              </p>

              <ul className="space-y-3 mb-6 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-purple-500/20 text-purple-300 mt-0.5">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Circle to Search:</strong> Circle any object or text on screen to search instantly with Google without switching apps.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-purple-500/20 text-purple-300 mt-0.5">
                    <Languages className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Live Translate:</strong> Real-time 2-way voice & text translation on live phone calls and messaging chats.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-purple-500/20 text-purple-300 mt-0.5">
                    <Wand2 className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Generative Photo Editing:</strong> Remove unwanted background shadows, move subjects, and fill missing edges effortlessly.</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('ai-playground');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 px-4 py-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 font-semibold text-xs sm:text-sm flex items-center justify-between transition-all"
            >
              <span>Try Live Interactive AI Demo below</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: 200MP Camera System */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-8 border border-white/15 backdrop-blur-xl hover:border-blue-500/50 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-6 shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform">
                <Camera className="w-7 h-7 text-white" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-blue-400">02. Photography</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  ProVIS Engine
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">200MP Camera System</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Capture industry-leading detail with 200MP sensor resolution and Quad Tele System for breathtaking clarity near and far.
              </p>

              <ul className="space-y-3 mb-6 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-blue-500/20 text-blue-300 mt-0.5">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>100x Space Zoom:</strong> AI-enhanced optical quality zoom from 2x, 3x, 5x, 10x up to 100x telephoto shots.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-blue-500/20 text-blue-300 mt-0.5">
                    <Zap className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Nightography Zoom:</strong> 1.6x larger pixels and wider Tele OIS capture vibrant night photos with zero noise.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-blue-500/20 text-blue-300 mt-0.5">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>8K Video Recording:</strong> Cinematic 8K video at 30fps with Super Steady gyro stabilization.</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('camera-zoom-playground');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 px-4 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 font-semibold text-xs sm:text-sm flex items-center justify-between transition-all"
            >
              <span>Test 1x - 100x Zoom Wheel Simulator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Built-in S Pen */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-8 border border-white/15 backdrop-blur-xl hover:border-pink-500/50 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-500/20 rounded-full blur-2xl group-hover:bg-pink-500/30 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-600 to-rose-500 flex items-center justify-center mb-6 shadow-lg shadow-pink-600/30 group-hover:scale-110 transition-transform">
                <PenTool className="w-7 h-7 text-white" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-pink-400">03. Productivity</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30">
                  Integrated Stylus
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Built-in S Pen</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                The legacy of Galaxy Note lives on with an ultra-responsive stylus docked right inside the sleek titanium chassis.
              </p>

              <ul className="space-y-3 mb-6 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-pink-500/20 text-pink-300 mt-0.5">
                    <PenTool className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Precision Drawing:</strong> 4,096 levels of pressure sensitivity for fluid sketching and precise photo masking.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-pink-500/20 text-pink-300 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Instant Note-Taking:</strong> Screen-off memo lets you write ideas immediately without unlocking your phone.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-pink-500/20 text-pink-300 mt-0.5">
                    <Camera className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Remote Camera Trigger:</strong> Use the S Pen BLE button as a wireless shutter for group photos & vlogging.</span>
                </li>
              </ul>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-xs text-pink-200 flex items-center justify-between">
              <span>Paper-like 2.8ms Ultra-low Latency</span>
              <span className="font-mono font-bold">4,096 Levels</span>
            </div>
          </div>

          {/* Card 4: Snapdragon 8 Gen 3 & Titanium Armor */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-8 border border-white/15 backdrop-blur-xl hover:border-amber-500/50 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/20 rounded-full blur-2xl group-hover:bg-amber-500/30 transition-all" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-lg shadow-amber-600/30 group-hover:scale-110 transition-transform">
                <Cpu className="w-7 h-7 text-white" />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400">04. Performance & Build</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Grade 2 Titanium
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Snapdragon 8 Gen 3 & Titanium Armor</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Engineered for extreme mobile gaming performance and unmatched physical durability with titanium shield protection.
              </p>

              <ul className="space-y-3 mb-6 text-sm text-gray-200">
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-amber-500/20 text-amber-300 mt-0.5">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Snapdragon® 8 Gen 3 for Galaxy:</strong> Next-gen NPU for instant AI processing and hardware Ray Tracing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-amber-500/20 text-amber-300 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Titanium Armor Frame:</strong> Lightweight aerospace-grade titanium alloy resisting drops and heavy impacts.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="p-1 rounded bg-amber-500/20 text-amber-300 mt-0.5">
                    <Battery className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>1.9x Vapor Chamber Cooling:</strong> Larger thermal heat sink for uninterrupted peak gaming FPS.</span>
                </li>
              </ul>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-center justify-between">
              <span>Ray Tracing Hardware Accelerated</span>
              <span className="font-mono font-bold">+20% NPU Boost</span>
            </div>
          </div>

        </div>

        {/* INTERACTIVE GALAXY AI PLAYGROUND */}
        <div id="ai-playground" className="mt-16 rounded-3xl bg-gradient-to-br from-purple-950/40 via-[#0D0E14] to-pink-950/40 border border-purple-500/30 p-6 lg:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden mb-20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Experience</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Galaxy AI Simulator Playground</h3>
              <p className="text-sm text-gray-300">Test drive the intelligent AI tools built directly into Samsung S24 Ultra.</p>
            </div>

            {/* AI Mode Tabs */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 w-full md:w-auto overflow-x-auto">
              <button
                onClick={() => setActiveAiTab('circle')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeAiTab === 'circle'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Search className="w-4 h-4" />
                Circle to Search
              </button>
              <button
                onClick={() => setActiveAiTab('translate')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeAiTab === 'translate'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Languages className="w-4 h-4" />
                Live Translate
              </button>
              <button
                onClick={() => setActiveAiTab('generative')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeAiTab === 'generative'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Wand2 className="w-4 h-4" />
                Generative Photo Edit
              </button>
            </div>
          </div>

          {/* Tab 1: Circle to Search Simulator */}
          {activeAiTab === 'circle' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-black/60 border border-white/10 aspect-video group cursor-crosshair flex items-center justify-center p-4">
                <img
                  src={FEATURE_HIGHLIGHTS[0].id === 'ai' ? 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1200&q=80' : ''}
                  alt="Circle to search preview"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                
                {/* Simulated Glowing AI Circle Overlay */}
                <div className="relative z-10 w-48 h-48 rounded-full border-2 border-dashed border-purple-400 bg-purple-500/20 backdrop-blur-xs flex items-center justify-center animate-pulse shadow-2xl shadow-purple-500/50">
                  <span className="text-xs font-mono font-bold text-white bg-black/80 px-2.5 py-1 rounded-full border border-purple-400">
                    Circled with S Pen
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs text-gray-300">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    Click anywhere on photo or S Pen circle to trigger Google AI search
                  </span>
                  <span className="text-purple-300 font-mono font-bold">Powered by Google</span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/30">
                  <div className="flex items-center gap-2 text-purple-400 text-xs font-mono mb-2">
                    <Search className="w-4 h-4" />
                    <span>Instant Google AI Search Result</span>
                  </div>
                  <h4 className="font-bold text-lg text-white mb-1">{selectedCircleItem?.name}</h4>
                  <p className="text-xs font-mono text-purple-300 mb-2">{selectedCircleItem?.category}</p>
                  <p className="text-xs text-gray-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/10">
                    {selectedCircleItem?.result}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <p className="text-xs text-gray-400 font-mono">Try selecting another object to circle:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedCircleItem({
                        name: 'Siam Paragon Landmark Glass Dome',
                        category: 'Architecture & Shopping',
                        result: 'Siam Paragon Mall, Bangkok • Top Luxury Shopping Center in Thailand with 250+ Flagship Stores.'
                      })}
                      className="p-2 rounded-xl bg-purple-900/30 hover:bg-purple-900/50 text-xs text-purple-200 border border-purple-500/20 text-left font-medium"
                    >
                      📍 Bangkok Landmark
                    </button>
                    <button
                      onClick={() => setSelectedCircleItem({
                        name: 'Titanium Metallic Mechanical Keyboard',
                        category: 'Tech & Peripherals',
                        result: 'Custom Wireless Mechanical Keyboard with Gasket Mount & RGB LED Backlight.'
                      })}
                      className="p-2 rounded-xl bg-purple-900/30 hover:bg-purple-900/50 text-xs text-purple-200 border border-purple-500/20 text-left font-medium"
                    >
                      ⌨️ Creator Setup
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Live Translate Simulator */}
          {activeAiTab === 'translate' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-gray-400">Target Translation Direction:</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => setSelectedLang('th-en')}
                        className={`px-3 py-1 rounded-lg text-xs font-mono ${selectedLang === 'th-en' ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300'}`}
                      >
                        TH ➔ EN
                      </button>
                      <button
                        onClick={() => setSelectedLang('th-kr')}
                        className={`px-3 py-1 rounded-lg text-xs font-mono ${selectedLang === 'th-kr' ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300'}`}
                      >
                        TH ➔ KR
                      </button>
                      <button
                        onClick={() => setSelectedLang('th-ja')}
                        className={`px-3 py-1 rounded-lg text-xs font-mono ${selectedLang === 'th-ja' ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300'}`}
                      >
                        TH ➔ JP
                      </button>
                    </div>
                  </div>

                  <label className="text-xs font-mono text-purple-300 block mb-1">Live Phone Call Speech Input (Thai):</label>
                  <input
                    type="text"
                    value={userChatText}
                    onChange={(e) => setUserChatText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-purple-500/30 text-white text-sm focus:outline-none focus:border-purple-400"
                    placeholder="Type or speak a phrase..."
                  />
                </div>

                <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30">
                  <div className="flex items-center gap-2 text-xs font-mono text-pink-300 mb-2">
                    <Languages className="w-4 h-4" />
                    <span>Real-Time Galaxy AI Voice Synthesis Output:</span>
                  </div>
                  <p className="text-lg font-bold text-white mb-1">
                    {selectedLang === 'th-en' && '"Hello, I would like to reserve a table for 2 people at 7:00 PM."'}
                    {selectedLang === 'th-kr' && '"안녕하세요, 19시에 2명 테이블을 예약하고 싶습니다."'}
                    {selectedLang === 'th-ja' && '"こんにちは、19時に2名様のテーブルを予約したいです。"'}
                  </p>
                  <span className="text-[11px] text-gray-400 block mt-2">
                    ⚡ Zero latency local processing — Works completely offline without internet data needed!
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 bg-black/60 rounded-2xl p-6 border border-white/10 flex flex-col justify-between h-full space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center border border-pink-500/30">
                    <Smartphone className="w-5 h-5 text-pink-300" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Live Phone Call Display</h5>
                    <p className="text-xs text-emerald-400 font-mono">● Call Connected (00:42)</p>
                  </div>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div className="bg-purple-900/40 p-3 rounded-2xl rounded-tl-none border border-purple-500/30 max-w-xs">
                    <span className="text-[10px] text-purple-300 font-mono block">Caller (You - Thai)</span>
                    <p className="text-white mt-1">{userChatText}</p>
                  </div>
                  <div className="bg-pink-900/40 p-3 rounded-2xl rounded-tr-none border border-pink-500/30 max-w-xs ml-auto text-right">
                    <span className="text-[10px] text-pink-300 font-mono block">AI Live Audio Stream ({selectedLang.toUpperCase()})</span>
                    <p className="text-white mt-1">
                      {selectedLang === 'th-en' ? 'Hello, I would like to reserve a table for 2 people at 7:00 PM.' : selectedLang === 'th-kr' ? '안녕하세요, 19시에 2명 테이블을 예약하고 싶습니다.' : 'こんにちは、19時に2名様のテーブルを予約したいです。'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Generative Photo Edit Simulator */}
          {activeAiTab === 'generative' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-black/80 border border-white/10 aspect-video flex items-center justify-center p-2 group">
                <img
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80"
                  alt="Generative Edit background"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover rounded-xl transition-all duration-500 ${generativeObjectRemoved ? 'brightness-110 saturate-110' : ''}`}
                />

                {!generativeObjectRemoved ? (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-500/30 border-2 border-dashed border-red-400 p-6 rounded-2xl text-center backdrop-blur-xs animate-pulse">
                    <span className="text-xs font-mono font-bold text-white bg-red-600 px-3 py-1 rounded-full shadow-lg">
                      Unwanted Distraction Shadow
                    </span>
                    <p className="text-[11px] text-white mt-2">Tap button on right to erase with Galaxy AI</p>
                  </div>
                ) : (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500/30 border-2 border-emerald-400 p-6 rounded-2xl text-center backdrop-blur-md animate-in zoom-in-95">
                    <span className="text-xs font-mono font-bold text-white bg-emerald-600 px-3 py-1 rounded-full shadow-lg flex items-center gap-1 mx-auto w-fit">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Generative Fill Complete
                    </span>
                    <p className="text-[11px] text-emerald-100 mt-2">Background seamlessly reconstructed without blur!</p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-bold text-white text-base mb-2">Generative Edit Control</h4>
                  <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                    Select any person or shadow in your photo with S Pen to erase, move, or expand canvas borders naturally.
                  </p>

                  <button
                    onClick={() => setGenerativeObjectRemoved(!generativeObjectRemoved)}
                    className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
                  >
                    {generativeObjectRemoved ? (
                      <>
                        <RotateCcw className="w-4 h-4" />
                        Reset Original Photo
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4" />
                        Execute AI Object Removal
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* CAMERA 200MP ZOOM SIMULATOR WHEEL */}
        <div id="camera-zoom-playground" className="rounded-3xl bg-gradient-to-br from-blue-950/40 via-[#0A0D14] to-cyan-950/40 border border-blue-500/30 p-6 lg:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden mb-20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-mono mb-2">
                <Camera className="w-3.5 h-3.5" />
                <span>Quad Tele System</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">200MP Space Zoom Optical Simulator</h3>
              <p className="text-sm text-gray-300">Experience crystal-clear telephoto zoom levels from 1x wide to 100x Space Zoom.</p>
            </div>

            {/* Zoom level indicators */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto w-full md:w-auto">
              {[1, 3, 5, 10, 100].map((z) => (
                <button
                  key={z}
                  onClick={() => setZoomLevel(z)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                    zoomLevel === z
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40 scale-105'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {z}x {z === 100 ? 'Space Zoom' : z === 1 ? '200MP' : 'Optical'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Viewfinder Preview Box */}
            <div className="lg:col-span-8 relative aspect-video rounded-2xl overflow-hidden border-2 border-blue-500/40 bg-black flex items-center justify-center group shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80"
                alt="Camera zoom preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out"
                style={{
                  transform: `scale(${zoomLevel === 1 ? 1 : zoomLevel === 3 ? 1.8 : zoomLevel === 5 ? 2.5 : zoomLevel === 10 ? 4 : 8})`,
                  filter: zoomLevel === 100 ? 'contrast(1.05) sharpness(1.1)' : 'none'
                }}
              />

              {/* Viewfinder Grid UI Overlay */}
              <div className="absolute inset-0 border-[1px] border-white/20 pointer-events-none flex flex-col justify-between p-4">
                <div className="flex justify-between items-start text-[11px] font-mono text-emerald-400 bg-black/60 px-3 py-1 rounded-full w-fit backdrop-blur-xs">
                  <span>● 8K 30FPS • ProVIS AI OIS Active</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 border-2 border-dashed border-blue-400 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-white bg-black/40">
                    {zoomLevel}x
                  </div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 bg-black/60 px-3 py-1.5 rounded-xl">
                  <span>ISO 100 • f/1.7 • 200MP Sensor</span>
                  <span className="text-blue-300">Space Zoom OIS Stabilized</span>
                </div>
              </div>
            </div>

            {/* Slider Controls & Tele Specs */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-blue-300">
                  <span>Drag Zoom Magnifier:</span>
                  <span className="text-base font-bold text-white">{zoomLevel}x Zoom</span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  value={zoomLevel}
                  onChange={(e) => setZoomLevel(Number(e.target.value))}
                  className="w-full accent-blue-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                />

                <div className="flex justify-between text-[10px] font-mono text-gray-400">
                  <span>1x (200MP)</span>
                  <span>5x (50MP)</span>
                  <span>10x Optical</span>
                  <span>100x AI</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30 space-y-2">
                <h4 className="font-bold text-white text-sm">Zoom Mode Details:</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {zoomLevel === 1 && '200MP Ultra High Resolution — Capture extreme crop detail with true-to-life colors and dynamic contrast.'}
                  {zoomLevel > 1 && zoomLevel <= 5 && 'Optical Telephoto Lens — Crisp portrait bokeh with zero digital pixel loss.'}
                  {zoomLevel > 5 && zoomLevel <= 10 && '10x Optical Quality Telephoto — Powered by 50MP sensor with 1.6x larger pixels for bright shots.'}
                  {zoomLevel > 10 && '100x Space Zoom with AI Tele OIS — Generative AI reconstructs text & distant fine architecture effortlessly.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2 REQUIREMENT: INTERACTIVE SPECS & PRICE SHOWCASE */}
        <div id="specs" className="rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 lg:p-10 border border-white/15 backdrop-blur-xl shadow-2xl">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400">Official Thai Launch Pricing</span>
            <h3 className="text-3xl font-extrabold text-white">Specs & Price Configuration</h3>
            <p className="text-sm text-gray-300">
              Select your storage capacity to unlock exclusive Thailand launch perks and trade-in pricing options.
            </p>
          </div>

          {/* Storage Capacity Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {STORAGE_OPTIONS.map((opt) => (
              <div
                key={opt.capacity}
                onClick={() => setSelectedStorage(opt)}
                className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                  selectedStorage.capacity === opt.capacity
                    ? 'bg-gradient-to-b from-purple-900/40 to-pink-900/20 border-purple-500 shadow-xl shadow-purple-500/20 scale-102'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {opt.originalPriceTHB && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-pink-500/20 border border-pink-500/40 text-pink-300 text-[10px] font-mono font-bold">
                    PRE-ORDER SAVINGS
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold text-white">{opt.capacity}</span>
                    <span className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedStorage.capacity === opt.capacity ? 'border-purple-400 bg-purple-500' : 'border-gray-500'}`}>
                      {selectedStorage.capacity === opt.capacity && <Check className="w-3.5 h-3.5 text-white" />}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-300">
                      {opt.priceTHB.toLocaleString()} THB
                    </div>
                    {opt.originalPriceTHB && (
                      <span className="text-xs text-gray-400 line-through font-mono">
                        {opt.originalPriceTHB.toLocaleString()} THB
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 mb-6">
                    {opt.perks.map((perk, i) => (
                      <p key={i} className="text-xs text-purple-200 flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{perk}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onPreOrder}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    selectedStorage.capacity === opt.capacity
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'bg-white/10 text-gray-200 hover:bg-white/20'
                  }`}
                >
                  Select {opt.capacity} Option
                </button>
              </div>
            ))}
          </div>

          {/* Full Specifications Grid Table */}
          <div className="border-t border-white/10 pt-10">
            <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-purple-400" />
              Detailed Technical Specifications
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SPECS_LIST.map((spec, index) => (
                <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
                  <span className="text-xs font-mono text-purple-300 uppercase tracking-wider block mb-1">
                    {spec.label}
                  </span>
                  <span className="text-sm font-semibold text-white leading-snug block">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
