import React, { useState } from 'react';
import { TRADE_IN_DEVICES } from '../data/productData';
import { ShoppingBag, MapPin, Sparkles, Smartphone, CheckCircle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

interface CtaSectionProps {
  onBuyNow: () => void;
  onFindStore: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onBuyNow, onFindStore }) => {
  const [selectedDevice, setSelectedDevice] = useState(TRADE_IN_DEVICES[0]);

  const basePriceTHB = 46900;
  const finalPriceTHB = Math.max(0, basePriceTHB - selectedDevice.maxDiscountTHB);

  return (
    <section className="py-20 md:py-32 bg-[#090A0F] text-white relative overflow-hidden">
      
      {/* Background Neon Halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-violet-600/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION 4 CATCHY BANNER CARD */}
        <div className="relative rounded-3xl bg-gradient-to-br from-purple-950/80 via-[#0B0C10] to-pink-950/80 p-8 sm:p-12 lg:p-16 border border-purple-500/40 shadow-2xl backdrop-blur-2xl overflow-hidden text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Thailand Official Pre-Order Launch Offer</span>
          </div>

          {/* REQUIREMENT CATCHY BANNER */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Ready to Upgrade Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">Mobile Experience?</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Order today to receive free double storage capacity upgrade, up to 10,000 THB trade-in valuation bonus, and 1 year of complimentary Samsung Care+.
          </p>

          {/* REQUIREMENT BUTTONS: "Buy Now" and "Find a Samsung Store Near You" */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onBuyNow}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl font-extrabold text-base text-white bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] hover:bg-right shadow-2xl shadow-purple-600/50 hover:shadow-purple-500/70 transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group"
              id="cta-buy-now-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Buy Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onFindStore}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-base text-purple-200 bg-white/5 hover:bg-white/10 border border-purple-500/40 hover:border-purple-400 backdrop-blur-md transition-all flex items-center justify-center gap-3"
              id="cta-find-store-btn"
            >
              <MapPin className="w-5 h-5 text-purple-400" />
              <span>Find a Samsung Store Near You</span>
            </button>
          </div>

          {/* Interactive Trade-In Estimator Widget */}
          <div className="mt-12 max-w-2xl mx-auto p-6 rounded-2xl bg-black/60 border border-white/10 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-purple-300 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-pink-400" />
                Instant Trade-in Calculator (THB)
              </span>
              <span className="text-[11px] text-emerald-400 font-mono">● Guaranteed Valuation</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <label className="text-xs text-gray-400 font-mono block mb-1">Select Your Current Phone:</label>
                <select
                  value={selectedDevice.model}
                  onChange={(e) => {
                    const dev = TRADE_IN_DEVICES.find(d => d.model === e.target.value);
                    if (dev) setSelectedDevice(dev);
                  }}
                  className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white text-xs focus:outline-none focus:border-purple-400"
                >
                  {TRADE_IN_DEVICES.map((dev) => (
                    <option key={dev.model} value={dev.model} className="bg-[#0B0C10] text-white">
                      {dev.brand} - {dev.model}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30">
                <span className="text-[11px] text-gray-400 font-mono block">Estimated Pre-Order Cost:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-emerald-400">
                    {finalPriceTHB.toLocaleString()} THB
                  </span>
                  <span className="text-xs text-gray-400 line-through font-mono">
                    {basePriceTHB.toLocaleString()} THB
                  </span>
                </div>
                <span className="text-[10px] text-pink-300 block mt-1">
                  Save -{selectedDevice.maxDiscountTHB.toLocaleString()} THB with Trade-in!
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-6 text-xs text-gray-400 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              1 Year Samsung Care+ Official Warranty
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-pink-400" />
              0% Interest Installment up to 10 Months
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
