import React, { useState } from 'react';
import { PRODUCTS, CITIES, COLORS } from '../constants';
import { saveOrder, generateId, calculateRiskScore, getRiskLevel } from '../services/dataService';
import type { Product, PaymentMethod, City } from '../types';

interface OrderFormViewProps {
  productId?: string;
  onOrderComplete: (orderId: string) => void;
  onCancel: () => void;
}

export const OrderFormView: React.FC<OrderFormViewProps> = ({ productId, onOrderComplete, onCancel }) => {
  const product = productId ? PRODUCTS.find(p => p.id === productId) : null;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Dhaka' as City,
    address: '',
    payment: 'COD' as PaymentMethod,
    notes: '',
    quantity: 1,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      alert('অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন');
      return;
    }

    if (!product) {
      alert('পণ্য নির্বাচন করুন');
      return;
    }

    setLoading(true);

    const customer = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email || undefined,
      city: formData.city,
      address: formData.address,
    };

    const riskScore = calculateRiskScore(customer);

    const order = {
      id: generateId(),
      timestamp: Date.now(),
      customer,
      product: product.name,
      productImage: product.image,
      quantity: formData.quantity,
      addons: formData.notes ? [formData.notes] : [],
      amount: product.price * formData.quantity,
      payment: formData.payment,
      status: 'pending' as const,
      riskScore,
      riskLevel: getRiskLevel(riskScore),
      notes: formData.notes,
    };

    saveOrder(order);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setLoading(false);
    onOrderComplete(order.id);
  };

  const totalAmount = product ? product.price * formData.quantity : 0;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">অর্ডার করুন</h1>
          <p className="text-gray">নিচের ফর্মটি পূরণ করে অর্ডার কনফার্ম করুন</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Product Summary */}
          <div className="md:col-span-1">
            <div className="bg-surface rounded-xl p-4 border border-border sticky top-20">
              {product ? (
                <>
                  <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-background">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <div className="text-sm text-gray mb-4">
                    ইউনিট মূল্য:{' '}
                    <span className="text-gold font-semibold">৳{product.price.toLocaleString()}</span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>পরিমাণ:</span>
                      <span>{formData.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>সাবটোটাল:</span>
                      <span>৳{(product.price * formData.quantity).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ডেলিভারি:</span>
                      <span>৳{formData.city === 'Dhaka' ? 60 : 120}</span>
                    </div>
                    <hr className="border-border" />
                    <div className="flex justify-between font-bold text-lg">
                      <span>মোট:</span>
                      <span className="text-gold">
                        ৳{(totalAmount + (formData.city === 'Dhaka' ? 60 : 120)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-gray text-center">কোন পণ্য নির্বাচন করা হয়নি</p>
              )}
            </div>
          </div>

          {/* Order Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-6 border border-border">
              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    placeholder="পূর্ণ নাম লিখুন"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ফোন নম্বর *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ইমেইল (ঐচ্ছিক)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    শহর *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value as City })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    required
                  >
                    {CITIES.map(city => (
                      <option key={city} value={city}>
                        {city === 'Dhaka' ? 'ঢাকা' : city === 'Chittagong' ? 'চট্টগ্রাম' : city === 'Sylhet' ? 'সিলেট' : 'অন্যান্য'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    সম্পূর্ণ ঠিকানা *
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={3}
                    placeholder="বাসা নং, রোড নং, এলাকা, থানা, জেলা"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold resize-none"
                    required
                  />
                </div>

                {/* Quantity */}
                {product && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      পরিমাণ
                    </label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                        className="w-10 h-10 bg-background border border-border rounded-lg hover:border-gold transition-colors"
                      >
                        -
                      </button>
                      <span className="text-xl font-semibold w-12 text-center">{formData.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.min(product.stock, formData.quantity + 1) })}
                        className="w-10 h-10 bg-background border border-border rounded-lg hover:border-gold transition-colors"
                        disabled={formData.quantity >= product.stock}
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    পেমেন্ট পদ্ধতি *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['COD', 'bKash Advance'] as PaymentMethod[]).map(method => (
                      <label
                        key={method}
                        className={`flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-all ${
                          formData.payment === method
                            ? 'border-gold bg-gold/10'
                            : 'border-border hover:border-gold/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method}
                          checked={formData.payment === method}
                          onChange={(e) => setFormData({ ...formData, payment: e.target.value as PaymentMethod })}
                          className="sr-only"
                        />
                        <span className="font-medium">{method === 'COD' ? 'ক্যাশ অন ডেলিভারি' : 'বিকাশ অগ্রিম'}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    অতিরিক্ত নোট (ঐচ্ছিক)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={2}
                    placeholder="বিশেষ কোনো নির্দেশনা থাকলে লিখুন..."
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold resize-none"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
                >
                  {loading ? 'প্রসেস হচ্ছে...' : 'অর্ডার কনফার্ম করুন'}
                </button>
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-4 rounded-xl font-semibold border border-gold text-gold hover:bg-gold/10 transition-all"
                >
                  বাতিল
                </button>
              </div>

              <p className="mt-4 text-xs text-gray text-center">
                অর্ডার করার মাধ্যমে আপনি আমাদের শর্তাবলী মেনে নিচ্ছেন
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
