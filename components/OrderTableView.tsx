import React, { useEffect, useState } from 'react';
import { getOrders, saveOrder } from '../services/dataService';
import type { Order, OrderStatus } from '../types';
import { COLORS } from '../constants';

export const OrderTableView: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const allOrders = getOrders();
    setOrders(allOrders.sort((a, b) => b.timestamp - a.timestamp));
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.phone.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      const updatedOrder = { ...order, status };
      saveOrder(updatedOrder);
      loadOrders();
    }
  };

  const deleteOrder = (orderId: string) => {
    if (confirm('আপনি কি এই অর্ডার মুছে ফেলতে চান?')) {
      const updatedOrders = orders.filter(o => o.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem('parsa_orders', JSON.stringify(updatedOrders));
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-warning/20 text-warning';
      case 'confirmed': return 'bg-gold/20 text-gold';
      case 'delivered': return 'bg-success/20 text-success';
      case 'cancelled': return 'bg-danger/20 text-danger';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-danger';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Manage Orders</h1>
          <p className="text-gray">মোট {orders.length}টি অর্ডার</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="অর্ডার ID, নাম, ফোন দিয়ে খুঁজুন..."
            className="w-full px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-gold"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'pending', 'confirmed', 'delivered', 'cancelled'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === status
                  ? 'bg-gold text-background'
                  : 'bg-surface text-gray hover:text-white'
              }`}
              style={filter === status ? { backgroundColor: COLORS.gold } : {}}
            >
              {status === 'all' ? 'সব' :
               status === 'pending' ? 'পেন্ডিং' :
               status === 'confirmed' ? 'কনফার্ম' :
               status === 'delivered' ? 'ডেলিভারড' : 'বাতিল'}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        {filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-background">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">অর্ডার ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">গ্রাহক</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">পণ্য</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">টাকা</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">রিস্ক</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">স্ট্যাটাস</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray uppercase">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5">
                    <td className="px-4 py-3">
                      <div className="text-sm font-mono text-gold">{order.id.slice(-8)}</div>
                      <div className="text-xs text-gray">
                        {new Date(order.timestamp).toLocaleDateString('bn-BD')}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium">{order.customer.name}</div>
                      <div className="text-xs text-gray">{order.customer.phone}</div>
                      <div className="text-xs text-gray">{order.customer.city}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm">{order.product}</div>
                      {order.quantity > 1 && (
                        <div className="text-xs text-gray">x{order.quantity}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-semibold">৳{order.amount.toLocaleString()}</div>
                      <div className="text-xs text-gray">{order.payment}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className={`text-xs font-medium ${getRiskColor(order.riskLevel)}`}>
                        {order.riskLevel.toUpperCase()}
                      </div>
                      <div className="text-xs text-gray">{order.riskScore}%</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`px-2 py-1 rounded text-xs font-medium border-0 cursor-pointer ${getStatusColor(order.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => window.open(`tel:${order.customer.phone}`)}
                          className="p-1.5 bg-success/20 text-success rounded hover:bg-success/30"
                          title="Call"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => deleteOrder(order.id)}
                          className="p-1.5 bg-danger/20 text-danger rounded hover:bg-danger/30"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-gray">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p>কোন অর্ডার পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};
