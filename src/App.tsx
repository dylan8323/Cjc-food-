import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { StudentDashboard } from './components/StudentView/StudentDashboard';
import { VendorDashboard } from './components/VendorView/VendorDashboard';
import { CanteenAnalytics } from './components/AnalyticsView/CanteenAnalytics';
import { CartDrawer } from './components/StudentView/CartDrawer';
import { OrderHistoryModal } from './components/StudentView/OrderHistoryModal';
import { LiveOrderTicketModal } from './components/StudentView/LiveOrderTicketModal';
import { NotificationToastContainer } from './components/NotificationToast';

function AppContent() {
  const { viewMode } = useApp();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1A1A1A] font-sans selection:bg-black selection:text-white flex flex-col justify-between antialiased">
      <div>
        <Header
          onOpenCart={() => setCartDrawerOpen(true)}
          onOpenHistory={() => setHistoryModalOpen(true)}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          {viewMode === 'student' && <StudentDashboard />}
          {viewMode === 'vendor' && <VendorDashboard />}
          {viewMode === 'analytics' && <CanteenAnalytics />}
        </main>
      </div>

      {/* Persistent Footer */}
      <footer className="border-t border-[#EDEDED] bg-white py-8 text-center text-xs text-[#A1A1A1]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1A1A1A] tracking-wider uppercase text-[11px]">QuickBite</span>
            <span>— Catholic Junior College Canteen Pre-Order System</span>
          </div>
          <p className="text-[10px] text-[#A1A1A1] font-mono uppercase tracking-widest">
            Queue Optimization Target &lt; 8.0 MINS
          </p>
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
      <OrderHistoryModal isOpen={historyModalOpen} onClose={() => setHistoryModalOpen(false)} />
      <LiveOrderTicketModal />
      <NotificationToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
