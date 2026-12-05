import React, { useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw, Sparkles, Zap, Compass, Play, Pause } from 'lucide-react';

interface HoloTesseract4DProps {
  className?: string;
  size?: number;
  interactive?: boolean;
}

// 16 Vertices of a 4D Hypercube (Tesseract) in {-1, 1}^4
const VERTICES_4D: number[][] = [];
for (let x = -1; x <= 1; x += 2) {
  for (let y = -1; y <= 1; y += 2) {
    for (let z = -1; z <= 1; z += 2) {
      for (let w = -1; w <= 1; w += 2) {
        VERTICES_4D.push([x, y, z, w]);
      }
    }
  }
}

// 32 Edges connecting vertices that differ by exactly 1 coordinate
const EDGES_4D: [number, number][] = [];
for (let i = 0; i < VERTICES_4D.length; i++) {
  for (let j = i + 1; j < VERTICES_4D.length; j++) {
    let diff = 0;
    for (let k = 0; k < 4; k++) {
      if (VERTICES_4D[i][k] !== VERTICES_4D[j][k]) diff++;
    }
    if (diff === 1) {
      EDGES_4D.push([i, j]);
    }
  }
}

const HoloTesseract4D: React.FC<HoloTesseract4DProps> = ({
  className = '',
  size = 280,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [coords4D, setCoords4D] = useState({ x: 0, y: 0, z: 0, w: 0 });

  const anglesRef = useRef({
    xy: 0,
    xz: 0,
    xw: 0,
    yz: 0,
    yw: 0,
    zw: 0,
  });

  const mouseVelocityRef = useRef({ vx: 0, vy: 0 });
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * DPR;
    canvas.height = size * DPR;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(DPR, DPR);

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Advance 4D rotation angles if not paused
      if (!isPaused) {
        anglesRef.current.xw += 0.012 * speedMultiplier + mouseVelocityRef.current.vx * 0.05;
        anglesRef.current.zw += 0.009 * speedMultiplier + mouseVelocityRef.current.vy * 0.05;
        anglesRef.current.yz += 0.007 * speedMultiplier;
        anglesRef.current.xy += 0.005 * speedMultiplier;
      }

      // Smooth damp velocity
      mouseVelocityRef.current.vx *= 0.92;
      mouseVelocityRef.current.vy *= 0.92;

      const { xw, zw, yz, xy } = anglesRef.current;

      // 4D Rotation matrices
      const cosXW = Math.cos(xw), sinXW = Math.sin(xw);
      const cosZW = Math.cos(zw), sinZW = Math.sin(zw);
      const cosYZ = Math.cos(yz), sinYZ = Math.sin(yz);
      const cosXY = Math.cos(xy), sinXY = Math.sin(xy);

      // Transform and Project 16 Vertices from 4D -> 3D -> 2D
      const projected2D: { x: number; y: number; z: number; w: number; depth: number }[] = [];

      for (let i = 0; i < VERTICES_4D.length; i++) {
        let [x, y, z, w] = VERTICES_4D[i];

        // 1. Rotate in X-W plane (The true 4D transformation!)
        const x1 = x * cosXW - w * sinXW;
        const w1 = x * sinXW + w * cosXW;

        // 2. Rotate in Z-W plane
        const z2 = z * cosZW - w1 * sinZW;
        const w2 = z * sinZW + w1 * cosZW;

        // 3. Rotate in Y-Z plane
        const y3 = y * cosYZ - z2 * sinYZ;
        const z3 = y * sinYZ + z2 * cosYZ;

        // 4. Rotate in X-Y plane
        const x4 = x1 * cosXY - y3 * sinXY;
        const y4 = x1 * sinXY + y3 * cosXY;

        // 4D Perspective projection distance (camera in 4th dimension)
        const distance4D = 2.6;
        const scale4D = 1 / (distance4D - w2 * 0.7);

        // Projected 3D coordinates
        const x3D = x4 * scale4D;
        const y3D = y4 * scale4D;
        const z3D = z3 * scale4D;

        // 3D Perspective projection to 2D screen
        const distance3D = 2.4;
        const scale2D = 1 / (distance3D - z3D * 0.6);

        const screenX = size / 2 + x3D * scale2D * (size * 0.44);
        const screenY = size / 2 + y3D * scale2D * (size * 0.44);

        projected2D.push({
          x: screenX,
          y: screenY,
          z: z3D,
          w: w2,
          depth: scale4D * scale2D,
        });
      }

      // Update sample coordinates for UI display
      if (projected2D[0]) {
        setCoords4D({
          x: Number(projected2D[0].x.toFixed(1)),
          y: Number(projected2D[0].y.toFixed(1)),
          z: Number((projected2D[0].z * 10).toFixed(2)),
          w: Number((projected2D[0].w * 10).toFixed(2)),
        });
      }

      // Draw subtle energy sphere inside tesseract
      const gradCenter = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size * 0.45);
      gradCenter.addColorStop(0, 'rgba(223, 255, 91, 0.15)');
      gradCenter.addColorStop(0.5, 'rgba(34, 211, 238, 0.05)');
      gradCenter.addColorStop(1, 'transparent');
      ctx.fillStyle = gradCenter;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Draw 32 Edges with depth-based gradient colors
      for (const [i, j] of EDGES_4D) {
        const p1 = projected2D[i];
        const p2 = projected2D[j];

        const avgW = (p1.w + p2.w) / 2;
        const normalizedW = (avgW + 1.2) / 2.4; // 0 to 1

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        // Color shifts between Volt-Lime (#dfff5b), Emerald (#22c55e), and Cyan (#22d3ee) based on 4D W coordinate!
        const alpha = Math.max(0.18, Math.min(0.9, (p1.depth + p2.depth) * 0.4));
        if (normalizedW > 0.6) {
          ctx.strokeStyle = `rgba(223, 255, 91, ${alpha})`; // Volt Lime (Front in 4D)
          ctx.lineWidth = 1.6;
        } else if (normalizedW > 0.3) {
          ctx.strokeStyle = `rgba(34, 197, 94, ${alpha * 0.85})`; // Emerald
          ctx.lineWidth = 1.2;
        } else {
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha * 0.75})`; // Cyan (Deeper in 4D)
          ctx.lineWidth = 1.0;
        }

        ctx.stroke();
      }

      // Draw 16 Glowing 4D Vertices
      for (const p of projected2D) {
        const nodeRadius = Math.max(2, 4 * p.depth);
        const normW = (p.w + 1.2) / 2.4;

        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);

        if (normW > 0.5) {
          ctx.fillStyle = '#dfff5b';
          ctx.shadowColor = '#dfff5b';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = '#22d3ee';
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 6;
        }

        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [size, isPaused, speedMultiplier]);

  // Drag interaction to manually rotate in 4D space
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMouseRef.current.x;
    const dy = e.clientY - lastMouseRef.current.y;
    mouseVelocityRef.current = { vx: dx * 0.005, vy: dy * 0.005 };
    anglesRef.current.xw += dx * 0.015;
    anglesRef.current.zw += dy * 0.015;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 4D Canvas Container with ambient holographic ring */}
      <div className="relative group cursor-grab active:cursor-grabbing">
        
        {/* Outer glowing halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#dfff5b]/20 via-emerald-500/10 to-cyan-500/20 blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
        
        {/* Rotating cyber radar ring */}
        <div className="absolute -inset-2 rounded-full border border-[#dfff5b]/20 border-dashed animate-spin [animation-duration:22s] pointer-events-none" />
        <div className="absolute -inset-5 rounded-full border border-cyan-400/10 animate-spin [animation-duration:35s] [animation-direction:reverse] pointer-events-none" />

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 rounded-2xl block"
        />

        {/* 4D Coordinates HUD overlay */}
        <div className="absolute top-2 left-2 z-20 px-2 py-1 rounded-md bg-black/75 border border-white/10 text-[9px] font-mono text-slate-300 pointer-events-none backdrop-blur-md">
          <div className="flex items-center gap-1.5 text-[#dfff5b] font-bold">
            <Compass size={10} />
            <span>4D TESSERACT HYPERCUBE</span>
          </div>
          <div className="text-[8px] text-slate-400 mt-0.5">
            X:{coords4D.x} Y:{coords4D.y} Z:{coords4D.z} <span className="text-[#dfff5b] font-bold">W:{coords4D.w}</span>
          </div>
        </div>

        {/* Status Mode Badge */}
        <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded-full bg-[#141a15]/90 border border-[#dfff5b]/40 text-[9px] font-mono text-[#dfff5b] flex items-center gap-1 shadow-md pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#dfff5b] animate-ping" />
          <span>4TH DIMENSION ACTIVE</span>
        </div>
      </div>

      {/* Quick interactive controls */}
      {interactive && (
        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/[0.08] text-[10px] font-mono text-slate-400">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-1.5 rounded bg-white/5 hover:bg-[#dfff5b]/20 hover:text-[#dfff5b] transition-colors flex items-center gap-1"
            title={isPaused ? 'Reprendre' : 'Pause 4D'}
          >
            {isPaused ? <Play size={10} /> : <Pause size={10} />}
            <span>{isPaused ? 'Play' : 'Pause'}</span>
          </button>

          <button
            onClick={() => setSpeedMultiplier((prev) => (prev >= 2 ? 0.5 : prev + 0.5))}
            className="px-2 py-1 rounded bg-white/5 hover:bg-[#dfff5b]/20 hover:text-[#dfff5b] transition-colors"
          >
            Vitesse: {speedMultiplier}x
          </button>

          <span className="text-[9px] text-slate-500 italic hidden sm:inline">
            (Glissez la souris pour faire pivoter en 4D)
          </span>
        </div>
      )}
    </div>
  );
};

export default HoloTesseract4D;
