import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Order } from '../../types';
import { X, Ticket, Clock, CheckCircle2, RefreshCw, ShoppingBag, ChevronRight } from 'lucide-react';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({ isOpen, onClose }) => {
  const { orders, setFocusedOrderId, setActiveTicketModalOpen, addToCart } = useApp();
  const [filter, setFilter] = useState<'all' | 'active' | 'collected'>('all');

  if (!isOpen) return null;

  const filteredOrders = orders.filter((o) => {
    if (filter === 'active') return o.status === 'pending' || o.status === 'preparing' || o.status === 'ready';
    if (filter === 'collected') return o.status === 'collected';
    return true;
  });

  const handleOpenTicket = (orderId: string) => {
    setFocusedOrderId(orderId);
    setActiveTicketModalOpen(true);
    onClose();
  };

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      addToCart({
        ...item,
        cartItemId: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      });
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-[#EDEDED] rounded-2xl max-w-xl w-full h-[85vh] overflow-hidden flex flex-col text-[#1A1A1A] shadow-xl relative">
        {/* Header */}
        <div className="p-6 border-b border-[#EDEDED] flex items-center justify-between bg-white">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase mb-0.5">Records</p>
            <h2 className="font-medium text-xl text-[#1A1A1A]">Order History</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#F0F0F0] hover:bg-[#EDEDED] text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="p-4 bg-[#F9F9F9] border-b border-[#EDEDED] flex gap-2">
          {(['all', 'active', 'collected'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                filter === f
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-white border border-[#EDEDED] text-[#777] hover:text-black'
              }`}
            >
              {f === 'all' ? 'All Orders' : f === 'active' ? 'In-Progress / Ready' : 'Collected'}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="p-5 rounded-2xl bg-[#F9F9F9] border border-[#EDEDED] space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-[#EDEDED] pb-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-black">#{order.orderNumber}</span>
                    <h3 className="font-medium text-base text-[#1A1A1A]">{order.stallName}</h3>
                    <p className="text-[10px] text-[#A1A1A1]">
                      {new Date(order.createdAt).toLocaleDateString()} at{' '}
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      order.status === 'ready'
                        ? 'bg-black text-white'
                        : order.status === 'preparing'
                        ? 'bg-[#F0F0F0] text-black border border-[#EDEDED]'
                        : order.status === 'collected'
                        ? 'bg-[#F0F0F0] text-[#777]'
                        : 'bg-[#F0F0F0] text-black'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-1 text-xs">
                  {order.items.map((item) => (
                    <div key={item.cartItemId} className="flex justify-between text-[#777]">
                      <span>
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span className="font-mono text-[#A1A1A1]">${item.totalPrice.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#EDEDED] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A1A1A]">
                    Total: <span className="font-mono font-bold text-black">${order.totalAmount.toFixed(2)}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {order.status !== 'collected' ? (
                      <button
                        onClick={() => handleOpenTicket(order.id)}
                        className="px-4 py-1.5 rounded-full bg-black hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1 shadow-xs"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        <span>Pass</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleReorder(order)}
                        className="px-4 py-1.5 rounded-full bg-white border border-[#EDEDED] hover:bg-[#F0F0F0] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Re-Order</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-[#A1A1A1]">
              <p className="text-sm">No orders found matching this filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
