import React, { useState } from 'react';
import { saveInquiry, generateId } from '../services/dataService';
import { COLORS } from '../constants';

export const WholesaleView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    quantity: '',
    product: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address || !formData.quantity || !formData.product) {
      alert('অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন');
      return;
    }

    setLoading(true);

    const inquiry = {
      id: generateId(),
      timestamp: Date.now(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email || undefined,
      address: formData.address,
      quantity: parseInt(formData.quantity),
      product: formData.product,
      status: 'new' as const,
    };

    saveInquiry(inquiry);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      quantity: '',
      product: '',
      message: '',
    });

    setLoading(false);
    setSubmitted(true);

    // Reset submitted status after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">পাইকারি অর্ডার</h1>
          <p className="text-gray">ব্যবসায়িক প্রয়োজনে পাইকারি মূল্যে অর্ডার করুন</p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="bg-success/20 border border-success rounded-lg p-4 mb-8 text-center animate-fadeIn">
            <p className="text-success">আপনার অনুরোধ জমা হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।</p>
          </div>
        )}

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info Section */}
          <div className="md:col-span-2">
            <div className="bg-surface rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4 text-gold">পাইকারি সুবিধা</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gold mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray">বিশেষ পাইকারি মূল্য</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gold mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray">দ্রুত ডেলিভারি</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gold mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray">ক্যাশ অন ডেলিভারি</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gold mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray">সারাদেশে ডেলিভারি</span>
                </li>
              </ul>

              <div className="mt-6 p-4 bg-background rounded-lg">
                <h4 className="font-semibold mb-2 text-sm">যোগাযোগ</h4>
                <p className="text-sm text-gray">ফোন: +880 1XXX-XXXXXX</p>
                <p className="text-sm text-gray">ইমেইল: wholesale@parsa.life</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-6 border border-border">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    required
                  />
                </div>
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
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  ঠিকানা *
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    পণ্য *
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    required
                  >
                    <option value="">পণ্য নির্বাচন করুন</option>
                    <option value="PARSA SQ-600">PARSA SQ-600 Smart Speaker</option>
                    <option value="Premium Oud Essence">Premium Oud Essence</option>
                    <option value="Portable Car Bukhoor">Portable Car Bukhoor</option>
                    <option value="Mixed Products">মিক্সড পণ্য</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    পরিমাণ *
                  </label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    min="5"
                    placeholder="মিনিমাম ৫"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  বার্তা (ঐচ্ছিক)
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold resize-none"
                  placeholder="আপনার কোনো প্রশ্ন থাকলে লিখুন..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-lg font-semibold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
              >
                {loading ? 'জমা হচ্ছে...' : 'অনুরোধ জমা দিন'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
