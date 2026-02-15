import React, { useState } from 'react';
import { getOrders } from '../services/dataService';
import { COLORS } from '../constants';

export const TrackOrderView: React.FC = () => {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!orderId.trim()) {
      setError('অর্ডার আইডি দিন');
      return;
    }

    const orders = getOrders();
    const foundOrder = orders.find(o => o.id === orderId || o.id.endsWith(orderId));

    if (foundOrder) {
      setOrder(foundOrder);
      setError('');
    } else {
      setOrder(null);
      setError('অর্ডার পাওয়া যায়নি। আবার চেষ্টা করুন।');
    }
    setSearched(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-warning';
      case 'confirmed': return 'bg-gold';
      case 'delivered': return 'bg-success';
      case 'cancelled': return 'bg-danger';
      default: return 'bg-gray';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'পেন্ডিং';
      case 'confirmed': return 'কনফার্ম';
      case 'delivered': return 'ডেলিভারড';
      case 'cancelled': return 'বাতিল';
      default: return status;
    }
  };

  const steps = [
    { key: 'pending', label: 'অর্ডার পেন্ডিং', icon: '📝' },
    { key: 'confirmed', label: 'কনফার্ম', icon: '✓' },
    { key: 'delivered', label: 'ডেলিভারড', icon: '📦' },
  ];

  const getCurrentStep = () => {
    if (!order) return -1;
    if (order.status === 'cancelled') return -1;
    if (order.status === 'delivered') return 2;
    if (order.status === 'confirmed') return 1;
    return 0;
  };

  const currentStep = getCurrentStep();

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">অর্ডার ট্র্যাক করুন</h1>
          <p className="text-gray">আপনার অর্ডার আইডি দিয়ে অর্ডারের স্ট্যাটাস দেখুন</p>
        </div>

        {/* Search Box */}
        <div className="bg-surface rounded-xl p-6 border border-border mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="অর্ডার আইডি লিখুন..."
              className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold text-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
            >
              খুঁজুন
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && searched && !order && (
          <div className="bg-danger/10 border border-danger rounded-lg p-4 mb-8 text-center">
            <p className="text-danger">{error}</p>
          </div>
        )}

        {/* Order Details */}
        {order && (
          <div className="animate-fadeIn">
            {/* Status Badge */}
            <div className="flex items-center justify-center mb-8">
              <div className={`${getStatusColor(order.status)} text-background px-6 py-2 rounded-full font-semibold`}>
                {getStatusText(order.status)}
              </div>
            </div>

            {/* Progress Bar */}
            {order.status !== 'cancelled' && (
              <div className="bg-surface rounded-xl p-6 border border-border mb-8">
                <div className="relative">
                  {/* Line */}
                  <div className="absolute top-5 left-0 right-0 h-1 bg-border">
                    <div
                      className="h-full bg-gold transition-all duration-500"
                      style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    />
                  </div>

                  {/* Steps */}
                  <div className="relative flex justify-between">
                    {steps.map((step, idx) => (
                      <div key={step.key} className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${
                            idx <= currentStep ? 'bg-gold text-background' : 'bg-border text-gray'
                          }`}
                        >
                          {step.icon}
                        </div>
                        <span className={`text-xs mt-2 ${idx <= currentStep ? 'text-white' : 'text-gray'}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Order Info */}
            <div className="bg-surface rounded-xl border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-semibold mb-4">অর্ডার তথ্য</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray">অর্ডার আইডি:</span>
                    <p className="font-mono text-gold">{order.id}</p>
                  </div>
                  <div>
                    <span className="text-gray">অর্ডারের তারিখ:</span>
                    <p>{new Date(order.timestamp).toLocaleDateString('bn-BD')}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-semibold mb-4">পণ্য</h3>
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-background rounded-lg overflow-hidden">
                    <img
                      src={order.productImage || '/placeholder.jpg'}
                      alt="Product"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{order.product}</p>
                    <p className="text-gray text-sm">{order.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold">৳{order.amount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">ডেলিভারি তথ্য</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="text-gray w-24">নাম:</span>
                    <span>{order.customer.name}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray w-24">ফোন:</span>
                    <span>{order.customer.phone}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray w-24">ঠিকানা:</span>
                    <span>{order.customer.address}, {order.customer.city}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray w-24">পেমেন্ট:</span>
                    <span>{order.payment}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Text */}
            <div className="mt-6 text-center text-sm text-gray">
              যেকোনো প্রশ্নের জন্য আমাদের কল করুন: <span className="text-gold">+880 1XXX-XXXXXX</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
