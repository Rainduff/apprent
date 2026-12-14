import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, User } from '../types';
import { Send, MessageSquare } from 'lucide-react';

interface ChatSystemProps {
  enrollmentId: string;
  currentUser: User;
  messages: ChatMessage[];
  recipientName: string;
  onSendMessage: (text: string) => void;
}

export const ChatSystem: React.FC<ChatSystemProps> = ({ 
  enrollmentId, 
  currentUser, 
  messages, 
  recipientName,
  onSendMessage 
}) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredMessages = messages.filter(m => m.enrollmentId === enrollmentId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [filteredMessages.length]);

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[440px] sm:h-[500px] bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 truncate">Apprenticeship Conversation</h3>
          <p className="text-xs text-slate-500 truncate">Direct thread with {recipientName}</p>
        </div>
        <span className="text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
          Active thread
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40">
        {filteredMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
              <MessageSquare size={20} />
            </div>
            <p className="text-sm font-semibold text-slate-700">No messages yet</p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">
              Ask about tools, workshop hours, or feedback on your latest milestone submission.
            </p>
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex flex-col max-w-[85%] sm:max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    isMe 
                      ? 'bg-sky-600 text-white rounded-br-xs' 
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 bg-white border-t border-slate-200">
        <div className="flex items-center gap-2">
          <input
            type="text"
            className="flex-1 min-h-[44px] border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            placeholder="Write a message to your workshop partner..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button 
            type="button"
            onClick={handleSend}
            disabled={!newMessage.trim()}
            aria-label="Send message"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-sky-600 text-white rounded-xl hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};