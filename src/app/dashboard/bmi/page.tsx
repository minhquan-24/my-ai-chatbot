"use client";

import { useState } from "react";
import { Calculator, Activity, ArrowRight, HeartHandshake, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";


export default function BMIPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const result = w / (h * h);
      setBmi(Math.round(result * 10) / 10);
    } else {
      alert("Vui lòng nhập chiều cao và cân nặng hợp lệ!");
    }
  };

  const getStatus = (bmiValue: number) => {
    if (bmiValue < 18.5) return { label: "Thiếu cân (Gầy)", color: "text-blue-500", bg: "bg-blue-50", isNormal: false };
    if (bmiValue < 24.9) return { label: "Bình thường", color: "text-green-500", bg: "bg-green-50", isNormal: true };
    if (bmiValue < 29.9) return { label: "Thừa cân", color: "text-orange-500", bg: "bg-orange-50", isNormal: false };
    return { label: "Béo phì", color: "text-red-500", bg: "bg-red-50", isNormal: false };
  };

  const statusInfo = bmi !== null ? getStatus(bmi) : null;
  const promptText = `Tôi có chỉ số BMI là ${bmi} (${statusInfo?.label}). Hãy gợi ý cho tôi một thực đơn ăn uống và chế độ tập luyện chi tiết để cải thiện chỉ số này về mức bình thường.`;

    return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-extrabold text-slate-900 flex items-center gap-3 mb-3">
          <div className="p-2.5 bg-purple-100 rounded-2xl">
            <Calculator className="text-purple-600 w-8 h-8" />
          </div>
          Cá nhân hóa Sức khỏe
        </h1>
        <p className="text-slate-500 text-lg">Phân tích chỉ số BMI để nhận lộ trình chăm sóc sức khỏe phù hợp.</p>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-3 bg-white p-8 rounded-[32px] shadow-sm border border-slate-100"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Chiều cao (cm)</label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)} 
                placeholder="Ví dụ: 170"
                className="w-full px-5 py-4 text-slate-800 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-purple-400 focus:ring-4 focus:ring-purple-50 outline-none transition-all text-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Cân nặng (kg)</label>
              <input 
                type="number" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)} 
                placeholder="Ví dụ: 65"
                className="w-full px-5 py-4 text-slate-800 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-purple-400 focus:ring-4 focus:ring-purple-50 outline-none transition-all text-lg"
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={calculateBMI} 
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-xl shadow-slate-200 text-lg"
            >
              Phân tích chỉ số
            </motion.button>
          </div>
        </motion.div>

        <div className="md:col-span-2">
          <AnimatePresence mode="wait">
            {bmi !== null && statusInfo ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`h-full p-8 rounded-[32px] border ${statusInfo.bg.replace('bg-', 'border-').replace('50', '200')} ${statusInfo.bg} flex flex-col justify-between relative overflow-hidden`}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-2xl bg-white shadow-sm ${statusInfo.color}`}>
                      <Activity className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">BMI của bạn</p>
                      <h2 className={`text-5xl font-black ${statusInfo.color}`}>{bmi}</h2>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-8">
                    <p className="text-lg text-slate-700">
                      Tình trạng: <span className={`font-bold ${statusInfo.color}`}>{statusInfo.label}</span>
                    </p>
                  </div>

                  {statusInfo.isNormal ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3 text-green-700 bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-green-100"
                    >
                      <HeartHandshake className="w-5 h-5 shrink-0 mt-1" /> 
                      <p className="text-sm leading-relaxed">Tuyệt vời! Cơ thể bạn đang ở trạng thái cân đối. Hãy duy trì chế độ này.</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      whileHover={{ x: 5 }}
                    >
                      <Link 
                        href="/dashboard/chat"
                        onClick={() => sessionStorage.setItem("medicloud_autoprompt", promptText)}
                        className="group flex items-center justify-between w-full p-4 bg-white hover:bg-slate-900 hover:text-white rounded-2xl transition-all shadow-sm border border-slate-100"
                      >
                        <div className="flex items-center gap-3">
                          <Sparkles className="w-5 h-5 text-amber-500" />
                          <span className="font-bold">Nhận tư vấn từ AI</span>
                        </div>
                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </motion.div>
                  )}
                </div>
                
                {/* Decorative background circle */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-10 bg-current ${statusInfo.color}`} />
              </motion.div>
            ) : (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full border-2 border-dashed border-slate-200 rounded-[32px] flex flex-col items-center justify-center p-8 text-center text-slate-400"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Activity className="w-8 h-8 opacity-20" />
                </div>
                <p className="font-medium">Nhập thông tin bên trái để xem kết quả phân tích</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

}