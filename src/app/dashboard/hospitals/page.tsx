"use client";

import { useState } from "react";
import { Search, MapPin, Navigation, Sparkles, Locate } from "lucide-react";
import { motion } from "motion/react";


export default function HospitalsPage() {
  const [address, setAddress] = useState("");
  const [searchQuery, setSearchQuery] = useState("Bệnh viện gần nhất");

  const handleSearch = () => {
    if (address.trim()) {
      setSearchQuery(`Bệnh viện, cơ sở y tế gần ${address}`);
    }
  };

  const openGoogleMaps = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`;
    window.open(mapsUrl, "_blank");
  };

    return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-extrabold text-slate-900 flex items-center gap-3 mb-3">
          <div className="p-2.5 bg-emerald-100 rounded-2xl">
            <MapPin className="text-emerald-600 w-8 h-8" />
          </div>
          Bản đồ Y tế
        </h1>
        <p className="text-slate-500 text-lg">Tìm kiếm các cơ sở y tế, bệnh viện và nhà thuốc uy tín trong khu vực của bạn.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <div className="flex-1 relative group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 p-1 bg-slate-100 rounded-lg group-focus-within:bg-emerald-500 group-focus-within:text-white transition-all">
            <MapPin className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Nhập quận, huyện hoặc tên đường..." 
            className="w-full pl-16 pr-6 py-4.5 rounded-[24px] text-slate-800 border border-slate-100 bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-200 outline-none transition-all shadow-sm text-lg"
          />
        </div>
        
        <div className="flex gap-3">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSearch}
            className="flex-1 md:flex-none px-8 py-4.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-[24px] transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Tìm kiếm
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openGoogleMaps}
            className="p-4.5 bg-white text-emerald-600 border border-slate-100 rounded-[24px] shadow-sm hover:border-emerald-200 transition-all flex items-center justify-center"
            title="Mở Google Maps"
          >
            <Navigation className="w-6 h-6" />
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative bg-white p-3 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 h-[65vh] min-h-[450px] group"
      >
        <div className="absolute top-8 right-8 z-10">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3"
          >
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-bold text-slate-700">Đang hiển thị khu vực: {address || "Hiện tại"}</span>
          </motion.div>
        </div>
        
        <iframe
          width="100%"
          height="100%"
          className="rounded-[32px] border-none grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(searchQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
          allowFullScreen
        ></iframe>
        
        <div className="absolute bottom-10 left-10 z-10 pointer-events-none">
          <div className="p-4 bg-slate-900/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="flex items-center gap-2 text-white">
              <Locate className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-widest">Live Map View</span>
            </div>
          </div>
        </div>
      </motion.div>
      
      <p className="mt-6 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-amber-400" />
        Sử dụng dữ liệu từ Google Maps Real-time
      </p>
    </div>
  );

}