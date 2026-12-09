import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! I am INNOWEAR AI, your expert fashion consultant and enterprise ERP advisor. How can I assist you with styling recommendations, sales forecasts, or inventory insights today?',
    },
  ]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userText = prompt;
    setPrompt('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, context: { currency: 'ZMW', market: 'Zambia' } }),
      });

      const data = await res.json();
      if (data.error) {
        setMessages((prev) => [...prev, { role: 'assistant', text: `Error: ${data.error}` }]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      }
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Failed to connect to INNOWEAR AI server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-amber-500/40 rounded-3xl max-w-2xl w-full h-[650px] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-gradient-to-r from-zinc-900 via-blue-950 to-zinc-900">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-zinc-100">INNOWEAR AI Advisor</h3>
              <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">Powered by Gemini · Zambia</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-zinc-950 text-zinc-400 hover:text-amber-400 border border-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.role === 'user' ? 'bg-amber-500 text-zinc-950 font-bold' : 'bg-blue-950 border border-amber-500/40 text-amber-400'
              }`}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                m.role === 'user'
                  ? 'bg-amber-500 text-zinc-950 font-medium rounded-tr-none'
                  : 'bg-zinc-950 border border-zinc-800 text-zinc-200 rounded-tl-none'
              }`}>
                <p className="whitespace-pre-wrap">{m.text}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center space-x-3 text-amber-400 text-xs italic">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>INNOWEAR AI is analyzing luxury trends & ERP data...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-4 border-t border-zinc-800 bg-zinc-950 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Ask about silk dress styling, sales forecasts, or stock reports..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-3 bg-amber-500 text-zinc-950 font-bold rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

      </div>
    </div>
  );
};
