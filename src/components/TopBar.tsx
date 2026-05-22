"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

export const TopBar = () => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between w-full pb-6 border-b border-white/5 mb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-widest text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          NOVA-01 <span className="text-violet-500 font-light">//</span> CORE INFRASTRUCTURE
        </h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-400 font-mono">
          <MapPin size={14} className="text-violet-400" />
          <span>Austin, Texas (Silicon Hills)</span>
        </div>
      </div>
      
      <div className="mt-4 md:mt-0 flex items-center gap-3 glass-panel px-4 py-2 rounded-full border border-green-500/20">
        <div className="relative flex h-3 w-3">
          <motion.span 
             animate={{ opacity: [1, 0.4, 1] }} 
             transition={{ repeat: Infinity, duration: 1.5 }}
             className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
          />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
        </div>
        <span className="text-green-400 font-mono text-sm font-semibold tracking-wider uppercase">System Online</span>
      </div>
    </header>
  );
};
