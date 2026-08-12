import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod } from '../../types';
import { X, Trash2, Plus, Minus, Clock, Wallet, QrCode, Banknote, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const {
    cart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    cartTotal,
    timeSlots,
    selectedTimeSlot,
    setSelectedTimeSlot,
    placeOrder,
    profile,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('wallet');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setErrorMessage(null);
    const result = placeOrder(paymentMethod);
    if (!result.success) {
      setErrorMessage(result.error || 'Failed to place order.');
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white text-[#1A1A1A] border-l border-[#EDEDED] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#EDEDED] flex items-center justify-between bg-white">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase mb-0.5">Pre-Order Cart</p>
              <h2 className="font-medium text-xl text-[#1A1A1A]">Your Items</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#F0F0F0] hover:bg-[#EDEDED] text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {cart.length > 0 ? (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Items List */}
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="p-4 rounded-2xl bg-[#F9F9F9] border border-[#EDEDED] flex gap-3 relative group"
                  >
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-16 h-16 rounded-xl object-cover bg-[#F0F0F0] shrink-0"
                    />

                    <div className="flex-1 pr-6">
                      <h4 className="font-medium text-sm text-[#1A1A1A]">{item.menuItem.name}</h4>

                      {/* Selected Options */}
                      {item.selectedOptions.length > 0 && (
                        <div className="text-[10px] text-[#777] mt-1 space-y-0.5">
                          {item.selectedOptions.map((opt, i) => (
                            <div key={i} className="flex justify-between">
                              <span>• {opt.optionName}</span>
                              {opt.price > 0 && <span className="text-black font-semibold">+${opt.price.toFixed(2)}</span>}
                            </div>
                          ))}
                        </div>
                      )}

                      {item.specialInstructions && (
                        <p className="text-[10px] text-amber-700 italic mt-1">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#EDEDED]">
                        <div className="flex items-center bg-white rounded-full border border-[#EDEDED] p-0.5">
                          <button
                            onClick={() => updateCartItemQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 hover:bg-[#F0F0F0] rounded-full text-black"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartItemQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 hover:bg-[#F0F0F0] rounded-full text-black"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-[#1A1A1A]">
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="absolute top-4 right-4 text-[#A1A1A1] hover:text-black transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Time Slot Selection */}
              <div className="bg-[#F9F9F9] p-5 rounded-2xl border border-[#EDEDED] space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A1A1A1] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-black" />
                    <span>Recess Window</span>
                  </h3>
                  <span className="text-[10px] text-black font-semibold uppercase tracking-wider">Cap: 12/slot</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTimeSlot?.id === slot.id;
                    const isFull = slot.bookedCount >= slot.maxCapacity;

                    return (
                      <button
                        key={slot.id}
                        disabled={isFull}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                          isFull
                            ? 'bg-[#F0F0F0] border-[#EDEDED] opacity-50 cursor-not-allowed text-[#A1A1A1]'
                            : isSelected
                            ? 'bg-black text-white border-black shadow-xs'
                            : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-xs flex items-center gap-2">
                            <span>Ready around {slot.slotTimeLabel}</span>
                          </div>
                          <span className={`text-[10px] ${isSelected ? 'text-neutral-300' : 'text-[#A1A1A1]'}`}>
                            {slot.recessSession} ({slot.timeRange})
                          </span>
                        </div>

                        <div className="text-right">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              isFull
                                ? 'bg-rose-100 text-rose-700'
                                : isSelected
                                ? 'bg-white text-black'
                                : 'bg-[#F0F0F0] text-[#777]'
                            }`}
                          >
                            {isFull ? 'FULL' : `${slot.bookedCount}/${slot.maxCapacity}`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="bg-[#F9F9F9] p-5 rounded-2xl border border-[#EDEDED] space-y-3">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A1A1A1] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-black" />
                  <span>Payment Mode</span>
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 text-center transition-all ${
                      paymentMethod === 'wallet'
                        ? 'bg-black border-black text-white font-bold shadow-xs'
                        : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
                    }`}
                  >
                    <Wallet className="w-4 h-4" />
                    <span className="text-[11px] font-medium">CJC Wallet</span>
                    <span className="text-[9px] font-mono opacity-80">${profile.walletBalance.toFixed(2)}</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('paynow')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 text-center transition-all ${
                      paymentMethod === 'paynow'
                        ? 'bg-black border-black text-white font-bold shadow-xs'
                        : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span className="text-[11px] font-medium">PayNow QR</span>
                    <span className="text-[9px] opacity-80">Instant</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 text-center transition-all ${
                      paymentMethod === 'cash'
                        ? 'bg-black border-black text-white font-bold shadow-xs'
                        : 'bg-white border-[#EDEDED] text-[#777] hover:border-black'
                    }`}
                  >
                    <Banknote className="w-4 h-4" />
                    <span className="text-[11px] font-medium">Cash</span>
                    <span className="text-[9px] opacity-80">At Pickup</span>
                  </button>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#A1A1A1] space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F0F0F0] flex items-center justify-center text-black">
                <Clock className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-[#1A1A1A]">Your cart is empty</p>
              <p className="text-xs text-[#A1A1A1] max-w-xs">
                Select dishes from any CJC canteen stall to schedule your pre-order.
              </p>
            </div>
          )}

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-[#EDEDED] space-y-4">
              <div className="space-y-2 text-xs text-[#777]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-[#1A1A1A]">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-black font-medium">
                  <span>Pre-Order Queue Bypass Fee</span>
                  <span>FREE ($0.00)</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1A1A1A] pt-3 border-t border-[#EDEDED]">
                  <span>Total Payable</span>
                  <span className="font-mono text-lg">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 px-4 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all"
              >
                <span>Confirm Pre-Order ({selectedTimeSlot?.slotTimeLabel})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
