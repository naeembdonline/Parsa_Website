import React from 'react';
import { COLORS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold mb-4" style={{ color: COLORS.gold }}>
              PARSA
            </div>
            <p className="text-gray text-sm">
              প্রিমিয়াম স্মার্ট বুখুর এবং কোরআন স্পিকার - আপনার ঘরের জন্য আধ্যাত্মিক প্রশান্তি
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">দ্রুত লিংক</h3>
            <ul className="space-y-2 text-sm text-gray">
              <li><a href="#home" className="hover:text-gold transition-colors" style={{ color: 'inherit' }}>হোম</a></li>
              <li><a href="#shop" className="hover:text-gold transition-colors" style={{ color: 'inherit' }}>পণ্যসমূহ</a></li>
              <li><a href="#track" className="hover:text-gold transition-colors" style={{ color: 'inherit' }}>অর্ডার ট্র্যাক</a></li>
              <li><a href="#wholesale" className="hover:text-gold transition-colors" style={{ color: 'inherit' }}>পাইকারি</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">যোগাযোগ</h3>
            <ul className="space-y-2 text-sm text-gray">
              <li>ফোন: +880 1XXX-XXXXXX</li>
              <li>ইমেইল: info@parsa.life</li>
              <li>ঢাকা, বাংলাদেশ</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray hover:text-gold transition-colors">Facebook</a>
              <a href="#" className="text-gray hover:text-gold transition-colors">Instagram</a>
              <a href="#" className="text-gray hover:text-gold transition-colors">YouTube</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-gray">
          <p>© 2026 PARSA. সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
};
