"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const NODES = [
  { id: 1, x: 20, y: 30 },
  { id: 2, x: 80, y: 20 },
  { id: 3, x: 50, y: 50 },
  { id: 4, x: 20, y: 80 },
  { id: 5, x: 80, y: 80 },
  { id: 6, x: 40, y: 15 },
  { id: 7, x: 90, y: 50 },
];

const CONNECTIONS = [
  [1, 3], [2, 3], [3, 4], [3, 5], [6, 2], [6, 1], [7, 2], [7, 5]
];

export const NodeMap = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const spawnParticle = () => {
      const conn = CONNECTIONS[Math.floor(Math.random() * CONNECTIONS.length)];
      const startNode = NODES.find(n => n.id === conn[0]);
      const endNode = NODES.find(n => n.id === conn[1]);
      
      if(startNode && endNode) {
         particles.push({
           x: startNode.x,
           y: startNode.y,
           targetX: endNode.x,
           targetY: endNode.y,
           progress: 0,
           speed: 0.01 + Math.random() * 0.02
         });
      }
    };

    const draw = () => {
      // Clear with trail effect
      ctx.fillStyle = "rgba(11, 11, 12, 0.2)"; // Graphite dark
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // Draw connections
      ctx.strokeStyle = "rgba(168, 85, 247, 0.1)"; // Very faint violet
      ctx.lineWidth = 1;
      CONNECTIONS.forEach(conn => {
        const start = NODES.find(n => n.id === conn[0]);
        const end = NODES.find(n => n.id === conn[1]);
        if(start && end) {
          ctx.beginPath();
          ctx.moveTo((start.x / 100) * w, (start.y / 100) * h);
          ctx.lineTo((end.x / 100) * w, (end.y / 100) * h);
          ctx.stroke();
        }
      });

      // Update and draw particles
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#A855F7";
      ctx.fillStyle = "#A855F7";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const currX = (p.x + (p.targetX - p.x) * p.progress) / 100 * w;
        const currY = (p.y + (p.targetY - p.y) * p.progress) / 100 * h;

        ctx.beginPath();
        ctx.arc(currX, currY, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Nodes
      ctx.shadowBlur = 15;
      NODES.forEach(n => {
        ctx.beginPath();
        ctx.arc((n.x / 100) * w, (n.y / 100) * h, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#A855F7"; 
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc((n.x / 100) * w, (n.y / 100) * h, 8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168, 85, 247, 0.2)";
        ctx.fill();
      });

      // Spawn new particles randomly
      if (Math.random() < 0.1) spawnParticle();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full h-[300px] glass-panel rounded-2xl relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute top-4 left-6 z-10">
        <h3 className="text-gray-400 text-sm font-semibold tracking-wider">LIVE NODE COMPUTE MAP</h3>
      </div>
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={300} 
        className="w-full h-full object-contain mix-blend-screen"
      />
      <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_50px_rgba(11,11,12,1)]" />
    </div>
  );
};
