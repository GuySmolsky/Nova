import dynamic from 'next/dynamic';
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { CommandPalette } from "@/components/CommandPalette";
import { BentoGrid } from "@/components/BentoGrid";
import { NodeMap } from "@/components/NodeMap";

import LiveChart from "@/components/LiveChart";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-[var(--color-graphite)] text-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden relative">
        <div className="absolute inset-0 top-0 left-0 right-0 h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-graphite to-transparent pointer-events-none" />
        
        <div className="max-w-[1400px] mx-auto p-6 lg:p-10 relative z-10 w-full flex flex-col pt-8">
          <TopBar />
          
          <div className="flex flex-col gap-6 w-full pb-20">
            <BentoGrid />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
              <div className="lg:col-span-2">
                 <NodeMap />
              </div>
              <div className="glass-panel p-6 rounded-2xl flex flex-col min-h-[300px]">
                 <h3 className="text-gray-400 text-sm font-semibold tracking-wider mb-4">REAL-TIME INGESTION</h3>
                 <div className="flex-1 relative">
                    <LiveChart />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <CommandPalette />
    </div>
  );
}
