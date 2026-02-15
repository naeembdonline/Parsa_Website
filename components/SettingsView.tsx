import React, { useEffect, useState } from 'react';
import { getSettings, saveSettings } from '../services/dataService';
import type { Settings } from '../types';
import { COLORS } from '../constants';

export const SettingsView: React.FC = () => {
  const [settings, setSettings] = useState<Settings>({
    blacklist: [],
    currency: 'BDT',
    deliveryCharge: 60,
  });
  const [newPhone, setNewPhone] = useState('');

  useEffect(() => {
    const currentSettings = getSettings();
    setSettings(currentSettings);
  }, []);

  const handleSave = () => {
    saveSettings(settings);
    alert('সেটিংস সংরক্ষিত হয়েছে!');
  };

  const addToBlacklist = () => {
    if (newPhone && !settings.blacklist.includes(newPhone)) {
      setSettings({
        ...settings,
        blacklist: [...settings.blacklist, newPhone],
      });
      setNewPhone('');
    }
  };

  const removeFromBlacklist = (phone: string) => {
    setSettings({
      ...settings,
      blacklist: settings.blacklist.filter(p => p !== phone),
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray">আপনার সেটিংস পরিচালনা করুন</p>
      </div>

      {/* Delivery Settings */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">ডেলিভারি সেটিংস</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">ডেলিভারি চার্জ (ঢাকার ভেতর)</label>
            <div className="flex items-center gap-2">
              <span className="text-gray">৳</span>
              <input
                type="number"
                value={settings.deliveryCharge}
                onChange={(e) => setSettings({ ...settings, deliveryCharge: parseInt(e.target.value) || 0 })}
                className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">মুদ্রা</label>
            <select
              value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
            >
              <option value="BDT">BDT (টাকা)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Blacklist */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">ব্ল্যাকলিস্ট</h3>
        <p className="text-sm text-gray mb-4">এই ফোন নম্বরগুলো থেকে অর্ডার ব্লক করা হবে</p>

        <div className="flex gap-2 mb-4">
          <input
            type="tel"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            placeholder="ফোন নম্বর লিখুন..."
            className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
            onKeyPress={(e) => e.key === 'Enter' && addToBlacklist()}
          />
          <button
            onClick={addToBlacklist}
            className="px-4 py-2 bg-danger text-white rounded-lg hover:bg-danger/80 transition-colors"
          >
            যোগ করুন
          </button>
        </div>

        <div className="space-y-2">
          {settings.blacklist.length > 0 ? (
            settings.blacklist.map((phone) => (
              <div
                key={phone}
                className="flex items-center justify-between p-3 bg-background rounded-lg"
              >
                <span className="font-mono text-sm">{phone}</span>
                <button
                  onClick={() => removeFromBlacklist(phone)}
                  className="text-danger hover:text-danger/80 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray text-center py-4">ব্ল্যাকলিস্টে কোন নম্বর নেই</p>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
          style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
        >
          সংরক্ষণ করুন
        </button>
      </div>
    </div>
  );
};
