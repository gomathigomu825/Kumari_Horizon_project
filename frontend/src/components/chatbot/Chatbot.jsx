import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, X, MessageSquare, Bot, ImagePlus, Sparkles, Cpu } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import chatbotBg from '../../assets/chatbot-bg.png';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    const saved = sessionStorage.getItem('kumari_chatbot_messages');
    return saved ? JSON.parse(saved) : [
      {
        text: " ✨Hello! Welcome to Kumari Horizon AI ✦  \n\nAsk me anything about Kanyakumari, I'll explain everything.  \n\nShall we begin your journey?  \n\n✦",
        sender: 'bot',
      }
    ];
  });
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    sessionStorage.setItem('kumari_chatbot_messages', JSON.stringify(messages));
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/health');
        if (response.status === 200) {
          setIsBackendConnected(true);
        }
      } catch (error) {
        setIsBackendConnected(false);
      }
    };
    checkBackendHealth();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const sendMessage = async () => {
    if (!input.trim() && !selectedImage) return;

    const userMessage = { text: input, sender: 'user', image: selectedImage };
    setMessages(prev => [...prev, userMessage]);

    const requestData = { message: input, image: selectedImage };

    setInput('');
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsTyping(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chatbot/message', requestData);
      setMessages(prev => [...prev, { text: response.data.reply, sender: 'bot' }]);
    } catch (error) {
      const errorMsg = error.response?.data?.reply || "Network Error: Could not reach the server. Please check if the backend is running.";
      setMessages(prev => [...prev, { text: `⚠️ ${errorMsg}`, sender: 'bot' }]);
      console.error("Chatbot API Error:", error);
    }
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      {/* Chat Button - Green included with Tropical Sunset & Ocean Theme */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="h-[72px] px-8 rounded-full bg-[linear-gradient(45deg,#059669,#00c6ff,#8e2de2,#ff7e5f,#feb47b)] bg-[length:300%_300%] animate-[gradient_6s_ease_infinite] shadow-[0_8px_30px_rgba(142,45,226,0.5)] flex items-center justify-center gap-3 hover:scale-105 hover:shadow-[0_12px_40px_rgba(142,45,226,0.7)] active:scale-95 transition-all duration-300 relative group border-2 border-white/40 backdrop-blur-md"
          title="Ask AI Chatbot"
        >
          <style>{`
            @keyframes gradient {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}</style>
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Bot Icon */}
          <Bot size={32} className="text-white drop-shadow-md group-hover:-translate-y-1 transition-transform duration-300 relative z-10" />

          {/* AI CHATBOT Text in Logo */}
          <span className="text-white font-extrabold tracking-widest text-[17px] drop-shadow-md relative z-10 whitespace-nowrap">
            AI CHATBOT
          </span>

          {/* Decorative Sparkle */}
          <div className="absolute -top-3 -right-3 bg-white text-[#059669] rounded-full p-2 shadow-xl border border-[#059669]/20 animate-bounce">
            <Sparkles size={16} className="fill-[#059669]" />
          </div>
        </button>
      )}

      {/* Chat Window - Stunning Image Background */}
      {isOpen && (
        <div
          className="w-[460px] h-[88vh] max-h-[900px] rounded-3xl shadow-[0_30px_80px_-15px_rgba(0,0,0,0.5)] flex flex-col border border-white/80 dark:border-gray-700/50 animate-in slide-in-from-bottom-8 duration-500 overflow-hidden relative bg-cover bg-center"
          style={{ backgroundImage: `url(${chatbotBg})` }} // User provided image
        >

          {/* Glassmorphism Overlay to ensure text readability */}
          <div className="absolute inset-0 z-0 bg-white/30 dark:bg-black/40 backdrop-blur-[1px] pointer-events-none" />

          {/* Faint Colorful Orbs blending with the background image */}
          <div className="absolute inset-0 z-0 opacity-20 dark:opacity-10 pointer-events-none overflow-hidden mix-blend-color-burn">
            {/* Top-Left Emerald Green */}
            <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[60%] bg-gradient-to-br from-[#059669] to-[#34D399] rounded-full filter blur-[80px] animate-pulse" style={{ animationDuration: '8s' }} />
            {/* Top-Right Violet/Purple */}
            <div className="absolute top-[20%] right-[-20%] w-[80%] h-[70%] bg-gradient-to-tl from-[#8e2de2] to-[#4a00e0] rounded-full filter blur-[90px] animate-pulse" style={{ animationDuration: '10s' }} />
            {/* Bottom Orange/Pink */}
            <div className="absolute bottom-[-10%] left-[10%] w-[70%] h-[60%] bg-gradient-to-tr from-[#ff7e5f] to-[#feb47b] rounded-full filter blur-[80px] animate-pulse" style={{ animationDuration: '12s' }} />
            {/* Center Blue/Cyan */}
            <div className="absolute top-[40%] left-[30%] w-[50%] h-[50%] bg-gradient-to-tr from-[#00c6ff] to-[#0072ff] rounded-full filter blur-[70px] animate-pulse" style={{ animationDuration: '15s' }} />
          </div>

          {/* Header - Emerald Green to Violet to Sunset Orange */}
          <div className="bg-gradient-to-r from-[#059669] via-[#8e2de2] to-[#ff7e5f] flex justify-between items-center p-5 shadow-lg z-10 relative overflow-hidden border-b border-white/20">
            {/* Soft wave overlay */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30">
              <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full h-auto">
                <path fill="#ffffff" fillOpacity="1" d="M0,160L48,170.7C96,181,192,203,288,181.3C384,160,480,96,576,96C672,96,768,160,864,181.3C960,203,1056,181,1152,149.3C1248,117,1344,43,1392,5.3L1440,0L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              </svg>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white shrink-0 backdrop-blur-md border border-white/40 shadow-inner rotate-3">
                <Bot size={28} className="text-white drop-shadow-md" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-white text-[22px] block leading-tight tracking-wide drop-shadow-md">AI CHATBOT</span>
                  {/* Status Indicator */}
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${isBackendConnected ? 'bg-green-400' : 'bg-red-400'} shadow-sm border border-white/50`}
                    title={isBackendConnected ? "Backend Connected" : "Backend Disconnected"}
                  ></span>
                </div>
                <span className="text-[11px] text-white/90 uppercase tracking-widest font-bold flex items-center gap-1.5 mt-1">
                  <Sparkles size={12} className="fill-white" /> Kumari Horizon AI
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors shrink-0 relative z-10"
            >
              <X size={24} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative z-10">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-3xl text-[15px] leading-relaxed flex flex-col gap-3 ${msg.sender === 'user'
                    ? 'bg-gradient-to-r from-[#059669] via-[#8e2de2] to-[#ff7e5f] text-white rounded-br-sm shadow-xl shadow-[#8e2de2]/30 border border-white/20' // Green to Violet to Orange user bubble
                    : 'bg-white/80 backdrop-blur-md text-gray-800 border border-[#8e2de2]/20 rounded-bl-sm shadow-[0_8px_30px_rgb(0,0,0,0.08)]' // Clean glassmorphism for bot
                    }`}
                >
                  {/* Render uploaded or specific image */}
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="Uploaded/Attached"
                      className="w-full rounded-2xl object-cover max-h-[280px] shadow-md border border-white/40"
                    />
                  )}

                  {/* Render Markdown for bot, raw text for user */}
                  {msg.sender === 'bot' ? (
                    <div className="prose dark:prose-invert max-w-none prose-p:my-1.5 prose-headings:my-3 prose-img:rounded-2xl prose-img:my-3 prose-img:shadow-lg prose-a:text-[#059669] prose-a:font-bold">
                      <ReactMarkdown>
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <span className="whitespace-pre-wrap font-medium">{msg.text}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/80 backdrop-blur-md border border-[#8e2de2]/20 p-4 rounded-3xl rounded-bl-sm shadow-lg flex gap-1.5 items-center h-[52px]">
                  <span className="w-2.5 h-2.5 bg-[#059669] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2.5 h-2.5 bg-[#00c6ff] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2.5 h-2.5 bg-[#ff7e5f] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area - Glassmorphism */}
          <div className="p-5 bg-white/60 backdrop-blur-xl dark:bg-gray-900/90 border-t border-[#8e2de2]/20 flex flex-col gap-3 rounded-b-3xl relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">

            {/* Image Preview Area */}
            {selectedImage && (
              <div className="relative w-24 h-24 rounded-2xl border-2 border-[#8e2de2] overflow-hidden shadow-lg group">
                <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                <button
                  onClick={removeImage}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                >
                  <X size={24} className="text-white" />
                </button>
              </div>
            )}

            <div className="flex gap-3 items-end">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageSelect}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-3.5 text-[#059669] hover:text-white hover:bg-gradient-to-tr hover:from-[#059669] hover:to-[#00c6ff] rounded-2xl transition-all shadow-md border border-[#059669]/30 bg-white group"
                title="Upload Image"
              >
                <ImagePlus size={24} className="group-hover:scale-110 transition-transform" />
              </button>

              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about kanyakumari..."
                className="flex-1 px-5 py-3.5 bg-white/80 backdrop-blur-md dark:bg-gray-800 border border-[#8e2de2]/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#8e2de2]/50 text-[15px] font-medium text-gray-800 dark:text-white transition-all resize-none max-h-[140px] shadow-inner"
                rows="1"
                style={{ minHeight: '52px' }}
              />

              <button
                onClick={sendMessage}
                disabled={!input.trim() && !selectedImage}
                className="p-3.5 bg-gradient-to-r from-[#8e2de2] to-[#ff7e5f] hover:from-[#059669] hover:to-[#8e2de2] text-white rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#8e2de2]/30 flex items-center justify-center group"
              >
                <Send size={22} className={(input.trim() || selectedImage) ? "group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" : ""} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;