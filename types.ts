export type RiskLevel = 'low' | 'medium' | 'high';
export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled';
export type City = 'Dhaka' | 'Chittagong' | 'Sylhet' | 'Other';
export type PaymentMethod = 'COD' | 'bKash Advance';
export type UserRole = 'SuperAdmin' | 'Admin' | 'Manager' | 'Operation';

export interface Customer {
  name: string;
  phone: string;
  email?: string;
  city: City;
  address: string;
}

export interface User {
  phone: string;
  name: string;
  email?: string;
  createdAt: number;
}

export interface SystemUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  password?: string;
  active: boolean;
}

export interface Order {
  id: string;
  timestamp: number;
  customer: Customer;
  product: string;
  productImage?: string;
  quantity?: number;
  addons: string[];
  amount: number;
  payment: PaymentMethod;
  status: OrderStatus;
  riskScore: number;
  riskLevel: RiskLevel;
  notes: string;
  calledAt?: number | null;
  confirmedAt?: number | null;
  deliveredAt?: number | null;
}

export interface WholesaleInquiry {
  id: string;
  timestamp: number;
  name: string;
  phone: string;
  email?: string;
  address: string;
  quantity: number;
  product: string;
  status: 'new' | 'contacted' | 'closed';
}

export interface ContactMessage {
  id: string;
  timestamp: number;
  name: string;
  phone: string;
  address: string;
  message: string;
  status: 'unread' | 'read';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  image: string;
  stock: number;
  category: string;
}

export interface Settings {
  blacklist: string[];
  currency: string;
  deliveryCharge: number;
}

export type View = 'home' | 'shop' | 'product-detail' | 'track-order' | 'wholesale' | 'contact' | 'login' | 'admin-login' | 'dashboard' | 'orders' | 'inquiries' | 'messages' | 'users' | 'analytics' | 'settings' | 'form';
