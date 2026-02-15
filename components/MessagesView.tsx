import React, { useEffect, useState } from 'react';
import { getMessages, saveMessage } from '../services/dataService';
import type { ContactMessage } from '../types';
import { COLORS } from '../constants';

export const MessagesView: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    const allMessages = getMessages();
    setMessages(allMessages.sort((a, b) => b.timestamp - a.timestamp));
  };

  const markAsRead = (id: string) => {
    const message = messages.find(m => m.id === id);
    if (message && message.status === 'unread') {
      saveMessage({ ...message, status: 'read' });
      loadMessages();
    }
  };

  const deleteMessage = (id: string) => {
    if (confirm('আপনি কি এই বার্তা মুছে ফেলতে চান?')) {
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      localStorage.setItem('parsa_messages', JSON.stringify(updated));
    }
  };

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-gray">
          মোট {messages.length}টি বার্তা {unreadCount > 0 && `(${unreadCount}টি নতুন)`}
        </p>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.length > 0 ? (
          messages.map((message) => (
            <div
              key={message.id}
              onClick={() => markAsRead(message.id)}
              className={`bg-surface rounded-xl p-6 border transition-all cursor-pointer ${
                message.status === 'unread'
                  ? 'border-gold/50 bg-gold/5'
                  : 'border-border hover:border-gold/30'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {message.status === 'unread' && (
                      <span className="w-2 h-2 bg-gold rounded-full animate-pulse" style={{ backgroundColor: COLORS.gold }} />
                    )}
                    <h3 className="text-lg font-semibold">{message.name}</h3>
                    <span className="text-xs text-gray">
                      {new Date(message.timestamp).toLocaleDateString('bn-BD')} - {new Date(message.timestamp).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray mb-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {message.phone}
                    </div>
                  </div>

                  <p className="text-sm text-gray mb-2">
                    <span className="text-gray">ঠিকানা: </span>
                    {message.address}
                  </p>

                  <div className="p-3 bg-background rounded-lg mt-3">
                    <p className="text-sm">{message.message}</p>
                  </div>
                </div>

                <div className="flex md:flex-col gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(`tel:${message.phone}`);
                    }}
                    className="px-3 py-2 bg-success/20 text-success rounded-lg hover:bg-success/30 transition-colors text-sm font-medium"
                  >
                    কল করুন
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMessage(message.id);
                    }}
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <p className="text-gray">কোন বার্তা পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};
