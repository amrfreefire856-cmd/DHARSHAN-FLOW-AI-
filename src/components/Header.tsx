import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { ActiveTab } from '../types';
import { Sparkles, Shield, Cpu, Activity, Clock, Sliders, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, systemTime, isAiActive, toggleAiControl, triggerCrowdSurge } = useSimulation();

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'LIVE_FLOW', label: 'LIVE FLOW' },
    { id: 'AI_CONTROL', label: 'AI CONTROL' },
    { id: 'SIMULATOR', label: 'SIMULATOR' },
    { id: 'INSIGHTS', label: 'INSIGHTS' },
    { id: 'REPORTS', label: 'REPORTS' },
  ];

  return (
    <header className="w-full bg-[#050b18]/95 backdrop-blur-md border-b border-amber-500/20 px-4 lg:px-6 py-2.5 z-40 sticky top-0 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Temple Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('LIVE_FLOW')}>
          {/* Temple Emblem Logo */}
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-amber-500/20 via-amber-900/40 to-[#0c1a36] border border-amber-400/50 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <svg viewBox="0 0 100 100" className="w-7 h-7 text-amber-300 fill-current drop-shadow">
              {/* Sacred Gopuram / Shikhara Line Art */}
              <path d="M50 10 L54 22 L46 22 Z" fill="#f59e0b" />
              <path d="M42 22 H58 L62 38 H38 Z" fill="#d97706" opacity="0.9" />
              <path d="M35 38 H65 L70 58 H30 Z" fill="#b45309" opacity="0.85" />
              <path d="M26 58 H74 L80 82 H20 Z" fill="#d4af37" />
              <path d="M42 82 H58 V66 H42 Z" fill="#050b18" />
              <circle cx="50" cy="8" r="3" fill="#fef08a" />
              <circle cx="50" cy="50" r="1.5" fill="#fef08a" />
            </svg>
            <div className="absolute inset-0 rounded-full border border-amber-300/30 animate-ping opacity-25" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-cinzel text-xl lg:text-2xl font-bold tracking-wider bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent drop-shadow-sm">
                DARSHAN FLOW AI
              </h1>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-mono-numbers">
                v2.4
              </span>
            </div>
            <p className="text-[11px] tracking-wide text-slate-400 font-outfit hidden md:block">
              AI Powered Pilgrim Flow Management System
            </p>
          </div>
        </div>

        {/* Center Navigation Tabs */}
        <nav className="flex items-center bg-[#081226]/80 p-1 rounded-xl border border-amber-500/20 shadow-inner">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id.toLowerCase()}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3.5 sm:px-5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'text-amber-200 bg-gradient-to-b from-amber-600/30 via-amber-900/40 to-transparent border border-amber-400/40 shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Status Bar & Time */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Quick surge trigger */}
          <button
            id="header-quick-surge"
            onClick={triggerCrowdSurge}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 text-red-300 transition shadow-sm hover:shadow-[0_0_10px_rgba(239,68,68,0.3)] cursor-pointer"
            title="Simulate sudden influx of pilgrims"
          >
            <Zap className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>Surge</span>
          </button>

          {/* Quick AI Toggle */}
          <button
            id="header-quick-ai-toggle"
            onClick={toggleAiControl}
            className={`hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
              isAiActive
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-amber-950/40 hover:bg-amber-900/50 border-amber-500/40 text-amber-300'
            }`}
          >
            <Cpu className={`w-3.5 h-3.5 ${isAiActive ? 'text-emerald-400 animate-spin' : 'text-amber-400'}`} />
            <span>{isAiActive ? 'AI Governor ON' : 'Engage AI'}</span>
          </button>

          {/* System Live status indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a162e] border border-emerald-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-bold tracking-widest text-emerald-400 font-mono-numbers">
              SYSTEM LIVE
            </span>
          </div>

          {/* Clock */}
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-xs font-mono-numbers font-medium text-slate-200 tracking-wider">
              {systemTime}
            </span>
            <span className="text-[10px] text-slate-400 font-outfit">
              Fri, 30 May 2025
            </span>
          </div>

          {/* Temple Gopuram Silhouette Icon at far right */}
          <div className="hidden sm:block text-amber-400/70 hover:text-amber-300 transition">
            <svg viewBox="0 0 60 40" className="w-12 h-8 fill-current drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]">
              <path d="M30 2 L33 9 L27 9 Z" />
              <path d="M25 9 H35 L38 16 H22 Z" />
              <path d="M19 16 H41 L44 24 H16 Z" />
              <path d="M13 24 H47 L51 34 H9 Z" />
              <path d="M6 34 H54 V38 H6 Z" />
              <circle cx="30" cy="1" r="1.2" />
            </svg>
          </div>

        </div>

      </div>
    </header>
  );
};
