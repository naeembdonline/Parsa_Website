import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../services/dataService';
import { COLORS } from '../constants';

export const AnalyticsView: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getAnalytics();
    setAnalytics(data);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold" style={{ borderColor: COLORS.gold }}></div>
      </div>
    );
  }

  if (!analytics) return null;

  // Calculate percentages for status distribution
  const totalOrders = analytics.totalOrders || 1;
  const statusPercentages = {
    pending: ((analytics.ordersByStatus.pending / totalOrders) * 100).toFixed(1),
    confirmed: ((analytics.ordersByStatus.confirmed / totalOrders) * 100).toFixed(1),
    delivered: ((analytics.ordersByStatus.delivered / totalOrders) * 100).toFixed(1),
    cancelled: ((analytics.ordersByStatus.cancelled / totalOrders) * 100).toFixed(1),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray">বিস্তারিত বিশ্লেষণ দেখুন</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-xl p-6 border border-border">
          <h3 className="text-gray text-sm mb-2">গড় অর্ডার মান</h3>
          <div className="text-3xl font-bold" style={{ color: COLORS.gold }}>
            ৳{analytics.totalOrders > 0 ? Math.round(analytics.totalRevenue / analytics.totalOrders).toLocaleString() : '0'}
          </div>
        </div>
        <div className="bg-surface rounded-xl p-6 border border-border">
          <h3 className="text-gray text-sm mb-2">কনফার্মেশন রেট</h3>
          <div className="text-3xl font-bold text-success">
            {statusPercentages.confirmed}%
          </div>
        </div>
        <div className="bg-surface rounded-xl p-6 border border-border">
          <h3 className="text-gray text-sm mb-2">ডেলিভারি রেট</h3>
          <div className="text-3xl font-bold text-gold">
            {statusPercentages.delivered}%
          </div>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-6">অর্ডার স্ট্যাটাস বন্টন</h3>
        <div className="space-y-4">
          {[
            { label: 'Pending', count: analytics.ordersByStatus.pending, color: COLORS.warning },
            { label: 'Confirmed', count: analytics.ordersByStatus.confirmed, color: COLORS.gold },
            { label: 'Delivered', count: analytics.ordersByStatus.delivered, color: COLORS.success },
            { label: 'Cancelled', count: analytics.ordersByStatus.cancelled, color: COLORS.danger },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between mb-2">
                <span className="text-sm">{item.label}</span>
                <span className="text-sm font-semibold">{item.count} ({statusPercentages[item.label.toLowerCase() as keyof typeof statusPercentages]}%)</span>
              </div>
              <div className="w-full bg-background rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{
                    width: `${statusPercentages[item.label.toLowerCase() as keyof typeof statusPercentages]}%`,
                    backgroundColor: item.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* City-wise Distribution */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-6">শহর অনুযায়ী অর্ডার</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(analytics.ordersByCity).map(([city, count]) => (
            <div key={city} className="text-center p-4 bg-background rounded-lg">
              <div className="text-3xl font-bold mb-1" style={{ color: COLORS.gold }}>{count}</div>
              <div className="text-sm text-gray">{city}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Orders (Last 7 Days) */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-6">গত ৭ দিনের অর্ডার</h3>
        <div className="flex items-end justify-between gap-2 h-48">
          {analytics.dailyOrders.map((day: any) => {
            const maxCount = Math.max(...analytics.dailyOrders.map((d: any) => d.count), 1);
            const height = (day.count / maxCount) * 100;
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-background rounded-t-lg relative" style={{ height: '100%' }}>
                  <div
                    className="absolute bottom-0 w-full rounded-t-lg transition-all"
                    style={{
                      height: `${height}%`,
                      backgroundColor: COLORS.gold
                    }}
                  />
                </div>
                <div className="text-xs text-gray mt-2">
                  {new Date(day.date).toLocaleDateString('bn-BD', { weekday: 'short' })}
                </div>
                <div className="text-sm font-semibold mt-1">{day.count}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">রাজস্ব সারাংশ</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-background rounded-lg">
            <div className="text-gray text-sm mb-1">মোট রাজস্ব</div>
            <div className="text-2xl font-bold" style={{ color: COLORS.gold }}>
              ৳{analytics.totalRevenue.toLocaleString()}
            </div>
          </div>
          <div className="p-4 bg-background rounded-lg">
            <div className="text-gray text-sm mb-1">মোট অর্ডার</div>
            <div className="text-2xl font-bold text-success">
              {analytics.totalOrders}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
