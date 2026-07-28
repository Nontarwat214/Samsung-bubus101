import React from 'react';
import { Sparkles, MapPin, Globe, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenStoreLocator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenStoreLocator }) => {
  return (
    <footer className="bg-[#07080B] text-gray-400 pt-16 pb-12 border-t border-white/10 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 p-[1px]">
                <div className="w-full h-full bg-[#0B0C10] rounded-[11px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl text-white tracking-wider">SAMSUNG</span>
            </div>

            <p className="text-sm text-gray-300 max-w-sm leading-relaxed">
              Samsung Galaxy S24 Ultra • Epic, Just Like That. Powered by Galaxy AI. Titanium Shield Frame, 200MP Camera System, and built-in S Pen.
            </p>

            <div className="flex items-center gap-4 text-xs font-mono text-purple-300">
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                TH / THB (฿)
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Official Academic Showcase
              </span>
            </div>
          </div>

          {/* SECTION 5 REQUIREMENT: NAVIGATION LINKS */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
            
            {/* Nav Column 1: Home */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider">Home</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => onScrollToSection('hero')} className="hover:text-white transition-colors">
                    Hero Overview
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('hero')} className="hover:text-white transition-colors">
                    Color Variants
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('hero')} className="hover:text-white transition-colors">
                    Keynote Video
                  </button>
                </li>
              </ul>
            </div>

            {/* Nav Column 2: Features */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider">Features</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => onScrollToSection('features')} className="hover:text-white transition-colors">
                    Galaxy AI
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('features')} className="hover:text-white transition-colors">
                    200MP Camera
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('features')} className="hover:text-white transition-colors">
                    Built-in S Pen
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('features')} className="hover:text-white transition-colors">
                    Titanium Armor
                  </button>
                </li>
              </ul>
            </div>

            {/* Nav Column 3: Specs */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider">Specs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => onScrollToSection('specs')} className="hover:text-white transition-colors">
                    Display & Battery
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('specs')} className="hover:text-white transition-colors">
                    Storage & RAM
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('specs')} className="hover:text-white transition-colors">
                    Pricing from 46,900 THB
                  </button>
                </li>
              </ul>
            </div>

            {/* Nav Column 4: Support */}
            <div className="space-y-3">
              <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider">Support</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={onOpenStoreLocator} className="hover:text-purple-300 transition-colors flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    Store Locator
                  </button>
                </li>
                <li>
                  <a href="#hero" className="hover:text-white transition-colors">
                    Samsung Care+
                  </a>
                </li>
                <li>
                  <a href="#hero" className="hover:text-white transition-colors">
                    Trade-In Guide
                  </a>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* SECTION 5 REQUIREMENT: PROMINENT EDUCATIONAL DISCLAIMER TEXT */}
        <div className="my-8 p-6 rounded-2xl bg-gradient-to-r from-amber-950/30 via-purple-950/20 to-amber-950/30 border border-amber-500/30 text-amber-200 text-xs sm:text-sm leading-relaxed shadow-xl">
          <div className="flex items-start gap-3">
            <span className="p-1 rounded bg-amber-500/20 text-amber-400 font-bold text-xs shrink-0 mt-0.5">
              NOTICE
            </span>
            <p className="font-sans">
              หมายเหตุ (Disclaimer): เว็บไซต์นี้จัดทำขึ้นเพื่อประกอบกิจกรรมการเรียนการสอนในรายวิชา BUS101: Principles of Marketing เท่านั้น โดยเป็นส่วนหนึ่งของโครงการศึกษาเชิงวิชาการ เว็บไซต์นี้ไม่ได้เป็นเว็บไซต์อย่างเป็นทางการของ Samsung และไม่มีวัตถุประสงค์เพื่อการค้า การจำหน่ายสินค้า หรือการแสวงหาผลกำไรใด ๆ
            </p>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono gap-4">
          <p>© {new Date().getFullYear()} Samsung Electronics Co., Ltd. All rights reserved. (Academic Project Presentation)</p>
          <p className="flex items-center gap-1">
            Crafted for BUS101 Principles of Marketing
          </p>
        </div>

      </div>
    </footer>
  );
};
