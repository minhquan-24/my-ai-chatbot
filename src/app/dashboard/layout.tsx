"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, MessageSquare, MapPin, Calculator, Home, BookPlus } from "lucide-react";
import { motion } from "motion/react";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems =[
    { name: "Chat tư vấn AI", icon: MessageSquare, href: "/dashboard/chat" },
    { name: "Tìm cơ sở Y tế", icon: MapPin, href: "/dashboard/hospitals" },
    { name: "Cẩm nang Sơ cứu", icon: BookPlus, href: "/dashboard/first-aid" },
    { name: "Công cụ tính BMI", icon: Calculator, href: "/dashboard/bmi" }, 
  ];

    return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <motion.aside 
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm hidden md:flex"
      >
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
          >
            <Activity className="w-6 h-6 text-blue-600 mr-2" />
          </motion.div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">MediCloud</span>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative block group"
              >
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? "text-blue-700" 
                    : "text-gray-600 hover:text-gray-900"
                }`}>
                  {isActive && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-blue-50 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className={`w-5 h-5 z-10 ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} />
                  <span className="z-10">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-all group">
            <Home className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            <span className="font-medium">Về trang chủ</span>
          </Link>
        </div>
      </motion.aside>

      <main className="flex-1 overflow-y-auto bg-slate-50/50">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={pathname}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );

}