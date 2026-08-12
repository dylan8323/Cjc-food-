import React from 'react';
import { Stall } from '../../types';
import { Clock, Star, Flame, CheckCircle2, ShieldAlert, Sparkles, ChevronRight, Utensils } from 'lucide-react';

interface StallCardProps {
  stall: Stall;
  onSelectStall: (stall: Stall) => void;
}

export const StallCard: React.FC<StallCardProps> = ({ stall, onSelectStall }) => {
  const estWaitMins = stall.basePrepTimeMins + stall.surgeDelayMins + Math.ceil(stall.currentQueueCount * 1.5);

  return (
    <div
      onClick={() => stall.isOpen && onSelectStall(stall)}
      className={`group relative rounded-2xl bg-white border border-[#EDEDED] hover:border-black transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between ${
        !stall.isOpen ? 'opacity-60 cursor-not-allowed' : ''
      }`}
    >
      {/* Top Banner & Stall Image */}
      <div className="relative h-48 w-full overflow-hidden bg-[#F0F0F0]">
        <img
          src={stall.image}
          alt={stall.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black text-white shadow-xs">
            {stall.stallNumber}
          </span>
          {stall.isHalal && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-black border border-[#EDEDED] shadow-xs">
              Halal
            </span>
          )}
        </div>

        {/* Queue Wait Time Pill */}
        <div className="absolute top-3 right-3">
          <div className="px-3 py-1 rounded-full text-xs font-bold bg-white text-black border border-[#EDEDED] shadow-xs flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-black" />
            <span>~{estWaitMins}m Wait</span>
          </div>
        </div>

        {!stall.isOpen && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center">
            <span className="px-4 py-2 rounded-full bg-black text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> Stall Closed
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="font-medium text-lg text-[#1A1A1A] group-hover:text-black transition-colors line-clamp-1">
              {stall.name}
            </h3>
            <div className="flex items-center gap-1 text-xs font-bold text-[#1A1A1A] shrink-0">
              <Star className="w-3.5 h-3.5 fill-black text-black" />
              <span>{stall.rating}</span>
            </div>
          </div>

          <p className="text-xs text-[#777] line-clamp-2 leading-relaxed">
            {stall.description}
          </p>
        </div>

        {/* Live Queue Status Footer */}
        <div className="pt-4 border-t border-[#EDEDED] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#777]">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            <span className="font-medium">
              Queue: <strong className="text-[#1A1A1A]">{stall.currentQueueCount} orders</strong>
            </span>
          </div>

          <div className="flex items-center gap-1 text-black font-bold uppercase tracking-wider text-[11px] group-hover:translate-x-1 transition-transform">
            <span>Menu</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
