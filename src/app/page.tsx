"use client";

// "use client";

// import { useState, useRef, useEffect } from "react";
// import { Send, Bot, User, HeartPulse, Loader2, Copy, Check, Trash2, X } from "lucide-react";
// import ReactMarkdown from 'react-markdown';

// const DEFAULT_MESSAGE = { 
//   role: "bot", 
//   text: "Xin chào! Mình là AI Chatbot chạy trên nền tảng Serverless Cloud. Mình có thể giúp gì cho bạn hôm nay?" 
// };

// export default function Home() {
//   const[messages, setMessages] = useState([DEFAULT_MESSAGE]);
//   const [input, setInput] = useState("");
//   const[isLoading, setIsLoading] = useState(false);
//   const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   const SUGGESTED_PROMPTS =[
//   "Trị ho tại nhà",
//   "Thực đơn giảm cân",
//   "Cách sơ cứu bỏng nước sôi",
//   "Dấu hiệu sốt xuất huyết"
// ];

//   useEffect(() => {
//     const savedChat = localStorage.getItem("chat_history");
//     if (savedChat) {
//       setMessages(JSON.parse(savedChat));
//     }
//   },[]);

//   useEffect(() => {
//     localStorage.setItem("chat_history", JSON.stringify(messages));
//     scrollToBottom();
//   }, [messages]);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   const handleCopy = (text: string, index: number) => {
//     navigator.clipboard.writeText(text);
//     setCopiedIndex(index);
//     setTimeout(() => setCopiedIndex(null), 2000); 
//   };

//   // Hàm xóa TẤT CẢ tin nhắn
//   const handleClearAll = () => {
//     if (confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử trò chuyện?")) {
//       setMessages([DEFAULT_MESSAGE]);
//       localStorage.removeItem("chat_history");
//     }
//   };

//   // Hàm xóa MỘT tin nhắn cụ thể
//   const handleDeleteMessage = (indexToDelete: number) => {
//     setMessages(prevMessages => prevMessages.filter((_, index) => index !== indexToDelete));
//   };

//   const handleSendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = input.trim();
//     const newMessages = [...messages, { role: "user", text: userMessage }];
    
//     setMessages(newMessages);
//     setInput("");
//     setIsLoading(true);

//     try {
//       const apiMessages = newMessages.filter((msg, index) => !(index === 0 && msg.text === DEFAULT_MESSAGE.text));

//       const response = await fetch("/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ messages: apiMessages }), 
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
//       } else {
//         setMessages((prev) =>[...prev, { role: "bot", text: "❌ Oops, có lỗi từ Serverless: " + data.error }]);
//       }
//     } catch (error) {
//       setMessages((prev) =>[...prev, { role: "bot", text: "❌ Mất kết nối đến Cloud Serverless." }]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-100 p-2 md:p-4">
//       <div className="w-full max-w-3xl h-[90vh] md:h-[85vh] flex flex-col bg-white/90 backdrop-blur-lg rounded-2xl md:rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
        
//         {/* Header */}
//         <div className="flex items-center justify-between px-4 md:px-6 py-4 bg-white/50 border-b border-gray-100">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
//               <HeartPulse className="w-5 h-5 md:w-6 md:h-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-lg md:text-xl font-bold text-gray-800 tracking-tight">AI Cloud Chatbot</h1>
//               <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
//                 <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-green-500"></span>
//                 </span>
//                 Serverless Active
//               </div>
//             </div>
//           </div>
          
//           <button 
//             onClick={handleClearAll}
//             className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1"
//             title="Xóa toàn bộ lịch sử"
//           >
//             <Trash2 className="w-5 h-5" />
//             <span className="hidden md:inline text-sm font-medium">Clear All</span>
//           </button>
//         </div>

//         {/* Khung tin nhắn */}
//         <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth">
//           {messages.map((msg, index) => (
//             <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-end gap-2 group`}>
              
//               {/* Avatar Bot */}
//               {msg.role === "bot" && (
//                 <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex justify-center items-center border border-purple-200 mb-1 shrink-0">
//                   <Bot className="w-5 h-5 text-purple-600" />
//                 </div>
//               )}

//               {/* Bong bóng tin nhắn */}
//               <div className="relative max-w-[75%] md:max-w-[70%] flex flex-col gap-1">
//                 <div
//                   className={`px-4 py-3 md:px-5 md:py-3 rounded-2xl text-[14px] md:text-[15px] leading-relaxed shadow-sm ${
//                     msg.role === "user"
//                       ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none whitespace-pre-wrap"
//                       : "bg-white border border-gray-100 text-gray-800 rounded-bl-none"
//                   }`}
//                 >
//                   {msg.role === "bot" ? (
//                     <div className="prose prose-sm md:prose-base max-w-none prose-p:my-1 text-gray-800">
//                       <ReactMarkdown>{msg.text}</ReactMarkdown>
//                     </div>
//                   ) : (
//                     <span>{msg.text}</span>
//                   )}
//                 </div>

//                 {/* Các nút hành động (Copy & Xóa) cho từng tin nhắn */}
//                 <div className={`flex gap-1 items-center md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 ${msg.role === "user" ? "justify-end mr-1" : "justify-start ml-1"}`}>
                  
//                   {/* Nút Copy */}
//                   <button
//                     onClick={() => handleCopy(msg.text, index)}
//                     className="p-1.5 text-gray-400 hover:text-blue-600 bg-white/50 hover:bg-white rounded-md transition-colors"
//                     title="Copy text"
//                   >
//                     {copiedIndex === index ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
//                   </button>

//                   {/* Nút Xóa một tin nhắn (Không cho xóa câu chào mặc định đầu tiên) */}
//                   {index !== 0 && (
//                      <button
//                       onClick={() => handleDeleteMessage(index)}
//                       className="p-1.5 text-gray-400 hover:text-red-500 bg-white/50 hover:bg-white rounded-md transition-colors"
//                       title="Xóa tin nhắn này"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   )}
//                 </div>
//               </div>

//               {/* Avatar User */}
//               {msg.role === "user" && (
//                 <div className="w-8 h-8 rounded-full bg-blue-100 flex justify-center items-center border border-blue-200 mb-1 shrink-0">
//                   <User className="w-5 h-5 text-blue-600" />
//                 </div>
//               )}
//             </div>
//           ))}

//           {/* Hiệu ứng Loading */}
//           {isLoading && (
//             <div className="flex justify-start items-end gap-2">
//               <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex justify-center items-center border border-purple-200 mb-1">
//                 <Bot className="w-5 h-5 text-purple-600" />
//               </div>
//               <div className="bg-white border border-gray-100 px-5 py-4 rounded-2xl rounded-bl-none flex gap-1 shadow-sm">
//                 <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
//                 <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
//                 <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>
        
//         <div className="flex gap-2 p-2 overflow-x-auto hide-scrollbar">
//   {SUGGESTED_PROMPTS.map((prompt, index) => (
//     <button
//       key={index}
//       onClick={() => setInput(prompt)}
//       className="whitespace-nowrap px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full text-sm font-medium transition-colors border border-blue-200"
//     >
//       {prompt}
//     </button>
//   ))}
// </div>

//         {/* Khung nhập */}
//         <div className="p-3 md:p-4 bg-white/50 border-t border-gray-100">
//           <div className="flex items-center gap-2 md:gap-3 bg-white p-1.5 md:p-2 rounded-2xl border border-gray-200 shadow-inner">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
//               placeholder="Nhập câu hỏi..."
//               className="flex-1 bg-transparent px-3 py-2 outline-none text-sm md:text-base text-gray-700 placeholder-gray-400"
//               disabled={isLoading}
//             />
//             <button
//               onClick={handleSendMessage}
//               disabled={isLoading || !input.trim()}
//               className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 disabled:opacity-50 text-white p-2.5 md:p-3 rounded-xl transition-all duration-200 ease-in-out shadow-md"
//             >
//               {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
//             </button>
//           </div>
//         </div>
        
//       </div>
//     </div>
//   );
// }

// src/app/page.tsx
import Link from "next/link";
import { Activity, Stethoscope, MapPin, MessageSquare, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-blue-200 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 25, repeat: Infinity, delay: 2 }}
          className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-cyan-200 rounded-full blur-[100px]"
        />
      </div>

      <header className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-200">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">MediCloud</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link 
            href="/dashboard/chat" 
            className="group px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-medium rounded-full transition-all flex items-center gap-2 hover:shadow-md"
          >
            Vào ứng dụng
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-24 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Healthcare Assistant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
            Trợ lý Y tế thông minh <br className="hidden md:block"/> 
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Dành cho mọi nhà</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Tra cứu triệu chứng, tìm kiếm cơ sở y tế gần nhất và nhận tư vấn sức khỏe miễn phí 24/7 từ AI tiên tiến trên nền tảng Serverless Cloud.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                href="/dashboard/chat" 
                className="inline-flex items-center gap-2 px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white text-lg font-bold rounded-2xl transition-all shadow-xl shadow-slate-200"
              >
                Trải nghiệm ngay <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="px-10 py-4 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-lg font-bold rounded-2xl transition-all">
                Tìm hiểu thêm
              </button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-32 max-w-6xl mx-auto text-left"
        >
          {[
            { 
              icon: MessageSquare, 
              title: "Chatbot AI Y tế", 
              desc: "Hỏi đáp triệu chứng, tư vấn dinh dưỡng và sơ cứu khẩn cấp với độ chính xác cao.",
              color: "blue"
            },
            { 
              icon: MapPin, 
              title: "Tìm bệnh viện gần bạn", 
              desc: "Xác định cơ sở y tế, phòng khám và nhà thuốc gần nhất chỉ với 1 cú click.",
              color: "emerald"
            },
            { 
              icon: Stethoscope, 
              title: "Theo dõi chỉ số (BMI)", 
              desc: "Đánh giá tình trạng cơ thể và nhận gợi ý thực đơn phù hợp để cải thiện sức khỏe.",
              color: "indigo"
            }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 bg-white/70 backdrop-blur-sm rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className={`w-14 h-14 bg-${feature.color}-50 rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon className={`w-7 h-7 text-${feature.color}-600`} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <footer className="container mx-auto px-6 py-12 border-t border-slate-100 mt-20 text-center text-slate-400 text-sm relative z-10">
        <p>© 2024 MediCloud AI. All rights reserved.</p>
      </footer>
    </div>
  );
}