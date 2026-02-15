import { Order, WholesaleInquiry, ContactMessage, SystemUser, Settings, Customer, Product } from '../types';

const STORAGE_KEYS = {
  ORDERS: 'parsa_orders',
  INQUIRIES: 'parsa_inquiries',
  MESSAGES: 'parsa_messages',
  USERS: 'parsa_users',
  SETTINGS: 'parsa_settings',
  PRODUCTS: 'parsa_products',
};

const DEFAULT_SETTINGS: Settings = {
  blacklist: [],
  currency: 'BDT',
  deliveryCharge: 60,
};

const DEFAULT_USERS: SystemUser[] = [
  {
    id: '1',
    name: 'Super Admin',
    username: 'admin',
    role: 'SuperAdmin',
    password: 'admin123',
    active: true,
  },
];

// Generic localStorage helpers
const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving to ${key}:`, error);
  }
};

// Orders
export const getOrders = (): Order[] => {
  return getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
};

export const saveOrder = (order: Order): void => {
  const orders = getOrders();
  const index = orders.findIndex(o => o.id === order.id);
  if (index >= 0) {
    orders[index] = order;
  } else {
    orders.push(order);
  }
  saveToStorage(STORAGE_KEYS.ORDERS, orders);
};

export const deleteOrder = (orderId: string): void => {
  const orders = getOrders().filter(o => o.id !== orderId);
  saveToStorage(STORAGE_KEYS.ORDERS, orders);
};

// Inquiries
export const getInquiries = (): WholesaleInquiry[] => {
  return getFromStorage<WholesaleInquiry[]>(STORAGE_KEYS.INQUIRIES, []);
};

export const saveInquiry = (inquiry: WholesaleInquiry): void => {
  const inquiries = getInquiries();
  const index = inquiries.findIndex(i => i.id === inquiry.id);
  if (index >= 0) {
    inquiries[index] = inquiry;
  } else {
    inquiries.push(inquiry);
  }
  saveToStorage(STORAGE_KEYS.INQUIRIES, inquiries);
};

// Messages
export const getMessages = (): ContactMessage[] => {
  return getFromStorage<ContactMessage[]>(STORAGE_KEYS.MESSAGES, []);
};

export const saveMessage = (message: ContactMessage): void => {
  const messages = getMessages();
  const index = messages.findIndex(m => m.id === message.id);
  if (index >= 0) {
    messages[index] = message;
  } else {
    messages.push(message);
  }
  saveToStorage(STORAGE_KEYS.MESSAGES, messages);
};

// Users
export const getUsers = (): SystemUser[] => {
  return getFromStorage<SystemUser[]>(STORAGE_KEYS.USERS, DEFAULT_USERS);
};

export const saveUser = (user: SystemUser): void => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index >= 0) {
    users[index] = user;
  } else {
    users.push(user);
  }
  saveToStorage(STORAGE_KEYS.USERS, users);
};

export const authenticateUser = (username: string, password: string): SystemUser | null => {
  const users = getUsers();
  const user = users.find(
    u => u.username === username && u.password === password && u.active
  );
  return user || null;
};

// Settings
export const getSettings = (): Settings => {
  return getFromStorage<Settings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
};

export const saveSettings = (settings: Settings): void => {
  saveToStorage(STORAGE_KEYS.SETTINGS, settings);
};

// Products (could be expanded to API calls)
export const getProducts = (): Product[] => {
  return getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
};

// Utility functions
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateRiskScore = (customer: Customer): number => {
  let score = 0;

  // Blacklist check
  const settings = getSettings();
  if (settings.blacklist.includes(customer.phone)) {
    score += 50;
  }

  // Address pattern check
  if (customer.address.length < 10) {
    score += 20;
  }

  // City check
  if (customer.city === 'Other') {
    score += 10;
  }

  return Math.min(score, 100);
};

export const getRiskLevel = (score: number): 'low' | 'medium' | 'high' => {
  if (score < 30) return 'low';
  if (score < 60) return 'medium';
  return 'high';
};

// Analytics
export const getAnalytics = () => {
  const orders = getOrders();
  const inquiries = getInquiries();
  const messages = getMessages();

  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.amount, 0);

  const ordersByStatus = {
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  const recentOrders = orders
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 10);

  const totalOrders = orders.length;
  const totalInquiries = inquiries.length;
  const unreadMessages = messages.filter(m => m.status === 'unread').length;

  // Orders by city
  const ordersByCity: Record<string, number> = {};
  orders.forEach(o => {
    ordersByCity[o.customer.city] = (ordersByCity[o.customer.city] || 0) + 1;
  });

  // Daily orders for last 7 days
  const dailyOrders: Record<string, number> = {};
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    dailyOrders[dateStr] = 0;
  }
  orders.forEach(o => {
    const dateStr = new Date(o.timestamp).toISOString().split('T')[0];
    if (dailyOrders.hasOwnProperty(dateStr)) {
      dailyOrders[dateStr]++;
    }
  });

  return {
    totalRevenue,
    totalOrders,
    totalInquiries,
    unreadMessages,
    ordersByStatus,
    recentOrders,
    ordersByCity,
    dailyOrders: Object.entries(dailyOrders).map(([date, count]) => ({ date, count })),
  };
};

// Initialize default data
export const initializeData = (): void => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    saveToStorage(STORAGE_KEYS.USERS, DEFAULT_USERS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    saveToStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  }
};
