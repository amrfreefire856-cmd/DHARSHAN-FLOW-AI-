import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Users, Clock, ArrowDownRight, ArrowUpRight, TrendingUp, AlertTriangle, Activity, Zap, ShieldCheck } from 'lucide-react';

export const LeftMetricsPanel: React.FC = () => {
  const { metrics, isAiActive, triggerCrowdSurge, toggleAiControl } = useSimulation();

  const getStatusBadge = () => {
    switch (metrics.status) {
      case 'stable':
        return {
          bg: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300',
          dot: 'bg-emerald-400',
          label: metrics.statusText,
        };
      case 'stabilizing':
        return {
          bg: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300',
          dot: 'bg-cyan-400 animate-pulse',
          label: metrics.statusText,
        };
      case 'critical':
        return {
          bg: 'bg-red-950/80 border-red-500/60 text-red-300',
          dot: 'bg-red-500 animate-ping',
          label: metrics.statusText,
        };
      case 'building':
      default:
        return {
          bg: 'bg-amber-950/60 border-amber-500/50 text-amber-300',
          dot: 'bg-amber-400',
          label: metrics.statusText,
        };
    }
  };

  const statusBadge = getStatusBadge();

  return (
    <div className="w-full lg:w-72 xl:w-80 flex flex-col gap-3.5 bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/20 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
      
      {/* Temple Artwork & Tagline Banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#111f3d] via-[#091329] to-[#060c1c] border border-amber-400/25 p-4 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.15),transparent_70%)] pointer-events-none" />
        
        {/* Golden Temple Silhouette Illustration */}
        <div className="mx-auto w-32 h-14 text-amber-300/80 flex items-center justify-center">
          <svg viewBox="0 0 200 80" className="w-full h-full fill-current drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
            <path d="M100 5 L106 18 L94 18 Z" fill="#fbbf24" />
            <path d="M88 18 H112 L118 32 H82 Z" fill="#d97706" />
            <path d="M76 32 H124 L132 48 H68 Z" fill="#b45309" />
            <path d="M60 48 H140 L150 68 H50 Z" fill="#92400e" />
            <rect x="92" y="52" width="16" height="16" fill="#fbbf24" opacity="0.9" />
            <rect x="70" y="55" width="10" height="13" fill="#f59e0b" opacity="0.7" />
            <rect x="120" y="55" width="10" height="13" fill="#f59e0b" opacity="0.7" />
            <path d="M30 68 H170 V75 H30 Z" fill="#d4af37" />
            <circle cx="100" cy="4" r="2.5" fill="#fef08a" />
          </svg>
        </div>

        <h2 className="font-cinzel text-base font-bold text-amber-200 tracking-wider mt-1 drop-shadow">
          DARSHAN FLOW AI
        </h2>
        <p className="font-outfit text-xs text-amber-100/90 font-medium italic mt-1 leading-snug">
          &ldquo;Don&rsquo;t Just Manage the Queue. <br />
          <span className="text-amber-400 font-semibold not-italic">Manage the Flow.</span>&rdquo;
        </p>
      </div>

      {/* Metric Cards List */}
      <div className="flex flex-col gap-2.5">
        
        {/* Live Status Card */}
        <div id="metric-live-status" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 flex flex-col gap-1.5 shadow-sm">
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 font-outfit uppercase">
            LIVE STATUS
          </div>
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide ${statusBadge.bg}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${statusBadge.dot}`} />
            <span>{statusBadge.label}</span>
          </div>
        </div>

        {/* Current Queue & Est. Wait Time (Grid) */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Current Queue */}
          <div id="metric-current-queue" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold tracking-wider uppercase font-outfit">Current Queue</span>
              <Users className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="font-cinzel text-lg xl:text-xl font-bold text-amber-100 font-mono-numbers">
              {metrics.currentQueue.toLocaleString()}
            </div>
            <span className="text-[10px] text-slate-400 font-outfit">Pilgrims in Zone</span>
          </div>

          {/* Est. Wait Time */}
          <div id="metric-wait-time" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold tracking-wider uppercase font-outfit">Est. Wait Time</span>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="font-cinzel text-lg xl:text-xl font-bold text-amber-100 font-mono-numbers">
              {metrics.estWaitTime} <span className="text-xs font-normal text-amber-300">min</span>
            </div>
            <span className="text-[10px] text-slate-400 font-outfit">To Sanctum Darshan</span>
          </div>
        </div>

        {/* Arrival Rate & Processing Rate (Grid) */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Arrival Rate */}
          <div id="metric-arrival-rate" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold tracking-wider uppercase font-outfit">Arrival Rate</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="font-mono-numbers text-base xl:text-lg font-bold text-emerald-300">
              {metrics.arrivalRate} <span className="text-[11px] font-normal text-slate-400">/ min</span>
            </div>
            <span className="text-[10px] text-slate-400 font-outfit">Outer Entry Gate</span>
          </div>

          {/* Processing Rate */}
          <div id="metric-processing-rate" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-[10px] font-bold tracking-wider uppercase font-outfit">Processing Rate</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div className="font-mono-numbers text-base xl:text-lg font-bold text-sky-300">
              {metrics.processingRate} <span className="text-[11px] font-normal text-slate-400">/ min</span>
            </div>
            <span className="text-[10px] text-slate-400 font-outfit">Sanctum Max Speed</span>
          </div>
        </div>

        {/* Queue Growth */}
        <div id="metric-queue-growth" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-outfit">
              Queue Growth
            </div>
            <div className={`font-mono-numbers text-base font-bold ${metrics.queueGrowth > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
              {metrics.queueGrowth > 0 ? `+${metrics.queueGrowth}` : metrics.queueGrowth} <span className="text-xs font-normal text-slate-400">/ min</span>
            </div>
          </div>
          <div className={`p-2 rounded-lg ${metrics.queueGrowth > 0 ? 'bg-red-950/60 text-red-400 border border-red-500/30' : 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'}`}>
            <TrendingUp className={`w-4 h-4 ${metrics.queueGrowth <= 0 ? 'rotate-180' : ''}`} />
          </div>
        </div>

        {/* Bottleneck Identification */}
        <div id="metric-bottleneck" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-outfit">
              Bottleneck Identified
            </div>
            <div className="font-outfit text-sm font-bold text-amber-300">
              {metrics.bottleneck}
            </div>
            <div className="text-[10px] text-slate-400">
              Stage 5: Ananda Nilayam
            </div>
          </div>
          <div className="p-2 rounded-lg bg-amber-950/60 text-amber-400 border border-amber-500/30 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>

        {/* Flow Stability Gauge */}
        <div id="metric-flow-stability" className="bg-[#091329]/80 rounded-xl p-3 border border-amber-500/20 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-outfit">
              Flow Stability
            </span>
            <span className={`font-mono-numbers text-xs font-bold ${metrics.flowStability >= 85 ? 'text-emerald-400' : metrics.flowStability >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
              {metrics.flowStability}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-700/50">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                metrics.flowStability >= 85
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                  : metrics.flowStability >= 60
                  ? 'bg-gradient-to-r from-amber-600 to-amber-400'
                  : 'bg-gradient-to-r from-red-600 to-red-400'
              }`}
              style={{ width: `${metrics.flowStability}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-slate-500 font-mono-numbers">
            <span>Critical (0%)</span>
            <span>Balanced (100%)</span>
          </div>
        </div>

      </div>

      {/* Interactive Quick Surge / Stabilize trigger buttons */}
      <div className="pt-1 flex flex-col gap-2">
        <button
          id="btn-simulate-surge"
          onClick={triggerCrowdSurge}
          className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-red-950 via-red-900/80 to-amber-950 hover:from-red-900 hover:to-amber-900 border border-red-500/50 text-red-200 text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.2)] transition cursor-pointer"
        >
          <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>SIMULATE CROWD SURGE</span>
        </button>

        <button
          id="btn-apply-ai-quick"
          onClick={toggleAiControl}
          className={`w-full py-2 px-3 rounded-xl border text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
            isAiActive
              ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
              : 'bg-amber-950/60 hover:bg-amber-900/70 border-amber-500/50 text-amber-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>{isAiActive ? 'RELEASE FLOW (MONITOR)' : 'OPTIMIZE FLOW (AI)'}</span>
        </button>
      </div>

    </div>
  );
};
