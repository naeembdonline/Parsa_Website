
import React, { useState, useEffect, useCallback } from 'react';
import { View, Order, Settings, Product, User, WholesaleInquiry, ContactMessage, SystemUser, UserRole } from './types';
import { dataService } from './services/dataService';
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

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<WholesaleInquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentSystemUser, setCurrentSystemUser] = useState<SystemUser | null>(null);
  const [settings, setSettings] = useState<Settings>(dataService.getSettings());
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setOrders(dataService.getOrders().length === 0 ? dataService.generateSampleData() : dataService.getOrders());
    setProducts(dataService.getProducts());
    setInquiries(dataService.getInquiries());
    setMessages(dataService.getMessages());
    
    // Initial System Users (Admin Role Setup)
    const initialSystemUsers: SystemUser[] = [
      { id: '1', name: 'Original Owner', username: 'superadmin', role: 'SuperAdmin', active: true },
      { id: '2', name: 'Operation Manager', username: 'operation', role: 'Operation', active: true }
    ];
    setSystemUsers(initialSystemUsers);
    
    const savedUser = localStorage.getItem('parsa_current_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const handleAdminLogin = (username: string) => {
    const user = systemUsers.find(u => u.username === username);
    if (user) {
      setCurrentSystemUser(user);
      setCurrentView('dashboard');
      showToast(`Welcome back, ${user.name} (${user.role})`);
    } else {
      showToast("Invalid credentials for admin portal", "error");
    }
  };

  const isPublicView = ['home', 'shop', 'product-detail', 'track-order', 'wholesale', 'contact', 'login', 'admin-login'].includes(currentView);

  // Added useEffect to handle redirection if an admin view is accessed without a valid system user session
  useEffect(() => {
    if (!isPublicView && !currentSystemUser) {
      setCurrentView('admin-login');
    }
  }, [isPublicView, currentSystemUser]);

  const renderPublicView = () => {
    switch (currentView) {
      case 'home':
        return <LandingPage onNavigate={setCurrentView} onViewProduct={p => { setSelectedProduct(p); setCurrentView('product-detail'); }} />;
      case 'shop':
        return <AllProductsView products={products} onViewProduct={p => { setSelectedProduct(p); setCurrentView('product-detail'); }} />;
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetailView product={selectedProduct} existingOrders={orders} onBack={() => setCurrentView('shop')} onOrderSuccess={(o) => {
            const updated = [o, ...orders]; setOrders(updated); dataService.saveOrders(updated);
            setCurrentUser({ phone: o.customer.phone, name: o.customer.name, createdAt: Date.now() });
            showToast("অর্ডার সফল হয়েছে। ইনশাআল্লাহ শীঘ্রই কল করা হবে।");
            setCurrentView('home');
          }} />
        ) : null;
      case 'track-order': return <TrackOrderView orders={orders} />;
      case 'wholesale': return <WholesaleView products={products} onSubmit={(d) => {
        const updated = [{ id: `WS-${Date.now()}`, timestamp: Date.now(), status: 'new', ...d } as WholesaleInquiry, ...inquiries];
        setInquiries(updated); dataService.saveInquiries(updated);
        showToast("ইনকোয়ারি গৃহীত হয়েছে। ধন্যবাদ।");
      }} />;
      case 'contact': return <ContactView onSubmit={(d) => {
        const updated = [{ id: `MSG-${Date.now()}`, timestamp: Date.now(), status: 'unread', ...d } as ContactMessage, ...messages];
        setMessages(updated); dataService.saveMessages(updated);
        showToast("মেসেজটি সফলভাবে পাঠানো হয়েছে।");
      }} />;
      case 'login':
        return (
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-md w-full glass p-12 rounded-[3.5rem] text-center">
              <h2 className="text-3xl font-serif font-bold text-white mb-10">Sign In</h2>
              <input type="tel" placeholder="Mobile Number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center text-xl mb-4 font-mono text-white" />
              <button onClick={() => showToast("OTP sent to your phone")} className="w-full py-5 rounded-2xl gold-gradient text-black font-black uppercase tracking-widest">Request OTP</button>
              <button onClick={() => setCurrentView('admin-login')} className="mt-8 text-gray-600 text-[10px] uppercase font-bold tracking-widest hover:text-gold">Staff Access Link</button>
            </div>
          </div>
        );
      case 'admin-login':
        return (
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-md w-full glass p-12 rounded-[3.5rem] border-gold/20 text-center">
              <span className="gold-text-gradient uppercase tracking-widest text-[10px] font-black mb-6 block">Internal Portal</span>
              <h2 className="text-2xl font-serif font-bold text-white mb-10">Admin Auth</h2>
              <input 
                type="text" 
                placeholder="Username (Try: superadmin)" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center text-lg mb-4 text-white outline-none focus:border-gold"
                onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin((e.target as HTMLInputElement).value)}
              />
              <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Press Enter to continue</p>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className={`flex min-h-screen bg-[#050505] overflow-hidden selection:bg-gold selection:text-black ${isPublicView ? 'flex-col' : ''}`}>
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
            <Header currentView={currentView} onNavigate={setCurrentView} currentUser={currentUser} onLogout={() => { setCurrentUser(null); localStorage.removeItem('parsa_current_user'); }} />
            <div className="flex-1">{renderPublicView()}</div>
            <Footer onNavigate={setCurrentView} />
          </div>
        ) : (
          <div className="max-w-[1400px] mx-auto p-6 md:p-10">
            {currentSystemUser ? (
              <>
                {currentView === 'dashboard' && <DashboardView orders={orders} onNavigate={setCurrentView} onUpdateStatus={(id, s) => { const updated = orders.map(o => o.id === id ? {...o, status: s} : o); setOrders(updated); dataService.saveOrders(updated); }} />}
                {currentView === 'orders' && <OrderTableView orders={orders} onUpdateStatus={(id, s) => { const updated = orders.map(o => o.id === id ? {...o, status: s} : o); setOrders(updated); dataService.saveOrders(updated); }} onDelete={id => { const updated = orders.filter(o => o.id !== id); setOrders(updated); dataService.saveOrders(updated); }} />}
                {/* Fixed incorrect state update function call: setOrders -> setInquiries */}
                {currentView === 'inquiries' && <InquiriesView inquiries={inquiries} onUpdateStatus={(id, s) => { const updated = inquiries.map(i => i.id === id ? {...i, status: s} : i); setInquiries(updated); dataService.saveInquiries(updated); }} />}
                {currentView === 'messages' && <MessagesView messages={messages} onDelete={id => { const updated = messages.filter(m => m.id !== id); setMessages(updated); dataService.saveMessages(updated); }} />}
                {currentView === 'users' && <UsersView currentUser={currentSystemUser} users={systemUsers} onAddUser={(u) => setSystemUsers([...systemUsers, { id: `${Date.now()}`, active: true, ...u } as SystemUser])} onDeleteUser={(id) => setSystemUsers(systemUsers.filter(u => u.id !== id))} onUpdateUser={(id, up) => setSystemUsers(systemUsers.map(u => u.id === id ? {...u, ...up} : u))} />}
                {currentView === 'form' && <OrderFormView existingOrders={orders} onSuccess={(o) => { const updated = [o, ...orders]; setOrders(updated); dataService.saveOrders(updated); showToast("অর্ডার ম্যানুয়ালি এন্ট্রি করা হয়েছে।"); setCurrentView('orders'); }} />}
                {currentView === 'analytics' && <AnalyticsView orders={orders} />}
                {currentView === 'settings' && <SettingsView settings={settings} products={products} onUpdateSettings={setSettings} onUpdateProducts={(p) => { setProducts(p); dataService.saveProducts(p); }} />}
              </>
            ) : null}
          </div>
        )}
      </main>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default App;
