import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShoppingBag,
  Store,
  GraduationCap,
  BarChart3,
  Wallet,
  PlusCircle,
  Clock,
  Ticket,
  UserCheck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export const Header: React.FC<{
  onOpenCart: () => void;
  onOpenHistory: () => void;
}> = ({ onOpenCart, onOpenHistory }) => {
  const {
    viewMode,
    setViewMode,
    profile,
    updateProfile,
    topUpWallet,
    cart,
    activeOrder,
    setActiveTicketModalOpen,
    recessTimer,
  } = useApp();

  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [customName, setCustomName] = useState(profile.name);
  const [customClass, setCustomClass] = useState(profile.studentClass);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: customName, studentClass: customClass });
    setEditProfileModalOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#EDEDED] text-[#1A1A1A] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Logo & CJC Crest Badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white font-bold text-xs tracking-wider">
                  QB
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-base tracking-tight text-[#1A1A1A]">
                      QuickBite
                    </span>
                    <span className="text-[10px] font-bold tracking-widest bg-[#F0F0F0] text-[#1A1A1A] px-2 py-0.5 rounded-full border border-[#EDEDED] uppercase hidden sm:inline-block">
                      CJC Canteen
                    </span>
                  </div>
                  <p className="text-[10px] text-[#A1A1A1] uppercase tracking-[0.15em] hidden sm:block font-bold">
                    Catholic Junior College
                  </p>
                </div>
              </div>

              {/* Recess Clock Indicator */}
              <div className="hidden md:flex items-center gap-2 bg-[#F9F9F9] px-3.5 py-1.5 rounded-full border border-[#EDEDED] text-xs text-[#1A1A1A]">
                <Clock className="w-3.5 h-3.5 text-black" />
                <span className="font-bold text-[10px] tracking-wider text-[#A1A1A1] uppercase">Recess 12:30 PM:</span>
                <span className="font-mono font-bold text-[#1A1A1A] bg-white px-2 py-0.5 rounded-full text-[11px] border border-[#EDEDED]">
                  {recessTimer}
                </span>
              </div>
            </div>

            {/* Middle Role Switcher Pills */}
            <div className="flex items-center p-1 bg-[#F0F0F0] rounded-full border border-[#EDEDED]">
              <button
                onClick={() => setViewMode('student')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  viewMode === 'student'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#777] hover:text-black'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student</span>
              </button>

              <button
                onClick={() => setViewMode('vendor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  viewMode === 'vendor'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#777] hover:text-black'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Stall Terminal</span>
                <span className="sm:hidden">Vendor</span>
              </button>

              <button
                onClick={() => setViewMode('analytics')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  viewMode === 'analytics'
                    ? 'bg-black text-white shadow-xs'
                    : 'text-[#777] hover:text-black'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Queue Analytics</span>
                <span className="lg:hidden">Stats</span>
              </button>
            </div>

            {/* Right Profile / Wallet / Active Ticket Controls */}
            <div className="flex items-center gap-2">
              {/* Active Ticket Quick Access Button */}
              {activeOrder && (
                <button
                  onClick={() => setActiveTicketModalOpen(true)}
                  className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-bold uppercase tracking-wider"
                >
                  <Ticket className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="hidden sm:inline">Ticket #{activeOrder.orderNumber}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white text-black text-[9px] font-mono font-extrabold uppercase">
                    {activeOrder.status}
                  </span>
                </button>
              )}

              {/* Student Wallet Pill */}
              <div className="flex items-center bg-[#F0F0F0] rounded-full border border-[#EDEDED] p-0.5">
                <button
                  onClick={() => setTopUpModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-[#1A1A1A] hover:opacity-80 transition-opacity"
                  title="Click to top up CJC e-Wallet"
                >
                  <Wallet className="w-3.5 h-3.5 text-black" />
                  <span className="font-mono font-bold">${profile.walletBalance.toFixed(2)}</span>
                  <PlusCircle className="w-3.5 h-3.5 text-black hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Profile & Class Badge */}
              <button
                onClick={() => setEditProfileModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#F0F0F0] border border-[#EDEDED] text-xs font-medium transition-colors text-[#1A1A1A]"
                title="Edit Student Info"
              >
                <UserCheck className="w-3.5 h-3.5 text-black" />
                <span>{profile.name}</span>
                <span className="bg-[#F0F0F0] px-2 py-0.5 rounded-full text-[10px] text-[#1A1A1A] font-mono font-bold border border-[#EDEDED]">
                  {profile.studentClass}
                </span>
                <ChevronDown className="w-3 h-3 text-[#A1A1A1]" />
              </button>

              {/* Past Orders Button */}
              <button
                onClick={onOpenHistory}
                className="p-2 rounded-full bg-white hover:bg-[#F0F0F0] border border-[#EDEDED] text-[#1A1A1A] transition-colors relative"
                title="View Past Receipts"
              >
                <Ticket className="w-4 h-4" />
              </button>

              {/* Cart Drawer Toggle */}
              <button
                onClick={onOpenCart}
                className="relative p-2.5 rounded-full bg-black hover:bg-neutral-800 text-white font-medium shadow-xs transition-colors flex items-center justify-center"
                title="Open Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-400 text-black font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                    {totalCartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Top Up Wallet Modal */}
      {topUpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white border border-[#EDEDED] rounded-2xl max-w-sm w-full p-6 text-[#1A1A1A] shadow-xl relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F0F0F0] border border-[#EDEDED] flex items-center justify-center text-black">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">e-Wallet Balance</p>
                <h3 className="font-light text-2xl text-[#1A1A1A]">${profile.walletBalance.toFixed(2)}</h3>
              </div>
            </div>

            <p className="text-xs text-[#777] mb-6 leading-relaxed">
              Top up your student e-Wallet for 1-click pre-ordering at CJC canteen stalls.
            </p>

            <div className="grid grid-cols-3 gap-2.5 mb-6">
              {[5, 10, 20].map((amt) => (
                <button
                  key={amt}
                  onClick={() => {
                    topUpWallet(amt);
                    setTopUpModalOpen(false);
                  }}
                  className="py-3 rounded-xl bg-[#F9F9F9] hover:bg-black hover:text-white border border-[#EDEDED] text-sm font-bold text-[#1A1A1A] transition-all flex flex-col items-center justify-center gap-0.5"
                >
                  <span className="text-base">+${amt}</span>
                  <span className="text-[10px] font-normal uppercase tracking-wider opacity-70">Top up</span>
                </button>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setTopUpModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#F0F0F0] hover:bg-[#E5E5E5] text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Info Modal */}
      {editProfileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white border border-[#EDEDED] rounded-2xl max-w-sm w-full p-6 text-[#1A1A1A] shadow-xl relative">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase mb-1">Settings</p>
            <h3 className="font-medium text-xl text-[#1A1A1A] mb-4">Student Profile</h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold tracking-wider text-[#A1A1A1] uppercase mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-[#F9F9F9] border border-[#EDEDED] rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-wider text-[#A1A1A1] uppercase mb-1">Class / Tutorial Group</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2T01, 1T15, Staff"
                  value={customClass}
                  onChange={(e) => setCustomClass(e.target.value)}
                  className="w-full bg-[#F9F9F9] border border-[#EDEDED] rounded-xl px-3.5 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-black"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditProfileModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-[#F0F0F0] text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-black hover:opacity-90 text-xs font-bold uppercase tracking-wider text-white shadow-xs"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
