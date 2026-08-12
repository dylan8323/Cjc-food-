import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Stall,
  MenuItem,
  PickupTimeSlot,
  StudentProfile,
  Order,
  CartItem,
  ViewMode,
  OrderStatus,
  PaymentMethod,
} from '../types';
import {
  INITIAL_STALLS,
  INITIAL_MENU_ITEMS,
  INITIAL_TIME_SLOTS,
  INITIAL_STUDENT_PROFILE,
  MOCK_INITIAL_ORDERS,
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
}

interface AppContextType {
  // Navigation & Role
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  selectedVendorStallId: string;
  setSelectedVendorStallId: (stallId: string) => void;

  // Profile
  profile: StudentProfile;
  updateProfile: (updated: Partial<StudentProfile>) => void;
  topUpWallet: (amount: number) => void;

  // Stalls & Menu
  stalls: Stall[];
  menuItems: MenuItem[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  toggleStallStatus: (stallId: string) => void;
  setStallSurgeDelay: (stallId: string, extraMins: number) => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartItemQuantity: (cartItemId: string, qty: number) => void;
  clearCart: () => void;
  selectedTimeSlot: PickupTimeSlot | null;
  setSelectedTimeSlot: (slot: PickupTimeSlot | null) => void;
  cartTotal: number;

  // Time Slots
  timeSlots: PickupTimeSlot[];

  // Orders
  orders: Order[];
  activeOrder: Order | null; // Student's current active order ticket if any
  activeTicketModalOpen: boolean;
  setActiveTicketModalOpen: (open: boolean) => void;
  focusedOrderId: string | null;
  setFocusedOrderId: (id: string | null) => void;
  placeOrder: (paymentMethod: PaymentMethod) => { success: boolean; error?: string; order?: Order };
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  simulateIncomingOrder: (stallId?: string) => void;

  // Toasts / Alerts
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => void;

  // Metrics
  recessTimer: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_ORDERS = 'quickbite_orders_v1';
const LOCAL_STORAGE_KEY_PROFILE = 'quickbite_profile_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('student');
  const [selectedVendorStallId, setSelectedVendorStallId] = useState<string>('stall-1');

  // Load persistent profile or fallback
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILE);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved profile:', e);
      }
    }
    return INITIAL_STUDENT_PROFILE;
  });

  // Stalls & Menu Items
  const [stalls, setStalls] = useState<Stall[]>(INITIAL_STALLS);
  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [timeSlots, setTimeSlots] = useState<PickupTimeSlot[]>(INITIAL_TIME_SLOTS);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<PickupTimeSlot | null>(INITIAL_TIME_SLOTS[1]);

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ORDERS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved orders:', e);
      }
    }
    return MOCK_INITIAL_ORDERS;
  });

  const [activeTicketModalOpen, setActiveTicketModalOpen] = useState<boolean>(false);
  const [focusedOrderId, setFocusedOrderId] = useState<string | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Recess countdown calculation
  const [recessTimer, setRecessTimer] = useState<string>('00:24:15');

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PROFILE, JSON.stringify(profile));
  }, [profile]);

  // Dynamic Recess Timer Effect
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      // Calculate remaining time in recess (e.g. 12:30 PM - 1:30 PM)
      const currentMin = now.getMinutes();
      const currentSec = now.getSeconds();
      const remainingSecs = (60 - currentSec) % 60;
      const remainingMins = (29 - (currentMin % 30));
      const minsStr = String(remainingMins).padStart(2, '0');
      const secsStr = String(remainingSecs).padStart(2, '0');
      setRecessTimer(`00:${minsStr}:${secsStr}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addToast = (toast: Omit<ToastMessage, 'id' | 'timestamp'>) => {
    const newToast: ToastMessage = {
      ...toast,
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setToasts((prev) => [newToast, ...prev].slice(0, 5));
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateProfile = (updated: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const topUpWallet = (amount: number) => {
    setProfile((prev) => ({ ...prev, walletBalance: prev.walletBalance + amount }));
    addToast({
      type: 'success',
      title: 'e-Wallet Topped Up!',
      message: `Successfully added $${amount.toFixed(2)} to your CJC QuickBite Wallet.`,
    });
  };

  const toggleStallStatus = (stallId: string) => {
    setStalls((prev) =>
      prev.map((s) => (s.id === stallId ? { ...s, isOpen: !s.isOpen } : s))
    );
  };

  const setStallSurgeDelay = (stallId: string, extraMins: number) => {
    setStalls((prev) =>
      prev.map((s) => (s.id === stallId ? { ...s, surgeDelayMins: Math.max(0, extraMins) } : s))
    );
    addToast({
      type: 'info',
      title: 'Surge Delay Updated',
      message: `Adjusted delay by +${extraMins} mins for current queue management.`,
    });
  };

  // Cart operations
  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      // If same item from same stall with same options exists, update qty
      const existingIndex = prev.findIndex(
        (i) =>
          i.menuItem.id === newItem.menuItem.id &&
          JSON.stringify(i.selectedOptions) === JSON.stringify(newItem.selectedOptions)
      );
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += newItem.quantity;
        copy[existingIndex].totalPrice += newItem.totalPrice;
        return copy;
      }
      return [...prev, newItem];
    });

    addToast({
      type: 'success',
      title: 'Added to Cart',
      message: `${newItem.menuItem.name} (${newItem.quantity}x) added to order.`,
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateCartItemQuantity = (cartItemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity: qty,
            totalPrice: unitPrice * qty,
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  // Place Order
  const placeOrder = (paymentMethod: PaymentMethod): { success: boolean; error?: string; order?: Order } => {
    if (cart.length === 0) {
      return { success: false, error: 'Your cart is empty!' };
    }
    if (!selectedTimeSlot) {
      return { success: false, error: 'Please select a pickup time slot.' };
    }

    // Check slot capacity
    if (selectedTimeSlot.bookedCount >= selectedTimeSlot.maxCapacity) {
      return { success: false, error: 'Selected time slot is full. Please choose another time slot.' };
    }

    // Check payment
    if (paymentMethod === 'wallet' && profile.walletBalance < cartTotal) {
      return {
        success: false,
        error: `Insufficient balance ($${profile.walletBalance.toFixed(2)}). Please top up your CJC Wallet or select PayNow/Cash.`,
      };
    }

    // Deduct wallet if wallet payment
    if (paymentMethod === 'wallet') {
      setProfile((prev) => ({ ...prev, walletBalance: prev.walletBalance - cartTotal }));
    }

    const stallId = cart[0].menuItem.stallId;
    const targetStall = stalls.find((s) => s.id === stallId);
    const stallName = targetStall ? targetStall.name : 'Canteen Stall';

    const newOrderNumber = 1080 + orders.length + 1;
    const orderId = `QB-${newOrderNumber}`;

    // Calculate queue position & ready time
    const activeStallOrders = orders.filter(
      (o) => o.stallId === stallId && (o.status === 'pending' || o.status === 'preparing')
    );
    const queuePosition = activeStallOrders.length + 1;

    const baseMins = (targetStall?.basePrepTimeMins || 5) + (targetStall?.surgeDelayMins || 0);
    const calculatedReadyMins = baseMins + queuePosition * 2;

    const readyTimeObj = new Date(Date.now() + calculatedReadyMins * 60 * 1000);
    const estimatedReadyTime = readyTimeObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: Order = {
      id: orderId,
      orderNumber: newOrderNumber,
      studentName: profile.name,
      studentClass: profile.studentClass,
      stallId,
      stallName,
      items: [...cart],
      totalAmount: cartTotal,
      paymentMethod,
      paymentStatus: 'paid',
      pickupSlot: { ...selectedTimeSlot, bookedCount: selectedTimeSlot.bookedCount + 1 },
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedReadyTime,
      queuePosition,
      qrCodeValue: `CJC-QB-${newOrderNumber}-${stallId}-VERIFIED`,
    };

    // Update slot capacity count
    setTimeSlots((prev) =>
      prev.map((s) => (s.id === selectedTimeSlot.id ? { ...s, bookedCount: s.bookedCount + 1 } : s))
    );

    // Update stall queue count
    setStalls((prev) =>
      prev.map((s) => (s.id === stallId ? { ...s, currentQueueCount: s.currentQueueCount + 1 } : s))
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setFocusedOrderId(orderId);
    setActiveTicketModalOpen(true);

    // Trigger visual confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#059669', '#10B981', '#3B82F6', '#F59E0B'],
      });
    } catch (e) {
      console.log('Confetti effect triggered');
    }

    addToast({
      type: 'success',
      title: 'Order Placed Successfully! 🎉',
      message: `Order #${newOrderNumber} sent to ${stallName}. Est. Ready: ~${calculatedReadyMins} mins.`,
    });

    return { success: true, order: newOrder };
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const updated: Order = {
            ...o,
            status: newStatus,
            updatedAt: new Date().toISOString(),
          };

          // Re-calculate queue position if status changes
          if (newStatus === 'ready') {
            updated.queuePosition = 0;
            // Notify student
            if (o.studentName === profile.name) {
              addToast({
                type: 'success',
                title: `🔔 ORDER READY FOR PICKUP!`,
                message: `Order #${o.orderNumber} at ${o.stallName} is HOT & READY! Show your QR code at counter.`,
              });
            }
          } else if (newStatus === 'collected') {
            // Reduce stall current queue count
            setStalls((stallsPrev) =>
              stallsPrev.map((s) =>
                s.id === o.stallId ? { ...s, currentQueueCount: Math.max(0, s.currentQueueCount - 1) } : s
              )
            );
          }
          return updated;
        }
        return o;
      })
    );
  };

  const simulateIncomingOrder = (stallIdParam?: string) => {
    const targetStallId = stallIdParam || selectedVendorStallId || stalls[0].id;
    const targetStall = stalls.find((s) => s.id === targetStallId) || stalls[0];
    const stallMenu = menuItems.filter((m) => m.stallId === targetStallId);
    const randomMenuItem = stallMenu[Math.floor(Math.random() * stallMenu.length)] || menuItems[0];

    const randomClasses = ['1T02', '1T15', '2T05', '2T18', '2T22', 'Staff'];
    const randomNames = ['Ahmad Syazwan', 'Rachel Tan', 'David Suresh', 'Mei Ling', 'Lucas Heng', 'Samantha Ng'];

    const newOrderNum = 2000 + Math.floor(Math.random() * 8000);
    const orderId = `QB-${newOrderNum}`;

    const newCartItem: CartItem = {
      cartItemId: `sim-${Date.now()}`,
      menuItem: randomMenuItem,
      selectedOptions: [],
      quantity: 1,
      totalPrice: randomMenuItem.price,
    };

    const newSimOrder: Order = {
      id: orderId,
      orderNumber: newOrderNum,
      studentName: randomNames[Math.floor(Math.random() * randomNames.length)],
      studentClass: randomClasses[Math.floor(Math.random() * randomClasses.length)],
      stallId: targetStallId,
      stallName: targetStall.name,
      items: [newCartItem],
      totalAmount: randomMenuItem.price,
      paymentMethod: 'paynow',
      paymentStatus: 'paid',
      pickupSlot: timeSlots[0],
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedReadyTime: new Date(Date.now() + 6 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      queuePosition: targetStall.currentQueueCount + 1,
      qrCodeValue: `CJC-QB-${newOrderNum}-${targetStallId}-VERIFIED`,
    };

    setOrders((prev) => [newSimOrder, ...prev]);
    setStalls((prev) =>
      prev.map((s) => (s.id === targetStallId ? { ...s, currentQueueCount: s.currentQueueCount + 1 } : s))
    );

    addToast({
      type: 'info',
      title: 'New Student Order Arrived!',
      message: `Order #${newOrderNum} (${newSimOrder.studentName}, ${newSimOrder.studentClass}) placed at ${targetStall.name}.`,
    });
  };

  // Get active order for student
  const activeOrder = orders.find((o) => o.id === focusedOrderId) || orders.find((o) => o.studentName === profile.name && (o.status === 'pending' || o.status === 'preparing' || o.status === 'ready')) || null;

  return (
    <AppContext.Provider
      value={{
        viewMode,
        setViewMode,
        selectedVendorStallId,
        setSelectedVendorStallId,

        profile,
        updateProfile,
        topUpWallet,

        stalls,
        menuItems,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        toggleStallStatus,
        setStallSurgeDelay,

        cart,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
        selectedTimeSlot,
        setSelectedTimeSlot,
        cartTotal,

        timeSlots,

        orders,
        activeOrder,
        activeTicketModalOpen,
        setActiveTicketModalOpen,
        focusedOrderId,
        setFocusedOrderId,
        placeOrder,
        updateOrderStatus,
        simulateIncomingOrder,

        toasts,
        dismissToast,
        addToast,

        recessTimer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
