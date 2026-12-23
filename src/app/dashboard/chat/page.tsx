// src/app/dashboard/chat/page.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Copy, Check, Trash2, X, Volume2, HeartPulse, Sparkles } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from "motion/react";


const DEFAULT_MESSAGE = { 
  role: "bot", 
  text: "Xin chào! Mình là MediCloud AI. Mình có thể giúp gì cho sức khỏe của bạn hôm nay?" 
};

const SUGGESTED_PROMPTS =[
  "Tôi bị đau đầu kèm sốt nhẹ",
  "Thực đơn giảm cân an toàn",
  "Cách sơ cứu người bị bỏng",
  "Mẹo giúp dễ ngủ ban đêm"
];

export default function ChatPage() {
  const [messages, setMessages] = useState([DEFAULT_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false); 
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedChat = localStorage.getItem("medicloud_chat");
    if (savedChat) {
      setMessages(JSON.parse(savedChat));
    }
    setIsLoaded(true); 
  },[]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("medicloud_chat", JSON.stringify(messages));
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  },[messages, isLoaded]);

  useEffect(() => {
    const autoPrompt = sessionStorage.getItem("medicloud_autoprompt");
    if (autoPrompt) {
      setInput(autoPrompt); 
      sessionStorage.removeItem("medicloud_autoprompt"); 
    }
  },[]);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000); 
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); 
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN'; 
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Trình duyệt không hỗ trợ đọc giọng nói.");
    }
  };

  const handleClearAll = () => {
    if (confirm("Xóa lịch sử trò chuyện?")) {
      setMessages([DEFAULT_MESSAGE]);
      localStorage.removeItem("medicloud_chat");
    }
  };

  const handleDeleteMessage = (indexToDelete: number) => {
    setMessages(prev => prev.filter((_, idx) => idx !== indexToDelete));
  };

  const handleSendMessage = async (msg = input) => {
    if (!msg.trim()) return;
    const newMessages =[...messages, { role: "user", text: msg.trim() }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const apiMessages = newMessages.filter((m, i) => !(i === 0 && m.text === DEFAULT_MESSAGE.text));
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }), 
      });
      const data = await response.json();
      if (response.ok) {
        setMessages(prev =>[...prev, { role: "bot", text: data.reply }]);
      } else {
        setMessages(prev =>[...prev, { role: "bot", text: "❌ Lỗi: " + data.error }]);
      }
    } catch (error) {
      setMessages(prev =>[...prev, { role: "bot", text: "❌ Mất kết nối máy chủ." }]);
    } finally {
      setIsLoading(false);
    }
  };

    return (
    <div className="flex flex-col h-screen p-2 md:p-6 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex flex-col bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
      >
        
        {/* Header Chat */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-blue-100 text-blue-600 rounded-xl"
            >
              <HeartPulse className="w-6 h-6" />
            </motion.div>
            <div>
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                MediCloud Assistant
                <Sparkles className="w-4 h-4 text-amber-400" />
              </h2>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Online
              </p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.1, color: "#ef4444" }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClearAll} 
            className="p-2 text-gray-400 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Khung tin nhắn */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((msg, index) => (
              <motion.div 
                key={`${index}-${msg.text.substring(0, 10)}`}
                initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-end gap-2 group`}
              >
                {msg.role === "bot" && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 rounded-full bg-blue-100 flex justify-center items-center shrink-0 shadow-sm border border-blue-50"
                  >
                    <Bot className="w-5 h-5 text-blue-600" />
                  </motion.div>
                )}

                <div className="relative max-w-[85%] md:max-w-[70%] flex flex-col gap-1">
                  <motion.div 
                    layout
                    className={`px-4 py-3 rounded-2xl text-[15px] shadow-sm ${
                    msg.role === "user" 
                      ? "bg-blue-600 text-white rounded-br-none whitespace-pre-wrap" 
                      : "bg-gray-50 border border-gray-100 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.role === "bot" ? (
                      <div className="prose prose-sm max-w-none prose-slate prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:text-white">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    ) : (<span>{msg.text}</span>)}
                  </motion.div>

                  <div className={`flex gap-1 items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(msg.text, index)} 
                      className="p-1.5 text-gray-400 hover:text-blue-600 bg-white rounded-md shadow-sm border border-gray-100"
                    >
                      {copiedIndex === index ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </motion.button>
                    {msg.role === "bot" && (
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleSpeak(msg.text)} 
                        className="p-1.5 text-gray-400 hover:text-purple-600 bg-white rounded-md shadow-sm border border-gray-100"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </motion.button>
                    )}
                    {index !== 0 && (
                       <motion.button 
                        whileHover={{ scale: 1.1, color: "#ef4444" }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteMessage(index)} 
                        className="p-1.5 text-gray-400 bg-white rounded-md shadow-sm border border-gray-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start items-end gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex justify-center items-center">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
              <div className="bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl rounded-bl-none flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      y: [0, -6, 0],
                      opacity: [0.4, 1, 0.4]
                    }}
                    transition={{ 
                      duration: 0.8, 
                      repeat: Infinity, 
                      delay: i * 0.2 
                    }}
                    className="w-2 h-2 bg-blue-400 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 pb-1">
            <AnimatePresence mode="popLayout">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <motion.button 
                  key={prompt}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "#eff6ff" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => handleSendMessage(prompt)} 
                  className="whitespace-nowrap px-4 py-2 bg-slate-50 text-slate-600 hover:text-blue-600 rounded-full text-sm font-medium border border-slate-200 hover:border-blue-200 transition-all shadow-sm"
                >
                  {prompt}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="relative flex items-center gap-3 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50 transition-all duration-300">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(input)}
              placeholder="Nhập triệu chứng của bạn..."
              className="flex-1 bg-transparent px-3 py-2 outline-none text-gray-700 placeholder:text-gray-400"
              disabled={isLoading}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleSendMessage(input)}
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:hover:scale-100 text-white p-3 rounded-xl transition-all shadow-lg shadow-blue-200"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </motion.button>
          </div>
          <p className="text-[10px] text-center text-gray-400 mt-2">
            AI có thể đưa ra thông tin không chính xác. Hãy tham khảo ý kiến bác sĩ.
          </p>
        </div>
        
      </motion.div>
    </div>
  );

}