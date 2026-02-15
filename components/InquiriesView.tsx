import React, { useEffect, useState } from 'react';
import { getInquiries, saveInquiry } from '../services/dataService';
import type { WholesaleInquiry } from '../types';
import { COLORS } from '../constants';

export const InquiriesView: React.FC = () => {
  const [inquiries, setInquiries] = useState<WholesaleInquiry[]>([]);
  const [filter, setFilter] = useState<'all' | 'new' | 'contacted' | 'closed'>('all');

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = () => {
    const allInquiries = getInquiries();
    setInquiries(allInquiries.sort((a, b) => b.timestamp - a.timestamp));
  };

  const updateStatus = (id: string, status: 'new' | 'contacted' | 'closed') => {
    const inquiry = inquiries.find(i => i.id === id);
    if (inquiry) {
      saveInquiry({ ...inquiry, status });
      loadInquiries();
    }
  };

  const deleteInquiry = (id: string) => {
    if (confirm('আপনি কি এই অনুরোধ মুছে ফেলতে চান?')) {
      const updated = inquiries.filter(i => i.id !== id);
      setInquiries(updated);
      localStorage.setItem('parsa_inquiries', JSON.stringify(updated));
    }
  };

  const filteredInquiries = inquiries.filter(i => filter === 'all' || i.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-success/20 text-success';
      case 'contacted': return 'bg-warning/20 text-warning';
      case 'closed': return 'bg-gray/20 text-gray';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Wholesale Inquiries</h1>
          <p className="text-gray">মোট {inquiries.length}টি অনুরোধ</p>
        </div>
        <div className="flex gap-2">
          {(['all', 'new', 'contacted', 'closed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === status
                  ? 'bg-gold text-background'
                  : 'bg-surface text-gray hover:text-white'
              }`}
              style={filter === status ? { backgroundColor: COLORS.gold } : {}}
            >
              {status === 'all' ? 'সব' :
               status === 'new' ? 'নতুন' :
               status === 'contacted' ? 'যোগাযোগ হয়েছে' : 'বন্ধ'}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries List */}
      <div className="space-y-4">
        {filteredInquiries.length > 0 ? (
          filteredInquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="bg-surface rounded-xl p-6 border border-border hover:border-gold/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(inquiry.status)}`}>
                      {inquiry.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray">
                      {new Date(inquiry.timestamp).toLocaleDateString('bn-BD')}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold mb-2">{inquiry.name}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray mb-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {inquiry.phone}
                    </div>
                    {inquiry.email && (
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {inquiry.email}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-gray">পণ্য: </span>
                      <span className="font-medium">{inquiry.product}</span>
                    </div>
                    <div>
                      <span className="text-gray">পরিমাণ: </span>
                      <span className="font-medium">{inquiry.quantity}টি</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray mt-2">
                    <span className="text-gray">ঠিকানা: </span>
                    {inquiry.address}
                  </p>
                </div>

                <div className="flex md:flex-col gap-2">
                  <select
                    value={inquiry.status}
                    onChange={(e) => updateStatus(inquiry.id, e.target.value as any)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border-0 cursor-pointer ${getStatusColor(inquiry.status)}`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    onClick={() => window.open(`tel:${inquiry.phone}`)}
                    className="px-3 py-2 bg-success/20 text-success rounded-lg hover:bg-success/30 transition-colors text-sm font-medium"
                  >
                    কল করুন
                  </button>
                  <button
                    onClick={() => deleteInquiry(inquiry.id)}
                    className="px-3 py-2 bg-danger/20 text-danger rounded-lg hover:bg-danger/30 transition-colors text-sm font-medium"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-surface rounded-xl p-12 text-center border border-border">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray">কোন অনুরোধ পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};
