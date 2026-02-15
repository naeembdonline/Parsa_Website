import React from 'react';
import { PRODUCTS } from '../constants';
import { COLORS } from '../constants';

interface LandingPageProps {
  onBuyNow: (productId: string) => void;
  onViewChange: (view: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onBuyNow, onViewChange }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
              স্মার্ট বুখুর & কোরআন স্পিকার
            </h1>
            <p className="text-xl md:text-2xl text-gray mb-8 max-w-2xl mx-auto">
              আপনার ঘরকে দিন জান্নাতী প্রশান্তি - প্রিমিয়াম কোয়ালিটি, অ্যাপ কন্ট্রোল
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onViewChange('shop')}
                className="px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
                style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
              >
                দেখুন পণ্যসমূহ
              </button>
              <button
                onClick={() => onViewChange('track-order')}
                className="px-8 py-3 rounded-lg font-semibold border border-gold text-gold hover:bg-gold/10 transition-all"
              >
                অর্ডার ট্র্যাক করুন
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">কেন PARSA?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🕌',
                title: 'তিলাওয়াত ও সুগন্ধ',
                desc: '১৫+ বিশ্বখ্যাত ক্বারীদের তিলাওয়াত সহ প্রিমিয়াম বুখুর',
              },
              {
                icon: '📱',
                title: 'অ্যাপ কন্ট্রোল',
                desc: 'আপনার ফোন থেকে সম্পূর্ণ কন্ট্রোল - যেকোনো সময়, যেকোনো জায়গা',
              },
              {
                icon: '✨',
                title: 'প্রিমিয়াম কোয়ালিটি',
                desc: 'এয়ারোস্পেস গ্রেড মেটেরিয়াল - টেকসই ও মার্জিত ডিজাইন',
              },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-lg border border-border hover:border-gold/50 transition-colors">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">জনপ্রিয় পণ্য</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-surface rounded-xl overflow-hidden border border-border hover:border-gold transition-all duration-300">
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.stock < 15 && (
                    <div className="absolute top-3 right-3 bg-danger text-white text-xs px-2 py-1 rounded">
                      সীমিত স্টক
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-bold" style={{ color: COLORS.gold }}>
                      ৳{product.price.toLocaleString()}
                    </div>
                    <button
                      onClick={() => onBuyNow(product.id)}
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
                      style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
                    >
                      কিনুন
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={() => onViewChange('shop')}
              className="px-6 py-2 border border-gold text-gold rounded-lg hover:bg-gold/10 transition-all"
            >
              সব পণ্য দেখুন
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">পাইকারি অর্ডার করতে চান?</h2>
          <p className="text-gray mb-6">
            ব্যবসায়িক প্রয়োজনে পাইকারি মূল্যে অর্ডার করুন
          </p>
          <button
            onClick={() => onViewChange('wholesale')}
            className="px-8 py-3 rounded-lg font-semibold"
            style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
          >
            পাইকারি অর্ডার
          </button>
        </div>
      </section>
    </div>
  );
};
