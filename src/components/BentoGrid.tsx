"use client";

import { CountUp } from "./CountUp";
import { Cpu, Zap, Clock, ShieldCheck } from "lucide-react";

const STATS = [
  {
    label: "GPU LOAD",
    value: 84.2,
    suffix: "%",
    icon: <Cpu size={24} className="text-violet-400" />,
    color: "violet",
  },
  {
    label: "TOKEN THROUGHPUT",
    value: 12450,
    suffix: " t/s",
    icon: <Zap size={24} className="text-yellow-400" />,
    color: "yellow",
  },
  {
    label: "API LATENCY",
    value: 12,
    suffix: " ms",
    icon: <Clock size={24} className="text-blue-400" />,
    color: "blue",
  },
  {
    label: "SERVER HEALTH",
    value: 99.9,
    suffix: "%",
    decimals: 1,
    icon: <ShieldCheck size={24} className="text-green-400" />,
    color: "green",
  },
];

export const BentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {STATS.map((stat, i) => (
        <div
          key={i}
          className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:bg-[rgba(255,255,255,0.02)] transition-all"
        >
          {/* Subtle gradient glow block */}
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
             {stat.icon}
          </div>
          
          <h3 className="text-xs text-gray-500 font-bold mb-2 tracking-widest">{stat.label}</h3>
          <div className="text-3xl font-mono text-white font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
          </div>
        </div>
      ))}
    </div>
  );
};
