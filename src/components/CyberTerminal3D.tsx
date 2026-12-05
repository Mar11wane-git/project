import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Terminal,
  Activity,
  Play,
  Zap,
  Layers,
  Database,
  Code2,
  Server,
  Compass,
  Boxes
} from 'lucide-react';
import HoloTesseract4D from './HoloTesseract4D';

interface CyberTerminal3DProps {
  onOpenCV?: () => void;
  is4DWarp?: boolean;
}

type TabType = 'monetique' | 'tesseract4d' | 'react' | 'laravel' | 'sql';

const CyberTerminal3D: React.FC<CyberTerminal3DProps> = ({ is4DWarp = false }) => {
  const [activeTab, setActiveTab] = useState<TabType>('monetique');
  const [isRunningPreview, setIsRunningPreview] = useState(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ px: 0, py: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const targetPos = useRef({ px: 0, py: 0 });
  const currentPos = useRef({ px: 0, py: 0 });

  // Mouse & Scroll 4D Parallax Loop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / innerHeight - 0.5) * 2;
      targetPos.current = { px: x, py: y };
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight * 1.5, 800);
      setScrollProgress(Math.min(window.scrollY / maxScroll, 1));
    };

    const updateLoop = () => {
      currentPos.current.px += (targetPos.current.px - currentPos.current.px) * 0.08;
      currentPos.current.py += (targetPos.current.py - currentPos.current.py) * 0.08;
      setMousePos({
        px: Number(currentPos.current.px.toFixed(4)),
        py: Number(currentPos.current.py.toFixed(4)),
      });
      rafRef.current = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerKey = (key: string) => {
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 250);
  };

  return (
    <div
      ref={containerRef}
      className="cyber-scene relative w-full max-w-[560px] lg:max-w-[640px] h-[490px] sm:h-[530px] flex items-center justify-center select-none"
      style={{
        perspective: '1400px',
        perspectiveOrigin: '50% 20%',
      }}
    >
      {/* 4D Floating Technology Orbiters in Space */}
      <div
        className="pointer-events-none absolute -top-5 -left-4 z-30 p-2.5 rounded-2xl bg-[#141a15]/90 border border-[#dfff5b]/40 backdrop-blur-md shadow-2xl flex items-center gap-2 transition-transform duration-200"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${mousePos.px * -22}px, ${mousePos.py * -16}px, 60px)`,
        }}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#dfff5b] animate-ping" />
        <span className="text-[11px] font-mono font-bold text-[#dfff5b]">
          4D HPS Engine Active
        </span>
      </div>

      <div
        className="pointer-events-none absolute -bottom-3 -right-4 z-30 p-2.5 rounded-2xl bg-[#141a15]/90 border border-cyan-400/40 backdrop-blur-md shadow-2xl flex items-center gap-2 transition-transform duration-200"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${mousePos.px * 20}px, ${mousePos.py * 16}px, 50px)`,
        }}
      >
        <Code2 size={15} className="text-cyan-400" />
        <span className="text-[11px] font-mono font-bold text-cyan-300">
          Full-Stack Hyper-Drive
        </span>
      </div>

      <div
        className="pointer-events-none absolute top-1/2 -right-8 z-30 p-2 rounded-xl bg-[#141a15]/85 border border-emerald-400/30 backdrop-blur-md shadow-xl hidden sm:flex items-center gap-1.5"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translate3d(${mousePos.px * 25}px, ${mousePos.py * 20}px, 70px)`,
        }}
      >
        <Boxes size={14} className="text-[#dfff5b]" />
        <span className="text-[10px] font-mono text-[#dfff5b] font-semibold">Tesseract 4D Matrix</span>
      </div>

      {/* Ambient reactive floor shadow */}
      <div
        className="pointer-events-none absolute -bottom-6 w-4/5 h-28 rounded-full blur-3xl opacity-45 transition-all duration-300"
        style={{
          background:
            is4DWarp || activeTab === 'tesseract4d'
              ? 'radial-gradient(circle, rgba(223, 255, 91, 0.6) 0%, rgba(34, 211, 238, 0.35) 45%, transparent 70%)'
              : activeTab === 'monetique'
              ? 'radial-gradient(circle, rgba(223, 255, 91, 0.5) 0%, rgba(34, 197, 94, 0.25) 50%, transparent 70%)'
              : 'radial-gradient(circle, rgba(34, 211, 238, 0.45) 0%, rgba(20, 184, 166, 0.25) 50%, transparent 70%)',
          transform: `translate3d(${mousePos.px * 26}px, ${scrollProgress * 20}px, 0) scale(${1 + Math.abs(mousePos.py) * 0.14})`,
        }}
      />

      {/* 3D Floating Device Body */}
      <div
        className="cyber-floating w-[92%] sm:w-[94%] max-w-[560px] h-[350px] sm:h-[380px] relative will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          transform: `
            translate3d(0, ${scrollProgress * -25}px, 0)
            rotateX(calc(-14deg + ${mousePos.py * 9}deg - ${scrollProgress * 12}deg))
            rotateY(calc(-16deg + ${mousePos.px * 13}deg))
          `,
        }}
      >
        {/* UPPER SCREEN / DISPLAY (standing 3D plane) */}
        <div
          className="cyber-screen-lid absolute inset-0 rounded-[1.35rem] p-3 sm:p-3.5 shadow-2xl flex flex-col"
          style={{
            transformOrigin: '50% 100%',
            transform: 'rotateX(14deg)',
            transformStyle: 'preserve-3d',
            background: 'linear-gradient(160deg, #272f29, #171d18 42%, #0d110e)',
            boxShadow: `
              inset 0 0 0 1px rgba(255, 255, 255, 0.16),
              inset 0 2px 4px rgba(255, 255, 255, 0.12),
              0 25px 60px -15px rgba(0, 0, 0, 0.95),
              0 0 65px -10px rgba(223, 255, 91, ${is4DWarp ? 0.4 : 0.25})
            `,
          }}
        >
          {/* Top Notch & Camera / Optical sensor */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a0d0b] border border-white/20" />
            <span className="w-1 h-1 rounded-full bg-[#dfff5b] animate-pulse shadow-[0_0_8px_#dfff5b]" />
          </div>

          {/* Screen Display Frame with 3D pop */}
          <div
            className="relative w-full h-full rounded-xl bg-[#090c0a] border border-black/90 overflow-hidden flex flex-col shadow-inner"
            style={{ transform: 'translateZ(2px)' }}
          >
            {/* Screen Glare Overlay */}
            <div
              className="absolute inset-0 pointer-events-none z-30"
              style={{
                background:
                  'linear-gradient(115deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 28%, transparent 48%)',
              }}
            />

            {/* Window Titlebar */}
            <div className="h-8 bg-[#111612] border-b border-white/[0.08] px-3 flex items-center justify-between shrink-0 relative z-20">
              {/* Window dots */}
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block hover:opacity-100 cursor-pointer" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block hover:opacity-100 cursor-pointer" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block hover:opacity-100 cursor-pointer" />
                <span className="text-[10px] font-mono text-[#eef3ea]/60 ml-2 hidden sm:inline">
                  marouane@hps-4d-core:~$
                </span>
              </div>

              {/* Status Badge & Executer Button */}
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>4D TEMPORAL SYNC</span>
                </div>
                <button
                  onClick={() => setIsRunningPreview(!isRunningPreview)}
                  className="px-2 py-0.5 rounded bg-[#dfff5b]/15 hover:bg-[#dfff5b]/30 border border-[#dfff5b]/40 text-[#dfff5b] text-[10px] font-mono flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(223,255,91,0.2)] active:scale-95"
                >
                  <Play size={9} />
                  <span>{isRunningPreview ? 'Voir Code' : 'Stream 4D'}</span>
                </button>
              </div>
            </div>

            {/* Editor Tab Bar including 4D Tesseract */}
            <div className="h-7 bg-[#0c100d] border-b border-white/[0.06] flex items-center px-2 gap-1 overflow-x-auto relative z-20 text-[11px] font-mono">
              <button
                onClick={() => {
                  setActiveTab('monetique');
                  setIsRunningPreview(false);
                }}
                className={`px-2.5 py-1 rounded-t flex items-center gap-1.5 transition-colors shrink-0 ${
                  activeTab === 'monetique'
                    ? 'bg-[#151b16] text-[#dfff5b] border-t-2 border-[#dfff5b]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Activity size={12} className="text-[#dfff5b]" />
                <span>HPS_Batch.sh</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('tesseract4d');
                  setIsRunningPreview(false);
                }}
                className={`px-2.5 py-1 rounded-t flex items-center gap-1.5 transition-colors shrink-0 ${
                  activeTab === 'tesseract4d'
                    ? 'bg-[#151b16] text-[#dfff5b] border-t-2 border-[#dfff5b] shadow-[0_0_10px_rgba(223,255,91,0.2)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Boxes size={12} className="text-[#dfff5b] animate-spin [animation-duration:12s]" />
                <span className="font-bold text-[#dfff5b]">Holo_4D.tesseract</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('react');
                  setIsRunningPreview(false);
                }}
                className={`px-2.5 py-1 rounded-t flex items-center gap-1.5 transition-colors shrink-0 ${
                  activeTab === 'react'
                    ? 'bg-[#151b16] text-cyan-300 border-t-2 border-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-cyan-400">⚛</span>
                <span>App.tsx</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('laravel');
                  setIsRunningPreview(false);
                }}
                className={`px-2.5 py-1 rounded-t flex items-center gap-1.5 transition-colors shrink-0 ${
                  activeTab === 'laravel'
                    ? 'bg-[#151b16] text-red-300 border-t-2 border-red-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-red-400">♦</span>
                <span>RH_Api.php</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('sql');
                  setIsRunningPreview(false);
                }}
                className={`px-2.5 py-1 rounded-t flex items-center gap-1.5 transition-colors shrink-0 ${
                  activeTab === 'sql'
                    ? 'bg-[#151b16] text-amber-300 border-t-2 border-amber-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-amber-400">🗄</span>
                <span>Oracle.sql</span>
              </button>
            </div>

            {/* Screen Content Area */}
            <div className="flex-1 p-3 font-mono text-[11px] sm:text-xs overflow-y-auto bg-[#0a0e0b] relative z-10 text-slate-300 leading-relaxed">
              {isRunningPreview ? (
                /* Live Preview Mode */
                <div className="space-y-2.5 animate-fadeIn">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-between">
                    <span className="font-bold flex items-center gap-1.5">
                      <Zap size={14} /> LIVE RUNNER 4D EXECUTION
                    </span>
                    <span className="text-[10px] font-mono">LATENCY: 1.8ms</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-slate-400">Zabbix Server Ping</div>
                      <div className="text-[#dfff5b] font-bold">100% DISPONIBLE</div>
                    </div>
                    <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-slate-400">CFT File Transfers</div>
                      <div className="text-cyan-300 font-bold">48/48 BATCHS OK</div>
                    </div>
                    <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-slate-400">Transactions Visa/MC</div>
                      <div className="text-emerald-400 font-bold">FLUX EN CONTINU</div>
                    </div>
                    <div className="p-2 rounded bg-white/[0.03] border border-white/[0.06]">
                      <div className="text-slate-400">Incidents Escaladés</div>
                      <div className="text-teal-300 font-bold">0 INCIDENTS CRITIQUES</div>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 pt-1">
                    Système de production monétique sous PowerCARD supervisé par Marouane El Hamdaoui.
                  </p>
                </div>
              ) : activeTab === 'tesseract4d' ? (
                /* Tab: 4D TESSERACT HYPERCUBE */
                <div className="flex flex-col items-center justify-center py-1">
                  <HoloTesseract4D size={210} interactive={true} />
                </div>
              ) : activeTab === 'monetique' ? (
                /* Tab 1: Monétique Shell */
                <div className="space-y-1">
                  <p className="text-slate-500"># Supervision batch & flux de transactions HPS</p>
                  <p>
                    <span className="text-emerald-400">user@hps-prod</span>:<span className="text-cyan-300">/opt/cft/batch</span>$ ./status_monitor.sh
                  </p>
                  <p className="text-[#dfff5b]">[OK] Zabbix Agent: 24/24 - Latency: 1.4ms</p>
                  <p className="text-cyan-300">[OK] Visa & Mastercard interfaces: Synchronized</p>
                  <p className="text-slate-300">[CFT] Transfert paquets banques partenaires: 100%</p>
                  <p className="text-teal-300">[SQL] SELECT COUNT(*) FROM transactions_gab WHERE status='APPROVED';</p>
                  <p className="text-emerald-400">&gt;&gt; 12,840 transactions traitées sans anomalie.</p>
                  <div className="flex items-center gap-1 text-slate-400 pt-1">
                    <span className="text-emerald-400">●</span>
                    <span className="text-[10px]">PowerCARD Service Engine: STABLE</span>
                    <span className="inline-block w-1.5 h-3 bg-[#dfff5b] animate-pulse ml-1" />
                  </div>
                </div>
              ) : activeTab === 'react' ? (
                /* Tab 2: React Code */
                <div className="space-y-1 text-[10.5px]">
                  <p className="text-slate-500">// Gestion-RH & GoalTime Architecture</p>
                  <p>
                    <span className="text-[#dfff5b]">import</span> React, &#123; useState, useEffect &#125; <span className="text-[#dfff5b]">from</span> <span className="text-amber-300">'react'</span>;
                  </p>
                  <p>
                    <span className="text-[#dfff5b]">export const</span> <span className="text-cyan-300">MarouanePortfolio</span> = () =&gt; &#123;
                  </p>
                  <p className="pl-3">
                    <span className="text-teal-400">const</span> [status] = useState(<span className="text-amber-300">'Ingénieur & Pilote Monétique'</span>);
                  </p>
                  <p className="pl-3">
                    <span className="text-teal-400">const</span> stack = [<span className="text-amber-300">'React'</span>, <span className="text-amber-300">'Laravel'</span>, <span className="text-amber-300">'Spring'</span>, <span className="text-amber-300">'SQL'</span>];
                  </p>
                  <p className="pl-3">
                    <span className="text-[#dfff5b]">return</span> &lt;<span className="text-cyan-300">FullStackApp</span> ready=&#123;<span className="text-emerald-400">true</span>&#125; /&gt;;
                  </p>
                  <p>&#125;;</p>
                  <span className="inline-block w-1.5 h-3 bg-cyan-400 animate-pulse ml-0.5" />
                </div>
              ) : activeTab === 'laravel' ? (
                /* Tab 3: Laravel API */
                <div className="space-y-1 text-[10.5px]">
                  <p className="text-slate-500">&lt;?php // API RESTful Controller</p>
                  <p>
                    <span className="text-red-400">namespace</span> App\Http\Controllers;
                  </p>
                  <p>
                    <span className="text-[#dfff5b]">class</span> <span className="text-cyan-300">RHController</span> <span className="text-[#dfff5b]">extends</span> Controller &#123;
                  </p>
                  <p className="pl-3">
                    <span className="text-teal-400">public function</span> <span className="text-cyan-300">validerConge</span>(Request $req) &#123;
                  </p>
                  <p className="pl-6">
                    $employe = Employe::<span className="text-cyan-300">findOrFail</span>($req-&gt;id);
                  </p>
                  <p className="pl-6">
                    <span className="text-[#dfff5b]">return</span> response()-&gt;<span className="text-cyan-300">json</span>([<span className="text-amber-300">'status'</span> =&gt; <span className="text-amber-300">'APPROUVE'</span>]);
                  </p>
                  <p className="pl-3">&#125;</p>
                  <p>&#125;</p>
                  <span className="inline-block w-1.5 h-3 bg-red-400 animate-pulse" />
                </div>
              ) : (
                /* Tab 4: SQL */
                <div className="space-y-1 text-[10.5px]">
                  <p className="text-slate-500">-- Oracle Database PL/SQL Verification</p>
                  <p>
                    <span className="text-[#dfff5b]">SELECT</span> t.ref_transaction, t.montant, t.statut
                  </p>
                  <p className="pl-3">
                    <span className="text-[#dfff5b]">FROM</span> production_hps.flux_gab t
                  </p>
                  <p className="pl-3">
                    <span className="text-[#dfff5b]">WHERE</span> t.date_traitement = <span className="text-cyan-300">SYSDATE</span>
                  </p>
                  <p className="pl-3">
                    <span className="text-[#dfff5b]">AND</span> t.statut = <span className="text-amber-300">'TERMINE_SUCCESS'</span>;
                  </p>
                  <p className="text-emerald-400 pt-1">-- Rows fetched: 4,892 in 0.004s</p>
                  <span className="inline-block w-1.5 h-3 bg-amber-400 animate-pulse" />
                </div>
              )}
            </div>

            {/* Bottom Screen Status Rail */}
            <div className="h-6 bg-[#0e1310] border-t border-white/[0.06] px-3 flex items-center justify-between text-[10px] font-mono text-slate-400 shrink-0">
              <span className="flex items-center gap-1">
                <span className="text-[#dfff5b]">●</span> 4D Chrono-Matrix • UTF-8
              </span>
              <span className="text-[#dfff5b] font-semibold">Marouane El Hamdaoui</span>
            </div>
          </div>

          {/* Lower bezel brand */}
          <div className="text-center pt-1 font-mono text-[9px] tracking-widest text-white/30 uppercase font-semibold">
            MAROUANE • HPS 4D WORKSTATION
          </div>
        </div>

        {/* LOWER BASE / 3D CONTROL DECK */}
        <div
          className="cyber-base absolute left-1/2 top-full rounded-[0.5em_0.5em_1.6em_1.6em]"
          style={{
            width: '106%',
            height: '185px',
            marginLeft: '-53%',
            transformOrigin: '50% 0',
            transform: 'rotateX(88deg)',
            transformStyle: 'preserve-3d',
            background: `
              radial-gradient(60% 30% at 50% 0%, rgba(223, 255, 91, 0.2), transparent 70%),
              linear-gradient(180deg, #2b332d, #1c221e 55%, #131714)
            `,
            boxShadow: `
              inset 0 0 0 1px rgba(255, 255, 255, 0.14),
              inset 0 -6px 14px rgba(0, 0, 0, 0.8),
              0 25px 50px rgba(0, 0, 0, 0.9)
            `,
          }}
        >
          {/* Hinge Connection */}
          <div className="absolute top-0 left-[14%] right-[14%] h-2.5 rounded-b-md bg-gradient-to-b from-[#0a0d0b] to-[#1c231e] border-x border-white/10" />

          {/* Interactive Keyboard & Control Grid */}
          <div className="absolute top-4 left-6 right-6 h-28 rounded-xl bg-black/60 border border-white/5 p-2 grid grid-cols-12 gap-1.5 shadow-inner">
            {['ESC', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'DEL'].map((k) => (
              <button
                key={k}
                onClick={() => triggerKey(k)}
                className={`rounded flex items-center justify-center font-mono text-[9px] transition-all duration-150 ${
                  pressedKey === k
                    ? 'bg-[#dfff5b] text-black shadow-[0_0_10px_#dfff5b] translate-y-0.5 font-bold'
                    : 'bg-[#151a16] text-[#eef3ea]/60 hover:bg-[#202722] hover:text-[#dfff5b] border border-white/[0.05]'
                }`}
              >
                {k}
              </button>
            ))}

            {['TAB', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ':', 'ENT'].map((k) => (
              <button
                key={k}
                onClick={() => triggerKey(k)}
                className={`rounded flex items-center justify-center font-mono text-[9px] transition-all duration-150 ${
                  pressedKey === k
                    ? 'bg-[#dfff5b] text-black shadow-[0_0_10px_#dfff5b] translate-y-0.5 font-bold'
                    : 'bg-[#151a16] text-[#eef3ea]/60 hover:bg-[#202722] hover:text-[#dfff5b] border border-white/[0.05]'
                }`}
              >
                {k}
              </button>
            ))}

            {['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '<', '>', '?', 'UP'].map((k) => (
              <button
                key={k}
                onClick={() => triggerKey(k)}
                className={`rounded flex items-center justify-center font-mono text-[9px] transition-all duration-150 ${
                  pressedKey === k
                    ? 'bg-[#dfff5b] text-black shadow-[0_0_10px_#dfff5b] translate-y-0.5 font-bold'
                    : 'bg-[#151a16] text-[#eef3ea]/60 hover:bg-[#202722] hover:text-[#dfff5b] border border-white/[0.05]'
                }`}
              >
                {k}
              </button>
            ))}

            {['CTRL', 'OPT', 'CMD', 'SPACE', 'SPACE', 'SPACE', 'SPACE', 'CMD', 'OPT', 'LEFT', 'DOWN', 'RIGHT'].map((k, idx) => (
              <button
                key={`${k}-${idx}`}
                onClick={() => triggerKey(k)}
                className={`rounded flex items-center justify-center font-mono text-[8px] transition-all duration-150 ${
                  pressedKey === k
                    ? 'bg-[#dfff5b] text-black shadow-[0_0_10px_#dfff5b] translate-y-0.5 font-bold'
                    : 'bg-[#121613] text-[#eef3ea]/50 hover:bg-[#1a201c] hover:text-[#dfff5b] border border-white/[0.04]'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Smooth Trackpad */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-32 h-9 rounded-md bg-white/[0.03] border border-white/10 hover:border-[#dfff5b]/40 transition-colors cursor-pointer" />
        </div>
      </div>

      <style>{`
        @keyframes cyberFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -12px, 0);
          }
        }
        .cyber-floating {
          animation: cyberFloat 5.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CyberTerminal3D;
