"use client";

import { useState, useEffect } from "react";
import { Activity, Server, Database, Settings, Shield, Search } from "lucide-react";
import { motion } from "framer-motion";

export const Sidebar = () => {
  const [isHovered, setIsHovered] = useState(false);

  const menuItems = [
    { icon: <Activity size={22} />, label: "Dashboard" },
    { icon: <Server size={22} />, label: "Nodes" },
    { icon: <Database size={22} />, label: "Storage" },
    { icon: <Shield size={22} />, label: "Security" },
    { icon: <Settings size={22} />, label: "Settings" },
  ];

  return (
    <motion.aside
      initial={{ width: "80px" }}
      animate={{ width: isHovered ? "240px" : "80px" }}
      className="glass-panel h-screen border-r border-[rgba(255,255,255,0.05)] flex flex-col items-center py-8 relative z-20 shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-4 left-0 w-full flex justify-center">
        <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
           <span className="font-bold text-violet-400">N</span>
        </div>
      </div>

      <nav className="mt-20 flex flex-col gap-6 w-full px-4">
        {menuItems.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 cursor-pointer p-3 rounded-xl transition-all duration-300 group
              hover:bg-violet-500/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]`}
            title={!isHovered ? item.label : ""}
          >
            <div className="text-gray-400 group-hover:text-violet-400 transition-colors drop-shadow-none group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">
              {item.icon}
            </div>
            {isHovered && (
               <motion.span
                 initial={{ opacity: 0, x: -10 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="text-sm font-medium text-gray-300 group-hover:text-white"
               >
                 {item.label}
               </motion.span>
            )}
          </div>
        ))}
      </nav>
      
      <div className="mt-auto px-4 w-full">
         <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/30 border border-white/5 cursor-pointer hover:bg-white/5 transition-all w-full">
            <Search size={22} className="text-gray-400" />
            {isHovered && (
               <span className="text-xs text-gray-500 font-mono whitespace-nowrap">Ctrl + K</span>
            )}
         </div>
      </div>
    </motion.aside>
  );
};
