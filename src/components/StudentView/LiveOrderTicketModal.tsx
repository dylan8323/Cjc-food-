import React from 'react';
import { useApp } from '../../context/AppContext';
import { QRCodeDisplay } from '../QRCodeDisplay';
import { X, CheckCircle2, Clock, MapPin, Ticket, AlertCircle, ChevronRight, Sparkles, RefreshCw, Volume2 } from 'lucide-react';
import { OrderStatus } from '../../types';

export const LiveOrderTicketModal: React.FC = () => {
  const {
    activeOrder,
    activeTicketModalOpen,
    setActiveTicketModalOpen,
    updateOrderStatus,
  } = useApp();

  if (!activeTicketModalOpen || !activeOrder) return null;

  const statuses: OrderStatus[] = ['pending', 'preparing', 'ready', 'collected'];
  const currentStepIndex = statuses.indexOf(activeOrder.status);

  const handleNextStatus = () => {
    if (activeOrder.status === 'pending') {
      updateOrderStatus(activeOrder.id, 'preparing');
    } else if (activeOrder.status === 'preparing') {
      updateOrderStatus(activeOrder.id, 'ready');
    } else if (activeOrder.status === 'ready') {
      updateOrderStatus(activeOrder.id, 'collected');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-[#EDEDED] rounded-2xl max-w-md w-full max-h-[92vh] overflow-y-auto text-[#1A1A1A] shadow-2xl relative flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-[#EDEDED] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-bold">
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase mb-0.5">Live Pass</p>
              <h2 className="font-medium text-base text-[#1A1A1A]">Order #{activeOrder.orderNumber}</h2>
            </div>
          </div>

          <button
            onClick={() => setActiveTicketModalOpen(false)}
            className="p-2 rounded-full bg-[#F0F0F0] hover:bg-[#EDEDED] text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Callout Banner */}
        <div className="p-6 space-y-6">
          {activeOrder.status === 'ready' ? (
            <div className="bg-black text-white p-5 rounded-2xl text-center shadow-xs">
              <div className="flex items-center justify-center gap-2 font-medium text-lg mb-1">
                <Volume2 className="w-5 h-5 text-white" />
                <span>Ready for Collection</span>
              </div>
              <p className="text-xs text-neutral-300">
                Walk up to <strong className="underline text-white">{activeOrder.stallName}</strong> and show your QR pass.
              </p>
            </div>
          ) : activeOrder.status === 'preparing' ? (
            <div className="bg-[#F9F9F9] border border-[#EDEDED] p-5 rounded-2xl text-center">
              <span className="text-xs font-bold text-black flex items-center justify-center gap-2 uppercase tracking-wider">
                <RefreshCw className="w-4 h-4 animate-spin text-black" />
                <span>Preparing in Kitchen</span>
              </span>
              <p className="text-xs text-[#777] mt-1.5">
                Est. ready time: <strong className="text-black font-mono">{activeOrder.estimatedReadyTime}</strong>
              </p>
            </div>
          ) : activeOrder.status === 'collected' ? (
            <div className="bg-[#F9F9F9] p-5 rounded-2xl text-center border border-[#EDEDED]">
              <span className="text-xs font-bold text-black flex items-center justify-center gap-1.5 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Order Collected</span>
              </span>
            </div>
          ) : (
            <div className="bg-[#F9F9F9] p-5 rounded-2xl text-center border border-[#EDEDED]">
              <span className="text-xs font-bold text-black uppercase tracking-wider">Order Sent to Stall</span>
              <p className="text-xs text-[#A1A1A1] mt-1">Waiting for kitchen confirmation...</p>
            </div>
          )}

          {/* Stepper Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-[#A1A1A1] px-1">
              <span className={currentStepIndex >= 0 ? 'text-black font-bold' : ''}>Placed</span>
              <span className={currentStepIndex >= 1 ? 'text-black font-bold' : ''}>Preparing</span>
              <span className={currentStepIndex >= 2 ? 'text-black font-bold' : ''}>Ready</span>
              <span className={currentStepIndex >= 3 ? 'text-black font-bold' : ''}>Collected</span>
            </div>

            <div className="h-2 w-full bg-[#F5F5F5] rounded-full overflow-hidden p-0.5 flex gap-1">
              {statuses.map((s, idx) => (
                <div
                  key={s}
                  className={`h-full flex-1 rounded-full transition-all duration-500 ${
                    idx <= currentStepIndex ? 'bg-black' : 'bg-[#E5E5E5]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* QR Code Pass Box */}
          <div className="bg-[#F9F9F9] p-6 rounded-2xl border border-[#EDEDED] text-center space-y-3">
            <QRCodeDisplay value={activeOrder.qrCodeValue} size={150} />

            <div>
              <p className="font-mono text-[10px] font-bold tracking-widest text-[#A1A1A1] uppercase">Counter Scan Pass</p>
              <p className="font-medium text-[#1A1A1A] text-lg mt-0.5">{activeOrder.stallName}</p>
              <p className="text-xs text-[#777]">
                {activeOrder.studentName} ({activeOrder.studentClass})
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-[#F9F9F9] p-4 rounded-xl border border-[#EDEDED]">
              <span className="text-[#A1A1A1] block text-[10px] font-bold uppercase tracking-wider">Queue Position</span>
              <span className="font-bold text-sm text-[#1A1A1A]">
                {activeOrder.queuePosition > 0 ? `#${activeOrder.queuePosition} in line` : 'At Counter'}
              </span>
            </div>

            <div className="bg-[#F9F9F9] p-4 rounded-xl border border-[#EDEDED]">
              <span className="text-[#A1A1A1] block text-[10px] font-bold uppercase tracking-wider">Time Slot</span>
              <span className="font-bold text-sm text-[#1A1A1A]">{activeOrder.pickupSlot.slotTimeLabel}</span>
            </div>
          </div>

          {/* Order Summary Items */}
          <div className="bg-[#F9F9F9] p-4 rounded-xl border border-[#EDEDED] space-y-2 text-xs">
            <h4 className="font-bold text-[10px] uppercase tracking-wider text-[#A1A1A1] border-b border-[#EDEDED] pb-2">Order Items</h4>
            {activeOrder.items.map((item) => (
              <div key={item.cartItemId} className="flex justify-between items-start">
                <div>
                  <span className="font-medium text-[#1A1A1A]">
                    {item.quantity}x {item.menuItem.name}
                  </span>
                  {item.selectedOptions.length > 0 && (
                    <div className="text-[10px] text-[#777]">
                      {item.selectedOptions.map((o) => o.optionName).join(', ')}
                    </div>
                  )}
                </div>
                <span className="font-mono font-bold text-[#1A1A1A]">${item.totalPrice.toFixed(2)}</span>
              </div>
            ))}

            <div className="pt-2 border-t border-[#EDEDED] flex justify-between font-bold text-sm text-[#1A1A1A]">
              <span>Paid via {activeOrder.paymentMethod.toUpperCase()}</span>
              <span className="font-mono text-base">${activeOrder.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer Demo Controls */}
        <div className="p-5 bg-white border-t border-[#EDEDED] flex flex-col gap-2">
          {activeOrder.status !== 'collected' && (
            <button
              onClick={handleNextStatus}
              className="w-full py-3 px-4 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>
                Simulate Updates: Mark{' '}
                {activeOrder.status === 'pending'
                  ? '"Preparing"'
                  : activeOrder.status === 'preparing'
                  ? '"Ready"'
                  : '"Collected"'}
              </span>
            </button>
          )}

          <button
            onClick={() => setActiveTicketModalOpen(false)}
            className="w-full py-2.5 rounded-full bg-[#F0F0F0] hover:bg-[#EDEDED] text-xs font-semibold text-[#1A1A1A]"
          >
            Close Pass Window
          </button>
        </div>
      </div>
    </div>
  );
};
