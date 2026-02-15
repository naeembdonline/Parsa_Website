import React from 'react';
import { COLORS } from '../constants';

interface HeaderProps {
  onViewChange: (view: string) => void;
  currentView: string;
}

export const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  const menuItems = [
    { id: 'home', label: 'হোম' },
    { id: 'shop', label: 'দোকান' },
    { id: 'track-order', label: 'অর্ডার ট্র্যাক' },
    { id: 'wholesale', label: 'পাইকারি' },
    { id: 'contact', label: 'যোগাযোগ' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onViewChange('home')}
          >
            <div className="text-2xl font-bold" style={{ color: COLORS.gold }}>
              PARSA
            </div>
            <div className="ml-2 text-xs text-gray hidden sm:block">
              Premium Smart Bukhoor & Quran Speaker
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'text-gold'
                    : 'text-gray hover:text-white'
                }`}
                style={currentView === item.id ? { color: COLORS.gold } : {}}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray"
            onClick={() => onViewChange('home')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden pb-3">
          <div className="flex justify-around">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`text-xs font-medium py-2 px-3 rounded transition-colors ${
                  currentView === item.id
                    ? 'text-gold'
                    : 'text-gray hover:text-white'
                }`}
                style={currentView === item.id ? { color: COLORS.gold } : {}}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};
