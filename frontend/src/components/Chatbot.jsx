import React, { useState } from 'react';
import axios from 'axios';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! How can I help you explore Kanniyakumari today?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages([...messages, { text: userMsg, isBot: false }]);
    setInput("");

    try {
      const response = await axios.post('http://localhost:5000/api/chatbot', { message: userMsg });
      setMessages(prev => [...prev, { text: response.data.response, isBot: true }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, my knowledge bank is temporarily offline.", isBot: true }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:left-8 z-[100] flex flex-col items-end sm:items-start group">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 sm:w-16 sm:h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 relative overflow-hidden"
          title="Ask Kumari Assistant"
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <MessageCircle size={28} className="sm:w-8 sm:h-8" />
        </button>
      ) : (
        <div className="glass w-[calc(100vw-3rem)] sm:w-80 h-[500px] sm:h-[450px] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300 border border-white/20">
          <div className="bg-primary p-5 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <span className="font-bold block leading-none">Kumari Assistant</span>
                <span className="text-[10px] text-blue-200">Online | AI Powered</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/80 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.isBot 
                    ? 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-none' 
                    : 'bg-primary text-white shadow-md shadow-blue-200 rounded-br-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t bg-white flex items-center space-x-3">
            <div className="flex-1 bg-slate-100 rounded-full px-4 py-2 flex items-center focus-within:ring-2 ring-primary/20 transition-all">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 text-sm bg-transparent border-none focus:ring-0 p-0 text-slate-700 placeholder:text-slate-400"
              />
            </div>
            <button 
              type="submit" 
              disabled={!input.trim()}
              className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-primary transition-all shadow-lg"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
