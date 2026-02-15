import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../services/dataService';
import { COLORS } from '../constants';

export const DashboardView: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getAnalytics();
    setAnalytics(data);
    setLoading(false);
  }, []);

  const StatCard: React.FC<{ title: string; value: string | number; subtitle?: string; color?: string }> =
    ({ title, value, subtitle, color = COLORS.gold }) => (
      <div className="bg-surface rounded-xl p-6 border border-border">
        <div className="text-gray text-sm mb-1">{title}</div>
        <div className="text-3xl font-bold" style={{ color }}>{value}</div>
        {subtitle && <div className="text-xs text-gray mt-1">{subtitle}</div>}
      </div>
    );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold" style={{ borderColor: COLORS.gold }}></div>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray">আজকের ওভারভিউ দেখুন</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="মোট রাজস্ব"
          value={`৳${analytics.totalRevenue.toLocaleString()}`}
          subtitle="সব সময়"
          color={COLORS.gold}
        />
        <StatCard
          title="মোট অর্ডার"
          value={analytics.totalOrders}
          subtitle="সব সময়"
          color={COLORS.success}
        />
        <StatCard
          title="পাইকারি অনুরোধ"
          value={analytics.totalInquiries}
          color={COLORS.warning}
        />
        <StatCard
          title="পড়া না হওয়া বার্তা"
          value={analytics.unreadMessages}
          color={COLORS.danger}
        />
      </div>

      {/* Orders by Status */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">অর্ডারের অবস্থা</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-background rounded-lg">
            <div className="text-2xl font-bold text-warning">{analytics.ordersByStatus.pending}</div>
            <div className="text-sm text-gray">পেন্ডিং</div>
          </div>
          <div className="text-center p-4 bg-background rounded-lg">
            <div className="text-2xl font-bold text-gold">{analytics.ordersByStatus.confirmed}</div>
            <div className="text-sm text-gray">কনফার্ম</div>
          </div>
          <div className="text-center p-4 bg-background rounded-lg">
            <div className="text-2xl font-bold text-success">{analytics.ordersByStatus.delivered}</div>
            <div className="text-sm text-gray">ডেলিভারড</div>
          </div>
          <div className="text-center p-4 bg-background rounded-lg">
            <div className="text-2xl font-bold text-danger">{analytics.ordersByStatus.cancelled}</div>
            <div className="text-sm text-gray">বাতিল</div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold">সাম্প্রতিক অর্ডার</h3>
        </div>
        {analytics.recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-background">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">অর্ডার ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">গ্রাহক</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">পণ্য</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">টাকা</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase tracking-wider">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {analytics.recentOrders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-white/5">
                    <td className="px-6 py-4 text-sm font-mono text-gold">{order.id.slice(-8)}</td>
                    <td className="px-6 py-4 text-sm">{order.customer.name}</td>
                    <td className="px-6 py-4 text-sm text-gray">{order.product}</td>
                    <td className="px-6 py-4 text-sm font-semibold">৳{order.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'pending' ? 'bg-warning/20 text-warning' :
                        order.status === 'confirmed' ? 'bg-gold/20 text-gold' :
                        order.status === 'delivered' ? 'bg-success/20 text-success' :
                        'bg-danger/20 text-danger'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-gray">কোন অর্ডার নেই</div>
        )}
      </div>

      {/* Orders by City */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">শহর অনুযায়ী অর্ডার</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(analytics.ordersByCity).map(([city, count]) => (
            <div key={city} className="flex justify-between items-center p-3 bg-background rounded-lg">
              <span className="text-sm">{city}</span>
              <span className="font-semibold text-gold">{count as number}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
