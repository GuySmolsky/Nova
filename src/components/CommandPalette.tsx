"use client";

import { useEffect, useState } from "react";
import { Search, Command, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const CommandPalette = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            className="w-[600px] glass-panel rounded-2xl shadow-2xl overflow-hidden border border-violet-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center px-4 py-3 border-b border-white/5">
              <Search className="text-violet-400 mr-3" size={20} />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-gray-500"
              />
              <div className="flex gap-2">
                <span className="text-xs text-gray-500 font-mono bg-white/5 px-2 py-1 rounded">esc</span>
              </div>
            </div>
            <div className="p-2 space-y-1">
              <div className="px-3 py-2 text-xs text-gray-500 font-bold uppercase tracking-wider">Suggestions</div>
              {[
                { icon: <Terminal size={16} />, label: "Restart Core Services" },
                { icon: <Command size={16} />, label: "Clear Cache" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center px-3 py-3 rounded-lg hover:bg-violet-500/20 cursor-pointer text-gray-300 hover:text-violet-300 transition-colors"
                >
                  <div className="mr-3 text-gray-400">{item.icon}</div>
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
