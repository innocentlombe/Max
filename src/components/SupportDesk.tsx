import React, { useState } from 'react';
import { SupportTicket } from '../types';
import { LifeBuoy, MessageSquare, Send, CheckCircle, Clock } from 'lucide-react';

interface SupportDeskProps {
  tickets: SupportTicket[];
  onCreateTicket: (ticket: SupportTicket) => void;
}

export const SupportDesk: React.FC<SupportDeskProps> = ({ tickets, onCreateTicket }) => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [customerName, setCustomerName] = useState('Natasha Phiri');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;

    const newTicket: SupportTicket = {
      id: `TKT-${Math.floor(100 + Math.random() * 900)}`,
      customerName,
      subject,
      message,
      status: 'Open',
      date: new Date().toISOString().substring(0, 10),
    };

    onCreateTicket(newTicket);
    setSubject('');
    setMessage('');
    alert('Support ticket submitted successfully. Our team will respond shortly.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="font-serif text-3xl font-bold text-zinc-100">Customer Support & Enquiries</h1>
        <p className="text-zinc-400 text-sm">Get assistance regarding sizes, deliveries across Zambia, and custom fittings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Submit Ticket Form */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="font-serif font-bold text-lg text-zinc-100 flex items-center space-x-2">
            <LifeBuoy className="w-5 h-5 text-amber-400" />
            <span>Open Support Ticket</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Your Name</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Subject / Inquiry Type</label>
              <input
                type="text"
                required
                placeholder="e.g., Size Exchange or Delivery Update"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-zinc-400">Message / Details</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your request..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/25 flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Ticket</span>
            </button>
          </form>
        </div>

        {/* Existing Tickets */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-serif font-bold text-lg text-zinc-100">Ticket History & Replies</h3>
          <div className="space-y-4">
            {tickets.map((t) => (
              <div key={t.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif font-bold text-amber-400 text-sm">{t.id}</span>
                    <span className="text-xs text-zinc-300 font-semibold">{t.subject}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    t.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-300">{t.message}</p>
                {t.reply && (
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-xs text-amber-300 space-y-1">
                    <p className="font-bold">INNOWEAR Support Reply:</p>
                    <p className="text-zinc-300">{t.reply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
