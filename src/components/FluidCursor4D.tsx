import React, { useEffect, useRef, useState } from 'react';

interface FluidCursor4DProps {
  isWarpMode?: boolean;
}

const FluidCursor4D: React.FC<FluidCursor4DProps> = ({ isWarpMode = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: -1000, lastY: -1000 });
  const trailPoints = useRef<{ x: number; y: number; age: number; vx: number; vy: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const vx = e.clientX - mouseRef.current.lastX;
      const vy = e.clientY - mouseRef.current.lastY;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.vx = vx;
      mouseRef.current.vy = vy;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;

      // Add points to 4D time trail
      trailPoints.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 1,
        vx: vx * 0.1,
        vy: vy * 0.1,
      });

      if (trailPoints.current.length > 28) {
        trailPoints.current.shift();
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render 4D Chromatic trail
      if (trailPoints.current.length > 2) {
        // 1. First pass: Cyan chromatic fringe
        ctx.beginPath();
        for (let i = 0; i < trailPoints.current.length; i++) {
          const pt = trailPoints.current[i];
          const offsetX = pt.vx * 3;
          if (i === 0) ctx.moveTo(pt.x + offsetX, pt.y);
          else ctx.lineTo(pt.x + offsetX, pt.y);
        }
        ctx.strokeStyle = isWarpMode ? 'rgba(34, 211, 238, 0.45)' : 'rgba(34, 211, 238, 0.25)';
        ctx.lineWidth = isWarpMode ? 4 : 2;
        ctx.stroke();

        // 2. Second pass: Volt-Lime core (#dfff5b)
        ctx.beginPath();
        for (let i = 0; i < trailPoints.current.length; i++) {
          const pt = trailPoints.current[i];
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isWarpMode ? 'rgba(223, 255, 91, 0.7)' : 'rgba(223, 255, 91, 0.4)';
        ctx.lineWidth = isWarpMode ? 5 : 2.5;
        ctx.stroke();

        // 3. Third pass: Emerald shadow
        ctx.beginPath();
        for (let i = 0; i < trailPoints.current.length; i++) {
          const pt = trailPoints.current[i];
          const offsetY = pt.vy * 3;
          if (i === 0) ctx.moveTo(pt.x, pt.y + offsetY);
          else ctx.lineTo(pt.x, pt.y + offsetY);
        }
        ctx.strokeStyle = isWarpMode ? 'rgba(34, 197, 94, 0.5)' : 'rgba(34, 197, 94, 0.2)';
        ctx.lineWidth = isWarpMode ? 3 : 1.5;
        ctx.stroke();

        // Age points
        for (let i = 0; i < trailPoints.current.length; i++) {
          trailPoints.current[i].age *= 0.94;
        }
        trailPoints.current = trailPoints.current.filter((p) => p.age > 0.05);
      }

      // If Warp mode is active, draw hyperspace streaks
      if (isWarpMode && mouseRef.current.x > 0) {
        const speed = Math.hypot(mouseRef.current.vx, mouseRef.current.vy);
        if (speed > 5) {
          ctx.beginPath();
          ctx.moveTo(mouseRef.current.x, mouseRef.current.y);
          ctx.lineTo(
            mouseRef.current.x - mouseRef.current.vx * 4,
            mouseRef.current.y - mouseRef.current.vy * 4
          );
          ctx.strokeStyle = 'rgba(223, 255, 91, 0.6)';
          ctx.lineWidth = Math.min(speed * 0.4, 6);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isWarpMode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40 w-full h-full block"
      aria-hidden="true"
    />
  );
};

export default FluidCursor4D;
