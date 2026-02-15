import React, { useState, useEffect, useCallback } from 'react';
import { View, Order, SystemUser } from './types';
import { getOrders, authenticateUser, initializeData } from './services/dataService';
import { IslamicPattern, PRODUCTS } from './constants';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import OrderTableView from './components/OrderTableView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import LandingPage from './components/LandingPage';
import ProductDetailView from './components/ProductDetailView';
import TrackOrderView from './components/TrackOrderView';
import WholesaleView from './components/WholesaleView';
import ContactView from './components/ContactView';
import AllProductsView from './components/AllProductsView';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import OrderFormView from './components/OrderFormView';
import InquiriesView from './components/InquiriesView';
import MessagesView from './components/MessagesView';
import UsersView from './components/UsersView';
import { ToastContainer } from './components/Toast';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error';
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [currentSystemUser, setCurrentSystemUser] = useState<SystemUser | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orderCompleteId, setOrderCompleteId] = useState<string | null>(null);

  useEffect(() => {
    initializeData();
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleAdminLogin = (username: string, password: string) => {
    const user = authenticateUser(username, password);
    if (user) {
      setCurrentSystemUser(user);
      setCurrentView('dashboard');
      showToast(`স্বাগতম, ${user.name} (${user.role})`);
    } else {
      showToast('ভুল ইউজারনেম বা পাসওয়ার্ড', 'error');
    }
  };

  const handleBuyNow = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('form');
  };

  const handleViewDetail = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product-detail');
  };

  const handleOrderComplete = (orderId: string) => {
    setOrderCompleteId(orderId);
    showToast('অর্ডার সফল হয়েছে। ইনশাআল্লাহ শীঘ্রই কল করা হবে।');
    setCurrentView('track-order');
  };

  const isPublicView = ['home', 'shop', 'product-detail', 'track-order', 'wholesale', 'contact', 'login', 'admin-login', 'form'].includes(currentView);

  // Redirect to admin login if accessing admin views without authentication
  useEffect(() => {
    if (!isPublicView && !currentSystemUser) {
      setCurrentView('admin-login');
    }
  }, [isPublicView, currentSystemUser]);

  const renderPublicView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <LandingPage onBuyNow={handleBuyNow} onViewChange={setCurrentView} />
            <Footer />
          </>
        );
      case 'shop':
        return (
          <>
            <AllProductsView onBuyNow={handleBuyNow} onViewDetail={handleViewDetail} />
            <Footer />
          </>
        );
      case 'product-detail':
        return selectedProductId ? (
          <ProductDetailView
            productId={selectedProductId}
            onBuyNow={handleBuyNow}
            onBack={() => setCurrentView('shop')}
          />
        ) : null;
      case 'track-order':
        return <TrackOrderView />;
      case 'wholesale':
        return (
          <>
            <WholesaleView />
            <Footer />
          </>
        );
      case 'contact':
        return (
          <>
            <ContactView />
            <Footer />
          </>
        );
      case 'form':
        return (
          <OrderFormView
            productId={selectedProductId || undefined}
            onOrderComplete={handleOrderComplete}
            onCancel={() => setCurrentView('shop')}
          />
        );
      case 'login':
        return (
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-md w-full glass p-12 rounded-3xl text-center">
              <h2 className="text-3xl font-bold text-white mb-10">সাইন ইন করুন</h2>
              <input
                type="tel"
                placeholder="মোবাইল নম্বর"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center text-xl mb-4 font-mono text-white"
              />
              <button
                onClick={() => showToast('আপনার ফোনে OTP পাঠানো হয়েছে')}
                className="w-full py-5 rounded-2xl gold-gradient text-black font-bold uppercase tracking-wider"
              >
                OTP চান
              </button>
              <button
                onClick={() => setCurrentView('admin-login')}
                className="mt-8 text-gray-500 text-xs uppercase font-bold tracking-wider hover:text-gold"
              >
                স্টাফ এন্ট্রি
              </button>
            </div>
          </div>
        );
      case 'admin-login':
        return (
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-md w-full glass p-12 rounded-3xl border-gold/20 text-center">
              <span className="gold-text-gradient uppercase tracking-wider text-xs font-bold mb-6 block">
                অ্যাডমিন প্যানেল
              </span>
              <h2 className="text-2xl font-bold text-white mb-10">লগইন করুন</h2>
              <input
                type="text"
                placeholder="ইউজারনেম (admin)"
                id="admin-username"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center text-lg mb-4 text-white outline-none focus:border-gold"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const username = (e.target as HTMLInputElement).value;
                    handleAdminLogin(username, 'admin123');
                  }
                }}
              />
              <input
                type="password"
                placeholder="পাসওয়ার্ড (admin123)"
                id="admin-password"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center text-lg mb-4 text-white outline-none focus:border-gold"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const password = (e.target as HTMLInputElement).value;
                    const usernameInput = document.getElementById('admin-username') as HTMLInputElement;
                    handleAdminLogin(usernameInput?.value || 'admin', password);
                  }
                }}
              />
              <p className="text-gray-500 text-xs uppercase font-bold tracking-wider">
                ডিফল্ট: admin / admin123
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`flex min-h-screen bg-[#050505] overflow-hidden ${isPublicView ? 'flex-col' : ''}`}>
      {!isPublicView && currentSystemUser && (
        <Sidebar
          currentView={currentView}
          onNavigate={setCurrentView}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      )}

      <main className={`flex-1 overflow-y-auto relative ${!isPublicView ? 'pt-16 md:pt-0' : ''}`}>
        {!isPublicView && <IslamicPattern opacity={0.02} />}
        {isPublicView ? (
          <div className="flex flex-col min-h-screen">
            {currentView !== 'login' && currentView !== 'admin-login' && currentView !== 'form' && (
              <Header currentView={currentView} onViewChange={setCurrentView} />
            )}
            <div className="flex-1">{renderPublicView()}</div>
          </div>
        ) : (
          <div className="max-w-[1400px] mx-auto p-6 md:p-10">
            {currentSystemUser ? (
              <>
                {currentView === 'dashboard' && <DashboardView />}
                {currentView === 'orders' && <OrderTableView />}
                {currentView === 'inquiries' && <InquiriesView />}
                {currentView === 'messages' && <MessagesView />}
                {currentView === 'users' && <UsersView />}
                {currentView === 'analytics' && <AnalyticsView />}
                {currentView === 'settings' && <SettingsView />}
              </>
            ) : null}
          </div>
        )}
      </main>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default App;
