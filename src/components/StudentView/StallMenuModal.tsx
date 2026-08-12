import React, { useState } from 'react';
import { Stall, MenuItem, CartItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { CustomizeItemModal } from './CustomizeItemModal';
import { X, Search, Clock, Star, Flame, Plus, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

interface StallMenuModalProps {
  stall: Stall;
  onClose: () => void;
}

export const StallMenuModal: React.FC<StallMenuModalProps> = ({ stall, onClose }) => {
  const { menuItems, addToCart } = useApp();
  const [search, setSearch] = useState('');
  const [selectedItemToCustomize, setSelectedItemToCustomize] = useState<MenuItem | null>(null);

  const stallItems = menuItems.filter((item) => item.stallId === stall.id);
  const filteredItems = stallItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  );

  const estWaitMins = stall.basePrepTimeMins + stall.surgeDelayMins + Math.ceil(stall.currentQueueCount * 1.5);

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.customizationGroups && item.customizationGroups.length > 0) {
      setSelectedItemToCustomize(item);
    } else {
      const cartItem: CartItem = {
        cartItemId: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        menuItem: item,
        selectedOptions: [],
        quantity: 1,
        totalPrice: item.price,
      };
      addToCart(cartItem);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-[#EDEDED] rounded-2xl max-w-4xl w-full h-[90vh] overflow-hidden flex flex-col text-[#1A1A1A] shadow-xl relative">
        {/* Stall Banner Header */}
        <div className="relative h-48 sm:h-56 w-full bg-[#F0F0F0] shrink-0">
          <img src={stall.image} alt={stall.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Stall Info Banner Overlay */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white text-black shadow-xs">
                  {stall.stallNumber}
                </span>
                {stall.isHalal && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-black">
                    Halal
                  </span>
                )}
                <div className="flex items-center gap-1 text-xs font-bold bg-black/60 backdrop-blur-xs px-2.5 py-0.5 rounded-full">
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>{stall.rating}</span>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-medium drop-shadow-xs">{stall.name}</h1>
              <p className="text-xs text-neutral-200 line-clamp-1 max-w-xl leading-relaxed">{stall.description}</p>
            </div>

            {/* Wait time pill */}
            <div className="flex items-center gap-3 bg-white text-black p-2.5 px-4 rounded-full shadow-xs shrink-0 text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-black" />
                <span>Est. ~{estWaitMins}m Wait</span>
              </div>
              <div className="h-4 w-px bg-[#EDEDED]" />
              <div className="text-xs text-[#777]">
                Queue: <strong className="text-black">{stall.currentQueueCount} orders</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar inside Stall */}
        <div className="p-4 border-b border-[#EDEDED] bg-white flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A1A1A1] absolute left-4 top-3" />
            <input
              type="text"
              placeholder={`Search dishes in ${stall.name}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#F9F9F9] border border-[#EDEDED] rounded-full pl-10 pr-4 py-2 text-xs text-[#1A1A1A] placeholder-[#A1A1A1] focus:outline-none focus:border-black"
            />
          </div>
        </div>

        {/* Menu Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItemToCustomize(item)}
                className="group p-4 rounded-2xl bg-white border border-[#EDEDED] hover:border-black transition-all cursor-pointer flex gap-4 shadow-xs"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#F0F0F0] shrink-0 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.tags.includes('Popular') && (
                    <span className="absolute top-1.5 left-1.5 bg-black text-white font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium text-base text-[#1A1A1A] group-hover:text-black transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#777] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-base font-bold text-[#1A1A1A]">
                      ${item.price.toFixed(2)}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(item, e)}
                      className="px-3.5 py-1.5 rounded-full bg-black hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{item.customizationGroups?.length ? 'Options' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-12 text-center text-[#A1A1A1]">
              <p className="text-sm">No dishes match your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Item Customization Modal */}
      {selectedItemToCustomize && (
        <CustomizeItemModal
          item={selectedItemToCustomize}
          onClose={() => setSelectedItemToCustomize(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
};
