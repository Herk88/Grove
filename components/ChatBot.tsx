
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string, sender: 'user' | 'ai' }[]>([
    { text: "Good morning. How may I assist with your garment restoration today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setIsTyping(true);

    try {
      const response = await GeminiService.chat(userMsg);
      setMessages(prev => [...prev, { text: response || "Apologies, let me re-verify that protocol.", sender: 'ai' }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: "Our digital assistant is currently offline. Please call our Commodore Plaza node directly.", sender: 'ai' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[60]">
      {isOpen ? (
        <div className="bg-white rounded-3xl shadow-[0_40px_80px_-12px_rgba(27,77,62,0.15)] w-[380px] max-w-[90vw] flex flex-col overflow-hidden border border-grove-primary/5 h-[550px] animate-in slide-in-from-bottom-12 duration-500">
          <div className="bg-grove-primary p-8 text-white flex justify-between items-center">
            <div>
              <h3 className="font-serif text-xl">Concierge Support</h3>
              <p className="text-[8px] font-bold uppercase tracking-[0.4em] opacity-40 mt-1">Direct from the Grove Node</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-50 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-grow p-8 overflow-y-auto space-y-6 bg-grove-subtle/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user' 
                  ? 'bg-grove-primary text-white font-medium' 
                  : 'bg-white text-grove-primary border border-grove-primary/5'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="text-[9px] font-bold text-grove-primary/30 uppercase tracking-[0.4em] animate-pulse">
                  Consulting craftsmen...
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-grove-primary/5 flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Your inquiry..."
              className="flex-grow bg-grove-subtle rounded-xl px-5 py-4 text-xs font-medium text-grove-primary outline-none focus:bg-white transition-all placeholder:text-grove-primary/20"
            />
            <button 
              onClick={handleSend}
              className="bg-grove-primary text-white p-4 rounded-xl hover:bg-grove-primary/90 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 bg-grove-primary text-white rounded-full shadow-2xl hover:scale-110 transition-all active:scale-95 flex items-center justify-center group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
