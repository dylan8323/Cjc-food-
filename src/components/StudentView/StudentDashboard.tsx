import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StallCard } from './StallCard';
import { StallMenuModal } from './StallMenuModal';
import { Stall, CategoryType } from '../../types';
import { Search, Sparkles, Clock, Flame, ShieldCheck, Ticket, ChevronRight, Zap, Filter, HeartPulse } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const {
    stalls,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeOrder,
    setActiveTicketModalOpen,
  } = useApp();

  const [activeStallForModal, setActiveStallForModal] = useState<Stall | null>(null);
  const [activeTagFilter, setActiveTagFilter] = useState<'All' | 'Halal' | 'Healthy' | 'Fast'>('All');

  const categories: CategoryType[] = [
    'All',
    'Chicken Rice',
    'Western',
    'Asian Noodles',
    'Malay & Nasi',
    'Japanese & Korean',
    'Drinks & Snacks',
  ];

  // Filter stalls
  const filteredStalls = stalls.filter((stall) => {
    // Category match
    const matchesCategory = selectedCategory === 'All' || stall.category === selectedCategory;

    // Search query match
    const matchesSearch =
      stall.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stall.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Tag filter
    let matchesTag = true;
    if (activeTagFilter === 'Halal') matchesTag = stall.isHalal;
    if (activeTagFilter === 'Fast') matchesTag = stall.currentQueueCount <= 3;
    if (activeTagFilter === 'Healthy') matchesTag = stall.isVegetarianFriendly || stall.category === 'Drinks & Snacks';

    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Active Ticket Banner (If student has an active order) */}
      {activeOrder && (
        <div
          onClick={() => setActiveTicketModalOpen(true)}
          className="bg-black text-white border border-[#EDEDED] rounded-2xl p-5 shadow-sm hover:opacity-95 transition-all cursor-pointer flex items-center justify-between gap-4 group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-amber-300 text-xs uppercase tracking-wider">Order #{activeOrder.orderNumber}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-black text-[9px] font-extrabold uppercase">
                  {activeOrder.status}
                </span>
              </div>
              <p className="font-medium text-base text-white mt-0.5">{activeOrder.stallName}</p>
              <p className="text-xs text-[#A1A1A1] font-mono">
                Slot: {activeOrder.pickupSlot.slotTimeLabel} • Est. Ready: ~{activeOrder.estimatedReadyTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-white font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            <span>View Ticket</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Hero Banner / CJC Announcement */}
      <div className="rounded-2xl bg-white p-8 sm:p-10 border border-[#EDEDED] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">
            Recess Pre-Order System / CJC Canteen
          </p>

          <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight leading-tight">
            Order Meals Ahead. <br />
            <span className="font-normal text-black underline decoration-2 underline-offset-4">Bypass Recess Queues.</span>
          </h1>

          <p className="text-sm text-[#777] leading-relaxed pt-1">
            Pick your stall, customize your dishes, and select your exact 10-minute pickup slot. Guaranteed queue wait under 8 minutes.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-[#777] font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-black" />
              <span className="text-[#1A1A1A]">6 CJC Stalls</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-black" />
              <span className="text-[#1A1A1A]">Slot Throttling</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-black" />
              <span className="text-[#1A1A1A]">Instant e-Wallet</span>
            </div>
          </div>
        </div>

        <div className="bg-[#F9F9F9] p-6 rounded-2xl border border-[#EDEDED] flex flex-col gap-2 shrink-0 w-full sm:w-auto">
          <p className="text-[10px] font-bold tracking-widest text-[#A1A1A1] uppercase">Avg Pickup Time</p>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-light text-[#1A1A1A]">6.2</span>
            <span className="text-sm font-bold text-[#A1A1A1]">MINS</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider py-1 px-3 bg-white border border-[#EDEDED] rounded-full text-emerald-600 w-fit">
            -68% vs 20m queue
          </span>
        </div>
      </div>

      {/* Search & Quick Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#A1A1A1] absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search chicken rice, western cutlets, laksa, milo dinosaur..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#EDEDED] rounded-full pl-11 pr-5 py-3 text-sm text-[#1A1A1A] placeholder-[#A1A1A1] focus:outline-none focus:border-black shadow-xs transition-colors"
            />
          </div>

          {/* Tag Quick Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {(['All', 'Halal', 'Fast', 'Healthy'] as const).map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTagFilter(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                  activeTagFilter === tag
                    ? 'bg-black border-black text-white shadow-xs'
                    : 'bg-white border-[#EDEDED] text-[#777] hover:text-black hover:border-black'
                }`}
              >
                {tag === 'All' ? 'All Stalls' : tag === 'Halal' ? 'Halal' : tag === 'Fast' ? '<5m Queue' : 'Healthier'}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-[#F0F0F0] text-[#777] hover:text-black border border-[#EDEDED]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stalls Grid Header */}
      <div className="flex items-center justify-between border-b border-[#EDEDED] pb-3">
        <h2 className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">
          Available Stalls ({filteredStalls.length})
        </h2>
        <span className="text-xs text-[#777]">Select stall to view menu</span>
      </div>

      {/* Stalls Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStalls.map((stall) => (
          <StallCard key={stall.id} stall={stall} onSelectStall={(s) => setActiveStallForModal(s)} />
        ))}
      </div>

      {filteredStalls.length === 0 && (
        <div className="py-16 text-center text-[#777] bg-white rounded-2xl border border-[#EDEDED] p-8">
          <p className="font-medium text-[#1A1A1A]">No stalls found matching your filter.</p>
          <p className="text-xs text-[#A1A1A1] mt-1">Try clearing search terms or selecting 'All' category.</p>
        </div>
      )}

      {/* Stall Menu Modal */}
      {activeStallForModal && (
        <StallMenuModal stall={activeStallForModal} onClose={() => setActiveStallForModal(null)} />
      )}
    </div>
  );
};
