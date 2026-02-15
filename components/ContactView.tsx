import React, { useState } from 'react';
import { saveMessage, generateId } from '../services/dataService';
import { COLORS } from '../constants';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address || !formData.message) {
      alert('অনুগ্রহ করে সব তথ্য পূরণ করুন');
      return;
    }

    setLoading(true);

    const message = {
      id: generateId(),
      timestamp: Date.now(),
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      message: formData.message,
      status: 'unread' as const,
    };

    saveMessage(message);

    // Reset form
    setFormData({
      name: '',
      phone: '',
      address: '',
      message: '',
    });

    setLoading(false);
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">যোগাযোগ করুন</h1>
          <p className="text-gray">যেকোনো প্রশ্ন বা সাহায্যের জন্য আমাদের সাথে যোগাযোগ করুন</p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="bg-success/20 border border-success rounded-lg p-4 mb-8 text-center animate-fadeIn">
            <p className="text-success">আপনার বার্তা পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div>
            <div className="bg-surface rounded-xl p-6 border border-border mb-6">
              <h3 className="text-lg font-semibold mb-6 text-gold">যোগাযোগের তথ্য</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">ফোন</h4>
                    <p className="text-gray">+880 1XXX-XXXXXX</p>
                    <p className="text-sm text-gray">শনি-শুক্র: ৯টা - ৯টা</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">ইমেইল</h4>
                    <p className="text-gray">info@parsa.life</p>
                    <p className="text-sm text-gray">support@parsa.life</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">ঠিকানা</h4>
                    <p className="text-gray">ঢাকা, বাংলাদেশ</p>
                    <p className="text-sm text-gray">সারাদেশে হোম ডেলিভারি</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-surface rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4">সোশ্যাল মিডিয়া</h3>
              <div className="flex gap-4">
                {[
                  { name: 'Facebook', url: '#', color: 'bg-blue-600' },
                  { name: 'Instagram', url: '#', color: 'bg-pink-600' },
                  { name: 'YouTube', url: '#', color: 'bg-red-600' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className={`${social.color} w-12 h-12 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity`}
                  >
                    <span className="text-white text-xs font-semibold">{social.name[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-6">বার্তা পাঠান</h3>

              <div className="space-y-4">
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

                <div>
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

                <div>
                  <label className="block text-sm font-medium mb-2">
                    আপনার বার্তা *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-gold resize-none"
                    placeholder="আপনার প্রশ্ন বা বার্তা লিখুন..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 rounded-lg font-semibold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
                >
                  {loading ? 'পাঠানো হচ্ছে...' : 'বার্তা পাঠান'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
