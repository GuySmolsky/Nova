"use client";

import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const generateData = () => {
  return Array.from({ length: 20 }).map((_, i) => ({
    time: i,
    value: 50 + Math.random() * 30, // Random baseline
  }));
};

export default function LiveChart() {
  const [data, setData] = useState(generateData());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1)];
        const lastVal = prev[prev.length - 1].value;
        const newVal = lastVal + (Math.random() - 0.5) * 15;
        newData.push({
          time: prev[prev.length - 1].time + 1,
          value: Math.max(10, Math.min(90, newVal)),
        });
        return newData;
      });
    }, 1000); // Wiggle every second

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full min-h-[250px] relative"></div>;
  }

  return (
    <div className="w-full h-full min-h-[250px] relative">
      <div className="absolute inset-0 bg-violet-900/10 blur-[50px] rounded-full pointer-events-none" />
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis stroke="#4b5563" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0B0B0C', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '8px' }}
            itemStyle={{ color: '#A855F7' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#A855F7"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
