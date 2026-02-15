
import React from 'react';
import { Product } from './types';

export const COLORS = {
  background: '#050505',
  surface: '#121212',
  border: '#2A2A2A',
  gold: '#D4AF37',
  goldDark: '#B8860B',
  success: '#1B4D3E',
  warning: '#F59E0B',
  danger: '#DC2626',
  white: '#F5F5F5',
  gray: '#A0A0A0',
};

export const PRODUCTS: Product[] = [
  {
    id: 'sq-600',
    name: 'PARSA SQ-600 Smart Speaker',
    price: 10500,
    category: 'Flagship',
    image: 'https://images.unsplash.com/photo-1605705658763-8a0335e21974?auto=format&fit=crop&q=80&w=600',
    description: 'স্মার্ট কোরআন স্পিকার এবং ইলেকট্রিক বুখুর ডিফিউজারের এক অনন্য সমন্বয়। আপনার ঘরকে দিবে জান্নাতী প্রশান্তি।',
    features: [
      "অ্যাপ কন্ট্রোলড সুগন্ধ ও তিলাওয়াত",
      "১৫+ বিশ্বখ্যাত ক্বারীদের তিলাওয়াত",
      "এয়ারোপেস গ্রেড মেটেরিয়ালস বিল্ড",
      "৫-৬ ঘণ্টা টানা ব্যাকআপ ব্যাটারি"
    ],
    // Added required stock property
    stock: 25
  },
  {
    id: 'oud-essence',
    name: 'Premium Oud Essence',
    price: 3500,
    category: 'Home Scent',
    image: 'https://images.unsplash.com/photo-1594913785202-58389bbc3379?auto=format&fit=crop&q=80&w=600',
    description: 'বিশুদ্ধ এবং আভিজাত্যপূর্ণ ওউদ এসেন্স, যা দীর্ঘক্ষণ ঘরের পরিবেশকে সতেজ রাখবে।',
    features: [
      "১০০% প্রাকৃতিক উপাদান",
      "দীর্ঘস্থায়ী সুঘ্রাণ",
      "অ্যালকোহল মুক্ত",
      "এক্সক্লুসিভ গ্লাস বোতল"
    ],
    // Added required stock property
    stock: 40
  },
  {
    id: 'car-diffuser',
    name: 'Portable Car Bukhoor',
    price: 4500,
    category: 'Portable',
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=600',
    description: 'আপনার ড্রাইভকে করুন প্রশান্তিময়। পোর্টেবল এবং রিচার্জেবল স্মার্ট কার বুখুর ডিফিউজার।',
    features: [
      "পোর্টেবল এবং লাইটওয়েট",
      "ইউএসবি সি চার্জিং সুবিধা",
      "অটো অফ সেফটি সেন্সর",
      "কার কাপ হোল্ডার ফ্রেন্ডলি"
    ],
    // Added required stock property
    stock: 12
  }
];

export const CITIES = ['Dhaka', 'Chittagong', 'Sylhet', 'Other'];

export const IslamicPattern: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => (
  <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none" style={{ opacity }}>
    <defs>
      <pattern id="islamic-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M50 0 L100 25 L100 75 L50 100 L0 75 L0 25 Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="10" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
  </svg>
);
