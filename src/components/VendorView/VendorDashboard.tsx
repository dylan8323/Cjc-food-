import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OrderStatus, Order } from '../../types';
import {
  Store,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  RefreshCw,
  Sparkles,
  Volume2,
  Sliders,
  Bell,
  Search,
  ChevronRight,
  UserCheck,
} from 'lucide-react';

export const VendorDashboard: React.FC = () => {
  const {
    stalls,
    selectedVendorStallId,
    setSelectedVendorStallId,
    toggleStallStatus,
    setStallSurgeDelay,
    orders,
    updateOrderStatus,
    simulateIncomingOrder,
    timeSlots,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'pending' | 'preparing' | 'ready' | 'collected'>('preparing');
  const [selectedSlotFilter, setSelectedSlotFilter] = useState<string>('all');

  const currentStall = stalls.find((s) => s.id === selectedVendorStallId) || stalls[0];

  // Filter stall orders
  const stallOrders = orders.filter((o) => o.stallId === selectedVendorStallId);

  const pendingOrders = stallOrders.filter((o) => o.status === 'pending');
  const preparingOrders = stallOrders.filter((o) => o.status === 'preparing');
  const readyOrders = stallOrders.filter((o) => o.status === 'ready');
  const collectedOrders = stallOrders.filter((o) => o.status === 'collected');

  let activeList: Order[] = [];
  if (activeTab === 'pending') activeList = pendingOrders;
  if (activeTab === 'preparing') activeList = preparingOrders;
  if (activeTab === 'ready') activeList = readyOrders;
  if (activeTab === 'collected') activeList = collectedOrders;

  if (selectedSlotFilter !== 'all') {
    activeList = activeList.filter((o) => o.pickupSlot.id === selectedSlotFilter);
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Top Stall Selector Bar */}
      <div className="bg-white border border-[#EDEDED] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center font-bold">
            <Store className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">
                Stall Terminal
              </span>
              <span
                className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  currentStall.isOpen ? 'bg-black text-white' : 'bg-[#F0F0F0] text-[#777]'
                }`}
              >
                {currentStall.isOpen ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>

            {/* Select Stall dropdown */}
            <div className="flex items-center gap-2">
              <select
                value={selectedVendorStallId}
                onChange={(e) => setSelectedVendorStallId(e.target.value)}
                className="bg-[#F9F9F9] border border-[#EDEDED] text-[#1A1A1A] font-medium text-base rounded-xl px-3.5 py-1.5 focus:outline-none focus:border-black cursor-pointer"
              >
                {stalls.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.stallNumber}: {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Operational Controls: Surge Delay Buffer & Stall Toggle */}
        <div className="flex flex-wrap items-center gap-3 border-t md:border-t-0 border-[#EDEDED] pt-4 md:pt-0">
          <div className="flex items-center gap-2 bg-[#F9F9F9] px-3.5 py-1.5 rounded-full border border-[#EDEDED]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A1A1A1]">Buffer:</span>
            <div className="flex gap-1">
              {[0, 3, 5, 10].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setStallSurgeDelay(currentStall.id, mins)}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono transition-colors ${
                    currentStall.surgeDelayMins === mins
                      ? 'bg-black text-white'
                      : 'bg-white border border-[#EDEDED] text-[#777] hover:text-black'
                  }`}
                >
                  {mins === 0 ? '0m' : `+${mins}m`}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => toggleStallStatus(currentStall.id)}
            className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-colors shadow-xs ${
              currentStall.isOpen
                ? 'bg-[#F0F0F0] text-rose-600 hover:bg-rose-50 border border-[#EDEDED]'
                : 'bg-black text-white hover:opacity-90'
            }`}
          >
            {currentStall.isOpen ? 'Pause Orders' : 'Open Stall'}
          </button>

          <button
            onClick={() => simulateIncomingOrder(currentStall.id)}
            className="px-5 py-2 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-xs"
            title="Simulate a new incoming order for testing"
          >
            <Plus className="w-4 h-4" />
            <span>+ Simulate Order</span>
          </button>
        </div>
      </div>

      {/* Kanban / Status Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => setActiveTab('pending')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            activeTab === 'pending'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${activeTab === 'pending' ? 'text-white' : 'text-[#A1A1A1]'}`}>Incoming</span>
            <span className="font-light text-2xl">{pendingOrders.length}</span>
          </div>
          <p className={`text-xs ${activeTab === 'pending' ? 'text-neutral-300' : 'text-[#777]'}`}>New orders</p>
        </button>

        <button
          onClick={() => setActiveTab('preparing')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            activeTab === 'preparing'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${activeTab === 'preparing' ? 'text-white' : 'text-[#A1A1A1]'}`}>In Kitchen</span>
            <span className="font-light text-2xl">{preparingOrders.length}</span>
          </div>
          <p className={`text-xs ${activeTab === 'preparing' ? 'text-neutral-300' : 'text-[#777]'}`}>Cooking now</p>
        </button>

        <button
          onClick={() => setActiveTab('ready')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            activeTab === 'ready'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${activeTab === 'ready' ? 'text-white' : 'text-[#A1A1A1]'}`}>Ready</span>
            <span className="font-light text-2xl">{readyOrders.length}</span>
          </div>
          <p className={`text-xs ${activeTab === 'ready' ? 'text-neutral-300' : 'text-[#777]'}`}>Awaiting pickup</p>
        </button>

        <button
          onClick={() => setActiveTab('collected')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            activeTab === 'collected'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${activeTab === 'collected' ? 'text-white' : 'text-[#A1A1A1]'}`}>Served</span>
            <span className="font-light text-2xl">{collectedOrders.length}</span>
          </div>
          <p className={`text-xs ${activeTab === 'collected' ? 'text-neutral-300' : 'text-[#777]'}`}>Completed today</p>
        </button>
      </div>

      {/* Recess Slot Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1A1] shrink-0">Filter Slot:</span>
        <button
          onClick={() => setSelectedSlotFilter('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
            selectedSlotFilter === 'all'
              ? 'bg-black text-white'
              : 'bg-[#F0F0F0] text-[#777] border border-[#EDEDED]'
          }`}
        >
          All Slots
        </button>
        {timeSlots.map((slot) => (
          <button
            key={slot.id}
            onClick={() => setSelectedSlotFilter(slot.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
              selectedSlotFilter === slot.id
                ? 'bg-black text-white'
                : 'bg-[#F0F0F0] text-[#777] border border-[#EDEDED]'
            }`}
          >
            {slot.slotTimeLabel}
          </button>
        ))}
      </div>

      {/* Active Orders List Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {activeList.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl bg-white border border-[#EDEDED] p-6 shadow-xs flex flex-col justify-between space-y-4 relative"
          >
            {/* Top Bar */}
            <div>
              <div className="flex items-center justify-between border-b border-[#EDEDED] pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xl text-[#1A1A1A]">#{order.orderNumber}</span>
                  <span className="text-[10px] font-bold bg-[#F0F0F0] px-2 py-0.5 rounded-full text-[#1A1A1A] border border-[#EDEDED]">
                    {order.studentClass}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#A1A1A1] block">Slot</span>
                  <span className="font-bold text-xs text-[#1A1A1A]">{order.pickupSlot.slotTimeLabel}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-medium text-[#1A1A1A] flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-black" />
                  {order.studentName}
                </span>
                <span className="text-[#A1A1A1] font-mono text-[11px]">
                  {order.paymentMethod.toUpperCase()} (${order.totalAmount.toFixed(2)})
                </span>
              </div>

              {/* Items breakdown */}
              <div className="bg-[#F9F9F9] p-4 rounded-xl border border-[#EDEDED] space-y-2 text-xs">
                {order.items.map((item) => (
                  <div key={item.cartItemId} className="space-y-0.5">
                    <div className="flex justify-between font-medium text-[#1A1A1A]">
                      <span>
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span className="font-mono font-bold">${item.totalPrice.toFixed(2)}</span>
                    </div>

                    {item.selectedOptions.length > 0 && (
                      <div className="text-[10px] text-[#777] pl-2">
                        {item.selectedOptions.map((o) => `+ ${o.optionName}`).join(', ')}
                      </div>
                    )}

                    {item.specialInstructions && (
                      <div className="text-[10px] text-amber-700 font-medium italic pl-2">
                        Note: "{item.specialInstructions}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-2">
              {order.status === 'pending' && (
                <button
                  onClick={() => updateOrderStatus(order.id, 'preparing')}
                  className="w-full py-3 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Accept & Prepare</span>
                </button>
              )}

              {order.status === 'preparing' && (
                <button
                  onClick={() => updateOrderStatus(order.id, 'ready')}
                  className="w-full py-3 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Bell className="w-4 h-4" />
                  <span>Mark Ready For Pickup</span>
                </button>
              )}

              {order.status === 'ready' && (
                <button
                  onClick={() => updateOrderStatus(order.id, 'collected')}
                  className="w-full py-3 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Collection</span>
                </button>
              )}

              {order.status === 'collected' && (
                <div className="text-center text-xs text-[#A1A1A1] font-semibold py-1 uppercase tracking-wider">
                  Served & Collected
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {activeList.length === 0 && (
        <div className="py-16 text-center text-[#777] bg-white rounded-2xl border border-[#EDEDED] p-8">
          <Store className="w-10 h-10 mx-auto text-[#A1A1A1] mb-3" />
          <p className="font-medium text-[#1A1A1A]">No orders in this section right now.</p>
          <p className="text-xs text-[#A1A1A1] mt-1">
            Tap "+ Simulate Order" above to trigger a test student order!
          </p>
        </div>
      )}
    </div>
  );
};
