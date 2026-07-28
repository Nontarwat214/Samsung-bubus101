import React, { useState } from 'react';
import { COLOR_VARIANTS, STORAGE_OPTIONS, TRADE_IN_DEVICES } from '../data/productData';
import { X, Sparkles, ShoppingBag, CheckCircle2, ShieldCheck, RefreshCw, ChevronRight } from 'lucide-react';

interface PreOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreOrderModal: React.FC<PreOrderModalProps> = ({ isOpen, onClose }) => {
  const [selectedColor, setSelectedColor] = useState(COLOR_VARIANTS[0]);
  const [selectedStorage, setSelectedStorage] = useState(STORAGE_OPTIONS[0]);
  const [tradeInEnabled, setTradeInEnabled] = useState(false);
  const [selectedTradeIn, setSelectedTradeIn] = useState(TRADE_IN_DEVICES[0]);
  
  const [fullName, setFullName] = useState('');
  const [phoneNum, setPhoneNum] = useState('');
  const [pickupCity, setPickupCity] = useState('Bangkok (Siam Paragon)');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const basePriceTHB = selectedStorage.priceTHB;
  const discountTHB = tradeInEnabled ? selectedTradeIn.maxDiscountTHB : 0;
  const finalPriceTHB = Math.max(0, basePriceTHB - discountTHB);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0B0C10] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          id="preorder-modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Modal Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Samsung Thailand Official Reserve</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Pre-Order S24 Ultra</h3>
              <p className="text-xs text-gray-400">Lock in your free double storage upgrade and trade-in bonus.</p>
            </div>

            {/* Step 1: Titanium Color Selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-purple-300 block">
                1. Select Titanium Finish:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COLOR_VARIANTS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setSelectedColor(col)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all flex flex-col justify-between ${
                      selectedColor.id === col.id
                        ? 'bg-purple-900/40 border-purple-400 text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full mb-2 border border-white/20" style={{ backgroundColor: col.hex }} />
                    <span className="font-bold">{col.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Storage Selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-purple-300 block">
                2. Storage Capacity Option:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {STORAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.capacity}
                    type="button"
                    onClick={() => setSelectedStorage(opt)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      selectedStorage.capacity === opt.capacity
                        ? 'bg-purple-900/40 border-purple-400 text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="font-extrabold text-sm block text-white">{opt.capacity}</span>
                    <span className="text-[11px] font-mono text-purple-300">{opt.priceTHB.toLocaleString()} THB</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Trade-in Toggle */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-300 flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 text-pink-400" />
                  Add Smartphone Trade-in Discount?
                </span>
                <input
                  type="checkbox"
                  checked={tradeInEnabled}
                  onChange={(e) => setTradeInEnabled(e.target.checked)}
                  className="w-4 h-4 accent-purple-500 rounded"
                />
              </div>

              {tradeInEnabled && (
                <div className="pt-2 animate-in fade-in">
                  <select
                    value={selectedTradeIn.model}
                    onChange={(e) => {
                      const dev = TRADE_IN_DEVICES.find(d => d.model === e.target.value);
                      if (dev) setSelectedTradeIn(dev);
                    }}
                    className="w-full p-2.5 rounded-xl bg-black/60 border border-purple-500/40 text-xs text-white"
                  >
                    {TRADE_IN_DEVICES.map((dev) => (
                      <option key={dev.model} value={dev.model}>
                        {dev.brand} - {dev.model} (Save up to {dev.maxDiscountTHB.toLocaleString()} THB)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Step 4: Contact & Pickup Store */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">Full Name (Thai/English)</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Somchai Srisuwan"
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-gray-400 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phoneNum}
                  onChange={(e) => setPhoneNum(e.target.value)}
                  placeholder="081-234-5678"
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            {/* Price Summary Footer */}
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-mono block uppercase">Total Pre-Order Amount</span>
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-300">
                  {finalPriceTHB.toLocaleString()} THB
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-600/30 flex items-center gap-2"
                id="submit-preorder-reservation-btn"
              >
                <span>Confirm Pre-Order</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        ) : (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">Pre-Order Reservation Received!</h3>
            <p className="text-xs text-gray-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{fullName}</strong>! Your Samsung Galaxy S24 Ultra in{' '}
              <span className="text-purple-300 font-bold">{selectedColor.name} ({selectedStorage.capacity})</span> has been reserved.
            </p>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-gray-300 max-w-sm mx-auto space-y-1 text-left">
              <p>● Reservation Code: <span className="text-purple-300">S24U-TH-2026-9812</span></p>
              <p>● Total Payable: <span className="text-emerald-400 font-bold">{finalPriceTHB.toLocaleString()} THB</span></p>
              <p>● Included Gift: Double Storage & 1 Yr Samsung Care+</p>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
