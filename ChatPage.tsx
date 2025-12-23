import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Send, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const ChatPage = () => {
  const { messages, sendMessage, user, t } = useApp();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      sendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-64px)] p-4 flex flex-col">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h1 className="font-bold text-gray-800 flex items-center gap-2">
            {t.chatTitle}
          </h1>
          <div className="text-xs text-gray-500 flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-gray-200">
            <Clock size={12} />
            {t.chatNote}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-10">
              <p>No messages yet. Start the conversation!</p>
            </div>
          )}
          {messages.map((msg) => {
            const isMe = msg.user === user?.name;
            return (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[80%] rounded-2xl p-3 px-4 ${
                  isMe 
                    ? 'bg-gray-800 text-white rounded-tr-none' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                }`}>
                  {!isMe && <p className="text-xs font-bold text-yellow-600 mb-1">{msg.user}</p>}
                  <p className="text-sm">{msg.text}</p>
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </motion.div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2">
          <input
            type="text"
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 focus:outline-none focus:border-gray-400 transition-colors"
            placeholder={t.chatPlaceholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button type="submit" variant="gold" disabled={!input.trim()} className="px-4">
            <Send size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
};
