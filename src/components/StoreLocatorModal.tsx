import React, { useState } from 'react';
import { STORE_LOCATIONS } from '../data/productData';
import { X, MapPin, Search, Phone, Clock, Navigation } from 'lucide-react';

interface StoreLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoreLocatorModal: React.FC<StoreLocatorModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');

  if (!isOpen) return null;

  const filteredStores = STORE_LOCATIONS.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity === 'All' || s.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#0B0C10] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          id="store-modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Official Samsung Stores Thailand</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Find a Samsung Store Near You</h3>
            <p className="text-xs text-gray-400">Experience Galaxy S24 Ultra in person at flagship locations across Thailand.</p>
          </div>

          {/* Search & City Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search mall or city name (e.g. Siam Paragon, Chiang Mai)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="sm:col-span-4">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black/80 border border-white/15 text-xs text-white focus:outline-none focus:border-purple-400"
              >
                <option value="All">All Regions (Thailand)</option>
                <option value="Bangkok">Bangkok & Vicinity</option>
                <option value="Chiang Mai">Chiang Mai</option>
                <option value="Phuket">Phuket</option>
              </select>
            </div>
          </div>

          {/* Store List Grid */}
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {filteredStores.length > 0 ? (
              filteredStores.map((store) => (
                <div key={store.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/40 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{store.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                        {store.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300">{store.address}</p>
                    <div className="flex items-center gap-4 text-[11px] font-mono text-gray-400 pt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-purple-400" />
                        {store.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-pink-400" />
                        {store.hours}
                      </span>
                    </div>
                  </div>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(store.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/30 text-xs text-purple-200 font-medium flex items-center gap-1.5 shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              ))
            ) : (
              <p className="text-center text-xs font-mono text-gray-400 py-8">
                No store found matching "{searchTerm}". Try searching for Bangkok or Siam.
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
