"use client";

import { useState } from "react";
import { Flame, AlertTriangle, Droplet, Wind, ChevronDown, ChevronUp, Stethoscope, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";


export default function FirstAidPage() {
  const[openIndex, setOpenIndex] = useState<number | null>(0);

  const guides =[
    {
      title: "Sơ cứu Bỏng (Nước sôi, Lửa)",
      icon: <Flame className="w-6 h-6 text-orange-500" />,
      content:[
        "1. Lập tức ngâm phần bị bỏng vào nước mát (không dùng nước đá lạnh) từ 15-20 phút.",
        "2. Không làm vỡ các bọng nước trên da.",
        "3. Che phủ vết thương bằng gạc vô trùng hoặc vải sạch, không có nilon.",
        "4. Nếu vết bỏng lớn hơn bàn tay hoặc ở mặt, háng... hãy đến bệnh viện ngay."
      ]
    },
    {
      title: "Sơ cứu Hóc dị vật (Nghiệm pháp Heimlich)",
      icon: <Wind className="w-6 h-6 text-red-500" />,
      content:[
        "1. Đứng ra sau lưng nạn nhân, vòng hai tay ôm lấy eo.",
        "2. Nắm chặt bàn tay thành nắm đấm, đặt ngón cái ngay trên rốn nạn nhân.",
        "3. Bàn tay kia ôm lấy nắm đấm.",
        "4. Giật mạnh từ trước ra sau, từ dưới lên trên 5 lần dứt khoát.",
        "5. Lặp lại cho đến khi dị vật văng ra."
      ]
    },
    {
      title: "Sơ cứu Chảy máu nghiêm trọng",
      icon: <Droplet className="w-6 h-6 text-red-600" />,
      content:[
        "1. Yêu cầu nạn nhân nằm hoặc ngồi xuống.",
        "2. Dùng gạc sạch hoặc mảnh vải dày ấn chặt trực tiếp lên vết thương để cầm máu.",
        "3. Nâng cao vùng bị thương cao hơn tim (nếu là tay hoặc chân).",
        "4. Nếu máu thấm ướt băng, KHÔNG tháo ra, hãy đắp thêm một lớp băng khác lên trên.",
        "5. Gọi ngay cấp cứu 115."
      ]
    },
    {
      title: "Sơ cứu khi bị Động vật cắn",
      icon: <AlertTriangle className="w-6 h-6 text-yellow-600" />,
      content:[
        "1. Rửa vết thương ngay lập tức dưới vòi nước chảy liên tục trong 10-15 phút.",
        "2. Rửa lại nhẹ nhàng bằng xà phòng, cồn hoặc povidine-iodine.",
        "3. Lau khô và băng nhẹ vết thương lại.",
        "4. Đến ngay cơ sở y tế gần nhất để tiêm phòng Dại và Uốn ván. KHÔNG TỰ CHỮA MẸO."
      ]
    }
  ];

    return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-red-100 rounded-2xl">
                <Stethoscope className="text-red-600 w-8 h-8" />
              </div>
              Phản ứng Nhanh
            </h1>
            <p className="text-slate-500 text-lg max-w-xl leading-relaxed">
              Hướng dẫn xử lý nhanh các tình huống tai nạn thường gặp. Hãy giữ bình tĩnh và thao tác đúng cách.
            </p>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Tìm kiếm hướng dẫn..." 
              className="pl-12 pr-6 py-3.5 bg-white border border-slate-100 rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-200 transition-all w-full md:w-72"
            />
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        {guides.map((guide, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
              openIndex === index 
                ? "bg-white border-blue-100 shadow-xl shadow-blue-500/5" 
                : "bg-white/70 border-slate-100 shadow-sm hover:border-slate-200"
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-8 py-6 flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-5">
                <motion.div 
                  animate={{ 
                    scale: openIndex === index ? 1.1 : 1,
                    rotate: openIndex === index ? [0, -10, 10, 0] : 0
                  }}
                  className={`p-3 rounded-2xl transition-colors ${openIndex === index ? 'bg-slate-900 text-white' : 'bg-slate-50'}`}
                >
                  {guide.icon}
                </motion.div>
                <h3 className={`text-xl font-bold transition-colors ${openIndex === index ? 'text-slate-900' : 'text-slate-700'}`}>
                  {guide.title}
                </h3>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <ChevronDown className={`w-6 h-6 ${openIndex === index ? 'text-slate-900' : 'text-slate-400'}`} />
              </motion.div>
            </button>
            
            <AnimatePresence>
              {openIndex === index && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-8 pb-8 pt-2">
                    <div className="bg-slate-50/80 rounded-[24px] p-8 border border-slate-100">
                      <ul className="space-y-4">
                        {guide.content.map((step, stepIndex) => (
                          <motion.li 
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: stepIndex * 0.1 }}
                            key={stepIndex} 
                            className="flex gap-3 text-slate-700 leading-relaxed font-medium"
                          >
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400">
                              {stepIndex + 1}
                            </span>
                            {step.split(". ")[1]}
                          </motion.li>
                        ))}
                      </ul>
                      <motion.div 
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold flex items-center gap-3 border border-red-100"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                          <AlertTriangle className="w-5 h-5" />
                        </div>
                        <p>Ghi nhớ: Luôn gọi 115 trong các trường hợp nguy hiểm đến tính mạng!</p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );

}